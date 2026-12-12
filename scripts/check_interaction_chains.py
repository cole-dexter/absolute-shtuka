"""Check INTERACTION-CHAINS.md on rank two and abstract integer budgets."""
from itertools import combinations, product
from math import prod


def check_rank_two():
    # [2]P hits no old good prime except 5. Extract the distinct new
    # primes directly by rational doubling on the scaled model.
    from fractions import Fraction as Q
    x, y = Q(-15, 16), Q(183, 64)
    slope = 3*x*x/(2*y)
    x2 = slope*slope-2*x
    y2 = slope*(x-x2)-y
    t = (1-y2/3)/2
    a, c = t.numerator, t.denominator
    whole = abs(a*(c-a)*c)
    for q in (2, 3, 5):
        while whole % q == 0:
            whole //= q
    primes = (11, 23, 61, 131)
    assert whole == prod(primes)**3

    edges = {}
    for q in primes:
        card = 1 + sum((b*b-i**3-9) % q == 0 for b in range(q) for i in range(q))
        inert = q % 3 == 2
        # 2 is inert in the CM field, so a split rank-two prime
        # has annihilator (2) of norm four.
        denom = 3*(2 if inert else 4)
        assert card % denom == 0
        incoming = 1
        for p in primes:
            if p == q:
                continue
            r = 0
            while True:
                power = p**(r+1)
                if inert:
                    success = (q+1) % power == 0
                else:
                    success = (q-1) % power == card % (power*power) == 0
                if not success:
                    break
                r += 1
            if r:
                edges[p, q] = r
                incoming *= p**(r if inert else 2*r)
        assert card % (denom*incoming) == 0 and 2*incoming < q
    assert edges == {(11, 131): 1}
    print("Exact rank-two interaction: 11 -> 131, one layer.")


def check_graphs():
    # Abstract data satisfying (1). Integer lengths stand for log p,
    # and a gap of 2 stands for log n. No prime realization is assumed.
    vertices = range(4)
    pairs = tuple(combinations(vertices, 2))
    paths = [list(combinations(vertices, d+1)) for d in range(5)]
    cases = 0
    for levels in product((0, 1, 3), repeat=len(pairs)):
        h = dict(zip(pairs, levels))
        for g in product((1, 2), repeat=4):
            k = [1+(i+g[i]+sum(levels)) % 4 for i in vertices]
            a = {(i, j): h[i, j]*g[j] for i, j in pairs}
            length = []
            for j in vertices:
                incoming = sum(a[i, j]*length[i] for i in range(j))
                length.append(3+incoming+sum(length))
            R = sum(length)
            E = sum(k[i]*length[i] for i in vertices)
            budget = R
            for paths_d in paths:
                total = count = 0
                for path in paths_d:
                    value = prod(a[i, j] for i, j in zip(path, path[1:]))
                    total += length[path[0]]*value
                    count += value
                assert total <= budget
                budget -= 2*count

            # Test every possible cut at b=1. Use the maximum allowable
            # localization loss at each vertex to cover all smaller losses.
            depth = {}
            for i in reversed(vertices):
                depth[i] = max((1+depth[j] for j in range(i+1, 4)
                                if h[i, j] >= 2), default=0)
            for d in range(4):
                groups = [min(d, depth[i]) for i in vertices]
                loss = increase = 0
                for i in vertices:
                    H = max((h[i, j] for j in range(i+1, 4)
                             if groups[i] == groups[j]), default=0)
                    extra = max(0, H-1)
                    assert not extra or depth[i] > d
                    loss += min(k[i], extra)*length[i]
                    increase += extra*length[i]
                assert (2**d)*increase <= R
                factor = 2**d if min(g) == 1 else 2*(4**d)
                assert (1+min(k)*factor)*loss <= E
                if d:
                    full = [i for i in vertices if any(
                        h[i, j] >= k[i]+1 and depth[j] >= d-1
                        for j in range(i+1, 4))]
                    assert (1+2**(d-1))*sum(k[i]*length[i] for i in full) <= R+E
            cases += 1
    print(f"Verified paths, partition losses and level increases in {cases} abstract graphs.")


def check_caps():
    for k in range(1, 10001):
        paid = 0
        cap = 3
        while True:
            paid += cap+1
            if k < cap:
                break
            cap = 2*cap+1
        assert paid <= 4*k
        assert (paid == 4*k) == (k & (k+1) == 0)
    print("Verified cumulative cap costs through depth 10000.")


if __name__ == "__main__":
    if not __debug__:
        raise SystemExit("Run without -O to enable the exact checks.")
    check_rank_two()
    check_graphs()
    check_caps()
