"""Independent digits over F_p[h]/h^N on y²=x³+19, including the Witt carry."""
from math import comb
from random import Random


def ring(p, N):
    # Here a power of h records an increment weight. Substitutions are arcs,
    # as opposed to a proof in the universal increment ring.
    def const(a):
        return (a % p,) + (0,) * (N-1)

    def add(x, y):
        return tuple((a+b) % p for a, b in zip(x, y))

    def mul(x, y):
        c = [0]*N
        for i, a in enumerate(x):
            if a:
                for j, b in enumerate(y[:N-i]):
                    c[i+j] += a*b
        return tuple(v % p for v in c)

    def powers(x):
        f = [const(1)]
        for _ in range(p):
            f.append(mul(f[-1], x))
        return f

    def frob(x):
        return tuple(0 if i % p else x[i//p] for i in range(N))

    def inv(x):
        b = pow(x[0], -1, p)
        a = [b]
        for i in range(1, N):
            a.append(-b*sum(x[j]*a[i-j] for j in range(1, i+1)) % p)
        return tuple(a)

    def neg(x):
        return tuple(-u % p for u in x)

    class W:
        def __init__(self, a, b):
            self.x = a
            self.y = b

        @classmethod
        def integer(cls, a):
            return cls(const(a), const((a-a**p)//p))

        def __neg__(self):
            return W(neg(self.x), neg(self.y))  # odd p

        def __add__(self, other):
            u, v = powers(self.x), powers(other.x)
            b = add(self.y, other.y)
            for i in range(1, p):
                carry = mul(u[i], v[p-i])
                b = add(b, tuple((-comb(p, i)//p)*z % p for z in carry))
            return W(add(self.x, other.x), b)

        def __sub__(self, other):
            return self + -other

        def __mul__(self, other):
            return W(mul(self.x, other.x),
                     add(mul(frob(self.x), other.y), mul(frob(other.x), self.y)))

        def __truediv__(self, other):
            x = inv(other.x)
            return self * W(x, neg(mul(frob(mul(x, x)), other.y)))

        def __eq__(self, other):
            return self.x == other.x and self.y == other.y

        def normal(self):
            return self / W(self.x, const(0))

        def small(self):
            return self.x[0] == 0 and not any(self.y[:p])

    return W


def check_arcs(p, trials):
    # (5,12) with y = 2² * 3. All fractions vary independently.
    N = 2*p+3
    W = ring(p, N)
    rng = Random(1301+p)
    c = W.integer
    one = c(1)

    def random_arc(weight):
        return (0,)*weight + tuple(rng.randrange(p) for _ in range(weight, N))

    def wiggle(n):
        return c(n) + W(random_arc(1), random_arc(p))

    naive = base_only = 0
    for _ in range(trials):
        t = wiggle(10) / wiggle(2)
        y = wiggle(12) / wiggle(1)
        g = wiggle(2)
        a, b = wiggle(15), wiggle(5)
        raw = g*g*(a/b)
        dt = wiggle(0)
        T = t+dt
        error = y*y - t*t*t - c(19)
        ratio = b*y/(a*g*g) - one
        assert error.small() and ratio.small()
        h = c(0)
        rhs = T*T*T - t*t*t - error
        for _ in range(N):
            h = (rhs-h*h)/(c(2)*y)
        Y = y+h
        assert Y*Y == T*T*T+c(19)
        assert h.small()
        # Supply an independent check by Newton iteration.
        other = raw
        for _ in range(6):
            other = (other+(T*T*T+c(19))/other)/c(2)
        assert other == Y
        correction = ratio+(b*h)/(a*g*g)
        assert correction.small()
        A = a*(one+correction)
        assert Y == g*g*(A/b)
        assert Y.normal() == g.normal()*g.normal()*(A.normal()/b.normal())
        # A nonzero rational frame may multiply one coordinate presentation.
        r = wiggle(18)/wiggle(6)
        r_new = r*(one+(T-c(2))/r-one)
        assert Y.normal()/(T-c(2)) == (g*g*(A/b)).normal()/r_new
        naive += Y.normal() != raw.normal()
        partial = W(correction.x, c(0).y)
        base_only += Y != g*g*((a*(one+partial))/b)
    assert min(naive, base_only) > trials//2
    print(f"p={p}, {trials} arcs through weight {N-1}. Without correction {naive} "
          f"normalized jets differ, with base only {base_only} full lifts differ.")


if __name__ == "__main__":
    for prime in (7, 11):
        check_arcs(prime, 14)
