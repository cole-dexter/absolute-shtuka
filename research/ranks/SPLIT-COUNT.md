# What can be forced at a split prime?

On the orbit of $3/128$ we can rule out an entire rank having only even depths along the following sequences. Fix any $m\ge1$. At **every sufficiently large prime** $\ell$, each of the three labels at rank exactly $m\ell$ has a new contact of **odd normalized depth**. If $\ell\equiv1\bmod3$, we can require a split contact at each label. At such a prime the original point is either locally indivisible by $p$ or locally divisible by at least $p^2$. The first alternative is what we seek. The second remains possible.

The same odd-depth conclusion holds at all sufficiently large ranks supported on any fixed finite set of rational primes. A quantitative argument below allows a growing multiplier $m$ outside a sparse set of primes $\ell$.

This is our derivation using Faltings' theorem and uniform Mordell–Lang, inspired by [Voloch, Theorem 1(ii)](https://www.math.canterbury.ac.nz/~f.voloch/Pdfs/wief.pdf#page=2). The argument also gives a conditional count of the first alternative alone under an averaged form of [the orbit estimate](../orbits/DIVISION-DEPTH.md#the-remaining-estimate-stated-as-a-division-problem). Neither count identifies Alpöge's unpublished definition.

[A quantitative argument at almost all indices](../orbits/ODD-ORBIT.md) counts returning primes avoiding any fixed depth modulus. For 2 and 3 the [new product argument](NEAR-RANKS.md) gives larger counts, controls how close the first rank is to the current index and gives a separate estimate at exact rank.

## Two different counts

Use $E:Y^2=X^3+576$, $P=(-15/4,183/8)$ and $B=\{O,T,-T\}$ with $T=(0,24)$. Write $\phi:E\to E'=E/B$, $Q=\phi(P)$ and $K=\mathbf Q(\zeta)$ for a primitive cube root of unity. At each $p\ge5$, let
$$
 r_p=\operatorname{ord}(\bar Q),\qquad
 k_p=\max\{j:P\in p^j E(\mathbf Q_p)\}.
