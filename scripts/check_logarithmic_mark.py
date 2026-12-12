"""Exact finite checks for the log mark, mixed conductors and moment norms."""
from collections import Counter
from fractions import Fraction as Q
from itertools import combinations, product
from math import comb, factorial, gcd, prod


def factors(n):
    v = Counter()
    n = abs(n)
    assert n
    p = 2
    while p*p <= n:
        while n % p == 0:
            v[p] += 1
            n //= p
        p += 1
    if n > 1:
        v[n] += 1
    return v


def check_line():
    count = 0
    for a, c in product(range(-21, 30), range(1, 33)):
        if a in (0, c) or gcd(a, c) != 1:
            continue
        x = Q(a, c)
        da, db = 1/x, 1/(x-1)
        assert db/(db-da) == x
        b = c-a
        va, vb, vc = map(factors, (a, b, c))
        observed = {}
        for p in set(va) | set(vb) | set(vc) | {2, 3, 5}:
            u, v = va[p]-vc[p], vb[p]-vc[p]
            if u or v:
                m = gcd(u, v)
                assert m == va[p]+vb[p]+vc[p]
                assert (u//m, v//m) in ((1, 0), (0, 1), (-1, -1))
                observed[p] = m
            assert bool(u+v) == bool(u or v)
        assert observed == factors(a*b*c)
        count += 1
    assert factors(3*125*128).keys() == factors(1*15*16).keys()
    return count


def check_lift():
    """Solve all three congruences and minimize the global lift exactly."""
    count = 0
    for w0, w1, winf in [(1, 1, 1), (3, 1, -1), (5, 0, 0),
                          (Q(1, 3), Q(1, 2), Q(-2, 3))]:
        D, a = 6, 22
        u, v = int(D*w1), int(D*winf)
        for b in range(100, 1400):
            c = b+a
            if gcd(b*c, a*D) > 1:
                continue
            if any(m > 1 for m in factors(b*c).values()):
                continue
            # Exclude 2,3. The 0-label still imposes a condition at 11.
            residues = [(11, int(D*w0)*pow(D*b, -1, 11)),
                        (b, -u*pow(D*a, -1, b)),
                        (c, v*pow(D*a, -1, c))]
            mod = prod(p for p, _ in residues)
            k = sum(r*(mod//p)*pow(mod//p, -1, p)
                    for p, r in residues) % mod
            k = k-mod if 2*k > mod else k
            if k == 0:
                k = mod
            assert all((k-r) % p == 0 for p, r in residues)
            t, remainder = divmod(a*a*D*k+a*u+(u+v)*b, b*c)
            assert not remainder and t
            assert a*a*D*abs(k) >= b*c-abs(a*u+(u+v)*b)
            count += 1
    assert count > 100
    return count


def check_blocks(d):
    """Use every possible set of dirty pairs, and let their columns flip."""
    r = d+1
    count = 0
    for contact in (0, 1):
        for k in range(d+1-contact):
            for dirty in combinations(range(d*r), k):
                vector = [contact ^ int(i in dirty) for i in range(d*r)]
                active = [any(vector[i*d:(i+1)*d]) for i in range(r)]
                # Act on subsets indexing tensors in which e_0 was replaced
                # by a nonzero column. There are no matrix terms if repeated.
                state = Counter({frozenset(): 1})
                for _ in range(r):
                    new = Counter()
                    for used, val in state.items():
                        for j in range(r):
                            if active[j] and j not in used:
                                new[used | {j}] += val
                    state = new
                assert sum(state.values()) == factorial(r)*contact
                count += 1
    return count


def mixed(levels, active):
    # By tame cyclic inertia on the product of the root tuples.
    r = len(levels)
    total = Q()
    for mask in product((0, 1), repeat=r):
        e = prod(l for l, a, use in zip(levels, active, mask) if a and use)
        total -= (-1)**sum(mask)*(1-Q(1, e))
    return total/prod(1-Q(1, l) for l in levels)


def check_mixed():
    count = 0
    for r in range(2, 7):
        levels = [3, 5, 7, 11, 13, 17][:r]
        for active in product((0, 1), repeat=r):
            assert mixed(levels, active) == int(all(active))
            count += 1
    # Correction when only one block ramifies with an arbitrary wild cost.
    assert sum((-1)**sum(t)*t[1]*Q(19, 7)
               for t in product((0, 1), repeat=4)) == 0
    return count


def check_moments(n):
    # P_0=1, P_1=4x-1, P_{j+1}=(4x-2)P_j-P_{j-1}.
    polys = [[1], [-1, 4]]
    for _ in range(2, n+1):
        a, b = polys[-1], polys[-2]
        polys.append([4*u-2*v-w for u, v, w in
                      zip([0]+a, a+[0], b+[0, 0])])
    mu = [Q(comb(2*i, i), 4**i) for i in range(2*n+2)]
    for i, p in enumerate(polys):
        for j, q in enumerate(polys):
            inner = sum(a*b*(mu[h+k]-mu[h+k+1])
                        for h, a in enumerate(p) for k, b in enumerate(q))
            assert 2*inner == int(i == j)
    # Invert the ellipse relation on several rational points.
    for z in (Q(4), Q(-4), Q(13, 4)):
        x = (2+z+1/z)/4
        w = (z-1)/(z+1)
        assert w*w == 1-1/x and w > Q(1, 2)
        for j, p in enumerate(polys):
            assert sum(a*x**i for i, a in enumerate(p)) == sum(
                z**i for i in range(-j, j+1))
    return (n+1)**2


if __name__ == "__main__":
    if not __debug__:
        raise SystemExit("Run without -O so that the checks execute.")
    print(check_line(), "rational marks")
    print(check_lift(), "minimum congruence lifts")
    print(sum(check_blocks(d) for d in range(1, 5)), "top monodromy tests")
    print(check_mixed(), "mixed tame conductor tests")
    print(check_moments(14), "exact moment inner products")
