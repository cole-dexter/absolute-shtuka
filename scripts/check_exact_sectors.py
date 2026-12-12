"""Finite checks of the support and exact-rank accounting in EXACT-SECTORS.md.

Uses only the Python standard library and local elementary arithmetic routines.
No asymptotic height estimates are inferred from the finite samples.
"""

from collections import Counter, defaultdict
from functools import lru_cache
from itertools import product
from math import gcd, isqrt, prod

from check_benchmarks import add, prime_support, valuation


# The chord law in add() is independent of the constant in y^2=x^3+c.
def mul(k, point, p):
    if k < 0 and point:
        return mul(-k, (point[0], -point[1] % p), p)
    result = None
    while k > 0:
        if k % 2:
            result = add(result, point, p)
        k //= 2
        point = add(point, point, p)
    return result


def boundary(point):
    return point is None or point[0] == 0


def check_cover(bound=199):
    # Adjoin one pair rho^3=9, omega^3=1, and write u=X/rho, v=V/omega.
    # u^3-v^3=2 maps to E' via (6/(u-v),9(u+v)/(u-v)).
    counts = Counter()
    for p in range(5, bound+1):
        if prime_support(p) != [p]:
            continue
        roots = defaultdict(list)
        for x in range(p):
            roots[pow(x, 3, p)].append(x)
        if not roots[9 % p]:
            continue
        curve = [None] + [(x, y) for y in range(p) for x in roots[(y*y+27) % p]]
        origin = (3, 0)
        targets = Counter()
        for rho, omega in product(roots[9 % p], roots[1]):
            images = {}
            for s in curve:
                shifted = add(s, origin, p)  # origin is its own negative
                # Projective value 1-108/x'(S-A)^3.
                num, den = (1, 1) if shifted is None else (
                    (shifted[0]**3-108) % p, shifted[0]**3 % p)
                assert num or den
                special = not (num*den*(num-den)) % p
                assert special == (mul(3, shifted, p) is None)
                if s is None or not s[0]:
                    # The three points at infinity map to O on E.
                    assert not special
                    images[s] = None
                    continue
                x, y = s
                u = (y+9)*pow(3*x, -1, p) % p
                v = (y-9)*pow(3*x, -1, p) % p
                assert (u**3-v**3-2) % p == 0
                d = u-v
                assert (num*2*(1+d)**3-den*3*(d**3+6*d-2)) % p == 0
                big_x, big_v = rho*u % p, omega*v % p
                q = big_x*big_v % p, 3*(1+big_v**3) % p
                assert (q[1]**2-q[0]**3-9) % p == 0
                images[s] = q
                # The support consists precisely of W+B_0. In particular
                # [2]Q in B_0 by itself would allow too many reductions.
                w = (-rho*omega % p, 0)
                assert special == boundary(add(q, w, p))
                if special:
                    assert not boundary(q) and boundary(mul(2, q, p))
                    assert (not num) == ((q[1]**2-81) % p == 0)
                    counts["zero" if not num else "pole" if not den else "one"] += 1
                assert (num == den) == ((big_x, big_v) == (rho, -omega % p))
                assert (num == den) == (s == origin)
                if num == den:
                    targets[big_x, big_v] += 1
            # Check the projection as an actual degree-three isogeny on
            # residue points, including kernels of size one and three.
            assert sum(q is None for q in images.values()) == len(roots[1])
            for a, b in product(curve, repeat=2):
                assert images[add(a, b, p)] == add(images[a], images[b], p)
            counts["maps"] += 1
        # Distinct embeddings giving a target are separated by X and V.
        assert targets == {(r, -w % p): 1 for r, w in product(roots[9 % p], roots[1])}
        if p % 3 == 1:
            k_labels = {-v % p for x, v in targets}
            assert len(k_labels) == 3 and len({w == 1 for w in k_labels}) == 2
    assert min(counts[name] for name in ("zero", "pole", "one")) > 0
    return counts


# Ideals are tuples of prime generators in Eisenstein coordinates x+y*zeta.
@lru_cache(None)
def generator(ideal):
    x, y = 1, 0
    for a, b in ideal:
        x, y = x*a-y*b, x*b+y*a-y*b
    return x, y


def norm(pair):
    x, y = pair
    return x*x-x*y+y*y


def exponent(ideal):
    x, y = generator(ideal)
    return norm((x, y)) // gcd(x, y)


def below(pair):
    m = norm(pair)
    return isqrt(m) if isqrt(m)**2 == m else m


@lru_cache(None)
def ideals(n):
    options = []
    expected = 1
    for p in prime_support(n):
        e = valuation(n, p)
        if p == 3:
            options.append([((1, -1),)*k for k in (2*e-1, 2*e)])
            expected *= 2
        elif p % 3 == 2:
            options.append([((p, 0),)*e])
        else:
            a, b = next((i, j) for i in range(1, 2*isqrt(p)+2)
                        for j in range(1, i) if norm((i, j)) == p)
            options.append([((a, b),)*i + ((a-b, -b),)*j
                            for i, j in product(range(e+1), repeat=2)
                            if max(i, j) == e])
            expected *= 2*e+1
    result = [sum(t, ()) for t in product(*options)]
    assert len(result) == expected and all(exponent(t) == n for t in result)
    assert sum(norm(generator(t)) == n*n for t in result) == 1
    return result


