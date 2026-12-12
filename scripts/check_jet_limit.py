"""Check the q-integer minima and construct integral witnesses from JET-LIMIT.md."""
from functools import cache
from math import comb, gcd, lcm, prod


@cache
def factors(n):
    """Pairs (prime, full prime power)."""
    result = []
    for p in range(2, n + 1):
        if n % p == 0:
            power = 1
            while n % p == 0:
                power *= p
                n //= p
            result.append((p, power))
    return result


def minima(ns, size):
    powers = [pair for n in ns for pair in factors(n)]
    return tuple(prod(ns) // prod(p for p, power in powers
                                  if (power if polynomial else p) <= size)
                 for polynomial in (True, False))


def check_lattices(limit):
    # Expand the actual sums of monomials directly at q = 1.
    rows = [[sum(comb(i, j) for i in range(n)) for j in range(limit)]
            for n in range(limit + 1)]
    count = 0
    for c in range(2, limit + 1):
        for a in range(1, c):
            b = c - a
            if gcd(a, b) != 1:
                continue
            ns = (a, b, c)
            u = [n // prod(p for p, _ in factors(n)) for n in ns]
            index = 0
            shifted = b
            limit_lcm = 1
            for j in range(1, c):
                x, y = rows[a][j], rows[c][j] - rows[a][j]
                index = gcd(index, a*y - b*x)
                # Compare all three coordinate gcds, including the shifted block.
                shifted = gcd(shifted, y)
                limit_lcm = lcm(limit_lcm, j+1)
                d = [n // gcd(n, limit_lcm) for n in ns]
                assert d == [gcd(*rows[a][:j+1]), shifted, gcd(*rows[c][:j+1])]
                assert index == prod(d)
                for polynomial, expected in zip((True, False), minima(ns, j+1)):
                    ma, mb, mc = (s*t if polynomial else lcm(s, t)
                                  for s, t in zip(d, u))
                    assert gcd(-b*ma*mc, a*mb*mc, -c*ma*mb) == expected
                count += 1
    return count


def bezout(values):
    """Return a nonnegative gcd and its coefficients, allowing signed inputs."""
    g, coeff = 0, []
    for v in values:
        a, b, x, y = g, abs(v), 1, 0
        while b:
            a, b, x, y = b, a % b, y, x - (a // b)*y
        # x*g + z*v = a
        z = (a - x*g) // v if v else 0
        g, coeff = a, [x*t for t in coeff] + [z]
    assert g == sum(k*v for k, v in zip(coeff, values))
    return g, coeff


# Integer polynomials, low coefficient first. Empty tuple means zero.
def trim(f):
    while f and not f[-1]:
        f.pop()
    return tuple(f)


def add(*fs):
    out = [0]*max(map(len, fs))
    for f in fs:
        for i, x in enumerate(f):
            out[i] += x
    return trim(out)


def scale(k, f):
    return tuple(k*x for x in f) if k else ()


def mul(f, g):
    out = [0]*(len(f) + len(g))
    for i, x in enumerate(f):
        if x:
            for j, y in enumerate(g):
                out[i+j] += x*y
    return trim(out)


def divide(f, g):
    """Exact long division over Z, checking coefficients and remainder."""
    out = [0]*(len(f) - len(g) + 1)
    rem = list(f)
    for i in reversed(range(len(out))):
        out[i], leftover = divmod(rem.pop(), g[-1])
        assert not leftover
        for j, y in enumerate(g[:-1]):
            rem[i+j] -= out[i]*y
    assert not any(rem)
    return tuple(out)


def qbezout(n, m):
    """Bezout for coprime q-integers via [n-m] = [n] - q^(n-m)[m]."""
    if n == 1:
        return (1,), ()
    if m > n:
        g, f = qbezout(m, n)
        return f, g
    f, g = qbezout(n-m, m)
    return f, add(g, scale(-1, (0,)*(n-m) + f))


def check_lift(ns, size, polynomial):
    """Construct scalar minimizers, lift to polynomials, solve for the jet."""
    a, b, c = ns
    limit = lcm(*range(1, size + 1))
    d = [n // gcd(n, limit) for n in ns]
    T = []
    for n in ns:
        t = (1,)
        for p, _ in factors(n):
            t = mul(t, (1,)*p)
        T.append(t)
    U = [divide((1,)*n, t) for n, t in zip(ns, T)]
    m = [s*sum(u) if polynomial else lcm(s, sum(u)) for s, u in zip(d, U)]
    ma, mb, mc = m
    target, (i, j, z) = bezout([-b*ma*mc, a*mb*mc, -c*ma*mb])
    assert target == minima(ns, size)[0 if polynomial else 1]
    x, y = i*ma*mc + z*ma*mb, j*mb*mc - z*ma*mb
    assert (x % ma, y % mb, (x+y) % mc) == (0, 0, 0)
    assert a*y - b*x == target

    # Build the unit ideal certificate explicitly for the three polynomials.
    e = d if polynomial else [1, 1, 1]
    P = [scale(s, u) for s, u in zip(e, U)]
    pairs = [(0, 1), (0, 2), (1, 2)]
    g, weights = bezout([e[i]*e[j] for i, j in pairs])
    assert g == 1
    H = [(), (), ()]
    for w, (i, j) in zip(weights, pairs):
        if not w:
            continue
        f, g = qbezout(ns[i], ns[j])
        H[i] = add(H[i], scale(w*e[j], mul(T[i], f)))
        H[j] = add(H[j], scale(w*e[i], mul(T[j], g)))
    unit = [mul(p, h) for p, h in zip(P, H)]
    assert add(*unit) == (1,)
    X, Y, Z = [scale(t // sum(p), p) for t, p in zip((x, y, x+y), P)]
    defect = add(X, Y, scale(-1, Z))
    X = add(X, scale(-1, mul(defect, unit[0])))
    Y = add(Y, scale(-1, mul(defect, unit[1])))
    Z = add(Z, mul(defect, unit[2]))
    assert add(X, Y) == Z
    for f, p, t in zip((X, Y, Z), P, (x, y, x+y)):
        assert sum(f) == t and mul(divide(f, p), p) == f

    # A second column alongside (a,b) gives an explicit integral jet basis.
    if not polynomial:
        X, Y = scale(x, (1,)), scale(y, (1,))
    cols = [(comb(a, j), comb(c, j) - comb(a, j)) for j in range(1, size+1)]
    index, coeff = bezout([a*t - b*s for s, t in cols])
    u, v = [sum(t*w for t, w in zip(row, coeff)) for row in zip(*cols)]
    left = divide(add(scale(v, X), scale(-u, Y)), (index,))
    right = divide(add(scale(a, Y), scale(-b, X)), (index,))
    assert X == add(scale(a, left), scale(u, right))
    assert Y == add(scale(b, left), scale(v, right))


if __name__ == "__main__":
    count = check_lattices(64)
    rows = {2: (48000, 24000), 3: (16000, 8000), 5: (16000, 1600),
            125: (3200, 1600), 128: (1600, 1600)}
    for size, answers in rows.items():
        assert minima((3, 125, 128), size) == answers
    assert minima((1, 3, 4), 2) == (12, 6)
    lifts = 0
    for ns, sizes in [((1, 3, 4), [2, 3, 4]), ((3, 1, 4), [2]),
                      ((8, 27, 35), [2, 3, 8, 27, 35]),
                      ((3, 125, 128), rows)]:
        for size in sizes:
            for polynomial in (True, False):
                check_lift(ns, size, polynomial)
                lifts += 1
    print(f"q-integers: {count} jet lattices, {lifts} integral lifts verified.")
