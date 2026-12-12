"""Exact tests for the simplified mask budget, not the full tensor assembly."""
from fractions import Fraction
from itertools import product


def probes(i):
    h = 16 * 2**i
    u, v, w = 2**h, 3**h, 5**h
    # Height ≤ 3h and saving ≥ h since 2 < exp(1) < 3.
    assert max(u, v, w) <= 2**(3*h) and u*v*w >= min(u, v, w)*3**h
    return u, v, w


def blocks(i, R, masks):
    """Sparse columns indexed by (x, output mask, probe row), with d=b=1."""
    return [[{(x, masks[y], a): s*r for x, r in enumerate(row) if r}
             for y, row in enumerate(R)] for a, s in enumerate(probes(i))]


def differences(block):
    # The three probes have disjoint supports.
    return [v | {x: -z for x, z in w.items()}
            for other in block[1:] for v, w in zip(block[0], other)]


def pivots(columns):
    """Pivot rows and signed minor in pivot order, using rational arithmetic."""
    basis, minor = {}, 1
    for column in columns:
        col = column.copy()
        while col:
            j = min(col)
            a = col[j]
            if j not in basis:
                minor *= a
                basis[j] = {k: Fraction(v, a) for k, v in col.items()}
                break
            for k, v in basis[j].items():
                col[k] = col.get(k, 0) - a*v
                if not col[k]:
                    del col[k]
    return tuple(basis), minor


def partitions(n, masks=()):
    if len(masks) == n:
        yield masks
    else:
        for m in range(max(masks, default=-1)+2):
            yield from partitions(n, masks+(m,))


def cyclic(P):
    R = [[[int(y == (x+i) % P) for x in range(P)] for y in range(P)] for i in range(P)]
    # With all y visible, (x,y) identifies the label. The decoder divides
    # by its probe entry and must return the same permutation for every block.
    for p in (7, 11, 101):
        K = {(x, y, a): pow(s, -1, p) for x, y in product(range(P), repeat=2)
             for a, s in enumerate(probes((y-x) % P))}
        for i, matrix in enumerate(R):
            for block in blocks(i, matrix, range(P)):
                for row, column in zip(matrix, block):
                    decoded = [0]*P
                    for key, v in column.items():
                        decoded[key[0]] += K[key]*v
                    assert [v % p for v in decoded] == row

    count = 0
    for masks in partitions(P):
        data = [blocks(i, matrix, masks) for i, matrix in enumerate(R)]
        span = [col for block in data for col in differences(block)]
        rank = len(pivots(span)[0])
        singles = sum(masks.count(y) == 1 for y in set(masks))
        # Each singleton mask contributes a plane at every x. Merging
        # two distinct planes fills the three-dimensional probe space.
        assert rank == P*(3*len(set(masks)) - singles)
        for block in data:
            assert len(pivots(span+block[0])[0]) - rank == singles
        count += 1
    print(f"{P} cyclic labels, {count} mask partitions. Target rank equals singleton count.")


def mixed():
    # Two invertible rational transports with every entry nonzero.
    a = Fraction(1, 2)
    data = [blocks(i, ((a, b), (a, -b)), (0, 1)) for i, b in enumerate((a, -a))]
    span = [col for block in data for col in differences(block)]
    assert len(pivots(span)[0]) == 8
    for block in data:
        rows, minor = pivots(span+block[0])
        assert len(rows) == 10 and minor
        for choices in product(range(3), repeat=2):
            target = [block[c][j] for j, c in enumerate(choices)]
            assert pivots(span+target) == (rows, minor)
    print("Each nonzero 10-row minor stays fixed under all nine choices of target columns.")


if __name__ == "__main__":
    cyclic(4)
    mixed()
