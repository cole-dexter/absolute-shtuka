"""Exact integer trilinear blocks, left/right kernels, log rows and singular cases."""
from fractions import Fraction as Q
from itertools import product
from math import prod


def kernel(rows, p=None):
    """Right kernel over Q or F_p, computed without reading any polynomial."""
    def red(q):
        return q % p if p else Q(q)
    rows = [list(map(red, row)) for row in rows]
    pivots = {}
    for v in rows:
        for i in sorted(pivots):
            if v[i]:
                v = [red(a-v[i]*b) for a, b in zip(v, pivots[i])]
        if not any(v):
            continue
        i = next(i for i, x in enumerate(v) if x)
        c = pow(v[i], -1, p) if p else 1/v[i]
        pivots[i] = [red(x*c) for x in v]
    out = []
    for j in range(len(rows[0])):
        if j not in pivots:
            v = [int(k == j) for k in range(len(rows[0]))]
            for i in sorted(pivots, reverse=True):
                v[i] = red(-sum(a*b for a, b in zip(v, pivots[i])))
            assert all(not red(sum(a*b for a, b in zip(v, w))) for w in rows)
            out.append(v)
    return out


def block(f):
    """Return a ternary array as a list of signed incidences, and its size."""
    terms, ends = [], []
    index = 0
    for mon, coeff in f.items():
        labels = [i for i, e in enumerate(mon, 1) for _ in range(e)] or [0]
        for _ in range(abs(coeff)):
            u = 0
            for label in labels:
                index += 1
                terms.extend([(0, index-1, index, 1), (label, index-1, u, -1)])
                u = index
            ends.append((u, 1 if coeff > 0 else -1))
    terms.extend((0, index, i, sign) for i, sign in ends)
    assert len({(i, j) for _, i, j, _ in terms}) == len(terms)
    return index+1, terms


def test_block(f, x, p):
    X = (1, *x)
    dimension, terms = block(f)
    matrix = [[0]*dimension for _ in range(dimension)]
    for a, i, j, v in terms:
        matrix[i][j] = X[a]*v
    left = kernel(list(zip(*matrix)), p)
    right = kernel(matrix, p)
    def red(y):
        return y % p if p else Q(y)
    values = [(mon, c*prod(u**e for u, e in zip(x, mon))) for mon, c in f.items()]
    active = red(sum(y for _, y in values)) == 0
    assert len(left) == len(right) == int(active)
    if not active:
        return None
    def scale(v, k):
        a = pow(v[k], -1, p) if p else Q(1, v[k])
        return [red(t*a) for t in v]
    b, c = scale(left[0], -1), scale(right[0], 0)
    log_row = [sum(v*X[a]*b[i]*c[j] for h, i, j, v in terms if h == a)
               for a in range(len(X))]
    assert red(sum(log_row)) == 0
    g = [red(sum(mon[a]*y for mon, y in values)) for a in range(len(x))]
    assert list(map(red, log_row[1:])) == g
    return g


def check():
    forms = [
        {(1,0,0): 1, (0,1,0): 1, (0,0,0): -1},
        {(1,1,0): 1, (0,0,1): -1},
        {(2,0,0): 1, (1,1,0): -2, (0,2,0): 1},
        {(3,0,0): 1, (0,2,0): -1, (0,0,0): -2},
        {(1,1,0): 4, (0,0,2): -1},
        {(1,0,0): 1, (0,1,0): 1, (0,0,1): 1, (0,0,0): -1},
    ]
    active = singular = multiple = 0
    for p in (None, 2, 3, 5, 7):
        samples = product(range(1, p), repeat=3) if p else (
            (Q(3,128), Q(125,128), Q(375,16384)), (Q(1,2), Q(1,2), Q(1,4)),
            (25, 36, -60), (5, 12, 7), (3, 5, 1))
        for x in samples:
            rows = [test_block(f, x, p) for f in forms]
            rows = [v for v in rows if v is not None]
            active += len(rows)
            singular += sum(not any(v) for v in rows)
            if len(rows) > 1:
                multiple += len(kernel(rows, p)) <= 1
    assert active and singular and multiple
    print(f"Pencil tensors over Q and four finite fields: {active} active blocks, "
          f"{singular} singular rows and {multiple} inputs with independent normals.")


if __name__ == "__main__":
    check()
