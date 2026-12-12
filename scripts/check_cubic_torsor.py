"""Exact checks for CUBIC-TORSOR.md, using the Witt carry and the chord law."""
from functools import lru_cache
from math import comb, factorial, isqrt, prod
from check_cubic_jets import digit, first_digit, marks


def on_cubic(terms, c, p):
    """Laurent polynomial in u_1,u_3. Reduce u_2^3 by the homogeneous equation."""
    ans = {}
    r, s = (-c[i]*pow(c[1], -1, p) % p for i in (0, 2))
    for (a, j, z), scale in terms.items():
        m, rem = divmod(j, 3)
        assert m >= 0
        for l in range(m+1):
            key = (a+3*l, rem, z+3*(m-l))
            coeff = comb(m, l)*pow(r, l, p)*pow(s, m-l, p)
            ans[key] = (ans.get(key, 0)+scale*coeff) % p
    return {k: v for k, v in ans.items() if v}


@lru_cache(maxsize=None)
def transition(c, p):
    """T3 - T1 using the integral carry on c2*u2^3 = -c1*u1^3 - c3*u3^3."""
    terms = {}
    for i in range(p+1):
        num = int(i == 0)*c[2] + int(i == p)*c[0]
        num -= comb(p, i)*c[0]**i*c[2]**(p-i)*pow(c[1], 1-p, p*p)
        assert num % p == 0
        terms[3*i-2*p, p, 3*(p-i)-2*p] = num//p*pow(9*c[0]*c[2], -1, p)
    t = on_cubic(terms, c, p)
    assert all(sum(e) == 0 and e[1] == p % 3 for e in t)
    b = p//3
    gamma = t.get((-1, 2, -1), 0)
    if p % 3 == 1:
        assert gamma == 0
    else:
        expected = -(c[0]*c[2])**(2*b)*factorial(b)**2
        assert gamma and (9*c[1]**b*factorial(2*b+1)*gamma - expected) % p == 0
    return t, gamma


def split(terms):
    # Positive w terms extend across w=0 on chart one.
    pos = {e: v for e, v in terms.items() if e[2] >= 0}
    neg = {e: v for e, v in terms.items() if e[2] < 0 and e[0] >= 0}
    return pos, neg


@lru_cache(maxsize=None)
def charts(c, p):
    t, gamma = transition(c, p)
    assert gamma
    # Translate both T's so their new difference has just the obstruction monomial.
    a1, a3 = split(t)
    assert len(a1)+len(a3)+1 == len(t)
    power = on_cubic({(-p, 2*p, -p): gamma}, c, p)
    b1, b3 = split(power)
    assert len(power) == len(b1)+len(b3)
    # S = (T1+a1)^p + b1 = (T3-a3)^p - b3. Check dS / omega on u1=1.
    # The dual field acts on x=u2 by 3*c3*w^2 and on w=u3 by -3*c2*x^2.
    deriv = {}
    for (a, j, z), v in b1.items():
        assert j == 1 and z > 0
        for e, val in (((a, j-1, z+2), 3*c[2]*j), ((a, j+2, z-1), -3*c[1]*z)):
            deriv[e] = deriv.get(e, 0) + v*val
    assert on_cubic(deriv, c, p) == {(1, 0, 0): 1}
    assert all(e[2] > 0 for e in a1)
    return a1, a3, b1, b3


def value(poly, u, p):
    return sum(v*prod(pow(x, a, p) for x, a in zip(u, e)) for e, v in poly.items()) % p


def inert_digit(c, mark, p):
    a1, a3, b1, b3 = charts(c, p)
    u = [x % p for x in mark]
    v = [digit(x, p) for x in mark]
    lift = [pow(x, p, p*p)+p*y for x, y in zip(u, v)]
    assert sum(a*x**3 for a, x in zip(c, lift)) % (p*p) == 0
    results = []
    for i, sign, a, b in ((0, 1, a1, b1), (2, -1, a3, b3)):
        if not u[i]:
            continue
        j, l = (i+1) % 3, (i+2) % 3
        t = (u[j]*v[l]-u[l]*v[j])*pow(3*c[i]*u[i]**2, -1, p) % p
        results.append((pow(t+sign*value(a, u, p), p, p)+sign*value(b, u, p)) % p)
    assert len(set(results)) == 1
    return results[0]


def main():
    points = list(marks())
    checks = pairs = 0
    for p in range(5, 200):
        if any(p % d == 0 for d in range(2, isqrt(p)+1)):
            continue
        for c in sorted({c for _, c, _ in points} | {(1, 1, -1)}):
            transition(c, p)
            if p % 3 == 2:
                charts(c, p)
            checks += 1
        if p % 3 == 2:
            init = first_digit(p)
            for n, c, u in points:
                s = inert_digit(c, u, p)
                assert (prod(c)*s-4*n*init) % p == 0, (p, n, c, s, init)
                pairs += 1
    print(f"Checked {checks} cubic translation classes and the inert differential.")
    print(f"Matched the first elliptic logarithm digit for {pairs} inert prime and mark pairs.")


if __name__ == "__main__":
    main()
