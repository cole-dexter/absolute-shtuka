"""Check the 53-adic curve and mark tests in MODULAR-CHECK.md, offline.

Use a local copy of Andrew Sutherland's classical modular polynomial
https://math.mit.edu/~drew/modpolys/jfiles/phi_j_53.txt
computed by Bröker, Lauter and Sutherland, https://arxiv.org/abs/1001.0402.
This script reads coefficients only. It does not download or execute the file.
"""

import argparse
import hashlib
from pathlib import Path
import re


P = 53
SHA256 = "9d5a467fa49f30070501d606c83030ee7af28b689b182e5f634e7a062471f37a"


def require(condition, message):
    if not condition:
        raise SystemExit(message)


def diagonal(path):
    """Read the triangular file and specialize both variables to X."""
    data = path.read_bytes()
    digest = hashlib.sha256(data).hexdigest()
    require(digest == SHA256, f"Unexpected SHA-256 {digest}. Check the source file.")
    coefficients = [0] * (2 * P + 1)
    reduced = {}
    for line in data.splitlines():
        match = re.fullmatch(rb"\[(\d+),(\d+)\]\s+(-?\d+)", line)
        require(match, "Invalid coefficient line")
        i, j, c = map(int, match.groups())
        require(0 <= j <= i <= P + 1 and i + j <= 2 * P, "Invalid bidegree")
        coefficients[i + j] += c if i == j else 2 * c
        if c % P:
            reduced[i, j] = reduced[j, i] = c % P
    # (X^p - Y)(X - Y^p) modulo p.
    require(reduced == {(P + 1, 0): 1, (0, P + 1): 1, (P, P): P - 1,
                        (1, 1): P - 1}, "Kronecker congruence failed")
    return coefficients


def valuation(x):
    require(x != 0, "Unexpected exact zero")
    v = 0
    while x % P == 0:
        x //= P
        v += 1
    return v


def mark_measurements(A):
    """Division polynomials at (0,0), with the square completed."""
    psi = [0, 1, 1, -A**2, -1 - 2 * A**3]
    for n in range(5, P + 3):
        m = n // 2
        if n % 2:
            value = psi[m + 2] * psi[m]**3 - psi[m - 1] * psi[m + 1]**3
        else:
            value = psi[m] * (psi[m + 2] * psi[m - 1]**2 - psi[m - 2] * psi[m + 1]**2)
        psi.append(value)
    a, b, h, c, d = psi[P - 2:]
    denominator = b**2 * d - a * c**2 - h**3
    require(h % P == 0 and b * c * denominator % P != 0, "Unexpected mark reduction")
    # z([p]P)/p modulo p for z = -x/y.
    first = 2 * b * c * (h // P) * pow(denominator, -1, P) % P
    return valuation(h) - 1, first


def evaluate(coefficients, numerator, denominator):
    """Homogeneous evaluation of Phi_53 at a rational diagonal argument."""
    value, power = coefficients[-1], 1
    for coefficient in reversed(coefficients[:-1]):
        power *= denominator
        value = value * numerator + coefficient * power
    return value, power


def partial(coefficients):
    """Symmetry gives partial_1 Phi(X,X) = (d/dX) Phi(X,X) / 2."""
    derivative = [i * c for i, c in enumerate(coefficients) if i]
    require(all(x % 2 == 0 for x in derivative), "Asymmetric derivative")
    return [x // 2 for x in derivative]


def measure(A, coefficients, derivative, step=P):
    numerator, denominator = 1728 * 64 * A**3, 64 * A**3 + 27
    require(numerator * pow(denominator, -1, P) % P == 31, "Unexpected reduction")
    value, power = evaluate(coefficients, numerator, denominator)
    v = valuation(value)
    require(v >= 2 and v % 2 == 0, f"Bad diagonal valuation at A={A}")
    k, first = mark_measurements(A)
    require(first == (27 - 21 * ((A + 1) // P)) % P, f"Wrong first digit at A={A}")
    residue = (value // P**2) * pow(power, -1, P) % P
    require(residue == 4 * first**2 % P, f"Square relation failed at A={A}")
    g, scale = evaluate(derivative, numerator, denominator)
    require(2 * valuation(g) == v, f"Derivative depth failed at A={A}")
    require(15 * (g // P) * pow(scale, -1, P) % P == first,
            f"Signed obstruction failed at A={A}")
    require(g % step == 0, f"Nonintegral normalized derivative at A={A}")
    return k, v // 2 - 1, (g // step) * pow(scale, -1, P) % P


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("polynomial", type=Path, help="Local copy of phi_j_53.txt")
    args = parser.parse_args()
    coefficients = diagonal(args.polynomial)
    derivative = partial(coefficients)
    # The j=1728 disk is ordinary since 53 is 1 mod 4.
    require(evaluate(coefficients, 1728, 1)[0] == 0, "Missing canonical root")
    for i in range(1, 5):
        # y^2 = x^3 + x + 53^i.
        value, _ = evaluate(coefficients, 1728 * 4, 4 + 27 * P**(2 * i))
        require(valuation(value) == 4 * i, f"Wrong exceptional depth at i={i}")
    print("Verified the ordinary j=1728 disk at four precisions.")
    # Enumerate all continuations at both steps, with no earlier point or lift data.
    for base, step, level, expected in [(-1, P, 1, (24, 24)), (1271, P**2, 2, (37, 47))]:
        rows = [measure(base + step * i, coefficients, derivative, step) for i in range(P)]
        require({row[2] for row in rows} == set(range(P)), "Derivative does not separate the lifts")
        for column, name in enumerate(("mark", "curve")):
            hits = [i for i, row in enumerate(rows) if row[column] >= level]
            require(hits == [expected[column]], f"Unexpected {name} digits {hits}")
        print(f"Level {level} uses mark digit {expected[0]} and curve digit {expected[1]}.")
    print("A   k   v53(Phi)   d")
    examples = [(-1, 0, 0), (1271, 1, 1), (105204, 2, 1), (7549054, 3, 1), (133294, 1, 2)]
    for A, k, d in examples:
        require(measure(A, coefficients, derivative)[:2] == (k, d), f"Unexpected pair at A={A}")
        print(A, k, 2 * (1 + d), d)
    print("Verified the coefficient file, Kronecker congruence, and all 106 digit tests.")


if __name__ == "__main__":
    main()