$$
Thus $r_p$ is the first contact rank, $1+k_p$ the depth at that rank after dividing the branch multiplicity by three, and $k_p=0$ the elliptic non-Wieferich condition. See the [local calculation](../orbits/DIVISION-DEPTH.md#an-exact-local-formula). Count **rational primes** split in $K$, hence $p\equiv1\bmod3$.

* **Unconditional.** Fix any integer $d\ge2$. Let $A_d(X)$ count split $p\le X$ with $d\nmid(1+k_p)$. Then
$$
 A_d(X)\gg_d \frac{\log X\,\log\log\log X}{\log\log X}. \tag{1}
$$
* **Conditional.** Let $A(X)$ count split $p\le X$ with $k_p=0$. Put $E_n=\sum_{r_p=n} k_p\log p$ over **all** good $p\ge5$. Then
$$
 \boxed{\quad \sum_{n\le Z} E_n=o(Z^3)
 \quad\Longrightarrow\quad
 \frac{A(X)}{\sqrt{\log X}}\longrightarrow\infty .\quad} \tag{2}
$$

The fixed-orbit abc estimate $E_n=o(n^2)$ implies the hypothesis of (2). We use no abc assumption over extensions of $\mathbf Q$. In (1), $d=2$ permits $k_p=0,2,4,\ldots$. Changing $d$ can change the primes found, so (1) alone does not establish infinitude for $A$.

## Fixing the exact division ideal

Write $\mathcal O=\mathbf Z[\zeta]$. For each place $\mathfrak p$ over $p$ the [division ideal](CM-CUTOFF.md#the-division-ideal) is
$$
 I_{\mathfrak p}=\operatorname{Ann}_{\mathcal O}(\bar Q).
$$
The additive exponent of $\mathcal O/I_{\mathfrak p}$ is $r_p$. Conjugating the place conjugates the ideal, since $Q$ is rational. If $I_{\mathfrak p}=I$, the [pole height bound](CM-CUTOFF.md#the-bound-includes-every-layer) gives an absolute constant $C$ for this orbit with
$$
 \log p\le C\,\mathrm N I. \tag{3}
$$

**Claim.** Fix a nonzero integral ideal $J$ of additive exponent $m$ and fix $d\ge2$. For every sufficiently large prime $\ell$ choose a prime ideal $(\alpha)$ above $\ell$. Some $p$ with $d\nmid(1+k_p)$ has a place with
$$
 I_{\mathfrak p}=J(\alpha),\qquad r_p=m\ell .
$$
If $\ell$ splits, so must $p$. We can prescribe each possible label of $[m\ell]\bar P\in B$ for that ideal. Varying $J$ for any fixed multiplier $m$ gives all three labels.

**Choosing a translate.** Pick a torsion point $U\in E'(\overline{\mathbf Q})$ with annihilator $J$. Indeed the period lattice of $E'(\mathbf C)$ is stable under $\zeta$ and homothetic to $\mathcal O$ by principality. For $J=(\gamma)$ take the class of $1/\gamma$ modulo $\mathcal O$. Let $S\in E(\overline{\mathbf Q})$ lift $U$ under $\phi$. It is torsion since $[m]S\in B$. If $3\nmid m$ we may choose $[m]S=O$ by adding an element of $B$.

We need a function testing just one translate. Take [the half](../marks/RANK-CERTIFICATES.md) $H=(12,48)$ with $[2]H=P$, a fixed $D$ with $[2]D=S$ and any nonzero two-torsion point $V=(v,0)$. Over the fixed field $F=K(D,V)$ set
$$
 R=[\alpha]H-D,\qquad f=X(R)-v.
$$
All these $R$ are nontorsion. The divisor of $X-v$ is $2[V]-2[O]$. Doubling sends both points to $O$.

Exclude a fixed finite set of places containing those over $6m$, those ramified over $\mathbf Q$, and those over primes at which $[m]Q$ reduces to $O$. At the remaining places reduction preserves the annihilator of $U$ by injectivity on $m$-torsion.

At any remaining place above $\mathfrak p$ where $f$ is a nonunit, $R$ reduces to $V$ or $O$. In either case doubling gives $[\alpha]\bar P=\bar S$, so $[\alpha]\bar Q=\bar U$ by [CM compatibility](CM-CUTOFF.md#the-division-ideal). Consequently
$$
 (I_{\mathfrak p}:(\alpha))=J.
$$
For $\ell\nmid\mathrm N J$ this leaves just $I_{\mathfrak p}=J$ or $J(\alpha)$ by prime ideal factorization. The first case would imply $[m]\bar Q=O$ and was excluded. The second gives exponent $m\ell$ by the Chinese remainder theorem. If $\ell$ splits, this ideal differs from its conjugate because it contains just one prime over $\ell$ in its factorization. Hence $p$ splits in that case. For inert $\ell$ take $\alpha=\ell$ and make no general assertion about splitting of $p$.

**Measuring the depth.** We have $p\nmid m\ell$ since $r_p$ divides the group order, which is prime to $p$ on this curve. In particular $\alpha$ is a local unit. Subtract $O$ or $V$ from $R$ to obtain a point in the formal group. Its logarithm is $\alpha\ell_\eta(P)/2$ because torsion has zero logarithm and the differential of complex multiplication is $\alpha$ in the chosen embedding. The unramified extension preserves normalized valuations and the formal logarithm is isometric. At $V$, $X-v$ has order two and unit leading coefficient by $Y^2=(X-v)(X^2+vX+v^2)$ and $3v^2$ a unit. At $O$ the leading polar coefficient is a unit. Thus
$$
 \operatorname{ord}(f)=\pm 2(1+k_p). \tag{4}
$$

**Forcing a failure of divisibility.** If every such $p$ has $d\mid(1+k_p)$, then $f$ has valuations divisible by $2d$ outside the fixed set. Hence $f=c u^{2d}$ with $u\in F^\times$ and $c$ in a fixed finite subset of $F^\times$. In the ring obtained by inverting the excluded primes, the ideal of $f$ is a $2d$-th power. Its root has class killed by $2d$, so choosing class representatives leaves only a unit modulo $2d$-th powers. The class group is finite and the unit group finitely generated.

Substituting $X(R)=v+c u^{2d}$ and $w=Y(R)/u^d$ gives
$$
 w^2=c\left(3v^2+3vc u^{2d}+c^2 u^{4d}\right).
$$
The right side has $4d$ distinct roots since the quadratic in $c u^{2d}$ has nonzero discriminant and nonzero constant term. The smooth projective model has genus $2d-1\ge3$. Faltings' theorem gives only finitely many $F$-points on this finite list of curves. They recover only finitely many $R$, whereas distinct $\alpha$ give distinct $R$ because $H$ is nontorsion. This proves the claim for each translate with a finite, ineffective exceptional set.

**Prescribing the label.** Write $\beta=\ell/\alpha$, so $\beta$ is a unit at $\lambda=1-\zeta$. The rational label is $[\beta][m]S$ since $[\alpha]\bar P=\bar S$ and $B$ reduces injectively. The factor $\beta$ permutes $B$.

* If $3\nmid m$, the three choices of $S$ above $U$ give the three possible $[m]S$.
* If $3\mid m$, the $\lambda$-exponent of $J$ is $2v_3(m)$ or $2v_3(m)-1$. Since $J=(\operatorname{Ann}(S):\lambda)$ and $\lambda\mid J$, the annihilator of $S$ is $\lambda J$. For exponent $2v_3(m)$, $[m]S$ is nonzero and the choices $S,-S$ over $U,-U$ give the two finite labels. For the lower exponent it is zero, giving infinity. Both cases occur by taking $J=(m)$ and $J=(m/3)(\lambda)$ respectively.

Only finitely many translates are needed, so we may impose their thresholds together. Different rational labels require distinct rational primes. The same [annihilator calculation in reduction](CM-CUTOFF.md#a-label-that-excludes-all-inert-primes-at-every-third-rank) proves the restrictions on the possible labels.

## All ranks supported on a fixed set of primes

**Project result.** Fix $d\ge2$ and a finite set $\mathcal S$ of rational primes. For every sufficiently large $n$ whose prime factors lie in $\mathcal S$, take **any** division ideal $I$ of additive exponent $n$. At each allowed label there is a place of that ideal at a rational prime $p$ with $d\nmid(1+k_p)$. This allows arbitrary mixtures and powers of primes from $\mathcal S$, including 2 and 3. A non-conjugation-invariant ideal forces $p$ split. So does any ideal other than $(n)$ by the [inert calculation](CM-CUTOFF.md#split-and-inert-primes-behave-differently). For instance, if any split prime divides $n$, all three rational labels can be reached by split witnesses. Without that condition this statement guarantees the three labels without specifying the splitting type at all of them.

**Proof.** Write $J=\operatorname{rad}(I)$ for the product of the distinct prime ideals in $I$, choose a generator $\gamma$ of $J$, and write $I=J(\alpha)$. Only finitely many $J$ occur, and every prime ideal dividing $(\alpha)$ already divides $J$. Choose $U,S,D,V$ as above for $J$. Thus $U$ has annihilator $J$, $\phi(S)=U$, $[2]D=S$ and $V=(v,0)$ is nonzero two-torsion. Work over $F=K(D,V)$. Exclude places above $\mathcal S\cup\{2,3\}$ and those ramified over $\mathbf Q$. The torsion used in the translates has order supported on these excluded rational primes.

At any remaining place where $X([\alpha]H-D)-v$ is a nonunit, reduction gives $[\alpha]\bar P=\bar S$ and
$$
             (I_{\mathfrak p}:(\alpha))=J .
$$
At a prime ideal dividing $J$ this forces the valuation of $I_{\mathfrak p}$ to equal the valuation of $J$ plus that of $(\alpha)$. Outside $J$ both summands vanish, and so does the valuation of $I_{\mathfrak p}$. Hence $I_{\mathfrak p}=I$ exactly. Since $\alpha$ is a unit at every remaining place, (4) gives the valuation $\pm 2(1+k_p)$. If the desired witness fails, the same finite list of twists and Faltings' theorem restrict $[\alpha]H-D$ to a finite set. For fixed $J,D$ the map from $\alpha$ to that point is injective. Since $NI\ge n$, the exceptions have bounded rank.

For the labels use the generator $\alpha\gamma$ of $I$. The reduction of $[\alpha\gamma]P$ is $[\gamma]S$. If $\lambda=1-\zeta$ does not divide $J$, adding the three elements of $B$ to $S$ gives all three labels. If $\lambda\mid J$, then $\operatorname{Ann}(S)=\lambda J$, so $[\gamma]S$ is nonzero in $B$, and changing $S,U$ to $-S,-U$ gives the other nonzero label. To pass to $[n]P$ act by $n/(\alpha\gamma)$ on $B$. This explains why a factor above 3 in $(\alpha)$ causes no difficulty. For $3\mid n$ the two possible $\lambda$-orders of $I$ give the finite labels and infinity as before. If a split prime divides $n$, in either case choose the full exponent at one prime above that split factor and zero at the other. This preserves the additive exponent and forces a split witness. There are only finitely many choices of translates for all $J$, so their thresholds may be taken simultaneously.

**An example with growing multiplicity.** At $n=7^a$ the two prime-ideal exponents over 7 have maximum $a$. Their unequal choices form $a$ conjugate pairs. For $d=2$, every sufficiently large $a$ therefore gives at least $3a$ distinct split primes with odd depth at that exact rank, one per pair and rational label. Indeed each rational prime determines just one pair and one label. Since $p>n$ by Hasse and $3n\mid\#E(\mathbf F_p)$, this excludes more than $3a\log n$ of the rank weight from the stratum $k_p=1$. This lower bound on the excluded weight is still small compared with $n^2$.

## Allowing a growing multiplier

**Quantitative claim.** Fix $d\ge2$. For each $J$ of norm $B_1=NJ$, there are at most
$$
              \exp\!\big(C_d B_1\log(2B_1)\big)
$$
exceptions to the [prime-ideal claim](#fixing-the-exact-division-ideal) among prime ideals $(\alpha)$ over rational primes $\ell\nmid 6B_1$. The bound covers failure at any of the prescribed labels. It controls the **number** of exceptions. It gives no upper bound on the largest exceptional prime.

Here we detail the extra inputs over the qualitative proof. Fix one translate $S$ above $U$, a half $D$ of $S$ and $V=(v,0)$ as before. It suffices to use boundedly many such translates for each $J$. Put $F=K(D,V)$ and $f=X([\alpha]H-D)-v$. We bound the number of distinct $\alpha$ for which this translate does not give a witness.

**1. The torsion field.** Since $J$ kills $\phi(S)$, the ideal $(2\lambda)J$ kills both $D$ and $V$. Therefore $F/K$ is abelian of degree at most $12B_1$ by the [rank-one CM torsion module](../benchmarks/CM-TORSION.md#two-frobenius-maps-bound-all-torsion), applied to the kernel of a generator of $(2\lambda)J$. The only possible ramification over $\mathbf Q$ is above $6B_1$, by good reduction away from these primes. Thus
$$
                   \log|\operatorname{disc} F|\ll B_1\log(2B_1).
$$
Indeed at a rational prime $p$ each absolute ramification index $e$ divides $2[F:K]$, and the local different exponent is at most $e-1+e v_p(e)$. Sum the resulting normalized bound $1+v_p(2[F:K])$ times $\log p$ over the ramified primes.

**2. Keeping the old places small.** Partition $\alpha$ by its residue class modulo $\lambda J$, at most $3B_1$ classes. In a fixed class exclude all places of $F$ over $6d B_1$ and, above any old $\mathfrak p$ with $I_{\mathfrak p}=J$, only those where $[\alpha]\bar P=\bar S$. The latter test is independent of the representative because $\lambda J$ kills $\bar P$ there. Denote the resulting set by $\mathcal T$. We have
$$
                \sum_{w\in\mathcal T}\log Nw\ll_d B_1\log(2B_1).
$$
For the fixed rational support $6d B_1$ this follows by multiplying its logarithm by $[F:\mathbf Q]$. For each old $\mathfrak p$ outside it, count $K$-linear embeddings of $F$ into an algebraic closure of the completion of $K$. All embeddings satisfying the test send $S$ to the same torsion point by injectivity of prime-to-$p$ torsion reduction. Its half $D$ has at most four possible images and $V$ at most three. So the sum of residue degrees of the selected places above $\mathfrak p$ is at most twelve. The [pole bound](CM-CUTOFF.md#the-bound-includes-every-layer) gives $\sum_{I_{\mathfrak p}=J}\log N\mathfrak p\ll B_1$, proving the estimate.

At any nonunit place of $f$ outside $\mathcal T$, the colon-ideal calculation leaves $I_{\mathfrak p}=J(\alpha)$ only. In particular $p\ne\ell$ by the rank test, so (4) holds there. If the translate fails to give a witness, every valuation of $f$ outside $\mathcal T$ is divisible by $2d$.

**3. A bounded list of fields.** Set $L=F(u)$ with $u^{2d}=f$. The number of such fields for a fixed residue class is at most $\exp(O_d(B_1\log(2B_1)))$. Indeed the possible classes of $f$ modulo $2d$-th powers number at most
$$
  h_F (2d)^{[F:\mathbf Q]+\#\mathcal T},
$$
where $h_F$ is the class number. This follows by taking the ideal root outside $\mathcal T$, using the class group of the localized ring and counting units modulo powers. Each class gives at most $2d$ choices of root field. We use the elementary bound $\log h_F\ll \log|\operatorname{disc} F|+[F:\mathbf Q]$, obtained from Minkowski's ideal class bound and $\zeta_F(2)\le\zeta(2)^{[F:\mathbf Q]}$.

All these fields have degree $O_d(B_1)$ over $\mathbf Q$ and log discriminant $O_d(B_1\log(2B_1))$. Indeed $[L:F]\le 2d$ and $L/F$ is unramified outside $\mathcal T$, since locally $u$ can be rescaled to a $2d$-th root of a unit and $2d$ is invertible there. For the relative different the bound is $e-1+e\,v_w(e)$ at $w$ of $F$ with relative ramification index $e$. Here $e\le 2d$, so the extra $v_w(e)$ terms only occur above rational primes $\le 2d$. Their contribution is $O_d([F:\mathbf Q])$ by summing local degrees. The $e-1$ terms cost $O_d(\sum_{w\in\mathcal T}\log Nw)$. Adjoining any further fixed number field depending only on $d$ preserves both estimates, by the same argument with its fixed ramified primes added.

**4. A fixed curve over those fields.** Every failure lifts to a point over $L$ on the smooth model $C_d'$ of
$$
                  w^2=3v^2+3vu^{2d}+u^{4d},
           \qquad w=Y([\alpha]H-D)/u^d.
$$
The genus is $2d-1$ and the curve is fixed once $V$ and $d$ are chosen. Enlarge $L$ by a fixed field containing a base point of $C_d'$ and all two-torsion of its Jacobian $A$. We explain the rank estimate
$$
               \operatorname{rank} A(L)\ll_d B_1\log(2B_1).
$$
Kummer theory embeds $A(L)/2A(L)$ into $H^1(L,A[2])$. The classes are unramified outside places over 2 and the fixed bad primes of $A$, since multiplication by 2 on the good model is finite étale there. With $A[2]$ rational these are tuples of quadratic characters. Their square classes have even valuation outside this set of $O_d(B_1)$ places. Counting as in step 3 with exponent two and using the log discriminant estimate for $L$ proves the rank bound.

Embed $C_d'$ in $A$ by the chosen base point. By [Gao–Ge–Kühne, Theorem 1.1](https://arxiv.org/pdf/2105.15085#page=2), applied to the subgroup $A(L)$ over $\overline{\mathbf Q}$, the number of intersection points is at most $c_d^{1+\operatorname{rank}A(L)}$. A curve of genus at least two contains no positive-dimensional abelian coset, and its degree in this fixed embedding is constant. Each point recovers $[\alpha]H-D$, hence at most one $\alpha$. Multiplying the bound by the field count and by the number of residue classes and translates proves the quantitative claim.

**Simultaneous ranks.** Put $Z=c_d'\log Y/\log\log Y$ for a sufficiently small positive constant and $Y$ sufficiently large. There are $O(Z)$ ideals of norm at most $Z$. The union of the exceptional primes over all of them has size $O_d(\sqrt Y)$ by the claim, taking $C_d Z\log(2Z)\le(\log Y)/3$. We can include all primes up to $6Z$ in this exception list. Consequently for all but $O_d(\sqrt Y)$ primes $\ell\le Y$, **every** $m\le\sqrt Z$ simultaneously has the prescribed witnesses at each label of rank $m\ell$. Use $J=(m)$ and, when $3\mid m$, also $J=(m/3)(\lambda)$. If $\ell$ splits the witnesses are split.

In fact the same exception list works whenever $m\,m_{\rm ns}\le Z$, where $m_{\rm ns}$ is the factor supported on 3 and inert primes. For every split prime power dividing $m$ take its full exponent at just one of the two prime ideals. Multiply these ideals by $(m_{\rm ns})$. This preserves additive exponent $m$ with norm $m\,m_{\rm ns}$. When $3\mid m$ also lower the exponent of $\lambda$ by one to reach infinity. In particular $m$ supported on split primes can run up to $Z$. The estimate concerns the number of exceptions through $Y$ and gives no effective largest exception.

## Counting distinct split primes

Take $Y=(\log X)/C$ with $C$ as in (3), and $Z$ as in the preceding paragraph. For every $J$ with $NJ\le Z$ use split rational primes
$$
                      6Z<\ell\le Y/NJ
$$
outside the simultaneous exception list. Choose one orientation $(\alpha)$ above each $\ell$, the same for all $J$. The resulting witnesses are at most $X$ by (3). They are distinct rational primes across pairs $(J,\ell)$. Indeed equality would make the two division ideals equal or conjugate. The prime factor above $\ell$ is the unique one over a rational prime larger than $6Z$, identifying $\ell$. The chosen orientation rules out conjugation, and cancellation then identifies $J$.

The prime number theorem in the progression $1\bmod3$ gives $\gg Y/(NJ\log Y)$ primes per $J$ even after the $O_d(\sqrt Y)$ exceptions, uniformly since $Y/NJ\ge Y/Z$. Counting Eisenstein integers in disks and dividing by six gives $\asymp t$ ideals of norm up to $t$, hence $\sum_{NJ\le Z}1/NJ\gg\log Z$. Therefore
$$
                 A_d(X)\gg_d\frac{Y\log Z}{\log Y}
                    \gg_d\frac{\log X\,\log\log\log X}{\log\log X}.
$$
This proves (1).

## What an averaged height estimate would add

We prove (2) using the [ideal mass estimate](IDEAL-MASS.md#the-exact-ideal-and-the-estimate)
$$
 D(I)=\frac12\sum_{I_{\mathfrak p}=I}(1+k_p)\log\mathrm N\mathfrak p
     =L'\varphi_{\mathcal O}(I)+O((\mathrm N I)^{1/2}),\qquad
 L'=\hat h_{E'}(Q)>0.
$$
Here $\varphi_{\mathcal O}(I)=\#(\mathcal O/I)^\times$. Write $D^+(I)$ for the same sum with $1+k_p$ replaced by $k_p$. Summing $D^+(I)$ over ideals of exponent $n$ gives $E_n$, with the two places over a split prime contributing half each.

Let $Y=\log X/(8C)$, choose a large parameter $B_0\le Y$ and put $M=\sqrt{Y/B_0}$. Consider
$$
 I=(h)J,\qquad M\le h\le 2M,\qquad
 B_0\le\mathrm N J\le 2B_0,
$$
where $h$ is a positive integer and $J$ primitive, meaning that no rational integer greater than one divides $J$. The [Smith normal form](CM-CUTOFF.md#the-division-ideal) gives
$$
 Y\le\mathrm N I\le8Y,\qquad n=h\,\mathrm N J\le4\sqrt{YB_0}.
$$
The pairs give distinct ideals since $h$ is the content of any generator. Only split primes can have these division ideals, since an inert prime has division ideal $(n)$.

**There are $\gg M B_0$ such ideals with $\varphi_{\mathcal O}(I)\gg\mathrm N I$**, uniformly in the two parameters. Here are details to keep the constants independent of $B_0$.

1. The Eisenstein lattice annulus gives $\gg B_0$ primitive $J$. Indeed the total count of nonzero elements of norm at most $t$ is $a t+O(\sqrt t+1)$ for a fixed $a>0$, by covering the disk with lattice cells. Möbius inversion on the two integer coordinates replaces $a$ by $a/\zeta_{\mathbf Q}(2)$ with error $O(\sqrt t\log(2t))$. Subtract the two disk counts and divide by six.
2. For each prime ideal $\mathfrak l$, the fraction of these $J$ divisible by $\mathfrak l$ is $O(1/\mathrm N\mathfrak l)$ by counting their quotients of norm at most $2B_0/\mathrm N\mathfrak l$. For $\mathfrak l$ above $q$, the fraction of $h$ with $\mathfrak l\mid(h)$ is $O(1/q)$ by counting multiples of $q$ up to $2M$.
3. Average $\log(\mathrm N I/\varphi_{\mathcal O}(I))\le2\sum_{\mathfrak l\mid I}1/\mathrm N\mathfrak l$ over pairs. Its mean is bounded by a constant times $\sum_q q^{-2}$ since at most two prime ideals lie above $q$. At least half the pairs therefore have bounded logarithm.

Each of these ideals has $D(I)\gg Y$ for large $Y$. If it has no witness with $k_p=0$, then $D^+(I)\ge D(I)/2$. The number of such failures is at most
$$
 \frac{C_1}{Y}\sum_{n\le 4\sqrt{YB_0}}E_n. \tag{5}
$$
For each fixed $B_0$, the hypothesis of (2) makes (5) $o(\sqrt{YB_0})$ as $X\to\infty$. Each success gives a split prime at most $X$ by (3), and a prime represents at most two ideals. Hence $\liminf A(X)/\sqrt{\log X}\gg\sqrt{B_0}$ with a uniform implied constant. Letting $B_0$ grow proves (2).

**A quantitative version.** If $\sum_{n\le Z} E_n\ll Z^{3-\delta}$ for some $0<\delta\le1$, (5) divided by $\sqrt{YB_0}$ is $O(B_0^{1-\delta/2}Y^{-\delta/2})$. Taking $B_0$ a sufficiently small constant times $Y^{\delta/(2-\delta)}$ gives $A(X)\gg (\log X)^{1/(2-\delta)}$. This power saving is a hypothesis.

## A finite check at rank 21

Take $J=(3)$ and $\ell=7$. Two rational primes can see the same ideal and label with different depth. In the table $z$ is the chosen reduction of $\zeta$. Write $\sigma_z(x,y)=(zx,y)$. The column $h$ gives the smallest positive integer with $[h]\sigma_z\bar Q$ in the cyclic group generated by $\bar Q$.

| $p$ | $z$ | $r_p$ | $h$ | $[h]\sigma_z\bar Q$ | $[21]\bar P$ | $v_p(a_{21}b_{21}c_{21})$ | $k_p$ |
| ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 163 | 58 | 21 | 3 | $[12]\bar Q$ | $-T$ | 3 | 0 |
| 181 | 48 | 21 | 3 | $[12]\bar Q$ | $-T$ | 6 | 1 |

Thus $I=(21,3\zeta-12)=(3)(7,\zeta-4)$ has norm 63 at both chosen places. The first prime is counted by $A_2$, the second is excluded. The [exact calculation](../../scripts/check_fixed_orbit.py) checks the labels, rotation relations and normalized depths from the quotient denominators. The [SageMath check](../../scripts/verify_ideal_mass.py) also tests both primes within its range. This example illustrates the distinction between the counts. It gives no asymptotic estimate.

## Public evidence checked December 11, 2026

* [Silverman's conditional result as quoted by Kühn–Müller, Theorem 1.9](https://arxiv.org/pdf/1210.6543#page=2) gives a lower bound of order $\sqrt{\log X}$ for elliptic non-Wieferich primes at $j=0,1728$ assuming rational abc. Our implication (2) uses the extra ideal structure and an averaged hypothesis on this one orbit. We make no priority claim.
* [Voloch's Theorem 1(ii)](https://www.math.canterbury.ac.nz/~f.voloch/Pdfs/wief.pdf#page=2) forces infinitely many depths at least three if all but finitely many eligible primes have depth at least two. His function-field theorem has different hypotheses. [Gao, Theorem 1.3](https://arxiv.org/pdf/2610.20379#page=3) concerns the sharp truncated-height inequality over function fields of complex curves.
* [Pasten's December 1 preprint](https://arxiv.org/abs/2612.02284) bounds $\log\log c$ in terms of the radical. [Bachmann's December 6 preprint](https://arxiv.org/abs/2612.09531) treats the multiplicative base 2. [Roulleau's December 9 preprint](https://arxiv.org/abs/2612.15853) gives a reduction of rational abc to a restricted family. [Soulé's arXiv comments](https://arxiv.org/abs/2611.05217) flag an incorrect assertion used in Proposition 9. We found no proof of the premise of (2) in these sources.
* [Alpöge's website](https://alpo.ge/), the [statements archive](https://alpo.ge/statements_only.tar.gz), the [Waterloo catalogue](https://www.math.uwaterloo.ca/~mrubinst/alpoge_41_statements/) and [Scholze's answer](https://mathoverflow.net/a/519575) were rechecked. The archive still has SHA-256 `8320c39d8c43ba74d4ba5d3b2e3bb87a6340764d1c2e5d923d3f99f848636796`. We found no public definition there or in the arXiv searches for “absolute shtuka”, “absolute shtukas” and “absolute shtuki”. Direct access to the X announcement returned HTTP 403. This is a bounded source check.
