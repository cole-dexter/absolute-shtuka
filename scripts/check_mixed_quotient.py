"""Integer tangent, ghost and transfer identities for the simultaneous quotient."""
from itertools import product
from math import gcd, prod

from check_jet_operators import order


def basis(p, m):
    """Output recurrence coordinates followed by the last two inputs."""
    a = p+1-order(p)
    cols = []
    for k in range(m+1):
        x = [int(i == k) for i in range(m+1)]
        for i in reversed(range(m-1)):
            x[i] += a*x[i+1]-p*x[i+2]
        cols.append(x)
        assert [x[i]-a*x[i+1]+p*x[i+2] for i in range(m-1)] + x[-2:] == [
            int(i == k) for i in range(m+1)]
    # Recover the last two columns separately from the two ghost rows of
    # the minimum transfer. Divide ghost outputs by p^i in tangent coordinates.
    for k in (0, 1):
        c, d = 1, 0
        for _ in range(m-1):
            c, d = a*c+p*d, -c
        for i in range(m+1):
            assert (c, p*d)[k] == p**i * cols[m-1+k][i]
            c, d = -p*d, c+a*d
    return cols


def box(primes, levels):
    axes = [basis(p, m) for p, m in zip(primes, levels)]
    inputs = list(product(*(range(m+1) for m in levels)))
    outputs = list(product(*(range(m-1) for m in levels)))
    weights = [prod(p**i for p, i in zip(primes, ix)) for ix in inputs]
    # Product of C_p(T_p) before any ghost weights are cancelled.
    polys = [(p, order(p)-p-1, 1) for p in primes]
    rows = []
    for out in outputs:
        def coeff(ix):
            if any(i < j or i > j+2 for i, j in zip(ix, out)):
                return 0
            return prod(poly[i-j] for poly, i, j in zip(polys, ix, out))

        divisor = prod(p**(j+1) for p, j in zip(primes, out))
        row = [w*coeff(ix) for w, ix in zip(weights, inputs)]
        assert all(c % divisor == 0 for c in row)
        rows.append([c//divisor for c in row])
    killed = 0
    for col in inputs:
        v = [prod(axis[j][i] for axis, j, i in zip(axes, col, ix)) for ix in inputs]
        image = [sum(x*y for x, y in zip(row, v)) for row in rows]
        assert image == [int(out == col) for out in outputs]
        killed += not any(image)
    assert killed == len(inputs)-len(outputs)
    print(f"Box {primes}, orders {levels}: {len(inputs)} inputs, "
          f"{killed} transfer directions, {len(outputs)} quotient coordinates.")


def exponents(p):
    a = p+1-order(p)
    U = [0, 1]
    for m in range(2, 13):
        U.append(a*U[-1]-p*U[-2])
        cols = basis(p, m)
        assert cols[-2][0] == U[m] and cols[-1][0] == -p*U[m-1]
        tangent = 0 if a % p else m//2
        formal = m-1 if a % p else m//2
        assert gcd(U[m], p*U[m-1]) == p**tangent
        assert gcd(U[m], U[m-1]) * p**formal == p**(m-1)
        # Test the denominator for preserving the initial pair by iterating
        # the generic recurrence, including both adjacent rows at each step.
        rows = [(1, 0), (0, 1)]
        for _ in range(m-1):
            rows.append(tuple(a*y-p*x for x, y in zip(rows[-2], rows[-1])))

        def works(e):
            return all(t*p**e % p**i == 0 for i in range(m)
                       for t in rows[i]+rows[i+1])

        assert works(formal) and not works(formal-1)


if __name__ == "__main__":
    if not __debug__:
        raise SystemExit("Run without -O to enable the checks.")
    for ps, ms in [((7, 113), (2, 2)), ((5, 7, 11, 37), (2,)*4),
                   ((5, 7, 13), (3, 5, 2)), ((163, 181), (2, 3))]:
        box(ps, ms)
    for prime in (5, 7, 11, 13, 37, 113, 163, 181):
        exponents(prime)
    print("Tangent and formal scalar thresholds checked through order 12 at eight primes.")
