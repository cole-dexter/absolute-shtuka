# The integral information in an elliptic logarithm

A local logarithm comes with a lattice, and the natural ring of scalars for this lattice can be smaller than the local integer ring. At the [tame cubic example](LOCAL-DIRECTION.md#the-first-ramification-failure) over $\mathbf Q_7$, the logarithm lattice and the local integer ring have **equal volume** but are different subgroups. Requiring an integer-ring module containing the logarithms adds precisely one layer. The calculation below works for a family of tame extensions, and the cost can be arbitrarily large.

**Status.** The formal group, reduction sequence and Kummer construction are established mathematics. The comparison of candidate integral structures and the explicit family below are project derivations. They do not identify a definition of absolute shtuka.

## Two integral objects at every finite place

Let $L/\mathbf Q_p$ be finite with integers $\mathcal O$, maximal ideal $\mathfrak m$, residue field $k$ of size $q=p^f$, valuation $v(\mathfrak m)=1$ and $e=v(p)$. For an elliptic curve $E/L$ consider
$$
 D_L=\varprojlim_n E(L)/p^nE(L),\qquad
 \Lambda_L=\log_E E(L)\subset\operatorname{Lie} E(L).
$$
Here $\operatorname{Lie} E(L)$ means the $L$-line of tangent vectors at the origin. Write the logarithm as a scalar $\ell_\eta$ after choosing a differential $\eta$ from a minimal Weierstrass equation. All coordinate formulas use the **same** differential when comparing fields, unless a change of frame is specified.

The first group records the marked extension at every $p$-power level. The Kummer cocycle of $P$ at level $p^n$ sends $\sigma$ to $\sigma Q-Q$ for $[p^n]Q=P$. Its class vanishes exactly when $P\in p^n E(L)$. The second group is the torsion-free part, in the sense of the canonical exact sequence
$$
 0\longrightarrow E(L)[p^\infty]\longrightarrow D_L
 \xrightarrow{\log_E}\Lambda_L\longrightarrow0.
$$
In particular divisibility of a logarithm in this lattice tests divisibility **modulo torsion**. With local $p$-torsion present, checking the marked point itself requires the first group. [The division extension](../deformation/MARKED-EXTENSION.md#three-coordinates-in-arithmetic)

To see the sequence, let $E_0$ be the subgroup reducing to the nonsingular locus, $E_1$ the kernel of reduction, and $E_j$ the subgroup with formal parameter in $\mathfrak m^j$ for $j\ge1$. For $j>e/(p-1)$ the logarithm identifies $E_j$ with $\mathfrak m^j$. This is an open subgroup of finite index in $E(L)$. Multiplication by any positive integer taking a point into $E_j$, followed by the logarithm and division by that integer, extends the logarithm additively to all points. Its kernel is the finite torsion subgroup. Its compact image is a full $\mathbf Z_p$-lattice since it contains $\mathfrak m^j$ and is closed under integer multiples. Completing at $p$ retains the $p$-primary part of the finite kernel. More explicitly, the inverse limit of the exact sequences with terms $E(L)_{\rm tors}/p^n E(L)_{\rm tors}$, $E(L)/p^n E(L)$ and $\Lambda_L/p^n\Lambda_L$ is exact since the left transitions are surjective. Exactness on the left at each level follows from torsion-freeness of $\Lambda_L$.

[Silverman, IV.6.4, formal logarithm](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/silverman.pdf#page=153) · [VII.2.1–2, reduction and formal group](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/silverman.pdf#page=207) · [VII.6.1–3, finite index](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/silverman.pdf#page=219)

### Determinant and degree

Set $c_L=[E(L):E_0]$, $N_L=\#\widetilde E_{\rm ns}(k)$ and $\tau_L=\#E(L)_{\rm tors}$. For $j>e/(p-1)$,
$$
 [\Lambda_L:\mathfrak m^j]=\frac{c_L N_L q^{j-1}}{\tau_L}.
$$
Indeed $[E_0:E_1]=N_L$, the $j-1$ subsequent quotients have size $q$, and $E_j$ meets torsion trivially. In additive Haar measure with $\operatorname{vol}(\mathcal O)=1$ the lattice has volume $c_L N_L/(q\tau_L)$. Thus the relative change in **negative log covolume** on the underlying $\mathbf Z$-lattice, at fixed archimedean metric, is
$$
 \log\operatorname{vol}(\Lambda_L)=\log(c_L N_L)-\log q-\log\tau_L .
$$
This is the local contribution to the change in determinant degree, before dividing by the global field degree. It follows also by comparing both lattices with $\mathfrak m^j$. Scaling the scalar lattice by $1/p$ adds $[L:\mathbf Q_p]\log p$. A global use of such local degree changes needs a finite-support or convergence argument and a metric. For example at almost all places of good unramified reduction the **formal** lattice $\log_E(E_1)/p$ is the integral tangent line. Replacing $E_1$ by the full group can change that statement at anomalous primes.

For $\Lambda_L^\vee=\{y\in L:\operatorname{Tr}_{L/\mathbf Q_p}(y\Lambda_L)\subset\mathbf Z_p\}$ the relative degree change against the codifferent $\mathcal O^\vee$ has the opposite sign. This is ordinary duality of $\mathbf Z_p$-lattices. No $\mathcal O$-stability is needed. The smallest $\mathcal O$-lattice containing $\Lambda_L$ is its span $\mathcal O\Lambda_L$. Enlarging to it adds $\log[\mathcal O\Lambda_L:\Lambda_L]$ to the local degree. This index can be nontrivial even at equal initial volumes.

### Extension and trace

For a finite extension $L'/L$ and the base-changed curve, point extension and group trace (sum over $L$-embeddings) induce maps on the completions $D$. They descend under the logarithm to
$$
 \Lambda_L\subseteq \Lambda_{L'},\qquad
 [L':L]\Lambda_L\subseteq\operatorname{Tr}_{L'/L}\Lambda_{L'}\subseteq\Lambda_L .
$$
Indeed logarithms commute with extending scalars, and the logarithm of a sum of conjugates is the sum of their logarithms. Tracing an extended point gives its degree multiple. Thus the image is all of $\Lambda_L$ when $p\nmid[L':L]$. No surjectivity for general extensions is assumed. If a minimal differential changes from $\eta$ to $\eta'=a\eta$ upstairs, convert the new scalar values back by $a^{-1}$ before tracing.

The same inclusions hold for the trace duals by the trace pairing and transitivity. Both constructions compose through any intermediate field. The first inclusion here is additive. It does **not** assert $\mathcal O_{L'}\Lambda_L\subseteq\Lambda_{L'}$. Nor does it select nonzero elements compatible with unscaled trace. [Why that element-wise requirement is stronger](../deformation/KS-HEIGHT.md#ordinary-trace-is-onto-but-a-canonical-choice-can-vanish)

## Good reduction and anomalous primes

For $L=\mathbf Q_p$ with $p\ge5$ and good reduction take $j=1$. The finite group $E(\mathbf F_p)$ has order $N_p<p^2$ by Hasse. The reduction kernel has no torsion, and the prime-to-$p$ part of the residue group lifts to torsion by unique division on the formal kernel by integers prime to $p$. Therefore
$$
 [\Lambda_{\mathbf Q_p}:p\mathbf Z_p]
   =\frac{p^{v_p(N_p)}}{\#E(\mathbf Q_p)[p^\infty]} .
$$

| Case | $\Lambda_{\mathbf Q_p}$ | Information lost if we retain only this lattice and the logarithm |
| --- | --- | --- |
| $p\nmid N_p$ | $p\mathbf Z_p$ | No $p$-primary torsion |
| $p\mid N_p$ and no rational local $p$-torsion | $\mathbf Z_p$ | No $p$-primary torsion, but division by $p$ is no longer an integral normalization on all points |
| $p\mid N_p$ with rational local $p$-torsion | $p\mathbf Z_p$ | An order-$p$ kernel in the completion |

For example, if the residue of $P$ generates the $p$-part, $P$ cannot be divisible by $p$ locally. In the last row the logarithm cannot see this residue obstruction. In the middle row $\ell_\eta(P)$ is a unit. The distinction affects [the non-CM example](../orbits/NON-CM.md) and prevents reading $v_p(\ell_\eta(P)/p)$ as a universal division depth.

## A tame family where the logarithm lattice is not an ideal

Take $p\ge5$, $1\le e\le p-2$, and $m\in L$ of valuation one. Use
$$
 E_m:Y^2=X^3+16m^2,\qquad \eta=\frac{dX}{2Y}.
$$
Here $m$ is the twist parameter. This equation has discriminant valuation four, hence is minimal. Its special fiber is a cusp with $q$ nonsingular points. The component index $c_L\le4$ by the Kodaira–Néron bound for additive reduction. Since it is prime to $p$, $\log E(L)=\log E_0$. Since $1>e/(p-1)$, $\ell_\eta(E_1)=\mathfrak m$. We can compute the entire lattice by finding the logarithms of representatives of $E_0/E_1$.

For each $a\in\mathcal O$ solve $z(1-z)=ma^3$ with $z\in\mathfrak m$ by Hensel lifting. Put
$$
 P(a)=(-4ma,4m(1-2z)),\qquad T=P(0)=(0,4m).
$$
The point $T$ has order three. For $a\ne0$, the chord formula gives
$$
 X(P(a)-T)=4(1-z)/a^2,\qquad
 Y(P(a)-T)=4(1-z)(2-z)/a^3 .
$$
Thus $-X/Y=-a/(2-z)$ reduces to $-\bar a/2$. Including $a=0$ gives all $q$ classes of $E_0/E_1$ since this parameter identifies the nonsingular cusp locus with the additive line. Their logarithms are exactly $\ell_\eta(P(a))$ modulo $\mathfrak m$.

Integrating $\eta=-da/(2(1-2z))$ near the torsion branch gives
$$
 -2\ell_\eta(P(a))=\sum_{n\ge0}\binom{2n}{n}
                  \frac{m^n a^{3n+1}}{3n+1}.
$$
This works on the entire indicated disk. After adjoining $c^3=m$ the map $(X,Y)\mapsto(X/c^2,Y/c^3)$ takes the curve to the good model with $m=1$. All the points then lie in the branch disk with parameter $ca$, of positive valuation. The formal logarithm on this disk is the convergent primitive at the branch. The pulled-back good differential is $c\eta$, giving the displayed normalization.

### The one surviving denominator

If $p\equiv1\bmod3$, put $r=(p-1)/3$ and $A=\binom{2r}{r}m^r/p$. In the additive quotient $L/\mathfrak m$ the result is
$$
 -2\ell_\eta(P(a))\equiv a+A a^p .
$$
For $p\equiv2\bmod3$ only $a$ survives.

Indeed, terms with $n\ge1$ and $p\nmid3n+1$ have positive valuation. If $v_p(3n+1)=j\ge2$ then $n\ge(p^j-1)/3>j(p-2)$ by induction, so their valuations are positive as well. At $j=1$ the first possible index is $r$ for split primes or $(2p-1)/3$ for inert primes. Later indices are larger by multiples of $p$ and thus exceed $e$. In the inert case the numerator at the first index is divisible by $p$ since $n<p\le2n$. In the split case $2r<p$ and $v(A)=r-e$.

### Consequences for the full lattice

* At inert primes or at split primes with $e<r$, $\Lambda_L=\mathcal O$.
* When $e=r$, the image of $-2\Lambda_L$ modulo $\mathfrak m$ is the image of the $\mathbf F_p$-linear map $x\mapsto x+\bar A x^p$ on $k$. Its kernel has size 1 or $p$, by solving $x^{p-1}=-1/\bar A$. Thus $[\mathcal O:\Lambda_L]$ is 1 or $p$, respectively. In the second case local $p$-torsion has order $p$ by the determinant formula. For example, at $p=7$, $t=\sqrt7$, $L=\mathbf Q_7(t)$ and $m=t(1-t)$, $\bar A=-1$ and $\Lambda_L=\mathfrak m$.
* For split primes with $r<e\le p-2$ write $s=e-r$. Every unit $a$ gives logarithm valuation $-s$. The leading coefficients after multiplication by a uniformizer to power $s$ run through all of $k$, since Frobenius on $k$ is bijective. Hence there are $q$ distinct classes modulo $\mathfrak m$, and only the zero class is integral. In particular
  $$
  [\Lambda_L:\mathfrak m]=q,\qquad \Lambda_L\cap\mathcal O=\mathfrak m,
  \qquad \mathcal O\Lambda_L=\mathfrak m^{-s},\qquad
  [\mathcal O\Lambda_L:\Lambda_L]=q^s .
  $$
  Thus $\Lambda_L$ has the same volume as $\mathcal O$ but cannot be an $\mathcal O$-module. The cost of imposing that extra linearity is $s\log q$.

### The scalar height test sees the same loss

Now take $v(t)=1$, $m=t(1-t)$ and the marked point $P(1)$. The [parameter tangent](LOCAL-DIRECTION.md#the-first-ramification-failure) satisfies $U_p(t)=-6m\ell_\eta(P(1))$. Writing $\varpi$ for a uniformizer, the normalized tangent $U_p(t)\partial_t/p$ sends the reduced source generator $\varpi\,d\log t$ to
$$
 -6\frac{\varpi}{p}(1-t)\ell_\eta(P(1)).
$$
In the last range above, this value has valuation $1-e-s$. The extension is tame, so the codifferent allows $1-e$. The missing $s$ layers coincide exactly with the saturation cost expressed in residue-field layers. This includes $p=7$, $t=\sqrt[3]7$, $s=1$. Here $\Lambda_L=\mathfrak m+\mathbf Z_7\ell_\eta(P(1))$ whereas its integer-ring span is $\mathfrak m^{-1}$.

For $p\equiv1\bmod3$ one can take $e=p-2$ and $t=\sqrt[e]{p}$. The defect $s$ grows without bound despite tame ramification. The normalized extra log cost at this totally ramified place is $s\log p/e$. This calculation distinguishes an intrinsic additive lattice from a candidate integer-linear height map. Retaining the former gives exact functorial information and does not remove the cost of the latter or supply an archimedean bound.

## Extension to every tame ramification index

The small-index calculation has a more general form. Keep $p\ge5$, $v(m)=1$ and now assume only $p\nmid e$. Put $d=\operatorname{ord}_{(\mathbf Z/3)^\times}(p)$, so $d=1$ for split primes and $d=2$ for inert primes. Define
$$
 r_i=\frac{p^{di}-1}{3},\qquad r=r_1,\qquad
 s(e)=\max_{i\ge0}\big(ei-r_i\big).
$$
The first defect occurs just above $e=r$, although the critical index itself has a separate residue test. For every $e>r$ the scalar defect is **exactly $s(e)$**. In particular it is unbounded as the tame ramification increases even at a fixed prime.

### Parametrizing all logarithms

No restriction on $e$ is needed for the convergent expansion above. In fact $a\mapsto P(a)-T$ is a bijection $\mathcal O\to E_0(L)$. The parameter $-a/(2-z)$ is congruent to $-a/2$ modulo $\mathfrak m$ and is a convergent power series with all nonlinear coefficients in $\mathfrak m$. It is bijective by Hensel lifting. The parameter $u=-X/Y$ itself identifies $E_0$ with $\mathcal O$ as sets. On $E_1$ this is the formal coordinate. For a unit $u$, substituting $X=U/u^2$ gives $U^2=U^3+16m^2u^6$. Nonsingular reduction requires $U\equiv1$ and gives a unique lift since the root is simple. Thus the values
$$
 F(a)=-2\ell_\eta(P(a)),\qquad a\in\mathcal O
$$
run through $\Lambda_L$, using that $-2$ is a $\mathbf Z_p$-unit and the component index is prime to $p$. The subgroup $E_0$ is pro-$p$ by its reduction filtration. Consequently the number of zeros of $F$ equals $h=\#E(L)[p^\infty]$. The determinant formula above gives $\operatorname{vol}(\Lambda_L)=1/h$, since the prime-to-$p$ torsion accounts for the entire component quotient. For the last assertion, multiplication by $c_L$ is invertible on $E_0$, so every component class has a unique lift killed by $c_L$.

### The lowest term of the logarithm

For $a\ne0$, write $b=v(a)$. In the series for $F(a)$, the term at index $n$ has valuation
$$
 n+(3n+1)b+e\left(v_p\binom{2n}{n}-j\right),\qquad j=v_p(3n+1).
$$
If $d=2$, then for each odd $l\le j$, $n\bmod p^l=(2p^l-1)/3>p^l/2$. Legendre's factorial valuation formula shows that
$$
 v_p\binom{2n}{n}
   =\sum_{l\ge1}\left\lfloor\frac{2(n\bmod p^l)}{p^l}\right\rfloor
   \ge\lceil j/2\rceil .
$$
For $d=1$ use the trivial lower bound zero. In both cases take $i=\lfloor j/d\rfloor$. Then $n\ge r_i$ and the displayed term valuation is at least
$$
 b+(1+3b)r_i-ei.
$$
Equality is achieved at $n=r_i$, where $j=di$. Indeed for $l\le di$ the residue of $r_i$ is $(p^l-1)/3$ whenever $p^l\equiv1\bmod3$ and $(2p^l-1)/3$ otherwise. There are no further carries. Every other $n$ with this $i$ gives strictly greater valuation.

The minimum over $i$ is unique except when $e=(1+3b)p^{d(i-1)}r$ for some $i\ge1$, by taking successive differences. Tameness leaves only $i=1$. In particular for units $a$ with $e\ne r$ there is no cancellation at the minimum and $v(F(a))=-s(e)$. If $e>r$ then every nonunit gives larger valuation. Thus $\mathcal O\Lambda_L=\mathfrak m^{-s(e)}$. With $m=t(1-t)$, $v(t)=1$ the preceding codifferent calculation gives the loss $s(e)$ at the marked point.

### The residue exception and the determinant

If $e<r$, the linear term of $F$ dominates, and Hensel lifting gives $\Lambda_L=\mathcal O$. In general $h=1$ unless $e=(1+3b)r$ for some integer $b\ge0$. At such an index put
$$
 A_b=\binom{2r}{r}\frac{m^r\varpi^{\,b(p^d-1)}}{p^d}.
$$
This is a unit by the carry count. The series $\varpi^{-b}F(\varpi^b x)$ has integral coefficients tending to zero and reduces to $x+\bar A_b x^{p^d}$. Its derivative reduces to 1. Every residue root lifts uniquely, and all nonzero roots of $F$ must have valuation $b$ by the unique-minimum test elsewhere. Therefore $h$ is the kernel size of this additive polynomial on $k$, either $1$ or $p^{\gcd(d,f)}$. In the latter case the nonzero roots form a coset of the multiplicative group of the fixed field of the $p^d$ power map.

At $e=r$ this also computes $\Lambda_L$ itself as the preimage in $\mathcal O$ of the image of the residue map. Indeed the derivative condition lets us lift any desired value with admissible residue. For $e>r$ the exact saturation index is
$$
 [\mathcal O\Lambda_L:\Lambda_L]=q^{s(e)} h .
$$
Thus with larger ramification the cost of passing to an integer-ring lattice can include **another** contribution from local torsion beyond the loss measured by the scalar at the mark.

For instance over $\mathbf Q_7(\sqrt[8]{7})$ with $t=\sqrt[8]{7}$ and $m=t(1-t)$, one gets $s(8)=6$ and $b=1$ with $\bar A_1=-1$. The scalar loses six layers, but the saturation costs seven. More generally with $p$ fixed and $e$ tending to infinity through indices prime to $p$, the maximizing $i$ is $(\log e)/(d\log p)+O_p(1)$ and $r_i=O_p(e)$ by the successive differences. In the totally ramified family $t=\sqrt[e]p$, the scalar cost after normalization by the extension degree is
$$
 \frac{s(e)\log p}{e}=\frac{\log e}{d}+O_p(1).
$$
This grows even though the normalized local contribution from the different stays bounded by $\log p$. The statement is local. It does not estimate the sum of the discriminant terms at other primes of the corresponding number field.

## The optimal correction for the proposed tangent

The calculation gives the worst loss over **all** parameters in a local field. Keep $p\ge5$ and the same $d,r_i$. Put
$$
 s_p(e,a)=\max_{i\ge0}(ei-a r_i),\qquad a\ge1 .
$$
Thus $s(e)=s_p(e,1)$. Write $D_L^{\rm diff}$ for the different exponent. Let $\delta_L(t)$ be the least nonnegative integer such that
$$
 \phi_p\big(\mathfrak m^{\delta_L(t)} JH_t\big)
          \subseteq \mathfrak m^{-D_L^{\rm diff}}.
$$
Here $JH_t$ is the [reduced source](LOCAL-DIRECTION.md#an-integral-test-that-sees-every-unramified-contact). In particular its generator is $\varpi\,d\log z$ at a contact, and $dt$ in the interior. The map is the specific normalized tangent $\phi_p=\mathbf U_p/p$ of that note.

**Contacts.** If $v(z)=a\ge1$ at the contacted label and $p\nmid e$, then
$$
 \delta_L(t)=s_p(e,a).
$$
By relabeling we can take $z=t$. The transformations $1-t$ and $1/t$ lift on $w^3=t(1-t)$ by $w\mapsto w$ and $w\mapsto -w/t$ respectively. They preserve the tangent by the transport law. Now $v(m)=a$ and $d\log t(\mathbf U_p)=3(1-t)F(1)$ by the same branch expansion, without any minimality requirement on this twist. In the lowest-term argument the values to minimize become $a r_i-ei$. With $p\nmid e$, ties occur only when $e=a r$, in which case the minimum is zero. Cancellation then causes no loss. Otherwise the valuation is exactly $-s_p(e,a)$. Multiplying by $\varpi/p$ contributes $1-e$, just the tame codifferent exponent.

**Interior.** With $p\nmid e$, an interior point has
$$
 \delta_L(t)=\max\{0,1-b+s_p(e,3b)\}.
$$
Here $b$ is the valuation of a local parameter for the difference between the point on $E:Y^2=X^3+16$ and the torsion lift of its reduction fixed by a power of the [CM Frobenius](LOCAL-DIRECTION.md#why-the-connection-matters). All data can be taken over an unramified extension. Indeed $w$ and the CM coefficients require at most unramified extension, and the Frobenius fixed-point equation has unit derivative. If the difference is zero take $\delta_L(t)=0$ directly.

To prove the formula, translate this difference by the torsion point $(0,4)$. Write the resulting point as $(-4y,4(1-2z))$ on the branch $z(1-z)=y^3$, $v(z)>0$. Translation on the good model preserves parameter order, so $v(y)=b\ge1$. Its logarithm equals that of the original point. In the branch series with $m=1$ and input $y$, the values to minimize are $b+3b r_i-ei$. Up to a unit the series is $U_p(t)$ because $w$ is a unit. The only possible tame tie has $e=3br$, giving valuation at least $b$ and hence no loss. Otherwise the valuation is $b-s_p(e,3b)$. Dividing by $p$ and comparing with the codifferent proves the claim.

**Uniformly, including wild ramification,**
$$
 \delta_L(t)\le\max\{0,s_p(e,1)+e-1-D_L^{\rm diff}\}
                \le s_p(e,1).
$$
Indeed the same minima bound valuations from below even in case of ties, and the different exponent is at least $e-1$. In the tame case the last bound is sharp over each field and every simple contact attains it.

### How much does this cost across a number field?

For $[K:\mathbf Q]=n$ and $t\in K\setminus\{0,1\}$, define the extra degree charged by these corrections alone as
$$
 C(K,t)=\frac1n\sum_{v\mid p,\ p\ge5}\delta_{K_v}(t)\log q_v .
$$
The worst possible charge is
$$
 \sup_{[K:\mathbf Q]=n,\ t\in K\setminus\{0,1\}} C(K,t)
          =\big(\tfrac34+o(1)\big)n .
$$
In particular, although the charge is bounded in each fixed degree, it admits no absolute constant bound as the field varies.

**Upper bound.** The function $s_p(e,1)/e$ is nondecreasing in $e$. Using $\sum_{v\mid p}e_v f_v=n$ thus gives
$$
 C(K,t)\le \sum_{p\ge5}\frac{s_p(n,1)}n\log p
 =\sum_{p\ge5}\sum_{j\ge0}
   \max\left(0,1-\frac{p^{dj}(p^d-1)}{3n}\right)\log p .
$$
The equality sums the positive successive differences in the defining maximum. All terms except $d=1,j=0$ require $p=O(\sqrt n)$ and there are $O(\log n)$ possible indices per such prime, giving $o(n)$ in total. The leading sum is
$$
 \sum_{\substack{p\equiv1\bmod3\\p\le3n+1}}
 \left(1-\frac{p-1}{3n}\right)\log p
 =\frac{1}{3n}\int_2^{3n+1}\vartheta_1(x)\,dx
 \sim \frac{3n}{4},
$$
by the [prime number theorem in arithmetic progressions](https://kskedlaya.org/ant/chap-primes-in-ap.html#chap-primes-in-ap-6), where $\vartheta_1(x)=\sum_{p\le x,\ p\equiv1\bmod3}\log p$.

**Matching examples.** Let $M$ be the product of the primes in this leading sum that do not divide $n$. Omitting the other primes costs at most $\log n$, so $M>1$ for large $n$. Take $t=\sqrt[n]M$ and $K=\mathbf Q(t)$. At every $p\mid M$ the equation is Eisenstein, the extension is totally and tamely ramified, and $t$ is a uniformizer. Thus $K$ has degree $n$ and all those places attain the upper bound simultaneously.

These examples have absolute logarithmic height $h(t)=\log M/n\to3/2$. So this extra cost can grow even for parameters of bounded height. It concerns only the integrality of this proposed tangent into the codifferent. It neither obstructs the desired height inequality itself nor estimates an archimedean comparison.

### A reproducible check by point multiplication

The following SageMath 10.7 calculation checks 82 contact valuations, including the second and third changes of minimizing index at 7. It uses the group law on the twist. With $Q=[3p^5]P$ deep enough, the valuation of $-X(Q)/Y(Q)$ is that of the formal logarithm. If $a\ge3$ the displayed model can be nonminimal, but its formal group law and normalized logarithm at the origin are still integral and convergent on the required disk, respectively. The assertion on precision excludes readings known only as a lower bound. This sample omits first-threshold ties where cancellation can change the valuation.

```python
from sage.all import Qp, PolynomialRing, EllipticCurve

for p, indices in [(5, [7,8,9,14,21,31]), (7, [8,12,15,16,20,101,103]),
                   (13, [3,4,5,53])]:
    d = 1 if p % 3 == 1 else 2
    L = Qp(p, 30)
    x = PolynomialRing(L, "x").gen()
    for e in indices:
        t = L.extension(x**e - p, names="t").gen()
        for a in range(1, 6):
            if 3*e == a*(p**d - 1):
                continue
            u = t**a
            m = u*(1-u)
            E = EllipticCurve(t.parent(), [0, 16*m*m])
            P = E([-4*m, 4*m*(1-2*u)])
            Q = (3*p**5)*P
            H = -Q[0]/Q[1]
            assert H.precision_relative() > 0 and (p-1)*H.valuation() > e
            loss = max(e*i - a*((p**(d*i)-1)//3) for i in range(8))
            assert H.valuation() - 5*e == -loss
```
