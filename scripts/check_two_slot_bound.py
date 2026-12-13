"""Common errors, exterior and copying identities, and the two-slot constants."""
from itertools import combinations, product
from math import comb, expm1, log, sqrt

from check_shared_columns import rank_mod


def minus_one(k):
    return 1-2*(k % 2)


def exterior(w, i, insert):
    """Signed exterior multiplication or contraction in a sorted basis."""
    if (i in w) == insert:
        return 0, ()
    sign = minus_one(sum(k < i for k in w))
    nw = tuple(sorted(w+(i,))) if insert else tuple(k for k in w if k != i)
    return sign, nw


def exterior_check():
    for q in range(2, 8):
        for k in range(q+1):
            for w in combinations(range(q), k):
                for i, j in product(range(q), repeat=2):
                    d = {}
                    for u, v, ins in ((i, j, True), (j, i, False)):
                        x, a = exterior(w, u, ins)
                        y, b = exterior(a, v, not ins)
                        d[b] = d.get(b, 0)+x*y
                    assert {k: v for k, v in d.items() if v} == ({w: 1} if i == j else {})
    # The midpoint construction has to work with both signs of the change.
    for x, y in product(range(-7, 8), repeat=2):
        c = (x+y)/2
        for f in min, max:
            assert 2*(f(y, c)-f(x, c)) == y-x


def copies():
    for m in range(1, 11):
        ok = []
        for x, i, j in product(range(1, m+1), range(1, m+1), range(1, 2*m+1)):
            y, z = j-i, j-x
            if 1 <= y <= m and 1 <= z <= m:
                cost = x*x+2*x*i+y*y-2*x*j
                assert cost == (x-y)**2
                if cost == 0:
                    ok.append((x, i, y, z))
        assert ok == [(x, i, x, i) for x, i in product(range(1, m+1), repeat=2)]


def prod_rows(rows, p):
    out = [1]
    for row in rows:
        out = [(x*y) % p for x in out for y in row]
    return out


def common_errors():
    # Three labels. For each coordinate each of the two error types
    # has rank one on a three-dimensional space. The first type has
    # the same kernel across the labels, the second type changes.
    p, n, size, labels, allowed = 101, 4, 3, 3, 2
    l = allowed//2+1
    basis = [[int(i == j) for j in range(size)] for i in range(size)]
    common = [[1, j+2, (j+2)**2] for j in range(n)]
    private = [[[1, j+i+3, (j+2)**2] for j in range(n)] for i in range(labels)]
    conditions = []
    for active in combinations(range(n), l):
        for bad in [common]+private:
            conditions.extend(prod_rows(rows, p) for rows in
                              product(*([bad[j]] if j in active else basis for j in range(n))))
    loss = rank_mod(conditions, p)
    assert 0 < loss < size**n and loss <= comb(n, l)*(labels+1)*size**(n-l)
    for i in range(labels):
        surviving = []
        for mask in product(range(3), repeat=n):
            if sum(s != 0 for s in mask) <= allowed:
                continue
            options = [basis if v == 0 else [common[j]] if v == 1 else [private[i][j]]
                       for j, v in enumerate(mask)]
            surviving.extend(prod_rows(factors, p) for factors in product(*options))
        assert rank_mod(conditions+surviving, p) == loss
    # Common conditions alone fail to control the exceptional private inputs.
    only_common = [prod_rows(rows, p) for active in combinations(range(n), l)
                   for rows in product(*([common[j]] if j in active else basis for j in range(n)))]
    assert rank_mod(only_common+[prod_rows(private[1], p)], p) > rank_mod(only_common, p)


def constants():
    # Evaluate the actual small-parameter choices at representative scales in
    # log space. Never form N, m, or the exponentials of their values.
    for M in (300, 600, 1000, 10**5):
        zeta, rho, gamma, rate, ell = M**-2, 1/(100*M*M), 1/512, 1/25, 1/100
        a = rho*gamma/4
        beta = a/6
        kappa = 10000/beta
        assert 8*2*gamma <= 1/32 and a+6*beta < rho*gamma
        v = 1
        while v*rate < kappa+1:
            v *= 5/4
        G = 2*v
        t = ell*rate*beta/(16*(1003+v))
        inc = lambda x: t*t/(sqrt(x*x+t*t)+x)
        e = (inc(1)+inc(G))/2
        omega = inc(1)-inc(1+ell)
        assert t*t/6 <= e <= t*t/2 and 0 < omega < e/10
        # This is a convenient large example. The argument only needs existence.
        B = 10**5*G*log(7/a)/e
        for n in (1, 100, 2**100):
            scale = n*B
            leak = -rate*beta*scale/4
            for term in (-rate*beta*scale/2, (1000-kappa*beta/2)*scale+log(2)):
                assert term+(n+1)*log(2) < leak
            s, c = 1+ell+G, G+inc(G)
            w, log_C = s+e, 4*n*log(7/a)
            D0, D1 = (inc(1)+v*inc(G))*scale, c*n
            Q = -ell*leak-t*((1001+v)*scale+log(2))-G*log_C-D1
            assert D0 <= 5*e*scale and Q >= 200*e*scale
            sigma = zeta/2
            theta = sigma/(2*(sigma+20))
            lc = w*log(3/expm1(theta*log(2)))
            # Conservative upper bound on soft maximum. Two equal error terms.
            soft = max(D1+s*log_C, e*(100*scale+log(2))-Q)+w*log(3)
            gain = (e-omega)*100*scale-D0-lc-soft
            assert gain > 80*e*scale and log(D0+D1)-log(gain) < 900*scale-log(4)
        # The first stage is far too inaccurate for an estimate charging
        # the number of input symbols once per exceptional coordinate.
        assert rate*beta/4 < 1


if __name__ == "__main__":
    exterior_check()
    copies()
    common_errors()
    constants()
    print("Checked exterior interpolation, exact copying, common kernels and two-slot margins.")
