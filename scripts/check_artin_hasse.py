"""Check the dual Artin-Hasse coordinates against polynomial Witt translation."""
from fractions import Fraction
from math import comb, factorial

from check_frame_height import rref
from check_translation import multiply


def check(p, n):
    assert n < p*p
    ah = []
    for i in range(n+1):
        x = sum(Fraction(1, factorial(i-p*j)*p**j*factorial(j))
                for j in range(i//p+1))
        ah.append(x.numerator * pow(x.denominator, -1, p) % p)
    terms = [(d-p*j, j) for d in range(n+1) for j in range(d//p+1)]
    pos = {k:i for i,k in enumerate(terms)}
    # Coefficient of u^a v^b in A(Xu) exp(Yu^p) exp(X^p v).
    rows = []
    for a,b in terms:
        row = [0]*len(terms)
        for j in range(a//p+1):
            row[pos[a+p*(b-j),j]] = ah[a-p*j]*pow(factorial(j)*factorial(b),-1,p)%p
        rows.append(row)
    size = len(rows)
    inv = rref([row + [int(i == j) for j in range(size)]
                for i,row in enumerate(rows)],p)
    assert all(row[:size] == [int(i == j) for j in range(size)]
               for i,row in enumerate(inv))
    rows = list(zip(*(row[size:] for row in inv)))
    # Direct substitution by the integer z, including its second digit.
    for z in (1, 2, p, p+1, -1):
        x = {(1,0):1,(0,0):z}
        y = {(0,1):1,(0,0):(z-z**p)//p}
        y.update({(j,0):-(comb(p,j)//p)*z**(p-j) for j in range(1,p)})
        power = [1]+[0]*n
        for _ in range(z%(p*p)):
            power = [sum(ah[j]*power[i-j] for j in range(i+1))%p for i in range(n+1)]
        value = [power[a]*pow(z,b,p)*pow(factorial(b),-1,p)%p for a,b in terms]
        coeff = {}
        for i,j in terms:
            if i:
                f = multiply(coeff[i-1,j],x,p)
            elif j:
                f = multiply(coeff[0,j-1],y,p)
            else:
                f = {(0,0):1}
            coeff[i,j] = f
            # Pair each basis monomial with every distribution.
            for k,(a,b) in enumerate(terms):
                lhs = sum(c*rows[k][pos[t]] for t,c in f.items())
                target = sum(rows[h][pos[i,j]] * value[pos[r-a,s-b]]
                             for h,(r,s) in enumerate(terms) if r>=a and s>=b)
                assert (lhs-target)%p == 0
    return 5*len(terms)**2


if __name__ == "__main__":
    total = sum(check(p,n) for p,n in ((3,8),(5,16),(7,22)))
    print(f"Artin-Hasse coordinates checked on {total} matrix entries.")
