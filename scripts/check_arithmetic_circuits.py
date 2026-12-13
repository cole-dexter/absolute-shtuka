"""Verify on the entire rational tangent space of each generated gate graph."""
from fractions import Fraction as Q
from random import Random


def combine(*terms):
    row = {}
    for a, v in terms:
        row[a] = row.get(a, 0) + v
    return {a: v for a, v in row.items() if v}


def reduce_row(row, pivots):
    row = row.copy()
    while row and (a := max(row)) in pivots:
        m = row[a]
        for x, v in pivots[a].items():
            row[x] = row.get(x, 0) - m*v
            if not row[x]:
                del row[x]
    return row


class Graph:
    def __init__(self):
        self.gates = set()
        self.S = set()
        for x, y in ((1, -1), (-1, 2), (1, 2), (1, 1)):
            self.star(x, y)

    def star(self, x, y):
        z = x*(1-y)
        self.gates.add((x, y, z))
        self.S.update((x, y, z))
        return z

    def times(self, x, y):
        return self.star(x, self.star(1, y))

    def inc(self, x):
        return self.star(1, self.times(-1, x))

    def add(self, x, y, shift=True):
        z = x+y
        self.S.add(z)
        if z == 0 and shift:
            # Force the identity for shifted inputs and the shifted result.
            self.inc(z)
            assert self.add(self.inc(x), y) == 1
        else:
            left = self.times(self.inc(self.times(x, z)), self.inc(self.times(y, z)))
            right = self.inc(self.times(self.times(z, z), self.inc(self.times(x, y))))
            assert left == right
        return z

    def pivots(self, full=False):
        P = {}
        triples = self.gates if not full else {
            (x, y, x*(1-y)) for x in self.S for y in self.S if x*(1-y) in self.S
        }
        for x, y, z in sorted(triples):
            row = reduce_row(combine((x, 1-y), (y, -x), (z, -1)), P)
            if row:
                a = max(row)
                P[a] = {k: Q(v)/row[a] for k, v in row.items()}
        return P


def digits(x, b, k):
    assert abs(x) < b**k
    return [abs(x)//(b**i) % b for i in range(k)]


def sign(x):
    return 1 if x >= 0 else -1


def test_carry(x, y, b, k, mul):
    z = x*y if mul else x+y
    A = Graph()
    dx, dy, dz = (digits(t, b, 2*k) for t in (x, y, z))
    co = [0]*(2*k)
    for i in range(k):
        if mul:
            for j in range(k):
                t = A.times(A.times(dx[i], dy[j]), sign(x)*sign(y))
                co[i+j] = A.add(co[i+j], t)
        else:
            co[i] = A.add(A.times(sign(x), dx[i]), A.times(sign(y), dy[i]))
    q = 0
    for i in range(2*k):
        co[i] = A.add(co[i], A.times(-sign(z), dz[i]))
        m = A.add(co[i], q)
        assert m % b == 0
        q = m//b
        assert A.times(b, q) == m
    assert q == 0
    P = A.pivots()
    # Check the projected equation directly by row span, allowing *all*
    # solutions, even if we only impose the required gates.
    terms = []
    for d, t in ((dx, sign(x)*(y if mul else 1)),
                 (dy, sign(y)*(x if mul else 1)), (dz, -sign(z))):
        terms += [(a, t*b**j) for j, a in enumerate(d)]
    fixed = reduce_row(combine(*terms), P)
    slope = sum(i*co[i]*b**(i-1) for i in range(1, 2*k))
    assert not reduce_row(combine(*terms, (b, slope)), P)
    if fixed:
        assert slope != 0
    return int(bool(fixed)), len(A.gates), len(A.S)-len(P)


def main():
    for x in range(-14, 15):
        for y in range(-14, 15):
            g = Graph()
            z = g.add(x, y)
            assert not reduce_row(combine((x, 1), (y, 1), (z, -1)), g.pivots())
    g = Graph()
    g.add(-13, 13, shift=False)
    assert reduce_row(combine((-13, 1), (13, 1), (0, -1)), g.pivots())
    for a in (7, 127, 1009):
        # Extra integers can remove a spurious direction without altering the input.
        h = Graph()
        h.S.add(a)
        assert reduce_row({a: 1}, h.pivots(full=True))
        for v in range(2, a+1):
            h.inc(v-1)
        assert not reduce_row({a: 1}, h.pivots())
    rng = Random(4016)
    total = frozen = nonzero = gates = 0
    for b in (3, 13, 101, 10007):
        for k in (2, 4):
            for mul in (False, True):
                for _ in range(8):
                    x, y = (rng.randrange(1-b**k, b**k) for _ in range(2))
                    lost, size, dim = test_carry(x, y, b, k, mul)
                    total += 1
                    nonzero += dim > 0
                    gates += size
                    frozen += lost
    assert frozen and nonzero
    print(f"One binary operation: 841 additions, {gates} gates across {total} carry"
          f" systems ({nonzero} with free directions, {frozen} fail for frozen base).")


if __name__ == "__main__":
    main()
