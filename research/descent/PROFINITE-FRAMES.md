# Every finite test passes, yet the marks disagree

[Simultaneous quotient](../jets/MIXED-QUOTIENT.md) · [One altered prime](FRAME-DESCENT.md) · [Any finite set of changes](UNIT-DETECTION.md) · [Numerical checks](../../scripts/check_profinite_frames.py)

**Project derivation for review.** On the fixed cubic the common-line test eliminates changes at finitely many primes. Here we classify *all* changes that survive if the unit is allowed to vary from one finite test to the next. The ambiguity is exactly two $3$-adic parameters. For the simplest example, the local point changes at a set of primes of density $3/8$, while its reduction at **every** prime stays the same. We give two ways of excluding every such example.

## The precise recognition problem

Keep the rational curve $E:Y^2=X^3+576$ and the point $P=(-15/4,183/8)$. At each $p\ge5$ allow a mark $Q_p\in E(\mathbf Z_p)$. Use the [local comparisons](WITT-FRAMES.md#adding-a-marked-point) over the identity of the reduced curve. At every finite list of primes, orders $m_p$ and precisions $N_p$, require a single
$$
                     u\in\Gamma=\mathbf Z[1/6]^\times
$$
inducing the length-one output derivatives modulo $p^{N_p}$, as in the [integral line test](FRAME-DESCENT.md#the-proposed-compatibility). This is the test on the tangent line of the [order-two quotient](../jets/MIXED-QUOTIENT.md#a-line-without-choosing-a-parameter). We ask for existence on each finite list separately. We do not assume compatible choices of $u$ between lists, nor a global Kummer extension producing the marks.

Write $P_{*,p}$ for the unique prime-to-$p$ torsion lift of the reduction of $P$. It exists since $M_p=\#E(\mathbf F_p)$ is prime to $p$. Indeed the reduction contains a point of order three, and Hasse excludes any multiple of $p$ other than $p$ for $p\ge7$. At 5 the order is six. On the kernel of reduction use $[z]$ for $z\in\mathbf Z_p$ via the formal logarithm.

For $c\in\mathbf Z_p^\times$ let $\langle c\rangle_3$ be its projection onto the roots of unity of $3$-power order. Concretely take the $3$-primary part of its residue and lift by Teichmüller. If $s=v_3(p-1)$ this root has order dividing $3^s$, so exponents from $\mathbf Z_3$ make sense.

**Classification.** All finite lists pass exactly for the families
$$
 \boxed{\begin{aligned}
      \lambda_p&=\langle 2\rangle_3^a\langle 3\rangle_3^b,\\
      Q_p&=P_{*,p}+[\lambda_p](P-P_{*,p}),\qquad
                       (a,b)\in\mathbf Z_3^2 .
 \end{aligned}}                                                         \tag{1}
$$
The parameters are unique. Only $(0,0)$ gives one rational point. The other families alter only ordinary primes, always in the disk of the original point.

### What the elliptic condition contributes

Put $w_p=\ell_E([M_p]P)/p$, and define $w'_p$ using $Q_p$. The first quantity is nonzero since $P$ is [nontorsion](../marks/RANK-CERTIFICATES.md#checking-the-generator) and the logarithm is injective on this disk. If a finite comparison passes, the reductions of the marks agree. At length $m$ and precision $N=m+1$ the [initial-slot argument](UNIT-DETECTION.md#from-the-derivative-to-the-jet) makes the target change multiplication by $u\bmod p^m$. The vertical change is the same, by commutation with the recurrence and finiteness of its vertical kernel. Multiplying the marks by $M_p$ thus gives
$$
                         w'_p\equiv u w_p\pmod{p^m}.
$$
Taking arbitrary $m$ forces $\lambda_p=w'_p/w_p$ to be a unit. The ratio determines $Q_p$ by the second line of (1), using that $[M_p]$ is invertible on the formal disk. We lose $v_p(w_p)$ digits when reading it at finite order.

At the inert primes $p\equiv2\bmod3$ the curve is supersingular, and the [marked precision theorem](WITT-FRAMES.md#adding-a-marked-point) forces $\lambda_p=1$. At the split primes the canonical CM lift has all its finite characters zero, by [the split Frobenius lift](../foundations/FROBENIUS.md#full-frobenius-on-the-untwisted-cover) and the [kernel calculation](../jets/JET-PUSHOUT.md#data-and-statement). The extension splits by the pushout, with the homomorphic splitting carrying the residue point to $P_{*,p}$. Any unit scalar on the Witt factor works there and lifts with both shifts. At the inert primes the identity works.

Consequently the exact remaining requirement on $(\lambda_p)$ is membership in the closure of diagonal $\Gamma$ in $\prod_{p\ge5}\mathbf Z_p^\times$, with value one at the inert primes. Necessity follows by demanding enough extra digits to compensate for $v_p(w_p)$. Conversely approximate the indicated scalars on a finite list to the prescribed derivative precisions. For the local comparisons themselves use the exact scalars. On each finite Witt group over $\mathbf Z/p^N$ they act by integer multiplication using any sufficiently accurate representative, since that group is killed by $p^{N+m-1}$ at length $m$.

### Which diagonal limits are invisible at inert primes?

The closure is the image of
$$
               \{\pm1\}\times\widehat{\mathbf Z}^{\,2}
                  \longrightarrow \prod_{p\ge5}\mathbf Z_p^\times,
                 \qquad (\epsilon,A,B)\longmapsto\epsilon\,2^A3^B .
$$
The map is defined by reducing exponents modulo orders in finite groups. Compactness and density of integer exponents give the assertion. Suppose the image is one at every inert prime.

* For $\ell\ge5$, fix $n=\ell^j$, $K=\mathbf Q(\mu_n)$. The classes of 2 and 3 modulo $n$th powers are independent of order $n$ by valuations since 2 and 3 are unramified. The Kummer extension $K(2^{1/n},3^{1/n})$ has relative degree $n^2$, odd. Hence it is disjoint from $K(\zeta_3)$ over $K$ as $K$ is unramified at 3. Choose arithmetic Frobenius acting by root multipliers $(\zeta_n,1)$ and then $(1,\zeta_n)$, together with conjugation on $\zeta_3$. Chebotarev gives inert primes $p\equiv1\bmod n$ with these actions after choosing a place above $p$. Raise the residue identity to $(p-1)/n$. This kills the sign and gives $A=B=0\bmod n$ by the two multiplier tests.
* For $n=2^j$ with $j\ge2$ use $K=\mathbf Q(\mu_{2n})$ so the sign again disappears. The class of 3 has order $n$ by its valuation. The class of 2 has order $n/2$, since $\sqrt2\in K$ but $2^{1/4}\notin K$ as its real field is not Galois over $\mathbf Q$ and $K$ is abelian. Indeed if $2^{n/4}$ were an $n$th power, dividing out a root of unity would give this fourth root. The classes are independent by the valuation at 3. The Kummer group therefore contains the pairs $(1,\zeta_n)$ and $(\zeta_n^2,\zeta_n)$. Both negate $\sqrt3$ and fix $i$, hence act nontrivially on $\zeta_3$. Their primes are inert, and the same residue calculation gives $B=0$ and $2A=0\bmod n$.

Here and below the Frobenius test uses $\sigma(c^{1/n})/c^{1/n}\equiv c^{(p-1)/n}$ for a prime of residue degree one on the cyclotomic base. All splitting fields used are Galois over $\mathbf Q$, so Chebotarev realizes the requested elements at chosen places away from the finitely many bad primes.

This kills every component of $A,B$ except the $3$-adic ones. These have no effect on inert primes since $3\nmid p(p-1)$ there. Thus $\epsilon=1$ too. Conversely retaining just the $3$-adic components gives (1). For a finite list choose ordinary integer exponents congruent to $(a,b)$ modulo each $3^{s_p}$, $s_p=v_3(p-1)$, and to zero modulo every $p^{N_p-1}(p-1)/3^{s_p}$. The two sets of moduli are mutually coprime across sets. For instance $(a,b)=(1,0)$ at $5,7,11$ through one digit is realized by $2^{40}$, whose respective residues are $1,2,1$.

**On the actual cubic at 7.** For $(a,b)=(1,0)$ the scalar is $2\bmod7$ and $30\bmod49$. Since the reduced point has order three, use $[16]P$ and $[79]P$ for these two precisions. These multipliers are one modulo three and match the respective scalar residues. Multiplication by $7^m$ on the formal disk kills it modulo $7^{m+1}$. Hence the new point is $(47,15)\bmod49$ and $(47,309)\bmod343$. The original point is $(33,29)\bmod49$. Both reduce to $(5,1)$.

## How often do the points change?

For $(a,b)\ne(0,0)$ put $v=\min(v_3(a),v_3(b))$. The natural density among all primes of $Q_p\ne P$ is
$$
                             \boxed{\frac{3}{8\cdot3^v}}.                \tag{2}
$$
These are changes of the full local point. No residue test on the underlying point alone observes a change.

Fix $s\ge1$, $n=3^s$, and $K=\mathbf Q(\mu_n)$. The classes of 2 and 3 modulo $n$th powers are independent of order $n$. Use valuations above 2 first. If $3^{n/3}$ were an $n$th power, $K$ would contain $\sqrt[3]3$, impossible in an abelian extension of $\mathbf Q$. This argument avoids using unramifiedness at 3.

Moreover $L=K(2^{1/n},3^{1/n})$ is disjoint from $K(\mu_{3n})$ over $K$. Otherwise the latter cubic extension would be a degree-three subfield of $L/K$. By Kummer theory this would put the class of $\zeta_n$ modulo cubes in the span of 2 and 3. Valuations exclude a nonzero exponent of 2. Adjoining $\mu_{3n}$ makes $\zeta_n$ a cube, so a nonzero exponent of 3 would again put $\sqrt[3]3$ in an abelian field. Finally $\zeta_n$ itself is not a cube in $K$.

Primes with $v_3(p-1)=s$ have density $1/3^s$. They split in $K$ and do not split in $K(\mu_{3n})$. Conditional on this, the two Kummer exponents $(x,y)$ in $(\mathbf Z/n)^2$ have the uniform count for any conjugation-invariant test by the disjointness and Chebotarev. We test $ax+by\ne0\bmod n$, invariant under simultaneous multiplication by a unit. This is exactly $\lambda_p\ne1$, by raising the residue to $(p-1)/n$. Its conditional probability is zero for $s\le v$ and $1-3^{v-s}$ otherwise.

Since $w_p\ne0$, this is also the condition $Q_p\ne P$. The tail $s\ge J$ has upper density at most $1/\varphi(3^J)$ by the congruence on $p$. We may therefore sum
$$
                  \sum_{s>v} 3^{-s}(1-3^{v-s})=\frac{3}{8\cdot3^v}.
$$
Applying the formula to differences of parameters proves uniqueness. Any rational point with these reductions would coincide with $P$ by separatedness and density of the closed points. So the positive-density changes in (2) never come from a single rational point.

The [exact script](../../scripts/check_profinite_frames.py) counts finite exponent pairs through $3^5$ and verifies 36 simultaneous choices of one unit over 12 primes, including exponents that are nonintegral rationals in $\mathbf Z_3$. Among the 78,496 primes from 5 to one million it finds

| Parameters | Primes with a change | Predicted density |
| --- | ---: | ---: |
| $(1,0)$ | 29,451 | $3/8$ |
| $(0,1)$ | 29,457 | $3/8$ |
| $(3,0)$ | 9,806 | $1/8$ |
| $(3,6)$ | 9,823 | $1/8$ |

The counts test the arithmetic. The density assertion uses the proof above.

## How to remove the ambiguity

**Compatibility under forgetting primes.** If the maps on the [integral quotient lines](../jets/MIXED-QUOTIENT.md#which-comparisons-force-a-common-scalar) form one natural family under the transitions, then one fixed global unit works across all boxes. Its image at 5 must be one, so it equals one in $\mathbf Q$ and all $Q_p=P$. The separate finite tests allowed independent choices each time.


**An alternative requiring a formal lift.** Even without requiring the same unit on different lists, suppose the derivative on each list must come from an action on the formal jet source at order two over the good base, fixing the initial elliptic projection and scaling the recurrence quotient. The [formal scalar test](../jets/FORMAL-SCALARS.md#the-fixed-projection-test) forces $u\equiv1\bmod p$ at the tested prime. Since every surviving $\lambda_p$ in (1) is a root of unity of order prime to $p$, it is distinguished by its residue. At any changed place, testing the mark through order $1+v_p(w_p)$ with one more digit of target precision therefore gives a contradiction. This argument uses only coincidence of the derivatives with the formal action. It does not evaluate formal series at arbitrary marked points.

**A height test at two fixed primes.** Suppose some $Q_q\ne P$ in (1). Then $\lambda_q\not\equiv1\bmod q$ since reduction is injective on these roots of unity. Fix a test at $q$ with $m_q>v_q(w_q)$ and $N_q=m_q+1$ to force $u\ne1$. At 5 take $m=2j$, $N=m+1$. The scalar on the vertical group is $u$ modulo $5^m$ and it must preserve $\chi_m$. The [precision theorem](../deformation/JET-PRECISION.md#the-precision-theorem) forces $u\equiv1\bmod 5^j$. Write $u=x/y$ in lowest terms with $y>0$, and $h(u)=\log\max(|x|,y)$. Then
$$
        h(u)\ge j\log5-\log2,\qquad
        \lim_{j\to\infty}\frac{\min h(u)}j=+\infty .                   \tag{3}
$$
Here the minimum runs over units realizing the two tests. The first bound is elementary since $5^j$ divides the nonzero integer $x-y$.

The stronger assertion uses the classical $S$-adic Subspace Theorem in dimension two (Schmidt and Schlickewei). For primitive integral vectors, if the product of the absolute values of two independent linear forms at each of finitely many places including infinity is below $\|(x,y)\|_\infty^{-\epsilon}$, the solutions lie on finitely many proper linear subspaces. Use $X,Y$ at $\infty,2,3$ and $X-Y,Y$ at 5. As both $x,y$ have support in $2,3$, the product equals $|x-y|_5\le5^{-j}$. Any subsequence with $h(u)\le Cj$ violates the theorem for $0<\epsilon<(\log5)/C$, since finitely many lines give finitely many ratios and none of these nonidentity ratios can persist. This proves (3). Thus even a linear log-height budget in $j$ suffices for recognition at this fixed pair.

This is a bound on the cost of imitating a mark by changing a differential. Its variables differ from those of the [fixed-orbit height inequality](../orbits/FIXED-ORBIT.md), for which we still need a uniform bound on contact depths. The classification also fixes the ground field and the integral line. Allowing a [different field for every test](UNIT-DETECTION.md#if-the-field-may-change-with-each-test) changes the answer.
