"""Straightening wires and the larger-width estimate in WIRE-CHAINS."""
from collections import Counter
from itertools import product
from math import expm1, hypot, log, prod, sqrt

from check_ordered_tensor import identity, mm


def chains():
    # Two collinear displacements and a diagonal relation create coincident
    # grid points. Keep the tuple of indices, as in the proof.
    directions = [(1, 0), (0, 1), (1, 1), (2, 0)]
    dimensions = [2, 3, 5, 7]
    h = len(directions)

    def location(n):
        return tuple(sum(a*d[i] for a, d in zip(n, directions)) for i in (0, 1))

    for R in (2, 3, 5):
        grid = list(product(range(R), repeat=h))
        assert len({location(n) for n in grid}) < R**h
        for i, (v, d) in enumerate(zip(directions, dimensions)):
            visited = Counter()
            wire = identity(d)
            total = 0
            starts = [n for n in grid if not n[i]]
            assert len(starts) == R**(h-1)
            for n in starts:
                a = location(n)
                matrix = wire
                index = list(n)
                for step in range(R):
                    visited[tuple(index)] += 1
                    index[i] += 1
                    if step:
                        matrix = mm(matrix, wire)
                b = location(index)
                assert matrix == wire and tuple(y-x for x, y in zip(a, b)) == tuple(R*z for z in v)
                total += hypot(*(y-x for x, y in zip(a, b)))*log(d)
            assert visited == Counter(grid)
            assert abs(total/R**h-hypot(*v)*log(d)) < 1e-12
        # Squared Frobenius norms per cell on a single wire network.
        assert prod(d**(R**(h-1)) for d in dimensions)**R == prod(dimensions)**(R**h)


def margins():
    # Take ALL additional positions into account. The width of the larger
    # rectangle is a safe upper bound. No subtraction of near-equal lengths.
    for M in (300, 1000, 20000):
        zeta, rho = M**-2, 1/(100*M*M)
        a = rho/(512*4)
        beta, rate, ell = a/6, 1/25, 1/100
        v = 1
        while v*rate < 10000/beta+1:
            v *= 5/4
        G = 2*v
        t = ell*rate*beta/(16*(1503+v))
        inc = lambda x: t*t/(sqrt(x*x+t*t)+x)
        s = 1+ell+G
        e = (inc(1)+inc(G))/2
        omega = inc(1)-inc(1+ell)
        w_B = s+2*t
        B = 10**5*G*log(7/a)/e
        theta = zeta/2/(2*(zeta/2+20))
        lc = (s+e)*log(3/expm1(theta*log(2)))
        for n in (1, 10**8, 2**60):
            scale = n*B
            log_C = 4*n*log(7/a)
            D0, D1 = (inc(1)+v*inc(G))*scale, (G+inc(G))*n
            Q = ell*rate*beta*scale/4-t*((1001+v)*scale+log(2))-G*log_C-D1
            assert Q >= 500*t*scale
            penalty = max(D1+s*log_C, 2*t*(100*scale+log(2))-Q)+w_B*log(3)
            gain = (e-omega)*100*scale-D0-lc-penalty
            assert gain >= 80*e*scale
            assert log(D0+D1)-log(gain)+log(4) < 900*scale


if __name__ == "__main__":
    chains()
    margins()
    print("Checked wire composition on overlapping lattices and the larger-width margin.")
