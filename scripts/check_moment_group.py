"""Exact checks for MOMENT-GROUP, including the integral change of coordinates."""
from functools import lru_cache
from math import comb, factorial
from random import Random

from check_heisenberg_transport import taylor


def choose(x, k):
    return comb(x, k) if x >= 0 else (-1)**k*comb(-x+k-1, k)


@lru_cache(maxsize=None)
def stirling(j, k):
    if k == 0:
        return int(j == 0)
    if j < k:
        return 0
    return stirling(j-1, k-1)+k*stirling(j-1, k)


def moments(g):
    x, y = g[0], g[1:]
    return (x,)+tuple(sum(factorial(k)*stirling(j, k)*y[k] for k in range(j+1))
                      for j in range(len(y)))


def action(x, y, lattice):
    return tuple(sum((choose(x, j-k) if lattice else comb(j, k)*x**(j-k))*y[k]
                     for k in range(j+1)) for j in range(len(y)))


def multiply(g, h, lattice=True):
    return (g[0]+h[0],)+tuple(a+b for a, b in zip(g[1:], action(g[0], h[1:], lattice)))


def inverse(g, lattice=True):
    return (-g[0],)+tuple(-a for a in action(-g[0], g[1:], lattice))


def evaluate(word, s):
    at = (0,)*(s+1)
    for move in word:
        at = multiply(at, move)
    return at


def elementary(slot, value, s):
    return tuple(value if j == slot else 0 for j in range(s+1))


def commutator(word, a, s):
    X = elementary(0, a, s)
    return [X]+word+[inverse(X)]+[inverse(w) for w in reversed(word)]


def decompose(g, M):
    s, built, word = len(g)-1, (0,)*len(g), []
    for j, wanted in enumerate(g[1:]):
        needed = wanted-built[j+1]
        sign = 1 if needed >= 0 else -1
        left = abs(needed)
        for i in range(j+1):
            left, b = divmod(left, M) if i < j else (0, left)
            block = [elementary(1, sign*b, s)]
            for k in range(j):
                block = commutator(block, M if k < i else 1, s)
            delta = evaluate(block, s)
            assert delta[:j+1] == (0,)*(j+1) and delta[j+1] == sign*b*M**i
            built = multiply(built, delta)
            word.extend(block)
        assert built[j+1] == wanted
    return word+[elementary(0, g[0], s)]


def normal(g, p):
    """Right-coset representative in W_s(F_p), with actual Teichmüller truncations."""
    s = len(g)-1
    mod = p**s

    def truncate(t, r):
        u = t % mod
        result = 0
        for j in range(r):
            lift = pow(u, p**(s-1), mod)
            assert (u-lift) % p == 0
            result += p**j*lift
            u = (u-lift)//p
        return result % mod

    x = truncate(g[0], 1)
    y, v = [], []
    for j, a in enumerate(g[1:]):
        h = sum(comb(j, k)*x**(j-k)*v[k] for k in range(j))
        y.append(truncate(a-h, j+1))
        v.append((a-h-y[-1]) % mod)
        assert v[-1] % p**(j+1) == 0
    out = (x, *y)
    assert tuple(u % mod for u in multiply(out, (g[0]-x, *v), False)) == tuple(u % mod for u in g)
    return out


def test_lattice():
    rng = Random(23645)
    for s in range(2, 7):
        for M in (3, 31, 10**5):
            def point():
                return tuple(rng.randint(-M**j, M**j) for j in (1, *range(1, s+1)))

            for _ in range(4):
                x, y, z = point(), point(), point()
                assert multiply(multiply(x, y), z) == multiply(x, multiply(y, z))
                assert multiply(x, inverse(x)) == (0,)*(s+1)
                assert moments(multiply(x, y)) == multiply(moments(x), moments(y), False)
                assert moments(inverse(x)) == inverse(moments(x), False)
                assert moments(elementary(s, 1, s)) == elementary(s, factorial(s-1), s)
                word = decompose(x, M)
                assert all(not any(w[2:]) and (not w[0] or not w[1]) for w in word)
                assert evaluate(word, s) == x
                assert len(word) == 1+sum((j+1)*(3*2**j-2) for j in range(s))
                # Check the predicted order of each coordinate of the offset.
                for slot in range(2):
                    shift = elementary(slot, -2, s)
                    displaced = multiply(multiply(multiply(x, y), shift), inverse(y))
                    assert abs(displaced[0]-x[0]) <= 2
                    assert all(abs(a-b) <= 2*10**s*M**j for j, (a, b)
                               in enumerate(zip(displaced[1:], x[1:])))


def test_quotient():
    rng = Random(77652)
    for s in range(2, 8):
        for p in (11, 13):
            mod = p**s
            for _ in range(24):
                g, h = [tuple(rng.randrange(mod) for j in range(s+1)) for _ in range(2)]
                a = tuple(rng.randrange(mod)*p**j for j in (1, *range(1, s+1)))
                assert normal(multiply(g, a, False), p) == normal(g, p)
                assert normal(multiply(g, h, False), p) == normal(multiply(g, normal(h, p), False), p)
                for slot in (0, 1):
                    v = rng.randrange(mod)
                    e = elementary(slot, v, s)
                    teich = elementary(slot, pow(v, p**(s-1), mod), s)
                    assert normal(multiply(g, e, False), p) == normal(multiply(g, teich, False), p)
                B = rng.randrange(mod)
                centre = moments(elementary(s, B, s))
                result = normal(multiply(g, centre, False), p)
                old = normal(g, p)
                assert result[:-1] == old[:-1]
                assert (result[-1]-old[-1])*pow(factorial(s-1), -1, mod) % mod == B


def test_cartier():
    rng = Random(2718)
    for p, s in ((3, 3), (5, 3), (3, 4), (5, 4)):
        P = p**(s-1)
        v = [rng.randrange(p) for _ in range(3*P+1)]
        for t in range(p):
            A = [0]*(4*P)
            # binom(P-1,j) = (-1)^j mod p
            factor = [pow(t, P-1-j, p) for j in range(P)]
            for i, val in enumerate(v):
                if val:
                    for j, a in enumerate(factor):
                        A[i+j] += a*val
            w = [a % p for a in A[P-1::P]]
            assert len(w) == 4 and taylor(w, t, 0, p) == taylor(v, t, 0, p)
            for x in range(p):
                for h in range(4):
                    assert taylor(w, x, h, p) == taylor(A, x, P*h+P-1, p)


if __name__ == "__main__":
    test_lattice()
    test_quotient()
    test_cartier()
    print("Integral words, shifts, quotient, central units and prime-power extraction checked.")
