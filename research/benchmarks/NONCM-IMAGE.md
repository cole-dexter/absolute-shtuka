# A uniform large-image test outside complex multiplication

**Public target.** The four clauses of [`SerreUniformityQuestion.lean`](https://alpo.ge/statements_only.tar.gz) ask for large Galois images on the points killed by a prime, over fields of varying degree. The earlier $j=0$ family misses the non-CM hypothesis. Here we give one argument proving all four conclusions on a set of integer parameters of density $2/3$ in a nonconstant family, including the curve [37.a1](../orbits/NON-CM.md).

**Evidence for the reconstruction.** We use the rank-two torsion action on the kernel of the [marked extension](../deformation/MARKED-EXTENSION.md#three-coordinates-in-arithmetic). Forgetting the mark entirely leaves this proof intact. Thus success here validates an input to the candidate and has very little power to identify the extra comparison. We use classical elliptic curves, Tate uniformization and elementary group arguments. No proof of the unrestricted clauses or priority claim is intended.

## The family and the bound

Let
$$
 E_A:\ y^2+y=x^3+Ax,\qquad
 A\in\mathbf Z,\qquad 3\nmid A,
 \qquad \Delta=-64A^3-27 .
$$
Let $F$ be any number field of degree $d$. For **every** curve over $F$ geometrically isomorphic to one of these curves and **every prime $\ell>d$**, its mod-$\ell$ Galois image contains $\mathrm{SL}_2(\mathbf F_\ell)$. If $\ell\nmid\operatorname{disc}F$, it is all of $\mathrm{GL}_2(\mathbf F_\ell)$. We prove a simultaneous statement at all odd prime powers below.

Here are examples from the [tests at 53](../deformation/HIGHER-KS.md). A prime $r$ with $v_r(\Delta)=1$ simplifies the proof. The theorem does not require one.

| Parameter $A$ | A witness $r$ | Sign of $\Delta$ |
| ---: | ---: | ---: |
| $-1$ | 37 | positive |
| 1271 | 7 | negative |
| 7549054 | 7 | negative |
| 133294 | 19 | negative |

The other example $105204$ is divisible by 3 and lies outside our hypotheses. The simpler subfamily includes every $A\equiv-1\bmod 6$ with $37\parallel\Delta$. Already the choice $r=7$ gives lower density $12/49$ among integer $A$. Indeed $A^3\equiv1\bmod7$ has three roots, each with six lifts modulo 49 for which the discriminant has valuation exactly one, and we retain two residue classes out of three at 3. This lower density holds within **every** fixed residue class modulo a power of 53 by the Chinese remainder theorem. In fact even the subfamily with a valuation-one prime has **natural density $2/3$** among integer parameters and in each such progression. For every $r\ge5$, the factorization $\Delta=-((4A)^3+3^3)$ gives the simple root $-3/4\bmod r$. Thus at least $r-1$ classes modulo $r^2$ have valuation one. For a finite set $S$ of such primes excluding 53, the fraction avoiding all these witnesses is at most
$$
 \prod_{r\in S}\left(1-\frac{r-1}{r^2}\right)
$$
by the Chinese remainder theorem. This tends to zero as $S$ exhausts the allowed primes, by divergence of the sum of prime reciprocals. Only the exclusion of multiples of 3 costs positive density. The count is in $A$, without weighting by height or identifying isomorphic curves.

The invariant $c_4=-48A$ is a unit at every bad prime, because $\Delta$ is prime to 6 and $\gcd(A,\Delta)=1$. The displayed model is semistable with multiplicative reduction there. As $|\Delta|>1$, $j$ has negative valuation at a finite prime, so $j$ cannot be a CM invariant, since singular moduli are algebraic integers. The formula $j=c_4^3/\Delta$ is nonconstant. Thus the endomorphism condition on complex period lattices in the public target holds for every embedding, and all forms over $F$ are quadratic twists.

## No invariant line at any prime

Write $G_L=\operatorname{Gal}(\overline{\mathbf Q}/L)$ for subfields of a fixed algebraic closure. First work over $\mathbf Q$. We prove that no line in $E_A[\ell]$ is stable under $G_{\mathbf Q}$.

* At 2 a line would give a rational point of order two. Its $x$-coordinate satisfies $4x^3+4Ax+1=0$. For a 2-integral $x$ the constant term is the unique term of lowest valuation. Otherwise the cubic term is uniquely lowest.
* At 3 a line gives a rational $x$-coordinate since its two generators are negatives of each other. The third division polynomial is $3x^4+6Ax^2+3x-A^2$. Its reciprocal is Eisenstein at 3.
* At $\ell\ge5$ suppose there is an invariant line. Let $\alpha,\beta$ be its character and the quotient character, with $\alpha\beta=\chi_\ell$ the cyclotomic character by the Weil pairing. Both are unramified outside $\ell$. At good primes this follows by good reduction, and at multiplicative primes by the unipotent inertia action on prime-to-residue-characteristic torsion.

At $\ell$ itself one of the characters is unramified. For multiplicative reduction this follows from the Tate parameter after at most an unramified quadratic extension. For good ordinary reduction the reduction map has a one-dimensional unramified quotient on $E_A[\ell]$. Indeed the special fiber has $\ell$ geometric points killed by $\ell$, and all lift to torsion over the algebraic closure by finite flatness of the torsion scheme. Equivalently, the formal kernel has exactly $\ell$ such points by height one and Weierstrass preparation.

In the good supersingular case all the $\ell$-torsion is formal. In a formal parameter $z$, the power series for multiplication by $\ell$ has linear coefficient $\ell$, all intermediate coefficients through degree $\ell^2-1$ divisible by $\ell$, and coefficient at degree $\ell^2$ a unit by height two. Thus for every nonzero torsion point killed by $\ell$, the minimum valuation in the series must be attained by both the linear and the degree-$\ell^2$ terms. It follows that $v_\ell(z)=1/(\ell^2-1)$. A generator of a stable line would have local degree at most $\ell-1$, impossible by ramification. See [Silverman, IV.7 and V.3.1](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/silverman.pdf#page=153) for height and reduction.

Consequently in the reducible case one global character is unramified at every finite place. It is trivial by the Minkowski discriminant bound. The two characters must then be $1,\chi_\ell$. At every good prime $s\ne\ell$ this forces
$$
 \#E_A(\mathbf F_s)=\det(1-\mathrm{Frob}_s\mid T_\ell E_A)\equiv0\pmod\ell .
$$
Direct counting gives $\#E_A(\mathbf F_2)=3$ or $5$ according as $A$ is even or odd, and $\#E_A(\mathbf F_3)=4$ or $7$ according as $A\equiv1$ or $-1\bmod3$. These two counts are coprime, a contradiction. This finishes the proof for every $\ell$. In particular the rational point $(0,0)$ has infinite order, since rational torsion of any nontrivial order would supply an invariant line at some prime.

## A transvection witness for every prime

For each prime $\ell$ some prime $r\ge5$ dividing $\Delta$ satisfies
$$
 \ell\nmid v_r(\Delta).
$$
Equivalently, $|\Delta|$ is never an $\ell$th power. For $\ell=2$ this holds because $\Delta\equiv5\bmod8$. For an odd $\ell$ use
$$
 -\Delta=(4A+3)(16A^2-12A+9).
$$
The factors are coprime since reducing the second modulo the first gives $27$ and $3\nmid A$. If $|\Delta|$ is an $\ell$th power, both factors must be signed $\ell$th powers. Write $4A+3=m^\ell$ with $m$ odd and prime to 3. The second factor is
$$
 (m^2)^\ell-9m^\ell+27.
$$
For $|m|\ge5$ its distance from $(m^2)^\ell$ is positive and strictly less than the gaps to either adjacent $\ell$th power. Indeed either gap is at least $\ell(m^2-1)^{\ell-1}$, and
$$
 \frac{\ell(m^2-1)^{\ell-1}}{|m|^\ell}
 \ge 3|m|(1-|m|^{-2})^2
 >9+27/|m|^\ell.
$$
The first inequality uses $(m^2-1)/|m|>1$. For $|m|=1$ the first factor must be $-1$ because $4A+3\equiv3\bmod4$, giving $A=-1$ and $\Delta=37$. This proves the assertion.

## A single bad prime supplies every transvection

If a prime $r$ divides $\Delta$ exactly once then we may use it for every $\ell$. In general fix $\ell$ and choose $r$ by the preceding argument. We give the proof allowing $r$ to vary.

Let $G$ be the image on $\prod_\ell T_\ell E_A$, a closed subgroup of $\mathrm{GL}_2(\widehat{\mathbf Z})$. We call a subgroup at one prime **isolated** if it acts by the identity at every other prime. We will prove the exact formula
$$
 \boxed{G=\{g:\operatorname{sgn}(g\bmod 2)=\chi_\Delta(\det g)\},}
 \qquad g\in\mathrm{GL}_2(\widehat{\mathbf Z}).
$$
Here the sign is that of the permutation of the three nonzero vectors over $\mathbf F_2$, and $\chi_\Delta$ is the quadratic Dirichlet character of $\mathbf Q(\sqrt\Delta)$. This is the standard index-two image of a **Serre curve**. Compare [Jones, Definition 3 and Lemma 5](https://arxiv.org/pdf/math/0611096#page=4). We include the details producing the isolated subgroups because separate surjectivity at individual primes would not by itself imply their independence.

**Tate input.** At the witness $r$ the curve is a Tate curve over an unramified extension, with parameter $q_r$ of valuation $v_r(\Delta)$, prime to the selected $\ell$. See [Tate's parametrization, Silverman C.14.1](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/silverman.pdf#page=459) and [Zywina, proof of Theorem 1.5](https://arxiv.org/pdf/1508.07661#page=7). At the selected $\ell$ choose bases using roots of unity and compatible roots of $q_r$. With $I_r$ inertia, the matrices have the form
$$
 \rho_\ell(\sigma)=
 \begin{pmatrix}\chi_{\ell^\infty}(\sigma)&b_\ell(\sigma)\\0&1\end{pmatrix},
 \qquad \sigma\in I_r .
$$
For $\ell\ne r$ the diagonal is trivial. The map $b_\ell:I_r\to\mathbf Z_\ell$ is onto. Indeed over the maximal unramified extension $K$ of $\mathbf Q_r$ all the $\ell$-power roots of unity are present, and adjoining $q_r^{1/\ell^n}$ has degree $\ell^n$ by valuation. In particular the 2-adic action at any odd-valuation witness contains a transvection with unit parameter. Write $U(t)=\left(\begin{smallmatrix}1&t\\0&1\end{smallmatrix}\right)$. The inertia image contains an element acting by any prescribed $U(t)$ at the chosen $\ell$ and the identity outside $\{\ell,r\}$. Indeed at every prime other than $r$ the inertia image is contained in the corresponding additive upper unipotent group. For each finite list of prime powers take a suitable power of an element with the desired $\ell$-coordinate, using the Chinese remainder theorem to preserve it there and kill every other listed coordinate except $r$. Compactness supplies the simultaneous choice.

**The residue prime itself.** If $\ell=r$, put $K_\infty=K(\mu_{r^\infty})$. The extension $K(q_r^{1/r})/K$ has degree $r$ by valuation and is not Galois. Otherwise it would contain $\mu_r$, whose degree over $K$ is $r-1$ by Eisenstein for the shifted cyclotomic polynomial. Since $K_\infty/K$ is abelian, $q_r^{1/r}\notin K_\infty$. On $H=\operatorname{Gal}(\overline{\mathbf Q}_r/K_\infty)$ the diagonal is trivial, so $b_r$ is additive with nonzero reduction modulo $r$. Its compact image is therefore $\mathbf Z_r$. The intersection of $H$ with wild inertia has the same image, since the quotient is pro-prime-to-$r$. Wild inertia acts trivially on all the other Tate modules, by their unipotent pro-$\ell$ description. Thus $U(\mathbf Z_r)$ is isolated.

**Local generation.** In any single projection, an upper unipotent group together with its conjugate by a matrix moving its fixed line modulo $\ell$ generates $\mathrm{SL}_2(\mathbf Z_\ell)$. Choose primitive generators of the two fixed lines as a basis, possible since they are independent modulo $\ell$. The subgroups become full upper and lower unipotents since the basis changes multiply the parameters by units. They generate by elementary row reduction over the local ring. The required conjugating matrix exists by irreducibility. Thus when $\ell=r$ we obtain isolated $\mathrm{SL}_2(\mathbf Z_r)$. In all cases each individual projection of $G$ is $\mathrm{GL}_2(\mathbf Z_\ell)$ by cyclotomic surjectivity of the determinant.

**Separating the primes.** For $\ell\ne r$ start with the inertia element supported on $\ell,r$ with $\ell$-component $U(t)$.

* If $r<\ell$, the $r$-component belongs to the upper triangular group with lower diagonal entry 1. Its order modulo $r^m$ divides $r^{2m-1}(r-1)$, prime to $\ell$. By taking powers again, equal to 1 modulo $\ell^m$ and 0 modulo $r^{2m-1}(r-1)$, then taking the limit, we get isolated $U(t)$. Local generation gives the isolated special linear group.
* This settles all sufficiently large $\ell$. Indeed fix any prime divisor $r_0$ of $\Delta$ and take $\ell>\max(r_0,v_{r_0}(\Delta))$. Continue by descending induction on the remaining primes, using the case $\ell=r$ above whenever it applies.
* If $r>\ell$, take the commutator of our inertia element with a global element whose $\ell$-component is $\operatorname{diag}(-1,1)$. This gives $U(\pm2t)$ at $\ell$ and a determinant-one matrix at $r$. The latter can be removed by the isolated $r$-group, already available by induction. Hence at every odd $\ell$ the upper group, and therefore the entire special linear group, is isolated.

At 2 we have isolated $U(2\mathbf Z_2)$. Its conjugates give the entire subgroup
$$
 \Gamma(2)=\ker\big(\mathrm{SL}_2(\mathbf Z_2)\longrightarrow\mathrm{SL}_2(\mathbf F_2)\big).
$$
Indeed at level $2^m$, $m\ge1$, matrices $1+2^m X$ of determinant one have $\operatorname{tr}(X)=0\bmod2$. The conjugates of the upper nilpotent matrix $e_{12}$ span all trace-zero matrices modulo 2. They include $e_{12},e_{21}$ and the all-ones matrix. Using conjugates of $U(2^m)$ therefore corrects each successive digit, and closedness gives the subgroup. Commutators of arbitrary global elements project modulo 2 onto the alternating group $A_3$ in $\mathrm{GL}_2(\mathbf F_2)=S_3$. Their odd components can all be removed since the isolated special linear groups generate their whole product by closedness. Thus $G$ contains the isolated inverse image of $A_3$ in $\mathrm{SL}_2(\mathbf Z_2)$.

Finally the cubic $4x^3+4Ax+1$ cutting out the nonzero 2-torsion has discriminant $16\Delta$. Its sign character is precisely the action on $\sqrt\Delta$, which factors through the cyclotomic character by the quadratic Gauss sum. This gives the displayed constraint. We have just proved that $G$ contains its whole determinant-one kernel, and the determinant maps onto $\widehat{\mathbf Z}^{\times}$. The formula follows.

## The exact image over all CM fields

Let $C=\mathbf Q^{\rm tr}(i)$ be the [field singled out by the archive](CM-TORSION.md#which-field-does-the-statement-mean). The following calculation applies to **every rational Serre curve**, in particular every curve above. Write $J$ for the image of $G_C$. Then
$$
 \boxed{J=J_2\times\prod_{\ell\text{ odd}}\mathrm{SL}_2(\mathbf Z_\ell),\qquad
 J_2=\begin{cases}
 \Gamma(2),&\Delta>0,\\
 \{g\in\mathrm{SL}_2(\mathbf Z_2):g\bmod2\in A_3\},&\Delta<0 .
 \end{cases}}
$$

By the embedding criterion for $C$, $J$ is the closed normal subgroup generated by commutators with complex conjugation $c$. Its elements have determinant one. At odd $\ell$, $c$ is diagonalizable over $\mathbf Z_\ell$ with eigenvalues $1,-1$, since $c^2=1$, $\det c=-1$ and 2 is invertible. Commuting with the isolated $U(t)$ and lower unipotents in the eigenbasis produces parameters $\pm 2t$. Thus $J$ contains the entire odd product.

At 2 choose a primitive eigenvector for eigenvalue 1 and extend it to a basis. Then $c$ has the form $\left(\begin{smallmatrix}1&b\\0&-1\end{smallmatrix}\right)$. This still sends $U(t)$ to $U(-t)$ by conjugation. For the family above, pick a global element with prescribed $U(t)$ at 2 using the full projection, commute it with $c$ and cancel all odd coordinates. Normality in $G$ and the digit argument above show that $J$ contains isolated $\Gamma(2)$.

For completeness, on a general rational Serre curve the projection at 2 is full whenever the discriminant square class has an odd prime factor. One can adjust the sign constraint by a determinant at that prime. For the remaining possibilities see [Zywina, §1.6, p. 7](https://arxiv.org/pdf/2206.14959#page=7). Square classes $\pm1$ cannot occur on a Serre curve, leaving $\pm2$. In both cases the 2-adic matrix $g=\operatorname{diag}(5,1)U(1)$ supported at 2 belongs to $G$ since the quadratic character takes 5 to $-1$, the sign of $g\bmod2$. Then $cgc^{-1}g^{-1}=U(4b-10)$ at 2. Its powers are dense in $U(2\mathbf Z_2)$ because $4b-10$ is twice a unit. The mod-2 projection is still all $S_3$, by the transposition $g\bmod 2$ and the alternating subgroup. Thus the same digit argument applies.

If $\Delta>0$ the three nonzero points of order two are real, so $c$ is trivial modulo 2 and every such commutator is trivial there. If $\Delta<0$, $c$ acts by a transposition, whose commutators with $S_3$ generate $A_3$. This proves the formula.

For example $E_A(C)_{\rm tors}=E_A[2]$ for $\Delta>0$ and is trivial for $\Delta<0$. Indeed there are no odd nonzero fixed vectors, and no primitive vector modulo 4 survives both upper and lower unipotents with parameter 2. Modulo 2 the 3-cycle fixes only zero. The opposite answers for $A=-1$ and $A=1271$ illustrate an effect of complex conjugation which ordinary point counts over $\mathbf Q$ alone miss.

## Field extension, twists and the four public clauses

This step works for the base change of **any rational Serre curve**, including the family above, and every quadratic twist of such a base change. Inside $G_C$, the subgroup $G_{FC}$ has index $[FC:C]\le d$. Its image therefore has index at most $d$ in $J$. Let $\ell>d$ be odd. Each isolated upper or lower unipotent group at $\ell$ is pro-$\ell$. Its permutation action on the cosets is trivial since $\ell\nmid d!$. Consequently **the whole isolated group is still present** over $FC$.

For a quadratic twist over $F$, the Tate action acquires a common sign character on all coordinates. To realize an isolated upper unipotent $U(t)$ on the twist, take an element of $G_{FC}$ acting by the isolated $U(t/2)$ on the original curve and square it. The sign disappears at all primes. The same holds for lower unipotents. Thus for any such twist its image over $FC$ contains the simultaneous isolated product
$$
 \prod_{\ell\text{ odd},\ \ell>d}\mathrm{SL}_2(\mathbf Z_\ell).
$$
This gives the special linear inclusion over $F$ at every $\ell>d$, including the small odd prime 3 when applicable. If $\ell=2>d$, the field is $\mathbf Q$ and twisting is trivial modulo 2. For full image over $F$ when $\ell$ is unramified there, use $F\cap\mathbf Q(\mu_\ell)=\mathbf Q$ by total ramification of the cyclotomic field at $\ell$. Thus the Weil determinant takes every value modulo $\ell$. We have a full image over $F$ in this case. Over $FC$ the determinant stays trivial.

In the notation of [the archive](https://alpo.ge/statements_only.tar.gz), choose any basis of the geometric $\ell$-torsion to obtain the required injective additive map $e$. The action in that basis is precisely the matrix action in the four clauses. The results for this family compare as follows.

| Clause | Our sufficient threshold | Conclusion |
| --- | --- | --- |
| `LargeImageAbove` | $\ell>d$ | Special linear, full when unramified |
| `StrongUniformity` | $\ell>d$ | Every matrix permitted by the disjunction |
| `SerreUniformity` | $\ell>d$, unramified | Full |
| `SerreUniformityRatAbove` | Every prime over $\mathbf Q$ | Full |

Each printed threshold implies the threshold in the table since $d\ge1$. The degree condition has essentially the right scale for arbitrary base change. Adjoining one cyclic subgroup of order $\ell$ as an unordered subgroup, by taking the fixed field of its stabilizer, costs degree $\ell+1$ because the rational image acts transitively on the projective line. Over that field the action preserves the line and cannot contain the special linear group.

**Limits.** The witness prime and irreducibility argument exploit the chosen equations over $\mathbf Q$. A curve over a number field with unrelated geometric $j$ need have neither property. All four restricted statements leave that gap. A test sensitive to the extra coordinate must study the points dividing the mark itself, beyond the action on the torsion kernel.
