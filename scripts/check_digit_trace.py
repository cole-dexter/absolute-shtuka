"""Exact polynomial and rational checks for the trace in DIGIT-TRACE."""
from fractions import Fraction as Q
from itertools import combinations
from math import prod


def x_times(v):
    # t^d = 3t - 1
    return (-v[-1], v[0]+3*v[-1])+v[1:-1]


def inverse_times(v):
    return (v[1]+3*v[0],)+v[2:]+(-v[0],)


def lift_power(d, k):
    a = (1,)+(0,)*(d-1)
    for _ in range(abs(k)):
        a = (x_times if k >= 0 else inverse_times)(a)
    return a


def trace(a):
    result = 0
    for j in range(len(a)):
        result += a[j]
        a = x_times(a)
    return result


def distinguished(d, bits=180):
    lo, hi = Q(1, 3), Q(1, 2)
    for _ in range(bits):
        mid = (lo+hi)/2
        if mid**d-3*mid+1 > 0:
            lo = mid
        else:
            hi = mid
    assert hi-lo < Q(1, 2**bits)
    return lo, hi


def evaluate(v, t):
    y = Q(0)
    for x in reversed(v):
        y = t*y+x
    return y


def test_ring():
    for d in (3, 4, 9, 17, 73):
        lo, hi = distinguished(d)
        assert lo**d-3*lo+1 > 0 > hi**d-3*hi+1
        # Newton sums for 1 <= k < d can also be obtained by multiplying out.
        for k in range(-20, 2*d+1):
            a = lift_power(d, k)
            assert x_times(inverse_times(a)) == inverse_times(x_times(a)) == a
            if 0 < k < d-1:
                assert trace(a) == 0
            if k == d-1:
                assert trace(a) == 3*(d-1)
            if k == 0:
                assert trace(a) == d
            if k == -1:
                assert trace(a) == 3
        for x in (Q(0), Q(4, 7), Q(-23, 383), Q(999999, 137)):
            t = (lo+hi)/2
            err = abs(x)
            v = [0]*d
            for j in range(-18, 33):
                digit, err = divmod(err, t**j)
                assert digit in range(3)
                for i, c in enumerate(lift_power(d, j)):
                    v[i] += (1 if x >= 0 else -1)*digit*c
            assert err < Q(1, 2**32)
            # The polynomial derivative is bounded by the weighted coefficient
            # sum throughout [0,1], so the test includes the true small root.
            uncertainty = (hi-lo)*sum(i*abs(a) for i, a in enumerate(v))
            assert abs(evaluate(v, t)-x)+uncertainty <= Q(1, 2**32)
            assert isinstance(trace(tuple(v)), int)


def test_expansion():
    values = [Q(3, 7), Q(9, 8), Q(7, 3), Q(-5, 2), Q(17, 4)]
    lengths = [5, 6, 8, 15, 9]
    eps = Q(1, 2**9)
    lifts = [a+(-eps)**l for a, l in zip(values, lengths)]
    subsets = [s for j in range(6) for s in combinations(range(5), j)]
    for cutoff in (1, 5, 10, 20, 30, 40):
        retained, discarded, terms = 0, 0, 0
        for s in subsets:
            piece = prod(x-y if i in s else y for i, (x, y) in enumerate(zip(values, lifts)))
            if sum(lengths[i] for i in s) <= cutoff:
                retained += piece
                terms += 2**len(s)
            else:
                discarded += piece
        assert retained+discarded == prod(values)
        assert terms <= 3**len(values)
        assert abs(prod(values)-retained) <= 2**5*5**5*eps**(cutoff+1)


if __name__ == "__main__":
    test_ring()
    test_expansion()
    print("Checked the integral inverse and trace, small-root intervals, and truncated corrections.")
