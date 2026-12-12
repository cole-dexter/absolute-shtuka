"""Finite slice, Wronskian and target tests for heights/CUBIC-WRONSKIAN.md."""
from collections import Counter
from math import comb, prod
from check_cubic_jets import comparison, marks, solve, splitting


C = (-1, 1, -6)


def mul(a, b, p):
    """Fixed precision, increasing powers of s."""
    out = [0]*len(a)
    for j, u in enumerate(a):
        if u:
            for k in range(len(a)-j):
                out[j+k] += u*b[k]
    return [v % p for v in out]


def powers(a, n, p):
    out = [[1]+[0]*(len(a)-1)]
    for _ in range(n):
        out.append(mul(out[-1], a, p))
    return out


def rank_profile(rows, p):
    """Record exactly which rows increase the rank over F_p."""
    basis = {}
    for i, row in enumerate(rows):
        for j in range(len(row)):
            v = row[j] % p
            if not v:
                continue
            if j not in basis:
                inv = pow(v, -1, p)
                basis[j] = [a*inv % p for a in row]
                yield i
                break
            row = [(a-v*b) % p for a, b in zip(row, basis[j])]


def arc(p, i, x, w, precision):
    """Vary U_i by +(s,0), holding the other of U_1,U_2 equal to Witt one."""
    assert 3 < precision <= p and w and (C[i]*x**3+C[1-i]+C[2]*w**3) % p == 0
    # Solve w(s)^3 = R(s) via 3 R w' = R' w.
    R = [-(C[i]*comb(3, k)*x**(3-k)+(k == 0)*C[1-i])*pow(C[2], -1, p) % p
         for k in range(4)]
    W = [w]
    for k in range(1, precision):
        W.append(sum((4*j-3*k)*R[j]*W[k-j] for j in range(1, min(3, k)+1))
                 * pow(3*k*R[0], -1, p) % p)
    assert mul(mul(W, W, p), W, p) == R+[0]*(precision-4)

    # Translate the two section polynomials, remembering the Witt carry.
    r = (p-1)//3
    V = []
    for j, form in enumerate(splitting(C, p)[:2]):
        values = [0]*precision
        for l, a in enumerate(form):
            front = -pow(C[j], 2*r, p)*pow(3, -1, p)*a*C[0]**l*C[1]**(r-l)
            n = 3*(l if i == 0 else r-l)+int(i == j)
            for k in range(min(n+1, precision)):
                values[k] += front*comb(n, k)*pow(x, n-k, p)
        V.append(values)
    # D(s) = D(0) + delta(s). All p-th powers are constant to this precision.
    factor = (2*i-1)*pow(3*C[2]*w*w, -1, p)
    delta = [0]
    for k in range(1, precision):
        carry = -(comb(p, k)//p)*pow(x, p-k, p)
        delta.append(factor*(carry-V[i][k]+x*V[1-i][k]) % p)
    return W, delta


def wronskian(p, i, x, w, precision, M, d, f):
    """Return rows of coefficients of s^k D^j in f over the additive arc."""
    W, delta = arc(p, i, x, w, precision)
    X = powers([x, 1]+[0]*(precision-2), d, p)
    Z = powers(W, 2, p)
    by_degree = [[0]*precision for _ in range(M+1)]
    for (a, j, b), coeff in f.items():
        t = mul(X[b if i else d-b-j], Z[j], p)
        by_degree[a] = [(v+coeff*u) % p for v, u in zip(by_degree[a], t)]
    out = [[0]*(M+1) for _ in range(precision)]
    for a, group in enumerate(by_degree):
        series = group
        for j in range(a, -1, -1):
            for row, v in zip(out, series):
                row[j] = (row[j]+comb(a, j)*v) % p
            if j:
                series = mul(series, delta, p)
    return out


def coprime(a, b, p):
    """Rule out common roots even after extending the residue field."""
    def trim(f):
        while f and not f[-1]:
            f.pop()
        return f

    a, b = trim(a[:]), trim(b[:])
    while b:
        while len(a) >= len(b):
            c = a[-1]*pow(b[-1], -1, p)
            for i in range(-len(b), 0):
                a[i] = (a[i]-c*b[i]) % p
            trim(a)
        a, b = b, a
    return len(a) == 1


def check(p, M):
    h = (p-1)//2
    d = h//(M+1)+1
    assert h > M*d+M-1 and 7*M+4 < p
    # A column represents D^a u₃^j u₂^b u₁^(d-b-j) in the cubic ring.
    cols = [(a, j, b) for a in range(M+1) for j in range(3) for b in range(d-j+1)]
    assert len(cols) == 3*d*(M+1)
    roots = [z for z in range(1, p) if (C[0]+C[2]*z**3) % p == 0]
    assert len(roots) == 3
    rows = []
    for w in roots:
        W, delta = arc(p, 1, 0, w, h)
        basis = {(a, j): mul(Da, Wj, p) for a, Da in enumerate(powers(delta, M, p))
                 for j, Wj in enumerate(powers(W, 2, p))}
        for k in range(h):
            rows.append([basis[a, j][k-b] if b <= k else 0 for a, j, b in cols])
    # All columns below displacement degree M are independent. This tests
    # the necessity of full degree for every nonzero solution at these primes.
    pivots = set(rank_profile(zip(*rows), p))
    assert set(range(3*d*M)) <= pivots
    extra = []
    if p == 139:
        # Use the same three target conditions as in check_cubic_jets.py.
        for n, c, mark in marks():
            if n not in (3, 6, 21):
                continue
            assert c == C and prod(mark) % p
            x, y, w = [v % p for v in mark]
            D = comparison(c, mark, p)
            extra.append([pow(x, d-b-j, p)*pow(y, b, p)*pow(w, j, p)*pow(D, a, p) % p
                          for a, j, b in cols]+[1])
        assert len(extra) == 3 and len(pivots) == 206
        assert len(list(rank_profile(rows+[r[:-1] for r in extra], p))) == 209
    else:
        free = next(j for j in range(len(cols)) if j not in pivots)
        extra.append([int(i == free) for i in range(len(cols))]+[1])
    coeffs = solve([r+[0] for r in rows]+extra, p)
    f = {col: v for col, v in zip(cols, coeffs) if v}

    # Up to order < p, the Witt arc gives the horizontal derivative, up to
    # a unit change of parameter. Translating D by delta is unit triangular.
    # Orders in an adapted basis are distinct and < p, hence the Vandermonde
    # leading term is nonzero and the Wronskian order is their sum less 0+...+M.
    branch = []
    for w in roots:
        matrix = wronskian(p, 1, 0, w, h+7*M+4, M, d, f)
        orders = list(rank_profile(matrix, p))
        assert len(orders) == M+1 and all(row[0] == 0 for row in matrix[:h])
        branch.append(sum(orders)-M*(M+1)//2)
        assert branch[-1] >= h-M
    spare = 3*d*(M+1)-sum(branch)
    assert 0 <= spare <= 6*M+3

    # In the chart with second coordinate one, test all open F_p-points.
    targets = nonzero = 0
    successes = Counter()
    full = set()
    for x in range(1, p):
        for w in range(1, p):
            if (C[0]*x**3+C[1]+C[2]*w**3) % p:
                continue
            targets += 1
            matrix = wronskian(p, 0, x, w, max(M+1, 4), M, d, f)
            if len(list(rank_profile(matrix[:M+1], p))) == M+1:
                nonzero += 1
            else:
                matrix = wronskian(p, 0, x, w, 7*M+4, M, d, f)
                orders = list(rank_profile(matrix, p))
                assert len(orders) == M+1
                spare -= sum(orders)-M*(M+1)//2
                assert spare >= 0
            # At each rational base point these examples need only orders
            # 0 and 1, even for algebraic D. Count rational D separately.
            assert coprime(matrix[0], matrix[1], p)
            for D in range(p):
                v = [pow(D, j, p) for j in range(M+1)]
                k = next(k for k, row in enumerate(matrix)
                         if sum(a*b for a, b in zip(row, v)) % p)
                successes[k] += 1
            # A single nonzero leading coefficient witnesses full generic
            # degree of the extracted polynomial, since w is a unit here.
            full.update(k for k in (0, 1) if matrix[k][M])
    assert nonzero and max(successes) <= 7*M+3 and full == set(successes) == {0, 1}
    if p == 139:
        assert h > M*(d+2*max(successes))+M-1
        assert branch == [65]*3 and nonzero == targets == 108 and successes[1] == 98
    print(f"p={p}, M={M}, d={d}: slice rank {len(pivots)} of {len(cols)} columns, "
          f"Wronskian orders {branch}, nonzero at {nonzero}/{targets} open base points, "
          f"{successes[0]} direct and {successes[1]} first-derivative targets over F_{p}.")


if __name__ == '__main__':
    for pair in [(37, 2), (139, 4), (181, 6)]:
        check(*pair)
