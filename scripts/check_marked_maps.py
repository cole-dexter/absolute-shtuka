"""Find the only possible isogeny degree and test the marked map exactly over Q."""
from fractions import Fraction as Q
from math import gcd, lcm

from check_benchmarks import P, valuation
from check_intrinsic_tensor import quotient, times
from check_orbit_box import orbit, recover

# Univariate polynomials, ascending coefficients.
def trim(p):
    p = list(map(Q, p))
    while len(p) > 1 and not p[-1]:
        p.pop()
    return p


def add(p, q):
    return trim([(p[i] if i < len(p) else 0)+(q[i] if i < len(q) else 0)
                 for i in range(max(len(p), len(q)))])


def scale(p, c):
    return trim([a*c for a in p])


def mul(*factors):
    p = [Q(1)]
    for q in factors:
        out = [Q(0)]*(len(p)+len(q)-1)
        for i, a in enumerate(p):
            for j, b in enumerate(q):
                out[i+j] += a*b
        p = trim(out)
    return p


def diff(p):
    return trim([i*x for i, x in enumerate(p)][1:] or [0])


def evaluate(p, t):
    r = Q(0)
    for x in reversed(p):
        r = r*t+x
    return r


def divide(p, q):
    r = trim(p)
    d = [Q(0)]*max(1, len(r)-len(q)+1)
    while r != [0] and len(r) >= len(q):
        j = len(r)-len(q)
        d[j] = r[-1]/q[-1]
        r = add(r, scale([0]*j+q, -d[j]))
    return trim(d), r


def solve(mat, rhs):
    # Any solution suffices. Choose zero for free variables.
    A = [list(map(Q, row))+[Q(b)] for row, b in zip(mat, rhs)]
    n = len(mat[0])
    pivots = []
    for k in range(n):
        i = len(pivots)
        j = next((j for j in range(i, len(A)) if A[j][k]), None)
        if j is None:
            continue
        A[i], A[j] = A[j], A[i]
        A[i] = [x/A[i][k] for x in A[i]]
        for j, row in enumerate(A):
            if j != i and row[k]:
                A[j] = [a-row[k]*b for a, b in zip(row, A[i])]
        pivots.append(k)
    if any(row[-1] for row in A[len(pivots):]):
        return None
    sol = [Q(0)]*n
    for k, row in zip(pivots, A):
        sol[k] = row[-1]
    return sol


def model(a, b, mark):
    pts = orbit(a, b, mark, 4)
    x, y = pts[1]
    L = pts[2][0]-x
    r, s = (pts[3][0]-x)/L, (pts[4][0]-x)/(pts[3][0]-x)
    A, B = recover(r, s)
    return ([Q(1), 2*A/B, (A/B)**2-4/B, 4/B], A, B, L, y)


def copy_orbit(curve, k):
    _, A, B, _, _ = curve
    xs = [None, Q(0), Q(1)]
    while len(xs) <= k:
        x = xs[-1]
        xs.append(A/x+B/x**2-xs[-2])
    return xs


