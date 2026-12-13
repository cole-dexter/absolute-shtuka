# The minimum field degree of a change of frame

[Common line](FRAME-DESCENT.md) · [Fixed versus varying fields](UNIT-DETECTION.md) · [Exact checks](../../scripts/check_field_cost.py)

**Project derivation for review.** A different field at each finite test can hide a change of the mark at 7. We can measure the cost exactly. For the substitution $P\mapsto[22]P$ at 7 on the fixed cubic, the [auxiliary prime tests](FRAME-DESCENT.md#one-more-prime-for-any-desired-precision) require minimum number field degree $7^r$ to pass through the indicated $r$ additional digits. The lower bound permits ramification. The upper bound can use fields where the tested primes split completely. The field need not be Galois.

## Exact degree for prescribed units

Take a finite list of distinct rational primes $p\ge5$ with target units $a_p\bmod p^{h_p}$. Form
$$
       G=\prod_p(\mathbf Z/p^{h_p})^\times,\qquad
       \Gamma=\mathbf Z[1/6]^\times,\qquad
       d=\operatorname{ord}_{G/\operatorname{im}\Gamma}((a_p)_p).
$$
Then $d$ is the **least** $[K:\mathbf Q]$ such that some $u\in\mathcal O_K[1/6]^\times$ induces the prescribed residues at every place over every tested prime. The moduli here are $p^{h_p}$ even at ramified places.

For the lower bound, take the norm of $u$. It lies in $\Gamma$ and is congruent to $a_p^{[K:\mathbf Q]}$ modulo $p^{h_p}$. Indeed in a normal closure every conjugate has the required residue at any one place over $p$. Multiply and contract to $\mathbf Q$. Thus $d\mid[K:\mathbf Q]$.

For the upper bound pick $c\in\Gamma$ inducing $a_p^d$ everywhere on the list. If $d=1$ use $c$. Otherwise choose $d$ distinct local elements in $a_p+p^{h_p}\mathbf Z_p$ of product $c$ at each $p$. As in the [splitting construction](UNIT-DETECTION.md#if-the-field-may-change-with-each-test), choose the first $d-2$ freely, then choose the penultimate one avoiding finitely many collisions when the last is determined. Prescribe the monic polynomial's constant coefficient $(-1)^d c$ exactly. Approximate the intermediate coefficients by integers simultaneously to sufficient precision. Hensel's lemma preserves all the distinct roots in their balls. Any root of the resulting rational polynomial is a unit away from 2 and 3 by the monic equation and the constant term. It generates a field of degree at most $d$ split at the tested primes. The lower bound forces degree $d$.

## A derivative read from a marked Witt point

The previous norm argument used prescribed units. In a comparison of marked points we must deduce the necessary congruences, even when there are nonlinear changes of Witt coordinates. The following observation retains the full rational precision after taking the norm.

Use the [base-changed rational jets](UNIT-DETECTION.md#application-to-the-marked-comparison), with lifted target maps $B_i$ on Witt groups of lengths $1\le i\le m$ over $\mathcal O_{K_v}/p^{m+1}$ commuting with truncation and Witt Frobenius. Let $c$ be the derivative at length one. Suppose the reduction of $B_m$ over the residue field takes the Witt vector $1$ to the integer $k$ in $W[m](\mathbf F_p)=\mathbf Z/p^m$. Write $\mathfrak m_v$ for the maximal ideal. Then
$$
                       c-k\in p^{m-1}\mathfrak m_v .                     \tag{1}
$$
This statement is independent of the representative of $c$.

Indeed $B_1(X)=cX\bmod p^m$ by additivity and the [binomial argument](UNIT-DETECTION.md#from-the-derivative-to-the-jet). Write $t=B_m(1)$. The last ghost of $t$ is $B_1(1)$ by the shifts. Also $\Phi t=\rho t$ by both compatibilities since the input has that property. Reducing modulo $p$, the first $m-1$ entries satisfy $t_i^p=t_i$. In the possibly nonreduced local ring $\mathcal O_{K_v}/p$ the only roots are the prime-field elements, since $X^p-X$ splits into linear factors with pairwise unit differences. These entries therefore agree **modulo $p$** with the entries of the Witt integer $k$. Raising the $i$th entry to the $p^{m-1-i}$ power and multiplying by $p^i$ gives agreement modulo $p^m$ for each $i<m-1$. The last entries agree modulo $\mathfrak m_v$, which suffices for (1) by comparing the last ghosts.

If the $c$ at all $v\mid p$ come from a single global unit $u$ and $k$ is common, then
$$
           N_{K/\mathbf Q}(u)\equiv k^{[K:\mathbf Q]}\bmod p^m .           \tag{2}
$$
Indeed in any normal closure the discrepancy after multiplying conjugates has rationally normalized valuation strictly greater than $m-1$. Being rational, its valuation is at least $m$. Using all places above $p$ matters.

## A sharp family on the cubic

Choose $r\ge1$ and take an auxiliary prime $q$ as in [equation (3) of the common-line test](FRAME-DESCENT.md#one-more-prime-for-any-desired-precision). Compare $P$ with $[22]P$ at 7 and with itself at $q$. Test at every place above these primes over one field $K$ with one unit in $\mathcal O_K[1/6]^\times$ inducing the derivatives.

| Prime | Order | Target precision |
| --- | ---: | ---: |
| $7$ | $m=r+1$ | $N=m+1$ |
| $q$ | $1$ | $1$ |

At 7 the marked multiple $[3]P$ is vertical, with unit Witt coordinate since $T([3]P)=21\bmod49$. Its recurrence output is a generator of $W[m](\mathbf F_7)$. Indeed $F_W-[a_7]+V_W$ acts on that cyclic group by $1-a_7+7=9$. The recurrence here is the [map on the special fibre](../jets/JET-PUSHOUT.md#data-and-statement), available on order $m$. Commuting with it and preserving the marked comparison sends this generator to 22 times itself. By additivity this forces $B_m(1)=22$ over the residue field, even after field extension.

At $q$ the nonzero first character of the supersingular curve forces the vertical automorphism to be the identity. Its restriction must preserve the character by uniqueness of the pointed base lift. A linear scalar is determined on this nontrivial infinitesimal group. Then the output automorphism is also the identity since the vertical recurrence is the surjective Frobenius. In particular the unit is one modulo every maximal ideal above $q$.

Put $D=[K:\mathbf Q]$ and $v=N_{K/\mathbf Q}(u)$. We have
$$
            v\in\Gamma,\qquad v\equiv22^D\bmod 7^{r+1},
              \qquad v\equiv1\bmod q .
$$
The matching characters at $q$ force $v^6\equiv1\bmod7^{r+1}$. But $v_7(22^{6D}-1)=1+v_7(D)$ by lifting the exponent. Hence $7^r\mid D$.


Conversely $22^{7^r}\equiv1\bmod 7^{r+1}$. The prescribed-unit construction with $c=1$ gives a field of degree at most $7^r$ split at both primes and a unit congruent to $22\bmod 7^{r+1}$ and $1\bmod q$. At each place over 7 its value in $\mathbf Z_7^\times$ acts on the Witt targets by scalar multiplication even at precision $m+1$. Its action on the reduced vertical groups through length $m$ agrees with multiplication by 22. This realizes the marked comparison by [the split calculation](FRAME-DESCENT.md#why-the-substitution-at-7-works-locally). At $q$ the identity works. Thus the minimum degree is exactly $7^r$.

| Additional digits $r$ | Auxiliary $q$ | Minimum field degree |
| ---: | ---: | ---: |
| 1 | 113 | 7 |
| 2 | 1,373 | 49 |
| 3 | 530,279 | 343 |
| 4 | 728,045,627 | 2,401 |
| 5 | 13,992,600,623 | 16,807 |

The [verification script](../../scripts/check_field_cost.py) checks the character identities and order obstructions in the table. At the first two levels it constructs monic integer polynomials of degrees seven and 49 with constant coefficient $-1$, verifying every Hensel bound at both primes. Their irreducibility follows from the degree obstruction. It also checks the three independent Legendre rows in [the sharpness argument](UNIT-DETECTION.md#sharpness-for-general-targets).

The field cost applies to one comparison of derivatives on the common integral tangent line. Requiring a fixed field throughout, descent of units themselves, or an isomorphism of the full formal jet sources are different tests. This calculation does not estimate discriminants or the orbit height.
