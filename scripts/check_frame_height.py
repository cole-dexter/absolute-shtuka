"""Exact tests for research/heights/FRAME-HEIGHT.md, using only integers."""
from itertools import combinations
from math import comb, gcd, lcm


def determinant(rows):
    """Bareiss elimination over Z."""
    a = [list(row) for row in rows]
    sign = prev = 1
    for i in range(len(a)-1):
        if not a[i][i]:
            k = next((j for j in range(i+1, len(a)) if a[j][i]), None)
            if k is None:
                return 0
            a[k], a[i] = a[i], a[k]
            sign = -sign
        for j in range(i+1, len(a)):
            for k in range(i+1, len(a)):
                num = a[j][k]*a[i][i] - a[j][i]*a[i][k]
                assert num % prev == 0
                a[j][k] = num//prev
        prev = a[i][i]
    return sign*a[-1][-1] if a else 1


def covol2(rows):
    return determinant([[sum(a*b for a, b in zip(x, y)) for x in rows] for y in rows])


def rref(rows, p):
    a = [list(row) for row in rows]
    r = 0
    for j in range(len(a[0])):
        i = next((i for i in range(r, len(a)) if a[i][j] % p), None)
        if i is None:
            continue
        a[i], a[r] = a[r], a[i]
        inv = pow(a[r][j], -1, p)
        a[r] = [x*inv % p for x in a[r]]
        for i in range(len(a)):
            if i != r:
                a[i] = [(x-a[i][j]*y) % p for x, y in zip(a[i], a[r])]
        r += 1
    return a[:r]


def check_frame(p, m):
    """Use the analogue with ambient weight mp and jet weight p, 1 < m < p."""
    terms = [(t-p*b, b) for t in range(m*p+1) for b in range(t//p+1)]
    pos = {e: i for i, e in enumerate(terms)}
    n = len(terms)
    assert n == (m+1)*(m*p+2)//2

    def translate(z):
        # Columns are coefficients of translated monomials.
        x, y = z % p, (z-z**p)//p % p
        second = {(0, 0): y, (0, 1): 1}
        for k in range(1, p):
            second[k, 0] = -(comb(p, k)//p)*x**(p-k) % p
        a = [[0]*n for _ in terms]
        for col, (i, j) in enumerate(terms):
            poly = {(k, 0): comb(i, k)*x**(i-k) % p for k in range(i+1)}
            for _ in range(j):
                new = {}
                for (u, v), c in poly.items():
                    for (s, t), d in second.items():
                        key = u+s, v+t
                        new[key] = (new.get(key, 0)+c*d) % p
                poly = new
            for e, c in poly.items():
                a[pos[e]][col] = c
        return a

    # Construct a primal Jordan basis by repeated forward differences of
    # (X^p-X)^k Y^(m-k). We verify both the chain lengths and invertibility.
    shift = translate(1)
    basis, previous = [], []
    for k in range(m+1):
        v = [0]*n
        for i in range(k+1):
            v[pos[p*i+k-i, m-k]] = (-1)**(k-i)*comb(k, i) % p
        for j in range(p*(m-k), -1, -1):
            basis.append(v)
            previous.append(len(basis) if j else None)
            v = [(sum(a*b for a, b in zip(row, v))-c) % p
                 for row, c in zip(shift, v)]
        assert not any(v)
    assert len(rref(basis, p)) == n

    # Coordinates of dual monomials on this basis. The pivot minor of the
    # reduced origin rows is 1, giving a primitive integral lift.
    coeff = list(zip(*basis))
    jet = [i for i, (a, b) in enumerate(terms) if a+p*b <= p]
    origin = rref([coeff[i] for i in jet], p)
    b = len(origin)
    assert b == p+2
    volume = covol2(origin)
    assert volume > 0
    lifted = origin
    # Drop a link in the longest Jordan chain. The rank-one discrepancy
    # at one step costs at most z directions after z steps.
    cut = p*m//2
    damaged = previous[:]
    assert damaged[cut] is not None
    damaged[cut] = None
    approximate = origin
    full = [[int(i == j) for j in range(n)] for i in range(n)]
    broken = full

    def step(rows, links):
        return [[x + (row[j] if j is not None else 0)
                 for x, j in zip(row, links)] for row in rows]

    for z in range(p*p+2):
        if z in (0, 1, p-1, p, p+1, p*p, p*p+1):
            shifted = translate(z)
            direct = [[sum(a*b for a, b in zip(shifted[i], v)) % p
                       for v in basis] for i in jet]
            assert rref(direct, p) == rref(lifted, p)
            assert 0 < covol2(lifted) <= volume * 4**(z*b)
        if z <= b:
            diff = [[x-y for x, y in zip(u, v)] for u, v in zip(full, broken)]
            error = len(rref(diff, p))
            assert error <= z and (z != 1 or error == 1)
            overlap = 2*b-len(rref(lifted + approximate, p))
            assert overlap >= b-error
            full = step(full, previous)
            broken = step(broken, damaged)
            approximate = step(approximate, damaged)
        # Dual translation by the integral lift, without modular reduction.
        lifted = step(lifted, previous)


def check_index():
    """A mod-5 target survives despite a zero rational rank increase."""
    p = 5
    planes = [(1, 0), (0, 1), (1, 1)]
    triples = [(2, 3, 7), (7, 8, 12), (12, 13, 17)]
    # The three probes are a e1, b e2, c e3. Their residues allow one
    # constant decoder at all three labels.
    source, volume, drops = [], 1, []
    for w, (a, b, c) in zip(planes, triples):
        assert [v*i % p for v, i in zip((a, b, c), (3, 2, 3))] == [1, 1, 1]
        source.extend([[x*y for x in w for y in row]
                       for row in ((a, -b, 0), (a, 0, -c))])
        target = [x*y for x in w for y in (a, 0, 0)]
        rank = len(source)
        raw = covol2(source)
        assert 0 < raw <= volume * covol2(source[-2:])
        volume = raw
        residue_rank = len(rref(source, p))
        assert len(rref(source+[target], p)) == residue_rank + 1
        loss = rank-residue_rank
        index = gcd(*(determinant([[row[i] for i in cols] for row in source])
                      for cols in combinations(range(6), rank)))
        assert index % (p**loss) == 0 and raw % index**2 == 0
        saturated = raw//index**2
        added = covol2(source + [target])
        t = int(added > 0)
        assert t+loss >= 1
        if t:
            # Squared projected target norm is added/raw.
            assert lcm(a, b, c)**2 * raw <= saturated * added
            assert added <= raw * min(a, b, c)**2 * sum(x*x for x in w)
        drops.append((t, loss))
    assert drops == [(1, 0), (1, 0), (0, 2)]


if __name__ == "__main__":
    for prime, degree in ((3, 2), (5, 2), (5, 3), (7, 3)):
        check_frame(prime, degree)
    check_index()
    print("Witt translation, Jordan frames, lifted jet volumes and rank loss checked.")
