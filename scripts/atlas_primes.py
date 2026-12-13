"""Small standalone verifier for the first-contact primes. Only --emit requires GP."""
from functools import cache
from math import gcd, isqrt
from pathlib import Path
import json
import re
import subprocess
import sys

HERE = Path(__file__).resolve().parent
CERTIFICATES = HERE / "atlas-primes.json"


def candidates(n):
    """Read just the integers from the candidate list, ignoring GP's conclusions."""
    source = (HERE / "verify_cubic_discriminants.gp").read_text()
    block = source.split(f"rows[{n}] = [")[1].split("]")[0]
    return list(map(int, re.findall(r"\d+", block)))


def multiply(k, point, a, n):
    """Every operation must reduce to the usual chord law at *every* divisor prime."""
    def add(P, Q):
        if P is None:
            return Q
        if Q is None:
            return P
        x, y = P
        u, v = Q
        if x == u:
            if (y+v) % n == 0:
                return None
            assert y == v
            top, bottom = 3*x*x+a, 2*y
        else:
            top, bottom = v-y, u-x
        # Inversion fails on a zero divisor. Never interpret this as infinity.
        slope = top * pow(bottom, -1, n) % n
        w = (slope*slope-x-u) % n
        return w, (slope*(x-w)-y) % n

    result = None
    for bit in bin(k)[2:]:
        result = add(result, result)
        if bit == '1':
            result = add(result, point)
    return result


def elliptic_step(n, row):
    """Return a smaller q whose primality suffices for n, by the Hasse bound."""
    t, s, a, (x, y) = row
    assert s > 0 and 0 <= x < n and 0 <= y < n
    q, rem = divmod(n+1-t, s)
    assert rem == 0 and (isqrt(isqrt(n))+2)**2 < q < n
    b = (y*y-x**3-a*x) % n
    assert gcd(6*(4*a**3+27*b*b), n) == 1
    Q = multiply(s, (x, y), a, n)
    assert Q is not None and multiply(q, Q, a, n) is None
    return q


@cache
def certificates():
    return json.loads(CERTIFICATES.read_text())


@cache
def prove_prime(n):
    assert n >= 2
    if n <= 10**8:
        assert all(n % i for i in range(2, isqrt(n)+1))
        return
    record = certificates()[str(n)]
    if n >= 2**64:
        prove_prime(elliptic_step(n, record))
        return
    # Lucas's criterion. A unit of order n-1 accounts for every nonzero residue.
    rest = n-1
    for q in record:
        assert 1 < q < n and rest % q == 0
        prove_prime(q)
        while rest % q == 0:
            rest //= q
    assert rest == 1
    assert any(pow(g, n-1, n) == 1 and all(pow(g, (n-1)//q, n) != 1 for q in record)
               for g in range(2, 1000)), n


def emit():
    """Generate the certificate file. Acceptance depends only on the Python checks."""
    primes = [p for n in range(1, 22) for p in candidates(n)]
    prelude = """
seen=Map();
cert(n)={
  if(n<=10^8 || mapisdefined(seen,n),return());
  mapput(seen,n,1);
  if(n<2^64,
    my(f=Vec(factor(n-1)[,1]));
    print([n,f]);for(i=1,#f,cert(f[i])),
    my(c=primecert(n));
    for(i=1,#c,print([c[i][1],c[i][2..5]]));
    my(v=c[#c]);cert((v[1]+1-v[2])/v[3]);
  );
};
"""
    program = prelude + "".join(f"cert({p});\n" for p in primes)
    stream = subprocess.run(["gp", "-fq", "-s", "128M"], input=program, text=True,
                            capture_output=True, check=True)
    if stream.stderr:
        raise SystemExit(stream.stderr)
    records = dict(map(json.loads, stream.stdout.splitlines()))
    print("{\n" + ",\n".join(f'  "{n}": {json.dumps(records[n])}' for n in sorted(records))
          + "\n}")


if __name__ == "__main__":
    if sys.argv[1:] == ["--emit"]:
        emit()
    else:
        for rank in range(1, 22):
            for prime in candidates(rank):
                prove_prime(prime)
        print("Primality certificates checked.")