def decompositions(ideal, n):
    # b ranges over all squarefree divisors containing the 2,3 part of rad(n).
    ps = prime_support(n)
    for mask in product(*[(True,) if p < 5 else (True, False) for p in ps]):
        b = prod(p for p, take in zip(ps, mask) if take)
        used, parts = Counter(), []
        for q in ideal:
            p = below(q)
            if b % p == 0 and used[q] < (2 if p == 3 else 1):
                parts.append(q)
                used[q] += 1
        a = tuple(parts)
        assert exponent(a) == b and norm(generator(a)) <= b*b
        yield b, a, tuple((Counter(ideal)-used).elements())


def check_ideals():
    counts = Counter()
    for n in [*range(2, 131), 2**5*7**2, 2**3*3**2*13, 7**2*13**2, 5*7*13]:
        for ideal in ideals(n):
            size = norm(generator(ideal))
            for b, a, alpha in decompositions(ideal, n):
                outside = [q for q in set(ideal) if b % below(q)]
                scale = norm(generator(alpha))
                neighbors = set()
                for q in outside:
                    p = below(q)
                    tied = sum(1 for r in ideal if below(r) == p) == 2*valuation(n, p)
                    if tied:
                        neighbors.add(q)
                    scale = min(scale, p*p if tied or p % 3 == 2 else p)
                # Enumerate every possible loss independently of its norm.
                for amounts in product(*(range(ideal.count(q)+1) for q in outside)):
                    loss = tuple(q for q, k in zip(outside, amounts) for _ in range(k))
                    reduced = Counter(ideal)-Counter(loss)
                    assert reduced-Counter(alpha) == Counter(a)
                    if n % 2 == 0 and n % 3:
                        # For the even cubic target, test all potential
                        # 2-parts of Ann(phi(H)) allowed by [2]alpha' H.
                        two = (2, 0)
                        odd = Counter(a)-Counter([two])
                        full = Counter(alpha)+Counter([two])
                        odd_reduced = reduced.copy()
                        del odd_reduced[two]
                        for j in range(valuation(n, 2)+2):
                            ann_h = odd_reduced + Counter({two: j})
                            ann_p = ann_h-Counter([two])
                            # Q modulo B_0 must be nonzero 2-torsion, so
                            # alpha' H has precisely one layer over 2.
                            full_two = (ann_h - full) == odd + Counter([two])
                            assert full_two == (ann_p[two] == valuation(n, 2))
                    if not loss:
                        continue
                    if len(loss) == 1 and loss[0] in neighbors:
                        assert exponent(tuple(reduced.elements())) == n
                        counts["neighbor"] += 1
                    else:
                        assert size == norm(generator(loss))*norm(generator(tuple(reduced.elements())))
                        assert norm(generator(loss)) >= scale
                        counts["discard"] += 1
    assert counts["neighbor"] and counts["discard"]
    return counts


def cm(pair, point, p, zeta):
    if point is None:
        return None
    rotated = (zeta*point[0] % p, point[1])
    return add(mul(pair[0], point, p), mul(pair[1], rotated, p), p)


def check_reductions(bound=2503):
    counts = Counter()
    for p in range(7, bound+1, 6):
        if prime_support(p) != [p]:
            continue
        h = (3, 6)
        mark = add(h, h, p)
        running = None
        for n in range(1, p):
            running = add(running, mark, p)
            if boundary(running):
                break
        else:
            raise AssertionError("No first rank below p")
        if n == 1:
            continue
        zeta = next(t for t in range(2, p) if not (t*t+t+1) % p)
        hits = []
        for root in (zeta, -zeta-1):
            def act(ideal, point):
                return cm(generator(ideal), point, p, root)

            def exact(ideal, point):
                return boundary(act(ideal, point)) and all(
                    not boundary(act(ideal[:i]+ideal[i+1:], point))
                    for i in range(len(ideal)))

            ideal, = [i for i in ideals(n) if exact(i, mark)]
            hits.append(ideal)
            label = act(ideal, mark)
            assert label is not None or n % 3
            for b, a, alpha in decompositions(ideal, n):
                half = act(alpha, h)
                s = mul(2, half, p)
                assert exact(a, s) and act(a, s) == label
                assert mul(6*b, half, p) is None
                assert n % 2 or mul(3*b, half, p) is not None
                counts["labels"] += 1
                if label is not None or n % 2:
                    continue
                two = (2, 0)
                odd = tuple(t for t in a if t != two)
                full = alpha+(two,)
                assert full.count(two) == valuation(n, 2)
                point = act(full, h)
                # Extract the odd component without assuming the rest has
                # order two. Test that conclusion by the group law.
                odd_b = b//2
                d = mul(2*pow(2, -1, odd_b), point, p) if odd_b > 1 else None
                diff = add(point, mul(-1, d, p), p)
                assert act(odd, d) is None and exact(odd, mul(2, d, p))
                assert diff is not None and diff[1] == 0
                assert exact((two,)+odd, point)
                assert mul(2*n, h, p) is None and mul(n, h, p)[1] == 0
                counts["even"] += 1
                counts["translate"] += d is not None
                counts["higher"] += n % 4 == 0
                counts["noncentral"] += norm(generator(ideal)) != n*n
        # The rational case charges the prime once. Both split places are
        # counted with factor 1/2 otherwise, including when an odd exponent
        # at lambda is the only difference from the central ideal.
        size = norm(generator(hits[0]))
        assert size == norm(generator(hits[1]))
        assert (hits[0] == hits[1]) == (size == n*n or 3*size == n*n)
        counts["central"] += size == n*n
        counts["ramified"] += 3*size == n*n
        counts["primes"] += 1
    assert all(counts[name] for name in ("translate", "higher", "noncentral"))
    return counts


if __name__ == "__main__":
    print("Cubic cover:", dict(check_cover()))
    print("Ideal losses:", dict(check_ideals()))
    print("Split reductions:", dict(check_reductions()))
