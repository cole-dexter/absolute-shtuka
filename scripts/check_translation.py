"""Exact finite checks for research/heights/TRANSLATION.md."""
from itertools import combinations, product
from math import comb

from check_frame_height import rref


def carry(p):
    return [0] + [-(comb(p, i)//p) % p for i in range(1, p)]


def evaluate(coeff, a, p):
    return sum(c*pow(a, i, p) for i, c in enumerate(coeff)) % p


def check_matrices(p):
    """Evaluate actual high parts on all monomials and compare divided differences."""
    c = carry(p)
    values = [evaluate(c, a, p) for a in range(p)]
    derivative = [j*c[j] for j in range(1, p)]
    b = [[(-(values[a]-values[d])*pow(a-d, -1, p) if a != d
           else -evaluate(derivative, a, p)) % p for d in range(p)]
         for a in range(p)]
    for i in range(p):
        coeffs = [0]*i + c + [0]*(p-i)
        assert coeffs[p:] == [c[i-j] if j < i else 0 for j in range(p)]
        for a in range(p):
            high = sum(b[a][d]*pow(d, i, p) for d in range(p)) % p
            assert high == evaluate(coeffs[p:], a, p)
            assert (values[a]*pow(a, i, p)-a*high) % p == evaluate(coeffs[:p], a, p)
    assert len(rref(b, p)) == p-1
    if p == 7:
        assert [row[2] for row in b] == [0, 3, 0, 5, 0, 6, 0]
    # Monomial obstruction. Exhaust all input vectors for the two smallest primes.
    r = [[(c[i-j] if i > j else -c[j-i]) % p for j in range(p)] for i in range(p)]
    for i, row in enumerate(r):
        for j, entry in enumerate(row):
            if i != j:
                assert (i-j)*entry % p == (-1)**abs(i-j) % p
    if p <= 5:
        for v in product(range(p), repeat=p):
            if any(v):
                out = [sum(x*y for x, y in zip(row, v)) % p for row in r]
                assert 2*sum(map(bool, v)) + sum(map(bool, out)) >= p+1
    return b


def minimum_support(b):
    """Minimum Hamming weight of the graph code {(v, Bv)} by exhaustive minors."""
    p = len(b)
    for weight in range(1, p+1):
        for s in range(1, weight+1):
            for inputs in combinations(range(p), s):
                for zeros in combinations(range(p), p-(weight-s)):
                    if len(rref([[b[i][j] for j in inputs] for i in zeros], p)) < s:
                        return weight
    raise AssertionError("B has a nonzero kernel")


def check_support(b):
    p = len(b)
    distance = minimum_support(b)
    assert 2*distance >= p+1
    # Signed sums of shifts have norm at most the number of summands.
    for k in (1, 2, 3):
        for a in range(p):
            error = [[entry-sum((-1)**i for i in range(k) if (r+a+i) % p == j)
                      for j, entry in enumerate(row)] for r, row in enumerate(b)]
            rank = len(rref(error, p))
            assert (1+k*k)*(1+rank) >= distance
    return distance


def shift(v, z, p):
    """Coefficients of v(X+z) in increasing monomial order."""
    return [sum(v[i]*comb(i, j)*pow(z, i-j, p) for i in range(j, p)) % p
            for j in range(p)]


def check_commutator(p):
    c = carry(p)

    def commutator(a, b):
        return [[sum(a[i][k]*b[k][j]-b[i][k]*a[k][j] for k in range(p)) % p
                 for j in range(p)] for i in range(p)]

    a = [[c[i-j] if i >= j else 0 for j in range(p)] for i in range(p)]
    for z in range(p):
        d = shift(c, z, p)
        low = [[d[i-j] if i >= j else 0 for j in range(p)] for i in range(p)]
        high = [[d[p+i-j] if i < j else 0 for j in range(p)] for i in range(p)]
        assert not any(map(any, commutator(a, low)))
        mixed = commutator(a, high)
        assert len(rref(mixed, p)) == p-1


def matrix_carry(v, z, p):
    """Apply the matrix polynomial M_z(U) to v, returning the two E blocks."""
    c = carry(p)
    lo, hi = [0]*p, [0]*p
    for i in range(z):
        w = shift(v, -i, p)
        a = [sum(c[j-k]*w[k] for k in range(j)) % p for j in range(p)]
        b = [sum(c[k-j]*w[k] for k in range(j+1, p)) % p for j in range(p)]
        constant = shift([x+i*y for x, y in zip(a, b)], i, p)
        slope = shift(b, i, p)
        lo = [(x+y) % p for x, y in zip(lo, constant)]
        hi = [(x+y) % p for x, y in zip(hi, slope)]
    return lo, hi


def multiply(poly, terms, p):
    """Formal polynomials in X,Y. Exponents of X are never reduced modulo p."""
    out = {}
    for (a, b), c in poly.items():
        for (i, j), d in terms.items():
            key = a+i, b+j
            out[key] = (out.get(key, 0)+c*d) % p
    return {e: v for e, v in out.items() if v}


def check_translation(p):
    for z in (0, 1, p-1, p, p+1, 2*p+1):
        # Direct Witt translation via the second slot of the integer z.
        x = {(1, 0): 1, (0, 0): z}
        y = {(0, 1): 1, (0, 0): (z-z**p)//p}
        y.update({(i, 0): carry(p)[i]*z**(p-i) for i in range(1, p)})
        # Precompute M_z(U) on the basis.
        actions = [matrix_carry([int(i == j) for i in range(p)], z, p)
                   for j in range(p)]
        for j in range(p):
            basis = [int(i == j) for i in range(p)]
            for a, b in ((0, 1), (0, 3), (1, 2), (2, 1)):
                direct = {(0, 0): 1}
                for _ in range(j+p*a):
                    direct = multiply(direct, x, p)
                for _ in range(b):
                    direct = multiply(direct, y, p)

                # RHS of (1), represented in E blocks indexed by U,Y degrees.
                blocks = {(u, 0): [comb(a, u)*z**(a-u)*c % p
                                   for c in shift(basis, z, p)] for u in range(a+1)}
                for _ in range(b):
                    new = {}
                    for (u, t), v in blocks.items():
                        for h in (0, 1, 2):
                            key = (u+(h == 1), t+(h == 2))
                            entry = new.setdefault(key, [0]*p)
                            for i in range(p):
                                add = v[i] if h == 2 else sum(
                                    v[k]*actions[k][h][i] for k in range(p))
                                entry[i] = (entry[i]+add) % p
                    blocks = new
                assert all(u+t <= a+b for u, t in blocks)
                computed = {(p*u+i, t): c for (u, t), v in blocks.items()
                            for i, c in enumerate(v) if c}
                assert computed == direct


if __name__ == "__main__":
    minima = {}
    for prime in (3, 5, 7, 11, 13, 17, 23):
        matrix = check_matrices(prime)
        check_commutator(prime)
        if prime <= 11:
            check_translation(prime)
        if prime <= 7:
            minima[prime] = check_support(matrix)
    assert minima == {3: 3, 5: 4, 7: 4}
    print("Witt carry, integer translation, commutator and support bounds checked. Minima", minima)
