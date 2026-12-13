"""Exact checks for TORUS-QUOTIENT.md, using only the Python standard library."""
from itertools import permutations
from math import isqrt, lcm, prod


def dot(a, b):
    return sum(x*y for x, y in zip(a, b))


def transpose(a):
    return list(map(list, zip(*a)))


def mul(a, b):
    return [[dot(row, col) for col in transpose(b)] for row in a]


def add(a, b):
    return [[x+y for x, y in zip(s, t)] for s, t in zip(a, b)]


def scale(n, a):
    return [[n*x for x in row] for row in a]


def identity(n):
    return [[int(i == j) for j in range(n)] for i in range(n)]


def power(a, n):
    result = identity(len(a))
    for _ in range(n):
        result = mul(result, a)
    return result


def evaluate(g, a):
    result = scale(0, a)
    for c in reversed(g):
        result = add(mul(result, a), scale(c, identity(len(a))))
    return result


def plane(perm):
    """Permutation on the basis e0-e2, e1-e2."""
    return [[int(perm[j] == i)-int(perm[2] == i) for j in range(2)] for i in range(2)]


def check_rows(p, g, m, h):
    d = len(g)-1
    r = m-d+1
    c = [p**(d-j)*b for j, b in enumerate(g)]
    assert abs(g[0]) == g[d] == 1
    assert evaluate(c, scale(p, h)) == scale(0, h)

    # Solve on ghosts with prescribed last d rows, before cancelling any p.
    q = [[0]*d for _ in range(r)] + scale(p**m, identity(d))
    for i in reversed(range(r)):
        for j in range(d):
            rhs = -sum(c[k]*q[i+k][j] for k in range(1, d+1))
            q[i][j], rem = divmod(rhs, c[0])
            assert rem == 0
    assert abs(q[r-1][-1]) == p**(m-d)
    # Leading coefficient on the formal test (0, X, 0, ...) of depth r.
    if d > 1:
        assert all(a % p**r == 0 for a in q[r-1][1:-1])
        assert abs(p*q[r-1][-1]) == p**r

    normalized = []
    for i, row in enumerate(q):
        assert all(a % p**i == 0 for a in row)
        normalized.append([a//p**i for a in row])
    # Test the reduced ghost identity on the cocharacter lattice.
    for i, row in enumerate(normalized):
        left = evaluate(row, scale(p, h))
        assert mul(power(h, r), left) == scale(p**(d-1), power(h, i))

    # Primitive recurrence + last d rows is unimodular. Solve each column.
    basis = identity(m+1)
    for i in reversed(range(r)):
        for j in range(m+1):
            basis[i][j] = (basis[i][j]-sum(g[k]*basis[i+k][j]
                                              for k in range(1, d+1)))//g[0]
    db = []
    for i in range(r):
        row = [0]*(m+1)
        for j, value in enumerate(c):
            row[i+j], rem = divmod(value*p**(i+j), p**(i+1))
            assert rem == 0
        db.append(row)
    assert mul(db, basis) == scale(p**(d-1), identity(m+1)[:r])
    ds = [[a*p**j for j, a in enumerate(row)] for row in normalized]
    assert ds == scale(p**(d-1), [row[r:] for row in basis])
    return c


def check_towers(p, h):
    """All ghosts are independent integer basis columns with a rank-two output."""
    psi = scale(p, h)
    for f in (1, 2, 3):
        for e in (2, 3):
            rows = identity(2*(e*f+1))
            ghosts = [rows[i:i+2] for i in range(0, len(rows), 2)]

            def differences(a, seq):
                return [add(y, scale(-1, mul(a, x))) for x, y in zip(seq, seq[1:])]

            def block(a, seq, n):
                out = []
                for start in range(0, len(seq), n):
                    value = scale(0, seq[0])
                    for u in seq[start:start+n]:
                        value = add(mul(a, value), u)
                    out.append(value)
                return out

            u = differences(psi, ghosts)
            v = block(psi, u, f)
            assert v == differences(power(psi, f), ghosts[::f])
            assert block(power(psi, f), v, e) == block(psi, u, e*f)


def mark(exponent, modulus):
    """(1-alpha)^(2*exponent), with alpha^3=2."""
    def multiply(x, y):
        a, b, c = x
        d, e, f = y
        return ((a*d+2*(b*f+c*e)) % modulus, (a*e+b*d+2*c*f) % modulus,
                (a*f+b*e+c*d) % modulus)

    result = (1, 0, 0)
    # (1-alpha)^(-1) = -(1+alpha+alpha^2).
    base = (1, -1, 0) if exponent >= 0 else (-1, -1, -1)
    n = 2*abs(exponent)
    while n:
        if n % 2:
            result = multiply(result, base)
        n //= 2
        base = multiply(base, base)
    return result


def check_mask(values):
    """A single split prime erases every length-one output on the old set."""
    q = 19531
    assert all(q % i for i in range(2, isqrt(q)+1))
    assert [i for i in range(q) if pow(i, 3, q) == 2] == [1865, 2089, 15577]
    exponent = (1-q)*prod(values.values())
    for p, c in values.items():
        assert (1-q) % p == 0 and mark(exponent, p**2) == (1, 0, 0)
        n = exponent//c
        a = 0
        while n % p == 0:
            n //= p
            a += 1
        for b in range(1, 6):
            # On 1+pO modulo p^(a+b+1), remove the unit factor by powering.
            inv = pow(n, -1, p**(a+b))
            lifted = mark(exponent*inv, p**(a+b+1))
            assert lifted == mark(c*p**a, p**(a+b+1))
            # The unknown mark and a perturbation by u^(p^(b-1)) agree
            # at one fewer mixed slot, but differ at b single-prime slots.
            assert mark(c*p**(b-1), p**(b+1)) != (1, 0, 0)
            assert mark(exponent*p**(b-1), p**(a+b)) == (1, 0, 0)
            assert mark(exponent*p**(b-1), p**(a+b+1)) != (1, 0, 0)


def check_primary_family(values):
    """Finite matches of the 2-primary component in QUOTIENT-DESCENT.md."""
    one = (1, 0, 0)
    orders = {p: next(i for i in range(1, abs(c)+1) if mark(i, p) == one)
              for p, c in values.items()}
    assert orders == {5: 4, 7: 19, 31: 15}
    first = []
    previous = one
    for depth in range(1, 13):
        modulus = lcm(*(order*p**(depth-1) for p, order in orders.items()))
        odd = modulus // 4
        n = odd * pow(odd, -1, 4)
        assert n % 4 == 1 and n % odd == 0
        for p in orders:
            current = mark(n, p**depth)
            assert mark(n*values[p], p**depth) == one
            if p == 5:
                assert mark(n*2, p**depth) != one and mark(n*4, p**depth) == one
                if depth > 1:
                    assert tuple(a % (p**(depth-1)) for a in current) == previous
                previous = current
                if depth <= 4:
                    first.append((n, current))
            else:
                assert current == one
    assert first == [(285, (1, 3, 1)), (61845, (21, 13, 21)),
                     (67101825, (121, 13, 71)), (72805480125, (121, 138, 446))]


def main():
    data = {
        5: ([3], (-1, 0, 1), (0, 0, 4)),
        7: ([], (1, 1, 1), (0, 5, 1)),
        31: ([4, 7, 20], (-1, 1), (0, 2, 9)),
    }
    values = {}
    cases = 0
    for p, (roots, g, vector) in data.items():
        assert [x for x in range(p) if (x**3-2) % p == 0] == roots
        d = len(g)-1
        for perm in permutations(range(3)):
            if sum(i == j for i, j in enumerate(perm)) != len(roots):
                continue
            h = plane(perm)
            assert (h == identity(2) or h == scale(-1, identity(2))) == (d == 1)
            check_towers(p, h)
            for m in range(d, 10):
                c = check_rows(p, g, m, h)
                cases += 1
                values[p] = sum(c)
        a, b, c = mark(abs(values[p]), p**2)
        assert (a-1, b, c) == tuple(p*x for x in vector)
    assert cases == 49
    assert values == {5: -24, 7: 57, 31: -30}
    check_mask(values)
    check_primary_family(values)
    assert prod(p**(len(g)-1) for p, (_, g, _) in data.items()) == 37975
    assert prod(p**(2*(len(g)-2)) for p, (_, g, _) in data.items()) == 1225
    for mask in range(1, 8):
        primes = [p for i, p in enumerate(data) if (mask >> i) & 1]
        exponent = prod(values[q] for q in primes)
        for p in primes:
            depth = 2 if p == 5 and 31 in primes else 1
            assert mark(exponent, p**depth) == (1, 0, 0)
            assert mark(exponent, p**(depth+1)) != (1, 0, 0)
    # A scalar control of higher degree, with an order-three permutation.
    for m in range(3, 10):
        check_rows(7, (-1, 0, 0, 1), m, [[0, 0, 1], [1, 0, 0], [0, 1, 0]])
    print(f"Torus quotient: {cases} cubic transfer cases, 7 degree-three cases, "
          "Frobenius towers, all 7 marked prime subsets and 12 precision levels passed.")


if __name__ == "__main__":
    main()
