# What the field extension changes

**11 December 2026** · [Open the experiments](https://cole-dexter.github.io/absolute-shtuka/#research/fields) · [Starting comparison](ISOGENIES.md)

We previously found two sensible measurements that agreed on odd-degree isogenies and disagreed on a degree-two quotient. Three follow-up tests show what each measurement retains.

| Question | Result | Check it |
| --- | --- | --- |
| Can we recover the differential reading at 2? | Yes, on good models. The lengths of finite flat subgroups recover the correction. The result has a different field-extension law from a reduced contact. | [Degree two](https://cole-dexter.github.io/absolute-shtuka/#research/fields?view=flat) |
| Can we explain one count per prime? | Requiring Frobenius to be injective on a nonzero quotient of the contact ring after reduction selects exactly one layer. There is also a sharp test for rules that may depend on the field. | [One count](../orbits/CONTACTS.md) |
| Can the radical and field discriminant control the closest shift? | They give an upper bound. Holding their normalized product fixed across a field extension still permits arbitrarily large improvement factors as the curve varies. | [Closest lift](https://cole-dexter.github.io/absolute-shtuka/#research/fields?view=lifts&r=1013) |

These are independent calculations in classical arithmetic geometry. They concern specified lattices, integral models and a particular distance on shifts. The proposed absolute comparison, its relation to these choices, and a height bound for the arithmetic points remain open. The scripts check explicit identities and examples. They do not constitute formal proofs. We make no claim of priority.

## Two different lattices at 2

### A measurement from finite flat subgroups

Let $R$ be a local number ring completed at a prime above 2, with uniformizer $\pi$ and $v(\pi)=1$. Write $e=v(2)$. Suppose $E$ has good reduction and its three nonzero points of order two are rational over the fraction field. Each $P$ determines a finite flat subgroup $H_P$ of rank two on the good model, the closure of the identity and $P$. Write

$$
d_P=\operatorname{length}_R(\omega_{H_P}),\qquad D_E=\max_P d_P .
$$

Here $\omega_H$ denotes differentials at the identity. If $P$ reduces away from the identity the two sections are disjoint and $d_P=0$. Otherwise, in a formal parameter $t$ at the identity the union has equation $t(t-t(P))=0$. Differentiating at zero gives $d_P=v(t(P))$. Thus a length measures how closely those sections approach. See [Conrad, *Isogenies and level structures*, §1](https://virtualmath1.stanford.edu/~conrad/248BPage/handouts/level.pdf#page=2).

For $q:E\to E'$ of degree two between good models, let $q^*\nu'=\kappa\nu$ in integral Néron frames. Write $k=v(\kappa)$. Pullback of the relative cotangent sequence to the identity gives $\omega_{E'}\to\omega_E\to\omega_{\ker q}\to0$. The first map is multiplication by $\kappa$, so $k$ is exactly the kernel length. The dual length is $e-k$ by composition. The finite flat hypothesis matters here. On an additive special fiber an isogeny of Néron models can have a positive-dimensional kernel. In particular, in the original example the forward map has unit differential on the additive identity component. It is surjective there, while the composite with the dual induces the zero map $[2]$ on that additive group. The dual kills the whole special identity component. We make no finite flat assertion there.

There is a way to compute $D_E$ even from the selected kernel length alone. The three lengths have the form $b,b,D_E$. Indeed any two different nonzero 2-torsion points add to the third. If two depths differ, the depth of their sum is the smaller one, by the formal filtration. Their sum **as three lengths** is $e$. To see this, factor the formal multiplication series $[2](t)$ by Weierstrass preparation. The reduction has finite order of vanishing since multiplication by 2 has finite kernel on the good fiber. The distinguished polynomial has as roots zero and precisely the nonzero 2-torsion parameters in the formal group, each simple in characteristic zero. Comparing the coefficient of $t$ with 2 gives the sum. The remaining points have length zero.

Consequently

$$
D_E=\max(k,e-2k),\qquad
D_{E'}=\max(e-k,2k-e).
$$

If $k$ is a smaller length the other one equals $e-2k$. If it is largest, $k\ge e/3$ and the formula still holds. No choice of target labeling enters these maxima.

In the [earlier notation](ISOGENIES.md#the-comparison-over-a-number-field) $m$ is the minimum valuation of the three differences of marked abscissas, $r$ the pole order of the Legendre parameter, and $s$ the indicator of a contact. The [formal-parameter argument](ISOGENIES.md#why-the-two-corrections-vanish-in-odd-degree) on each good model gives $m=-2D_E$. Use the lattice

$$
M_E^{\rm flat}=\pi^{r-2D_E}\lambda(1-\lambda)\partial_\lambda
\cdot R =\pi^{m+s}M_\lambda.
$$

The first expression uses the logarithmic chart and the three subgroup lengths. Substituting into the [exact derivative identity](ISOGENIES.md#separating-the-differential-from-the-integral-correction) cancels both spacing and contact corrections. The exponent is $2k-e$ for degree two. More generally the same formula for the lattice gives $2v(\kappa)-v(\deg q)$ for any isogeny between such good models. This follows with independent orderings because the minimum spacing does not depend on an ordering. For a related comparison using modular curves and duality see [Boxer and Pilloni, Proposition 3.2 and Lemma 3.7](https://epiga.episciences.org/10034/pdf#page=7).

### Explicit good models for the original counterexample

[Run the exact check](../../scripts/check_flat.py) · [Compare the readings](https://cole-dexter.github.io/absolute-shtuka/#research/fields?view=flat)

Start over $K=\mathbf Q_2(\zeta_3)$ with a primitive cube root of unity. In the [original example](ISOGENIES.md#two-breaks-the-extension-to-arbitrary-markings) the parameters are $\zeta_3^2$ and $4$. Replacing the source coordinate by $x=\zeta_3 z$ yields

$$
f(z)=z^3+z^2+z,\quad g(x)=x^3-5x^2+4x,\quad
q(z,y)=\left((z+1)^2/z,\ y(1-1/z^2)\right).
$$

The source and target equations are $y^2=f(z)$ and $y'^2=g(x)$. This quotient preserves the displayed invariant differential. To construct a good model choose a flex $(c,b)$ with $b^2=f(c)$ and $3c^4+4c^3+6c^2-1=0$, and take $u^3=2$. Set $L=K(c,b,u)$.

For the next paragraph normalize $v(2)=1$. Put $T=c-1$. The polynomial $3T^4+16T^3+36T^2+36T+12$ has one Newton slope, giving $v(T)=1/2$. Using

$$
3(T^2+2)^2=-16T^3-24T^2-36T,\qquad
b^2-c^2=3(T^2+2)-4+4T+T^3
$$

gives $v(T^2+2)=5/4$ and $v(b^2-c^2)=5/4$, each by a unique lowest term. The two factors $b-c,b+c$ differ by $2c$ of valuation 1, so each has valuation $5/8$. This forces ramification index 8 in $K(c,b)$ since its degree is at most 8. Adjoining $u$ forces a further factor of 3. Thus $[L:K]=24$ and the extension is totally ramified.

Return to $v_L(2)=24$. Let $M=f'(c)/(2b)$ so $M^2=3c+1$. Set $z=c+U^2X,\ y=b+M U^2 X+U^3Y$ with $U=u$. The flex condition cancels the quadratic term, leaving

$$
Y^2+(2M/U)XY+(2b/U^3)Y=X^3.
$$

Use the same change for $g$ at the image flex $c'=(c+1)^2/c,\ b'=b(1-c^{-2})$, with $M'^2=3c'-5$ and $U'=u^2$. The image flex identity is checked in the script. The valuations of $(U,b,M)$ are $(8,0,6)$ and those of $(U',b',M')$ are $(16,24,0)$. Both equations are integral with unit discriminant. Each minimal differential gains its factor $U$ or $U'$, so $k=16-8=8$.

On the source the roots $0,\zeta_3,\zeta_3^2$ all reduce away from $c$. On the target the roots $0,1,4$ have differences from $c'$ of valuations $24,0,24$. Using $d_P=-v_L(X(P))/2$ for points reducing to the identity gives lengths $8,8,8$ and $4,16,4$. The forward kernel is at $z=0$ and the dual kernel at $x=1$. The viewer puts each kernel first.

| Local exponent | Over $L$ | After a further tame extension of index 3 |
| --- | ---: | ---: |
| Logarithmic derivative | −24 | −72 |
| Count each contact once | −23 | −71 |
| Use subgroup lengths | −8 | −24 |
| Pull back the integral differential | −8 | −24 |

### Why a single rule cannot do both jobs here

Good models remain good under extension, so $2k-e$ scales by the relative ramification index $a$. The source has no contact while the target does. Any contact weight satisfying the exact logarithmic trace law on that target changes from $w$ to $aw-(a-1)$, as [derived from the residue sequence](../orbits/CONTACTS.md#where-the-logarithmic-different-comes-from). Keep the ordinary logarithmic lattice at noncontacts. The resulting tangent exponent then changes from $T$ to $aT-(a-1)$. Even if it matched the differential downstairs it would miss by $a-1$ upstairs for $a>1$.

Thus the finite flat calculation repairs the differential comparison in this setting. It also shows why imposing both extension laws on this same contact lattice fails. A broader theory could keep separate lines and a map between them. These calculations leave that construction open.

## Same product, arbitrarily different minima

[Try the family](https://cole-dexter.github.io/absolute-shtuka/#research/fields?view=lifts&r=1013) · [Exact arithmetic](../../scripts/check_lifts.py) · [Every quadratic field for the original three curves](QUADRATIC.md)

Use the [node condition](../RESEARCH.md#one-condition-per-prime) on the semistable curves below. A shift $m$ must make $X+m$ vanish at each plane node modulo its prime. In an extension we recompute this condition **once per bad place**, using the same minimal equation. Minimize the root mean square of $|\gamma+\sigma(m)|$ over all embeddings, counting complex conjugates separately. The real number $\gamma$ is the holomorphic coefficient of $[X\omega]$ in that equation. This measures the varying part of the lift. It does not include the constant antiholomorphic component of its full norm.

Write $J$ for the product of the bad prime ideals, each once. Put

$$
C_K=(|D_K|\,\mathrm N J)^{1/[K:\mathbf Q]} .
$$

The log of this product is the familiar normalized discriminant plus normalized log radical when the contacts are exactly the bad primes. We first record a general bound and then show what it leaves open.

### What the product controls

For any nonzero integral ideal $J$ in a field of degree $d$, every coset translated by any archimedean vector in $K\otimes\mathbf R$ contains a point of root mean square distance at most $C_K/2$ from the origin.

Use the unnormalized Euclidean norm with a sum over all $d$ embeddings. The Euclidean dual of the lattice $J$ is the coordinatewise conjugate of $\mathfrak D_K^{-1}J^{-1}$ by the trace pairing. Each nonzero element of this fractional ideal has absolute field norm at least $1/(|D_K|\mathrm N J)$, by containment of its principal ideal. The arithmetic–geometric mean inequality bounds the first dual minimum below by $\sqrt d/C_K$. Banaszczyk's transference inequality bounds the product of this minimum and the covering radius by $d/2$. Divide the resulting radius by $\sqrt d$ to get the stated bound. This is a rank-one application of classical transference. See [Bost and Künnemann, Theorem 3.7.2, (3.54)](https://webusers.imj-prg.fr/~vincent.maillot/Arakelov/0036/BostKuennemann-07-01-11.pdf#page=46).

### A family with all three points of order two rational

For $k\ge0$ choose

$$
r=16k+5,\quad f=4k+1,\quad g=144k+37=9r-8,\quad
a=fg,\quad P=ar,\quad n=17r-16 .
$$

Keep $P$ squarefree. These three odd factors $f,g,r$ are pairwise coprime since $r=4f+1$ and $g=36f+1=9r-8$. Also $P\equiv1\bmod4$. Consider

$$
Y^2+XY=X^3+\frac{n-1}{4}X^2+2aX .
$$

Completing the square gives $X(X+S)(X+T)$ with $S=(n+r)/8=g/4$ and $T=(n-r)/8=2(r-1)$. Thus $a=(r-1)S$. With abscissas ordered $-S,0,-T$, the parameter is $\lambda=r/g$. Its primitive triple is

$$
r+8(r-1)=9r-8,\qquad \operatorname{rad}\big(r\cdot8(r-1)\cdot(9r-8)\big)=2P.
$$

Here $8(r-1)=32f$. The invariants are $\Delta=4a^2(n^2-128a)=(2P)^2$ and $c_4=n^2-96a$. At primes dividing $2a$, $c_4$ is a unit since $n$ is odd and $\gcd(n,a)=1$ by $n^2-128a=r^2$. At primes dividing $r$, we have $a\equiv2$ and $n\equiv-16$, so $c_4\equiv64$. The models are minimal with multiplicative reduction at precisely the contact primes, and stay so after base change.

At primes dividing $2a$ the node is at $X=0$. At primes dividing $r$ the colliding roots give $X=-n/8$. Hence $m$ is zero modulo $2a$ and congruent to $n/8\equiv-2$ modulo $r$. These conditions give the coset $P-a+2P\mathbf Z$.

### Bounding the center without estimating periods numerically

The compact oval runs from $-S$ to $-T$. With $\omega=dX/(2Y+X)$, the average $\int X\omega/\int\omega$ on this oval lies strictly between these endpoints. As in the [period calculation](../RESEARCH.md#one-condition-per-prime), the average equals $\gamma-\pi/A$, where $A$ is the area in the $\omega$ frame. Translation and scaling of the cubic give

$$
A=\frac{\pi^2}{S\,\operatorname{AGM}(1,\sqrt{1-\lambda})\,\operatorname{AGM}(1,\sqrt{\lambda})}.
$$

The factor $S$ comes from rescaling the differential by $1/\sqrt S$. Since both means are at most one, $\pi/A\le S/\pi<T$. It follows that $-S<\gamma<0$. Put $v=a-\gamma$, so $a<v<a+S<P$.

### The change of field

Over the rationals the closest shift is $P-a$, at distance $P-v$. Over $K=\mathbf Q(\sqrt P)$ the discriminant is $P$. Every odd bad prime ramifies tamely and 2 is unramified. The new ideal is

$$
J=2\sqrt P\,\mathcal O_K
=\{Pj+\sqrt P\,b:j,b\in\mathbf Z,\ j\equiv b\bmod2\}.
$$

Its norm is $4P$. Thus $C_K=\sqrt{P\cdot4P}=2P=C_{\mathbf Q}$. The smaller distance is possible because extending the original ideal and imposing one residue condition at each place are distinct operations.

In the coset $P-a+J$, the squared distance of a shift is

$$
(P(1+j)-v)^2+P b^2 .
$$

For even $j$ the optimum is the rational shift. For odd $j$ the two optima are $-a\pm\sqrt P$ with distance $\sqrt{v^2+P}$. Their improvement factor is

$$
\frac{P-v}{\sqrt{v^2+P}}
>\frac{P-a-S}{\sqrt{(a+S)^2+P}}
=\frac{r-2}{\sqrt{1+(r-1)/(rS)}}
>r-\frac94 .
$$

The final step uses $(1+x)^{-1/2}\ge1-x/2$ and $4S=9r-8>8(r-2)$. In particular the odd choices always win. The factor is less than $r-1$ since $v>a$.

| $r$ | $P$ | Common $C$ | Proved improvement factor |
| ---: | ---: | ---: | ---: |
| 5 | 185 | 370 | $>2.87$ |
| 53 | 323,141 | 646,282 | $>50.78$ |
| 149 | 7,348,829 | 14,697,658 | $>146.78$ |
| 1,013 | 2,334,536,501 | 4,669,073,002 | $>1010.77$ |
| 10,005 | 2,252,951,282,685 | 4,505,902,565,370 | $>10002.77$ |

**Infinitely many parameters work.** For each odd prime $p$ at most three residue classes of $k\bmod p^2$ are forbidden by square divisibility of the three linear factors. The factors are pairwise coprime, and at 3 the last factor is always a unit. For the primes up to $Y$ the Chinese remainder theorem gives density at least $\prod_{p>2}(1-3/p^2)>0$. For $0\le k<X$ the primes beyond $Y$ that can matter are at most a constant times $\sqrt X$. Counting their forbidden classes loses at most $3X/(Y-1)+O(\sqrt X)$ candidates. Choose $Y$ large and then $X$ large. This proves positive lower density, so the factor is unbounded.

**Scope.** The product agrees within each pair of fields. It grows as $r$ grows. The examples are consistent with the upper bound, and the projective height of $\lambda$ is just $\log(9r-8)$. They rule out inferring a field-independent *relative* comparison of these minima from preservation of the product alone. They give no counterexample to abc and no proof of a height inequality.

## One extra condition restores the minimum

[Switch on the averaging test](https://cole-dexter.github.io/absolute-shtuka/#research/fields?view=lifts&r=1013&average=1)

Let $F/K$ have degree $d$ and let $J_K,J_F$ be the products of contact primes counted once, with the same contacts pulled up. Suppose the shift coset is $m_*+J_K$ over $K$, and the center at every embedding upstairs comes from the corresponding embedding downstairs. Ask that the average of a permitted shift over the $d$ conjugates above $K$ still be permitted over $K$. The largest additive lattice upstairs satisfying this requirement is

$$
\widetilde J_F=J_F\cap\operatorname{Tr}_{F/K}^{-1}(dJ_K).
$$

Use $m_*+\widetilde J_F$. This keeps every original shift and is independent of the choice of $m_*$ in the original coset. Mean squared distance cannot increase under averaging over the embeddings above each embedding of $K$. Equality requires all values in each such group to agree, hence the shift to lie in $K$. The minimum and the entire set of minimizers are therefore preserved.

**Exact cost.** Write $s_v$ for the contact indicator. For a place $w$ over $v$, the trace of $\mathfrak p_w^{s_v}$ in the local field has exponent $\lfloor(\delta_w+s_v)/e_w\rfloor$. Indeed its trace lies in $\mathfrak p_v^i$ exactly when $\mathfrak p_w^{s_v-e_w i}$ lies in the inverse different. Summing over the places above $v$ takes the minimum of the exponents. Put $c_v=\min_{w\mid v}\lfloor(\delta_w+s_v)/e_w\rfloor$. Since $\delta_w\ge e_w-1$, we have $c_v\ge s_v$. The inclusions $dJ_K\subseteq\operatorname{Tr}(J_F)\subseteq J_K$ give

$$
[J_F:\widetilde J_F]=[\operatorname{Tr}(J_F):dJ_K]
=\prod_v(\mathrm N v)^{v(d)+s_v-c_v}\le d^{[K:\mathbf Q]}.
$$

The normalized log index is at most $\log(d)/d$. This is an additive restriction relative to the chosen lower field. It need not be an $\mathcal O_F$-ideal or have the same compatibility in every tower.

For the quadratic family the trace of $Pj+\sqrt P\,b$ is $2Pj$. Requiring it to be in $4P\mathbf Z$ means precisely that $j$ is even, which also makes $b$ even. This single parity condition has index two and excludes both new minimizers. The original shift wins again. The discarded coset is exactly where the arbitrarily large improvements occur.

**Follow-up.** Requiring inclusion and averaging through every field gives a [largest compatible additive group](DESCENT.md). In two conjugate cubics this condition loses all irrational directions. The [nearest lifts in their common splitting field](TOWERS.md#the-nearest-lifts-in-the-normal-closure) form three-element orbits. Finding a descent condition that preserves full rank in general and yields a new height estimate remains open.
