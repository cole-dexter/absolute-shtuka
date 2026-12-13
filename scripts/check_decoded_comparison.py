"""A common-kernel example and the finite inequalities in DECODED-COMPARISON.md."""
from math import exp, log, log1p, sqrt

p = 101


def rank(rows):
    pivots = {}
    for row in rows:
        row = [x % p for x in row]
        for i in sorted(pivots):
            if row[i]:
                row = [(x-row[i]*b) % p for x, b in zip(row, pivots[i])]
        if any(row):
            k = next(j for j, x in enumerate(row) if x)
            pivots[k] = [x*pow(row[k], -1, p) % p for x in row]
    return len(pivots)


def projection_example():
    # Two symbols. B has dimension two. V remembers one further coordinate.
    # The three one-column probes are the three coordinate vectors.
    P, N = 8, 4

    def F(alpha, u):
        return u[0], u[1], alpha*u[0]

    def decode(delta, v, probe):
        x, y, z = v
        return (x+(1-probe)*(z-delta*x)) % p, y % p

    def project(delta, v):
        x, _, z = v
        return 0, 0, (z-delta*x) % p

    def residual(delta, v, probe):
        x, y = decode(delta, v, 0)
        a, b = v[:2] if probe == 0 else decode(delta, v, probe)
        return (x-a) % p, (y-b) % p

    def symbol(x):
        return int(x >= P//2)

    def transport(i, y, x):
        # A nonzero off-diagonal block. Different matrices use the same row space.
        return int(y == x) + (1-symbol(y))*symbol(x)*(y+1)*(x+2)*i

    basis = [(1, 0), (0, 1)]
    # Rank of the actual map into the simultaneous decoder space.
    columns = []
    for a in range(2):
        for u in basis:
            v = F(a, u)
            readings = [d for h in range(2) for t in range(3) for d in decode(h, v, t)]
            columns.append(list(u)+readings)
    assert rank(columns) == 3
    horizontal, vertical, decoded = [], [], []
    for i in range(1, N+1):
        assert rank([[transport(i, y, x) for x in range(P)] for y in range(P)]) == P
        for y in range(P):
            delta = symbol(y)
            row = [[] for _ in range(3)]
            errors = [[] for _ in range(6)]
            for x in range(P):
                weight = transport(i, y, x)
                block = []
                for u in basis:
                    v = F(symbol(x), u)
                    q = project(delta, v)
                    assert project(delta, q) == q
                    for k in range(3):
                        row[k].append(weight*q[k] % p)
                        block.append(weight*q[k] % p)
                        raw = residual(delta, v, k)
                        assert raw == residual(delta, q, k)
                        for j in range(2):
                            errors[2*k+j].append(weight*raw[j] % p)
                vertical.append(block)
            horizontal.extend(row)
            decoded.extend(errors)
    # The same one-dimensional obstruction controls all labels and both cuts.
    assert rank(horizontal) == rank(vertical) == rank(decoded) == 1
    shared = [symbol(x)*(x+2) if k == 0 else 0 for x in range(P) for k in range(2)]
    assert rank(horizontal+decoded+[shared]) == 1
    assert rank(horizontal+[shared[::-1]]) == 2
    # No saving in the height hypothesis for these unit probes. The example tests
    # the projection and rank calculation only, without assuming the contradiction.


def soft(a, b, w):
    return max(a, b)+w*log1p(exp(-abs(a-b)/w))


def gamma(ell, t, G, lm, lminus, lplus, ln, lc, log_aspect, log_leak, zeta):
    # Work in logs. Rationalization avoids cancellation for tiny t.
    inc = lambda u: t*t/(sqrt(u*u+t*t)+u)
    s = 1+ell+G
    e = (inc(1)+inc(G))/2
    w = s+e
    omega = inc(1)-inc(1+ell)
    c = G+inc(G)
    d0 = inc(1)*lminus+inc(G)*lplus
    d1 = c*log_aspect
    q = -ell*log_leak-t*(ln+lminus+lplus)-G*lc-d1
    sigma = zeta/2
    theta = sigma/(2*(sigma+20))
    loss = w*log(3/(2**theta-1))
    assert 0 <= omega <= e/10 and t*t/6 <= e <= t*t/2
    margin = (e-omega)*lm-d0-loss-soft(d1+s*lc, e*lm-q+w*log(2), w)
    return margin, d0+d1


def check_margin():
    # No tensors of exponential size are constructed. Evaluate the sufficient
    # separation of the two sides of (4), including both exponential terms.
    for n in (1, 10, 100):
        for cmask in (1, 10, 1000):
            B = 10**24
            scale = n*B
            t = 1e-4/(1003+cmask)
            margin, total = gamma(.01, t, 2*cmask, 100*scale, scale, cmask*scale,
                                  1000*scale+1, 3*n, n, -scale/8, .001)
            assert margin > 1 and log(total) < 900*scale-2
    # The error and mask penalties are real. Increasing error can close the gap.
    data = (.01, .001, 2, 10**11, 10**8, 10**9, 10**12, 1, 1)
    assert gamma(*data, -10**12, .01)[0] > 0
    assert gamma(*data, -1, .01)[0] < 0


if __name__ == "__main__":
    projection_example()
    check_margin()
    print("Decoded equations, common projected ranks, and numerical margins checked.")
