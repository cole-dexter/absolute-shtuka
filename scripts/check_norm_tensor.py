"""Exact tests for NORM-TENSOR.md. Standard library only."""
from itertools import product
from fractions import Fraction


def trace_tensor_test():
    # Coordinates in (1,a,a^2) and (1,b,(2/3)b^2) respectively.
    def moment(d, slots):
        n = sum(slots)
        scale = Fraction(2, 3)**slots.count(2) if d == 3 else 1
        return 0 if n % 3 else scale * 3 * d**(n//3)

    for order in (1, 2):
        for slots in product(range(3), repeat=order):
            assert moment(2, slots) == moment(3, slots)
    assert [moment(d, (1,1,1)) for d in (2,3)] == [6,9]
    for d in (2,3):
        # Solve tr(x*y*z)=tr(w*z) for w using the dual basis.
        def recover(i,j):
            a,b,c = [moment(d,(i,j,k)) for k in range(3)]
            return (Fraction(a,3), Fraction(c,6), Fraction(b,6))
        assert recover(1,1) == (0,0,Fraction(d,2))
        assert recover(1,2) == (2,0,0)
        assert recover(2,2) == (0,Fraction(4,d),0)
        assert [x for x in range(31) if x**3 % 31 == d] == ([4,7,20] if d == 2 else [])


def mul(x, y, m):
    # theta^3 = 4 theta - 1.
    a,b,c = x
    d,e,f = y
    u,v = b*f+c*e, c*f
    return ((a*d-u) % m, (a*e+b*d+4*u-v) % m, (a*f+b*e+c*d+4*v) % m)


def power(x, k, m):
    result = (1,0,0)
    while k:
        if k % 2:
            result = mul(result,x,m)
        x = mul(x,x,m)
        k //= 2
    return result


def branch_test():
    p = 31
    depths = []
    for root in (4,7,20):
        for m in (p,p*p):
            root, = (t for t in range(root,p*m,m) if (t**3-2) % (p*m) == 0)
        z = (root-4)**2 * (root-7)
        assert z % p**3
        depths.append(sum(z % (p**i) == 0 for i in (1,2)))
    assert depths == [2,1,0]
    control = [1,1,1]
    assert sum(depths) == sum(control)

    def samples(exponents):
        return [sum(Fraction(1,p**(a*k)) for a in exponents) for k in (1,2,3)]

    s,t,u = samples(depths)
    assert s != samples(control)[0]
    e2 = (s*s-t)/2
    e3 = (u-s*t+e2*s)/3
    for a in depths:
        x = Fraction(1,p**a)
        assert x**3-s*x*x+e2*x-e3 == 0
    print("At 31 three moments recover depths 2,1,0 and separate the control 1,1,1.")


def projective_test():
    from check_benchmarks import P, add

    def order(x, p):
        assert x
        n = 0
        while x % p == 0:
            x //= p
            n += 1
        return n

    def val(x, p):
        return order(x.numerator, p) - order(x.denominator, p)

    point = None
    for _ in range(21):
        point = add(point, P)
    for c in (1, 163*181, Fraction(181,163**3)):
        coords = [c*point[0], c*point[1], c]
        for p, expected in [(163,1),(181,2)]:
            m = val(coords[0],p) - min(val(x,p) for x in coords)
            assert m == expected
    print("The projective boundary gives depths 1 and 2 under three coordinate scalings.")


def regulator_test():
    p = 727
    assert all(p % n for n in range(2,28))
    assert [x for x in range(p) if (x**3-4*x+1) % p == 0] == [519]
    def log_row(x):
        y = power(x,p*p-1,p**3)
        assert tuple(t % p for t in y) == (1,0,0)
        z = tuple(t//p for t in y)
        # log(1+pz)/p to two digits.
        return tuple((s - p*pow(2,-1,p)*t) % (p*p) for s,t in zip(z,mul(z,z,p)))

    u,v = map(log_row, [(0,1,0),(-2,1,0)])
    assert u == (422995,165388,435972) and v == (227465,516069,112899)
    assert u[0] % p and all((y-184*x) % p == 0 for x,y in zip(u,v))
    assert (u[0]*v[1]-u[1]*v[0]) % (p*p) == 217*p
    print("At 727 the first digit has rank one. The first minor is 217*727 mod 727^2.")


if __name__ == "__main__":
    trace_tensor_test()
    branch_test()
    projective_test()
    regulator_test()
    print("Two cubic fields agree through order two and separate at order three.")
