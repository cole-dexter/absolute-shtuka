"""Check the odd-index formula for the first excess layer on the fixed orbit.

Compute all primes at once by an accumulating remainder tree. Compare the
digits to elliptic division polynomials, with a second hypergeometric sum
at the smaller primes. Only integer arithmetic and the standard library.
"""

from functools import lru_cache
from math import isqrt

from check_hypergeometric import digit_at_three, primes


def transition(k, e):
    """Clear denominators in the step from odd index k to k+2.

    Set t_k = (e/3)_k / ((2e/3)_k * k * 2^k). The state (A,B,S,D)
    represents A/D = 4^k t_k, B/D = t_k, S/D = sum (4^i-1)t_i
    through odd i <= k. Start at k=1 with state (4,1,3,4).
    """
    n = k*(3*k+e)*(3*k+3+e)
    d = 4*(k+2)*(3*k+2*e)*(3*k+3+2*e)
    # t_(k+2)/t_k = n/d. The last two rows have the same diagonal.
    return 16*n, n, 16*n, -n, d


def compose(right, left):
    """Multiply sparse matrices acting by (aA,bB,cA+dB+eS,eD)."""
    a, b, c, d, e = right
    u, v, w, x, y = left
    return a*u, b*v, c*u+e*w, d*v+e*x, e*y


def advance(matrix, state, modulus):
    a, b, c, d, e = matrix
    A, B, S, D = state
    return (a*A % modulus, b*B % modulus,
            (c*A+d*B+e*S) % modulus, e*D % modulus)


def batch_digits(samples):
    """At each leaf reduce the prefix *before* that leaf, modulo its prime."""
    targets = set(samples)
    digits = {}

    def build(e, offset, lo, hi):
        if hi-lo == 1:
            k = 2*lo+1
            p = 3*k+offset
            return transition(k, e), p if p in targets else 1, None, None
        mid = (lo+hi)//2
        left = build(e, offset, lo, mid)
        right = build(e, offset, mid, hi)
        return compose(right[0], left[0]), left[1]*right[1], left, right

    def descend(node, state):
        _, modulus, left, right = node
        if modulus == 1:
            return
        if left is None:
            _, _, S, D = state
            assert D % modulus != 0
            digits[modulus] = -4*S*pow(3*D, -1, modulus) % modulus
            return
        if left[1] != 1:
            descend(left, tuple(x % left[1] for x in state))
        if right[1] != 1:
            descend(right, advance(left[0], state, right[1]))

    # For p=3h+1 the last odd index is h-1, for p=3h+2 it is h.
    for e, offset in ((1, 4), (2, 2)):
        size = (max(targets)-offset+3)//6
        if size > 0:
            descend(build(e, offset, 0, size), (4, 1, 3, 4))
    assert digits.keys() == targets
    return digits


def candidate_multiples(limit):
    """Trial annihilators of H modulo p, checked by division polynomials."""
    # For p = a^2 + 3b^2 a CM Frobenius trace is among ±2a, ±a±3b.
    # T=(0,3) has order three, so the group size is divisible by three.
    # At inert primes the group size is p+1 by bijectivity of cubing.
    orders = {}
    for b in range(1, isqrt(limit//3)+1):
        for a in range(1, isqrt(limit-3*b*b)+1):
            p = a*a+3*b*b
            if p % 6 == 1:
                traces = (2*a, a-3*b, a+3*b)
                orders[p] = [p+1-t for u in traces for t in (u, -u)
                             if (p+1-t) % 3 == 0]
    return orders


def division_digit(p, orders):
    """Evaluate 6 log(H)/p directly on y²=x³+9 at H=(3,6)."""
    modulus = p*p
    x, y = 3, 6
    inv = pow(2*y, -1, modulus)
    seed = (0, 1, 2*y, 3*x**4+108*x, 4*y*(x**6+180*x**3-8*81))

    @lru_cache(maxsize=None)
    def psi(n):
        if n < 5:
            return seed[n] % modulus
        m = n//2
        if n % 2:
            value = psi(m+2)*psi(m)**3 - psi(m-1)*psi(m+1)**3
        else:
            value = psi(m)*inv*(psi(m+2)*psi(m-1)**2 - psi(m-2)*psi(m+1)**2)
        return value % modulus

    for n in (orders[p] if p % 3 == 1 else (p+1,)):
        assert n >= 3 and n % p != 0
        if psi(n) % p != 0:
            continue
        # [n]H is formal. Its parameter -x/y agrees with the logarithm
        # modulo p² and equals -phi_n*psi_n/omega_n. The factor 1/p
        # below is exact because psi_n vanishes at H modulo p.
        a, b, c, d, e = (psi(i) for i in range(n-2, n+3))
        phi = x*c*c-b*d
        omega = (e*b*b-a*d*d)*pow(4*y, -1, p) % p
        assert omega != 0
        return -6*phi*(c//p)*pow(n*omega, -1, p) % p
    raise AssertionError(f"No annihilator found at {p}")


def main():
    limit = 50000
    samples = list(primes(limit))
    digits = batch_digits(samples)
    orders = candidate_multiples(limit)
    for p in samples:
        assert digits[p] == division_digit(p, orders), p
        if p <= 2000:
            assert digits[p] == digit_at_three(p), p
    assert (digits[163], digits[181]) == (123, 0)
    hits = [p for p in samples if digits[p] == 0]
    print(f"Odd sum and division polynomials agree at {len(samples)} primes"
          f" through {limit}, also the base-three sum through 2000.")
    print(f"Digits at 163 and 181: 123 and 0. All zero digits: {hits}")


if __name__ == "__main__":
    if not __debug__:
        raise SystemExit("Run without -O so the arithmetic assertions are active.")
    main()
