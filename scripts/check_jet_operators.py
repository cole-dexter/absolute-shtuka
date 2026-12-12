"""Exact finite tests for the comparison operators in JET-OPERATORS.md."""

from functools import lru_cache
from itertools import product
from math import isqrt, prod

from check_benchmarks import residue_rank, valuation
from check_witt_comparison import frobenius, parameter, formal_mul


@lru_cache(None)
def order(p):
    squares = {x*x % p for x in range(1, p)}
    return 1 + sum(1 if y == 0 else 2 if y in squares else 0
                   for x in range(p) for y in [(x**3+576) % p])


def polynomial(p):
    return (p, order(p)-p-1, 1)


def convolution(f, g):
    out = [0]*(len(f)+len(g)-1)
    for i, a in enumerate(f):
        for j, b in enumerate(g):
            out[i+j] += a*b
    return out


def norm_sq(f):
    return sum(x*x for x in f)


def check_fold(p):
    # Compare the CM polynomial after folding and the two squared minima.
    trace = p+1-order(p)
    h, k, _ = frobenius(p, trace)
    if p % 3 == 1:
        # (T-(h+k*zeta)) (T-(h-k-k*zeta)), zeta^2=-1-zeta.
        folded = (h*(h-k)+k*k, k-2*h, 1)
        before = (p+1)**2
    else:
        assert k == 0
        folded = (-h, 0, 1)
        before = p*p+1
    assert folded == polynomial(p)
    assert abs(norm_sq(folded)-before) <= 2*p
    assert sum(folded) == order(p)
    assert order(p) % (3*residue_rank(p)) == 0

    # On base-valued scalars sigma is the identity. Invert triangularly
    # *after* reindexing independent ordinary Witt component choices.
    m = 4
    modulus = p**(2*m+2)
    vector = [2+i*i-3*i for i in range(2*m+1)]
    ghosts = [sum(p**j * pow(vector[j], p**(i-j), modulus)
                  for j in range(i+1)) % modulus for i in range(2*m+1)]
    b = p if p % 3 == 1 else p*p
    for j in range(m+1 if b == p else 1):
        entries = []
        for i in range(m+1):
            a = ghosts[i+j if b == p else 2*i]
            remainder = (a-sum(p**s * pow(x, b**(i-s), modulus)
                               for s, x in enumerate(entries))) % modulus
            assert remainder % p**i == 0
            entries.append(remainder//p**i)


def check_minimum():
    count = 0
    for p in (5, 7, 11, 13, 19, 37, 163, 181):
        c = polynomial(p)
        for g in product(range(-2, 3), repeat=5):
            if not any(g):
                continue
            value = convolution(c, g)
            expected = norm_sq(c)
            assert norm_sq(value) >= expected
            assert (norm_sq(value) == expected) == (norm_sq(g) == 1)
            # Coefficients of the universal test polynomial in powers
            # x^(p^i), before reducing modulo p. Use the primitive part.
            s = min(valuation(abs(x), p) for x in g if x)
            reduced = [x//p**s % p for x in g]
            assert any(x % p for x in convolution(reduced, (c[1], 1)))
            count += 1
    # Exhaust all nonzero {-1,0,1} multiplier grids of size 3 x 3.
    a, b = polynomial(13), polynomial(37)
    target = norm_sq(a)*norm_sq(b)
    for g in product(range(-1, 2), repeat=9):
        if not any(g):
            continue
        rows = [convolution(b, g[i:i+3]) for i in range(0, 9, 3)]
        columns = [convolution(a, col) for col in zip(*rows)]
        cost = sum(map(norm_sq, columns))
        assert cost >= target
        assert (cost == target) == (norm_sq(g) == 1)
        assert sum(map(sum, columns)) == sum(g)*order(13)*order(37)
        count += 1
    print(f"Compared {count} nonzero multipliers, including the trace -7 case.")


def check_tower(p):
    """Compare two intermediate routes in an unramified/ramified square.

    Write w^2=p. All inputs are over the original base, so a+b*w suffices
    for ghost extraction even after increasing the residue cardinality.
    """
    from check_arithmetic_digits import power

    b = p if p % 3 == 1 else p*p
    h, k, root = frobenius(p, p+1-order(p))
    mod = p**14
    alpha = (h+k*root) % mod

    def times_w(pair, n):
        a, c = pair
        if n % 2:
            a, c = p*c, a
        return a*p**(n//2) % mod, c*p**(n//2) % mod

    def decode(ghosts, e, f):
        coords = []
        for i, (a, c) in enumerate(ghosts):
            for j, pair in enumerate(coords):
                term = power(pair, b**(f*(i-j)), mod, ramified=p)
                x, y = times_w(term, (2//e)*j)
                a, c = (a-x) % mod, (c-y) % mod
            n = (2//e)*i
            if n % 2:
                assert a % p == 0
                a, c = c, a//p
            assert a % p**(n//2) == c % p**(n//2) == 0
            coords.append((a//p**(n//2), c//p**(n//2)))
        return coords

    def group(ghosts, multiplier, index, degree):
        result = []
        for i in range(0, len(ghosts), degree):
            block = ghosts[i:i+degree]
            assert len(block) == degree
            pair = tuple(sum(v*pow(multiplier, j, mod)
                             for j, v in enumerate(reversed(col))) % mod
                         for col in zip(*block))
            result.append(times_w(pair, index))
        return result

    count = 0
    for f in (2, 3, 4, 6):
        # Compare going first through residue degree f or first through
        # ramification index 2. Each path ends at (e,f)=(2,f).
        length = 2*f
        y = [(sum(p**j*pow(3*j+2, b**(i-j), mod)
                  for j in range(i+1)) % mod, 0) for i in range(length)]
        direct = group(y, alpha, 1, f)
        u = group(y, alpha, 0, f)
        r = group(y, alpha, 1, 1)
        decode(y, 1, 1)
        decode(u, 1, f)
        decode(r, 2, 1)
        decode(direct, 2, f)
        assert direct == group(u, pow(alpha, f, mod), 1, 1)
        assert direct == group(r, alpha, 0, f)
        # For composite f check the geometric weights in two nontrivial blocks.
        if f % 2 == 0:
            halfway = group(y, alpha, 1, 2)
            assert direct == group(halfway, alpha**2, 0, f//2)
        for depth in range(5):
            constant = [(p**depth, 0)]*length
            folded = group(constant, alpha, 1, f)
            decode(folded, 2, f)
            (a, c) = folded[0]
            assert a == 0 and 2*valuation(c, p)+1 == 2*depth+1
            count += 1
    return count


def check_recurrence():
    """Test the integral row criterion and the last two ghost rows.

    Check every small row against the congruence test, then exercise both
    shift identities and the minimum scalar with arbitrary precision.
    """
    from math import gcd

    total = 0
    for p in (5, 7, 13, 53, 163, 181):
        for a in {0, 1, -3, p+1-order(p)}:
            def rows(start, length):
                c, d = start
                result = [(c, d)]
                for _ in range(length):
                    c, d = -p*d, c+a*d
                    result.append((c, d))
                return result

            start = (1, 0)
            previous = None
            for m in range(1, 10):
                r = m-1
                f = rows(start, m)
                assert f[-2:] == [(p**r, 0), (0, p**r)]
                assert all(c % p**i == d % p**i == 0
                           for i, (c, d) in enumerate(f[:-1]))
                assert f[0][0]*f[1][1]-f[0][1]*f[1][0] == p**r
                if previous:
                    assert f[1:] == [(p*c, p*d) for c, d in previous]
                    assert f[:-1] == [(a*c+p*d, -c) for c, d in previous]
                # Smallest scalar at the *first* pair.
                u, v = rows((1, 0), r)[-1]
                first = p**r // gcd(p**r, u, v)
                assert first == p**(r if a % p else m//2)
                # Last rows divisible by p^r iff all Dwork tests pass.
                for row in product(range(-10, 11), repeat=2):
                    z = rows(row, m)
                    good = all(z[i][1] % p**i == z[i+1][1] % p**i == 0
                               for i in range(m))
                    assert good == all(x % p**r == 0 for x in z[-2])
                    total += 1
                c, d = start
                start = (a*c+p*d, -c)
                previous = f
    print(f"Tested {total} jet rows and both shifts through order nine.")


def check_transfer_tower():
    # Rows (c,d) represent c + d*u. The input to the native order-one
    # comparison across an extension is the pair of selected rows of s_f.
    def transfer(q, a, order):
        c, d = 1, 0
        for _ in range(order-1):
            c, d = a*c+q*d, -c
        rows = [(c, d)]
        for _ in range(order):
            c, d = -q*d, c+a*d
            rows.append((c, d))
        return rows

    def trace(q, a, f):
        prev, curr = 2, a
        for _ in range(f-1):
            prev, curr = curr, a*curr-q*prev
        return curr

    def compose(rows, pair):
        return [tuple(c*x+d*y for x, y in zip(*pair)) for c, d in rows]

    tests = 0
    for p in (5, 7, 13, 53, 163, 181):
        for a in {0, 1, -3, p+1-order(p)}:
            for f, g in product(range(1, 5), repeat=2):
                pair = transfer(p, a, f)[::f]
                q = p**f
                t = trace(p, a, f)
                # Include even supersingular extensions with scalar Frobenius.
                if a == 0 and f % 2 == 0:
                    assert t*t == 4*q
                combined = compose(transfer(q, t, g)[::g], pair)
                assert combined == transfer(p, a, f*g)[::f*g]
                for m in range(1, 8):
                    after = compose(transfer(q, t, m), pair)
                    assert after == transfer(p, a, f*m)[::f]
                    tests += 1
    print(f"Checked {tests} transfer identities across residue field towers.")


def check_diagonal(primes, rank, expected):
    h = prod(order(p) for p in primes)
    for p, (contact, extra) in zip(primes, expected, strict=True):
        assert residue_rank(p) == rank
        # Use the exact rational multiple [#E(F_p)]P, then the formal
        # group law to multiply it by the remaining integer H/#E(F_p).
        mod = p**7
        z = parameter(order(p), mod)
        assert valuation(z, p) == 1+contact
        assert valuation(h, p) == extra
        final = formal_mul(h//order(p), z, mod)
        assert valuation(final, p) == 1+contact+extra
    print(f"Rank {rank}, primes {primes}, common multiplier {h}.")


if __name__ == "__main__":
    if not __debug__:
        raise SystemExit("Run without -O to enable the checks.")
    primes = [p for p in range(5, 500) if all(p % d for d in range(2, isqrt(p)+1))]
    for prime in primes:
        check_fold(prime)
    print(f"Checked descent and ghost inversion at {len(primes)} good primes.")
    check_minimum()
    check_recurrence()
    check_transfer_tower()
    trials = sum(check_tower(p) for p in (5, 7, 163, 181))
    print(f"Checked both orders of field change and {trials} ramified depths.")
    check_diagonal((11, 131), 2, ((0, 1), (0, 0)))
    check_diagonal((163, 181), 21, ((0, 0), (1, 0)))
