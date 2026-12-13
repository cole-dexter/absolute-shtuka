"""Finite precision tests for the additive Witt frames 1 + [p^(N-1)] V^k."""
from fractions import Fraction
from itertools import product

from check_benchmarks import P, add


def V(x, k=1):
    """Verschiebung followed by truncation to the initial length."""
    return ((0,)*k + x)[:len(x)]


class Witt:
    """p-typical Witt arithmetic with coordinates in Z/q, q a power of p.

    Compute ghosts of integer lifts, retaining extra precision before each
    division. Modulo p^j q the j-th ghost is independent of the lifts, since
    raising congruent representatives to p^(j-i) gains j-i powers of p.
    """
    def __init__(self, p, q):
        self.p, self.q = p, q

    def component(self, x, j):
        p = self.p
        modulus = self.q*p**j
        return sum(p**i * pow(t, p**(j-i), modulus)
                   for i, t in enumerate(x)) % modulus

    def ghosts(self, x):
        return [self.component(x[:j+1], j) for j in range(len(x))]

    def recover(self, lifts):
        x = []
        for j, w in enumerate(lifts):
            a, remainder = divmod(w-self.component(x, j), self.p**j)
            assert remainder == 0
            x.append(a % self.q)
        return tuple(x)

    def add(self, x, y, scale=1):
        assert len(x) == len(y)
        return self.recover(a+scale*b for a, b in zip(self.ghosts(x), self.ghosts(y)))

    def shift(self, x):
        """Witt Frobenius W_m -> W_(m-1)."""
        return self.recover(self.ghosts(x)[1:])


def check_frame(p, N, k):
    multiplier = p**(N-1)
    failures = 0
    checks = 0
    for precision in (N, N+1):
        q = p**precision
        ring = Witt(p, q)

        def frame(x):
            return ring.add(x, V(x, k), multiplier)

        for m in range(2, 2*N+3):
            e = (1,)+(0,)*(m-1)
            y = tuple((i*i-1) % q for i in range(m))
            for x in [e]+[tuple((r*(i+1)+p*i*i) % q for i in range(m)) for r in range(p)]:
                assert ring.recover(ring.ghosts(x)) == x
                assert ring.shift(x)[0] == (x[0]**p+p*x[1]) % q
                assert ring.shift(V(x)) == ring.add((0,)*(m-1), x[:-1], p)
                image = frame(x)
                assert frame(ring.add(x, y)) == ring.add(image, frame(y))
                assert image[:-1] == frame(x[:-1])
                # The inverse is a finite alternating sum since V is nilpotent.
                recovered = image
                for j in range(1, (m-1)//k+1):
                    recovered = ring.add(recovered, V(image, j*k), (-multiplier)**j)
                assert recovered == x

                left, right = ring.shift(image), frame(ring.shift(x))
                checks += 1
                if m <= k or precision == N or x[0] % p == 0:
                    assert left == right
                else:
                    assert left[:k-1] == right[:k-1]
                    assert (left[k-1]-right[k-1]) % q == p**N*(x[0] % p)
                    failures += 1
    assert failures > 0
    return checks, failures


def check_kernel(p, N, k):
    """Evaluate on I_m over F_p[T]/(T^(p^m)), using signed monomial exponents.

    Positive e means T^e, negative e means -T^(-e), and 0 is the zero
    polynomial. For odd p additive inversion is coordinatewise negation.
    Here F is the length-preserving Frobenius in characteristic p.
    """
    cutoff = 2*(N-1)+k
    for m in range(1, cutoff+3):
        limit = p**m

        def F(x):
            return tuple(p*e if p*abs(e) < limit else 0 for e in x)

        t = tuple((-p)**i for i in reversed(range(m)))
        assert F(t) == tuple(-e for e in V(t))
        correction = V(t, k)
        for _ in range(N-1):
            correction = V(F(correction))  # [p] = VF in characteristic p
        expected = tuple((-1)**(N-1)*e for e in V(t, cutoff))
        assert correction == expected
        assert any(correction) == (m > cutoff)
        if m == cutoff+1:
            assert correction[-1] == (-1)**(N-1)*t[0]


def check_mark():
    """The same point away from 5, but [31]P at 5."""
    def in_disk(point):
        # Subtract the rational torsion lift (0,-24) of the common reduction.
        x, y = add(point, (Fraction(0), Fraction(24)))
        return -x/y

    z = in_disk(P)
    assert z == Fraction(20, 131)
    other = None
    for _ in range(31):
        other = add(other, P)
    w = in_disk(other)
    assert w.numerator % 5 == 0 and w.denominator % 5
    # log(T) = T + O(T^7) on this disk, so reduction of T/5 is
    # sufficient for log(T)/5 modulo 5^5.
    def digit(t):
        return (t.numerator//5)*pow(t.denominator, -1, 5**5) % 5**5

    assert digit(z) % 5 == 4
    assert digit(w) == 31*digit(z) % 5**5
    assert (digit(w)-digit(z)) % 25 == 20

    for p, N in product((5, 7), (1, 2, 3)):
        ring, special = Witt(p, p**N), Witt(p, p)

        def adjust(x):
            approx = tuple(t**p % ring.q for t in x)
            discrepancy = ring.add(approx, V(x))
            if N == 1:
                return ring.add(x, V(discrepancy))
            return ring.add(x, discrepancy, p**(N-1))

        for m in range(2, 8):
            y = tuple((r*r+r+1) % ring.q for r in range(m))
            for seed in range(p):
                x = tuple((seed+i*(p+1)) % ring.q for i in range(m))
                image = adjust(x)
                assert image[:-1] == adjust(x[:-1])
                assert image == ring.recover(ring.ghosts(image))
                assert ring.shift(image) == adjust(ring.shift(x))
                assert adjust(ring.add(x, y)) == ring.add(image, adjust(y))
                t = tuple(r % p for r in x)
                factor = 1 + p**max(1, N-1)*(1+p)
                assert tuple(r % p for r in image) == special.add((0,)*m, t, factor)
                if p == 5 and N <= 2:
                    assert factor == 31
    assert all((31-1) % 5**min(max(1, N-1), (m+1)//2) == 0
               for N in range(1, 6) for m in range(1, 6) if min(m, N) < 3)
    assert (31-1) % 25 != 0
    print("At 5, P and [31]P agree in the marked comparison through N=2, "
          "with first obstruction at m=N=3.")


def check():
    check_mark()
    total = failures = 0
    for p, N, k in product((5, 7), (1, 2, 3), (1, 2)):
        count, higher = check_frame(p, N, k)
        total += count
        failures += higher
        check_kernel(p, N, k)
    print(f"{total//2} shift tests per precision at 5 and 7. All passed modulo p^N. "
          f"Detected {failures} failures one digit higher.")
    print("On ker(F+V) the correction first survives at length 2N for V and 2N+1 for V².")


if __name__ == '__main__':
    if not __debug__:
        raise SystemExit("Run without -O to enable the checks.")
    check()
