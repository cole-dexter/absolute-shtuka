"""Checks of the explicit formulas for contact windows and shared-label networks."""
from itertools import permutations, product
from math import exp, fsum, log, log1p, isclose

from check_benchmarks import valuation


def soft(values, width):
    a = max(values)
    return a+width*log(fsum(exp((v-a)/width) for v in values))


def score(weights, u, w):
    return soft([soft(row, u) for row in weights], w)


def test_windows():
    # The 181-part is exact. No assumption on any other prime is needed.
    for n in (21, 22, 27, 40):
        for labels in (list(range(n+1)), [0]*n+list(range(1, n))+[n]*n):
            m = len(labels)
            count = sum(abs(x-y) == 21 for x in labels for y in labels)
            if m == n+1:
                assert count == 2*(m-21)
            if n == 21 and m == 3*n-1:
                assert count == 2*n*n
            expected = count*log(181)/(m*m)
            for u, w in [(1, 1.5), (1, 3), (2, 2)]:
                for rate in (1/n**2, 1e-4, .25, 10):
                    # Each row has k positions that cost log 181.
                    rows = [sum(abs(x-y) == 21 for y in labels) for x in labels]
                    inner = [u*log1p((exp(-rate*log(181)/u)-1)*k/m) for k in rows]
                    gap = w*log(m)-soft(inner, w)
                    assert exp(-rate*log(181)/u)*rate*expected-1e-13 <= gap
                    assert gap <= rate*expected+1e-13
                    direct = score([[-rate*log(181) if abs(x-y) == 21 else 0
                                     for x in labels] for y in labels], u, w)
                    assert isclose(gap, (u+w)*log(m)-direct, abs_tol=1e-13)
    # Evaluate all windows of a synthetic family and invert the triangular sum.
    E = [0, 0, 19, 0, 7, 0, 0, 0, 600, 0]
    T = [sum(E[abs(i-j)] for i in range(m) for j in range(i))
         for m in range(len(E)+1)]
    assert [T[j+1]-2*T[j]+T[j-1] for j in range(1, len(E))] == E[1:]


def test_product():
    entries = [[1, 12, 8], [5, 1, 9], [7, 49, 1]]
    for lam in (.001, .25, 1, 8):
        u, w = 1, 1.5
        H = (u+w)*log(3)
        total = 0
        for p in (2, 3, 5, 7, None):
            loc = (lambda a: -valuation(a, p)*log(p)) if p else log
            v = [[lam*loc(x) for x in row] for row in entries]
            delta = 0 if p else lam/2
            value = score(v, u+delta, w+delta)
            lower = H+2*delta*log(3)+fsum(sum(row) for row in v)/9
            assert value >= lower-1e-12
            total += value-H
        assert total >= lam*log(3)-1e-12


def test_symmetry():
    # A word of triples with nonuniform counts. A single permutation acts on
    # every occurrence of an index, and on both sites where that index appears.
    word = [(0, 0, 0), (1, 0, 1), (1, 0, 2), (0, 0, 0), (0, 1, 1)]
    weights = ([3, 2, -5, 1], [2, 0, 0, 3, 4, 8], [19, -3, 0, 1, 4, -2])
    scores = []
    for a, b, c in product(permutations(range(2)), permutations(range(2)), permutations(range(3))):
        scores.append(sum(weights[0][a[i]*2+b[j]]+weights[1][b[j]*3+c[k]]+
                          weights[2][c[k]*2+a[i]] for i, j, k in word))
    expected = len(word)*sum(sum(row)/len(row) for row in weights)
    assert isclose(fsum(scores)/len(scores), expected) and max(scores) >= expected


if __name__ == "__main__":
    test_windows()
    test_product()
    test_symmetry()
    print("Window derivatives, sparse weights, product bounds and transitive averaging checked.")