def duplication(curve):
    F = curve[0]
    a, b = F[3], F[2]
    u = add(mul(diff(F), diff(F)), scale(mul([b, 2*a], F), -4))
    v = scale(F, 4*a)
    # Make integral forms of degree 4. v has a zero leading coefficient.
    den = lcm(*(x.denominator for x in u+v))
    u, v = [[int(x*den) for x in p] for p in [u, v]]
    content = gcd(*(u+v))
    u, v = [[x//content for x in p] for p in [u, v]]
    columns = [[0]*i+p+[0]*(8-i-len(p)) for p in (u, v) for i in range(4)]
    mat = list(zip(*columns))
    dual = [solve(mat, [int(i == j) for i in range(8)]) for j in (0, 7)]
    D = lcm(*(x.denominator for row in dual for x in row))
    dual = [[int(x*D) for x in row] for row in dual]
    for j, row in zip((0, 7), dual):
        assert [sum(a*x for a, x in zip(c, row)) for c in mat] == [
            D*int(i == j) for i in range(8)]
    bound = max(sum(map(abs, f)) for f in (u, v, *dual))
    return u, v, bound


def possible_degree(source, target):
    # Exact integer tests of the height intervals. It suffices to find the
    # first d with U_s^d >= L_t, then test d and d+1 against the other end.
    a, b = duplication(source), duplication(target)
    x, y = Q(0), Q(0)
    for j in range(9):  # Regression guard. The proof has no fixed cutoff.
        L, U = [(Q(max(abs(t.numerator), t.denominator)**3, data[2]),
                 max(abs(t.numerator), t.denominator)**3*data[2]) for t, data in ((x, a), (y, b))]
        if L[0] > 1:
            d = 1
            while L[1]**d < U[0]:
                d += 1
            if L[0]**d > U[1]:
                return None, j
            if L[0]**(d+1) > U[1]:
                return d, j
        x, y = (evaluate(u, t)/evaluate(v, t) for t, (u, v, _) in ((x, a), (y, b)))
    raise AssertionError("height interval guard exhausted")


def interpolate(source, target, d):
    x, y = (copy_orbit(C, 2*d)[2:] for C in (source, target))
    mat = [[t**i for i in range(1, d+1)]+[-z*t**i for i in range(1, d)]
           for t, z in zip(x, y)]
    sol = solve(mat, y)
    if sol is None:
        return None
    u, v = [Q(0)]+sol[:d], [Q(1)]+sol[d:]
    a, b = trim(u), trim(v)
    while b != [0]:
        a, b = b, divide(a, b)[1]
    u, v = [scale(divide(f, a)[0], a[0]) for f in (u, v)]
    if len(u) != len(v)+1 or len(u) < 2 or not u[1]:
        return None
    assert u[0] == 0 and v[0] == 1
    dU = add(mul(diff(u), v), scale(mul(u, diff(v)), -1))
    lhs = mul(dU, dU, source[0])
    rhs = [Q(0)]
    for i, c in enumerate(target[0]):
        rhs = add(rhs, scale(mul(*([u]*i+[v]*(4-i))), c*u[1]**2))
    if lhs != rhs:
        return None
    assert all(evaluate(v, t) and evaluate(u, t) == z*evaluate(v, t) for t, z in zip(x, y))
    return u, v


def compare(source, target, expected, scale_nu):
    d, j = possible_degree(source, target)
    assert d == expected
    u, v = interpolate(source, target, d)
    assert len(u) == d+1 and len(v) == d
    # c for dX/W versus ordinary dx/(2y)
    assert u[1] == scale_nu*target[4]*source[3]/(source[4]*target[3])
    xs, ys = (copy_orbit(C, 2*d+4) for C in (source, target))
    for x, y in zip(xs[1:], ys[1:]):
        assert evaluate(u, x)/evaluate(v, x) == y
    print(f"Degree {d} isolated after {j} doublings, pullback multiplier {scale_nu}.")


def check_transfer():
    # First ranks for the two maps in the 181 example, using direct chords.
    for p, expected in [(163, 1), (181, 2)]:
        for b, mark, n in [(576, P, 63), (-15552, quotient(P), 21)]:
            points = orbit(0, b, mark, n)
            assert all(t[0].denominator % p for t in points[1:-1])
            assert valuation(points[n][0].denominator, p) == 2*expected


if __name__ == "__main__":
    source = model(0, 576, P)
    target = model(0, -15552, quotient(P))
    double = model(0, 576, times(2, P))
    compare(source, source, 1, 1)
    compare(source, target, 3, 1)
    compare(source, double, 4, 2)
    compare(target, model(0, 576, times(3, P)), 3, 3)
    assert possible_degree(target, source)[0] is None
    assert interpolate(target, source, 3) is None
    assert interpolate(source, target, 2) is None
    assert interpolate(source, target, 5) == interpolate(source, target, 3)
    assert interpolate(source, model(0, -2, (3, 5)), 3) is None
    check_transfer()
