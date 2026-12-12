# Can the model predict what happens at new primes?

The [marked division theorem](AFFINE-DIVISION.md) predicts a difference between two finite experiments on exactly the same curve. At a prime $q$ of good reduction, try to solve
$$
 [p]X=U\qquad\text{and}\qquad [p]X=[p]U
$$
in $E_A(\mathbf F_q)$, where $E_A:y^2+y=x^3+Ax$, $U=(0,0)$ and $p\ne q$. The second always has a solution. In both experiments the differences between solutions are the same $p$-torsion points. The first experiment can have **no** solution because Frobenius can move the whole set by a translation.

## Three different checks

1. **Selected examples.** [SageMath](../../scripts/verify_affine_image.py) certifies all 18 combinations of $A=-1,221,-223$ and $p=2,3,5,7,11,13$. These primes were chosen to exhibit particular actions. A transvection and a matrix with a primitive eigenvalue over $\mathbf F_{p^2}$ certify full linear image. A third reduction has all $p^2$ torsion points rational but no division of $U$. Its Frobenius acts as a nonzero translation. Conjugation by the linear group then gives all translations. The script independently checks irreducibility of the inverse polynomials over $\mathbf Q$.
2. **A separate curve and a fixed range.** Before counting we fixed $A=-445$, $p=2,3,5$ and all good primes $q\le100000$ outside $2,3,5$. That curve was outside the three selected examples. We knew that it met the hypotheses. We did not select on the observed frequencies. The [PARI/GP script](../../scripts/verify_affine_density.gp) counts roots by polynomial gcd, and uses the actual reduced group for the control. All-power order tests and a separate sign split on $A=-1$ were added as follow-ups.
3. **A limit of the test.** [Different marks of unbounded height](AFFINE-DIVISION.md#can-the-image-determine-the-height) on the second curve give exactly the same predicted densities. The experiment cannot recover a height scale. Keeping [one bit tied to each prime](ORDER-BITS.md) instead lets us distinguish primitive marks up to sign.

### One prime in the viewer

On $A=-1$, take $p=5$, $q=1181$. The first equation has five cycles of length five under Frobenius. The second has 25 fixed points. The viewer's **Dividing a point** panel lays the first set out so one step moves right by one column. The axes come from a choice of basis on the torsion. They have no coordinate meaning on the real elliptic curve. The [independent viewer test](../../tests/affine-probe.test.mjs) checks the five displayed prime pairs.

The cycle of length five is local. The degree over the rationals is 25 because the global Galois group moves between rows as well. The one prime alone does not imply that degree.

## Predictions at the first level

For the second curve $\Delta=31\cdot37\cdot1777\cdot2767$ is positive and squarefree. The [linear image](../benchmarks/NONCM-IMAGE.md) has just the discriminant sign constraint, which can be met by varying the determinant away from $2,3,5$. Thus the projection at these three primes is the whole product of the linear groups, even at all powers simultaneously. The [translation theorem](AFFINE-DIVISION.md) makes the affine projection a full product as well.

Consider one prime $p$. Conditional on a linear matrix $g$, a uniform translation $t$ gives a fixed point precisely when $t\in\operatorname{im}(1-g)$. If $a=\dim\ker(1-g)$, there are $p^a$ solutions with probability $p^{-a}$ and none otherwise. In the control the translation vanishes in coordinates based at $U$, so there are always $p^a$ solutions.

Among the $G=(p^2-1)(p^2-p)$ invertible matrices, just one has $a=2$. There are $J=(p+1)(p(p-1)-1)$ with $a=1$, by choosing the fixed line and excluding the identity. Chebotarev's density theorem for the finite division field therefore gives
$$
 \operatorname{dens}\{q:U\notin p E_A(\mathbf F_q)\}
 =\frac{J(1-p^{-1})+1-p^{-2}}{G}=\frac{p^2-1}{p^3}.
$$
The joint rate for failure at **all three** levels is the product $8/375$. These are limits for good primes in the range growing to infinity. Multiplying a density by the finite sample size gives a comparison value, with no error cutoff asserted.

| No solution at | Density | Density × 9,585 | Observed | Control |
| --- | ---: | ---: | ---: | ---: |
| 2 | $3/8$ | 3,594.38 | 3,671 | 0 |
| 3 | $8/27$ | 2,840.00 | 2,819 | 0 |
| 5 | $24/125$ | 1,840.32 | 1,844 | 0 |
| All three | $8/375$ | 204.48 | 201 | 0 |

For reproducibility, the counts of $0,1,p,p^2$ solutions in that order are respectively

| $p$ | Target $U$ | Target $[p]U$ |
| ---: | --- | --- |
| 2 | 3671, 3160, 2347, 407 | 0, 3160, 4796, 1629 |
| 3 | 2819, 5376, 1377, 13 | 0, 5376, 4021, 188 |
| 5 | 1844, 7329, 410, 2 | 0, 7329, 2234, 22 |

The root count is exact because the numerator of $x([p]X)$ vanishes over $x(U)=0$. The two possible lifts are negatives, one mapping to $U$ and the other to $-U$. Since the targets differ, a rational root gives a rational lift to $U$. The degree of the gcd with $x^q-x$ counts these roots without multiplicity.

## Does the test survive all powers?

A finite group element is divisible by every power of $p$ exactly when its order is prime to $p$. This is stricter than divisibility by $p$ once. The classical affine Galois density calculation goes back to [Jones and Rouse, *Galois theory of iterated endomorphisms*](https://doi.org/10.1112/plms/pdp051). Here is the derivation in our case.

For a Haar-uniform $g\in\mathrm{GL}_2(\mathbf Z_p)$ the fraction of translation columns admitting a fixed point at all levels is $|\det(1-g)|_p$. This follows by taking the index of the image of $1-g$. The zero-determinant locus has measure zero. Finite Chebotarev suffices for the limit. If the first $n$ levels fail to decide the all-power question, then $p^n$ divides $\#E_A(\mathbf F_q)=\det(1-g)$ for the Frobenius at $q$. The upper density of this exceptional event tends to zero by the finite congruence distributions and the measure-zero assertion.

Condition on $a$ as above. For $a=0$ the determinant is a unit. For $a=1$ use a unit entry as pivot. The remaining scalar after elimination is uniform in $p\mathbf Z_p$, so its mean absolute value is $1/(p+1)$. For $a=2$ the matrix $1-g$ is $p$ times a uniform matrix. Its unscaled first column has common valuation $i$ with probability $(1-p^{-2})p^{-2i}$. After removing that factor and completing the primitive column to a basis, the other coordinate is uniform in $\mathbf Z_p$, of mean absolute value $p/(p+1)$. Including the $p^2$ factor in the determinant gives $1/(p^2+p+1)$. Consequently
$$
 \operatorname{dens}\{q:p\mid\operatorname{ord}(\bar U)\}
 =1-\frac{G-J-1+J/(p+1)+1/(p^2+p+1)}G
 =\frac{p(p^3-p-1)}{(p-1)^2(p+1)(p^2+p+1)} .
$$

| Divisor of the order | Density | Density × 9,585 | Observed |
| --- | ---: | ---: | ---: |
| 2 | $10/21$ | 4,564.29 | 4,655 |
| 3 | $69/208$ | 3,179.64 | 3,172 |
| 5 | $595/2976$ | 1,916.36 | 1,915 |
| 30 | $9775/309504$ | 302.72 | 305 |

Of the 305 primes in the final row, 104 still allow at least one of the three first-level divisions. This illustrates why a single level loses information.

## A test where independence would give the wrong answer

For $A=-1$ the discriminant is 37. At a good prime $q\ge5$ the sign of Frobenius permuting the nonzero 2-torsion points is the Legendre symbol $(q/37)$. Conditional on positive sign, the linear part is uniform among the identity and two 3-cycles. Only the identity allows a failed halving, with probability $3/4$, so the conditional density is $1/4$. With negative sign each linear part fixes a line, giving conditional density $1/2$.

| Sign | Primes through 100,000 | Predicted failures at this sample size | Observed |
| --- | ---: | ---: | ---: |
| Positive | 4,794 | 1,198.5 | 1,198 |
| Negative | 4,795 | 2,397.5 | 2,400 |

The same script tests the discriminant constraint at **each** prime by comparing with the number of rational points killed by 2. The density comparison has no independence or random-sampling assumption about consecutive primes. Classical Galois theory yields the same prediction. It is evidence for the use of the marked division action and a check of the code. It cannot single out the proposed absolute definition or bound the depth of contact when the division prime itself varies with the reduction prime.
