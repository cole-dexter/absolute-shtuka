# A logarithmic differential that survives wild base change

**12 December 2026 · Project derivation.** At the 21st multiple of our [elliptic point](#what-happens-at-163-181-and-5), the contacts at 163 and 181 give residues **3 and 6** on the three-marked line. Each residue generates an image of length **one**. At the 625th multiple the contact at 5 is fifteen layers deep on that line and its image has length **zero**. We recover all three lengths after normalization over any larger field, including one wildly ramified at the chosen prime.

**Source and scope.** The [December 12 release](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/history.md#december-12-2026) includes OpenAI, [*Vojta’s conjecture and strong Bombieri–Lang*](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf), December 11 edition. Its §§10–11 define a local Euler vector at good tame places and measure the length of its image, allowing scalar extension to arbitrary larger fields. We give a direct logarithmic module over the **current** field that agrees at tame places and is defined even for a point first given over a wild field. The local proof uses standard algebra. The [global application below](#what-the-height-theorem-would-give) is conditional on an external height bound. The release describes an independent approach and gives no identification with Alpöge’s announced object.

## The arithmetic target

Use $X=\mathbf P^1_{\mathbf Z_p}$, with $D$ the three disjoint sections $0,1,\infty$. Let $R$ be the integers in a finite extension of $\mathbf Q_p$, with uniformizer $\pi$, maximal ideal $\mathfrak m_R$, absolute ramification index $e_R=v_R(p)$ and different exponent $\delta_R$. The valuation has $v_R(\pi)=1$. Write $x$ for a section with generic point outside $D$. Put $a_R=1$ if it meets $D$ on reduction and $0$ otherwise.

Use the ordinary base $\mathbf Z_p$ with **trivial** log structure. Allow a logarithmic pole at the closed point of the source trait by setting

$$
 L_R=\frac{\Omega^1_{R/\mathbf Z_p}\oplus R\,d\log\pi}
                 {(d\pi-\pi\,d\log\pi)},\qquad
 d\log(\pi^m u)=m\,d\log\pi+du/u,\quad u\in R^\times .
$$

The second formula gives inverse changes of generator under $\pi\mapsto u\pi$. In particular $p\,d\log p=0$ and $d\log p$ can be nonzero. Imposing a log structure at $p$ downstairs and taking *relative* log differentials would kill this last symbol.

**Standard local algebra.** For an Eisenstein polynomial $f$ of $\pi$ over the maximal unramified part, ordinary differentials are $R/(f'(\pi))\,d\pi$, with $v_R(f'(\pi))=\delta_R$. This follows from the monogenic presentation and [the different formula](https://stacks.math.columbia.edu/tag/0BWI). In the unramified case use $\pi=p$ and $f(T)=T-p$. Thus

$$
 L_R\simeq R/(\pi f'(\pi))\,d\log\pi,\qquad
 0\longrightarrow\Omega^1_{R/\mathbf Z_p}\longrightarrow L_R
 \longrightarrow R/\mathfrak m_R\longrightarrow0 .
$$

Take the target $A_R=L_R$ at a contact and $A_R=\Omega^1_{R/\mathbf Z_p}$ elsewhere. Pullback along the section gives

$$
 C_R=x^*\Omega^1_{X/\mathbf Z_p}(\log D)
 \xrightarrow{\,j_R\,} A_R,\qquad
 \lambda_R=\operatorname{length}_R\operatorname{im} j_R,\qquad
 c_R=\operatorname{length}_R\operatorname{coker} j_R=\delta_R+a_R-\lambda_R .
$$

At a contact use the local equation $z=t,1-t$ or $1/t$ for the coordinate $t$ of the line. The generator $d\log z$ goes to $d\log(z(x))$ by the displayed formula. Off the boundary use ordinary differentiation. These prescriptions respect changes of coordinates by the product rule. In particular

$$
 \ker j_R=\mathfrak m_R^{\lambda_R} C_R .
$$

Dualizing this **kernel lattice** allows precisely $\lambda_R$ denominator layers in the tangent line. The target itself is torsion and vanishes on the generic fibre. This construction supplies a lattice condition, leaving the [global tangent and its size](KS-HEIGHT.md) to be determined.

## Exact compatibility through intermediate fields

**Claim.** For any finite extension of local integer rings $R\subset S$, let $e=e(S/R)$ and $\delta=\delta_{S/R}$. Then

$$
 \boxed{\quad\lambda_S=e\lambda_R,\qquad
 c_S=e c_R+\delta-(e-1)a_R.\quad}                                      \tag{1}
$$

**Proof.** The cokernel of $S\otimes_R L_R\to L_S$ has length $\delta+1-e$. Indeed the quotient kills ordinary differentials from $R$ and $d\log\pi$. It is the relative logarithmic differential module for the two closed points. After the unramified step, write the Eisenstein equation of a uniformizer $\tau$ as $g(T)=T^e+\pi b(T)$ with $b(\tau)$ a unit. The sole relation on $d\log\tau$ has coefficient

$$
 e-\tau b'(\tau)/b(\tau)=\tau^{1-e}g'(\tau)
$$

by the [relative calculation](../orbits/CONTACTS.md#where-the-logarithmic-different-comes-from). Its valuation gives the claimed length. The image therefore has length

$$
 \delta_S+1-(\delta+1-e)=e(\delta_R+1),
$$

by transitivity of the different. This is the length of the entire source, proving injectivity. The map on ordinary differential modules is also injective after scalar extension, by the inclusions into the two log modules and flatness of $S$ over $R$.

Contact persists exactly, and $C_S=S\otimes_R C_R$. The two pullbacks agree in $A_S$ by the formula for $d\log$. Thus image and kernel extend by scalars. Lengths of finite-length modules multiply by $e$. Subtracting from $\delta_S+a_R$ gives (1), which composes in towers by the same transitivity. No Galois assumption or degree bound enters.

For a number field $F$ containing $x$ let $w$ run through its finite places, $Nw$ be the residue cardinality and let $\lambda_w,c_w,a_w$ be the above data at its completions. Put

$$
 \mathcal E_{\log}(x)=\frac{1}{[F:\mathbf Q]}\sum_w\lambda_w\log Nw,\qquad
 R_F(x)=\frac{1}{[F:\mathbf Q]}\sum_w a_w\log Nw,\qquad
 d_F=\frac{\log|\operatorname{disc} F|}{[F:\mathbf Q]} .
$$

All sums have finite support. By (1) and the local degree formula, $\mathcal E_{\log}$ is **independent of $F$**. The exact identity

$$
 d_F+R_F(x)-\mathcal E_{\log}(x)=
 \frac{1}{[F:\mathbf Q]}\sum_w c_w\log Nw\ge0                         \tag{2}
$$

realizes the [tower correction of the logarithmic mark](../foundations/LOGARITHMIC-MARK.md#why-the-same-mark-gives-both-sides-of-abc) as growth of an actual cokernel.

## Comparison with the Euler vector

**Tame places.** Enlarge unramifiedly to choose $\pi^{e_R}=p$ when $p\nmid e_R$. Now $L_R\simeq R/pR$ by $d\log\pi\mapsto1/e_R$. Indeed $d\log p$ is a generator sent to 1, so the identification descends. In this frame the pullback into $L_R$ is

$$
 \partial=\frac{\pi}{e_R}\frac{d}{d\pi}\pmod p,\qquad
 \partial\log(\pi^m u)=\frac{m}{e_R}+\frac{\partial u}{\bar u}.
$$

This is [§10.1, Lemma 10.1](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/build/main.tex#L5215-L5290). Our $\lambda_R$ equals [the length in (11.1)](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/build/main.tex#L5846-L5884) for the whole cotangent line. In particular (1) gives the same length upstairs as extending that functional, even when the larger field is wild.

**One direction in any rank.** The same local argument applies to a smooth model over $\mathbf Z_p$ with relative strict normal crossings boundary. Evaluate ordinary differentials and the log of each branch equation in $A_R$ as above. All branches meet the same cyclic target. For a nonzero subspace $W$ of the generic log cotangent fibre let $W^0=W\cap C_R$ be its saturated lattice, and take $\lambda_R(W)$ to be the length of its image. The quotient by the kernel is cyclic, so elementary divisors give

$$
 \det\ker(j_R|_{W^0})=\mathfrak m_R^{\lambda_R(W)}\det W^0 .
$$

Here $W^0$ is a direct summand of $C_R$. It remains saturated on extension, so $\lambda_S(W)=e\lambda_R(W)$ by the same proof. One may first pass to any finite field defining the plane. Thus a single determinant cost covers simultaneous contacts, and at good places this recovers (11.1) in every rank. A local example is a crossing with parameters $z_1,z_2$ at a rational point where their values are $p,p^2$. The row $(1,2)\bmod p$ has image length one. On the line generated by $2\,d\log z_1-d\log z_2$ the image length is zero. A determinant estimate for each plane separately can distinguish these directions.

**Rational marks.** Write $x=a/c$ with $a+b=c$, $\gcd(a,c)=1$ and $abc\ne0$. For $R=\mathbf Z_p$ the ordinary differential module vanishes. At contact the Euler reading in the frame $d\log z$ is $v_p(abc)\bmod p$. Thus

$$
 \mathcal E_{\log}(x)=\log R_\theta,\qquad
 R_\theta=\prod_{\substack{p\mid abc\\p\nmid v_p(abc)}}p .
$$

The allowed denominator at $p$ depends only on whether the reading vanishes. The manuscript's [Theorem 10.2, (10.4)](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/build/main.tex#L5316-L5341) permits a scalar in $\mathbf F_p$ chosen separately for each vector and prime, shared across the places above that prime. Over $\mathbf Q$ this is exactly the dual kernel condition at the good primes. It avoids the [obstruction to prescribing fixed residue weights](INERTIA-DIRECTION.md#an-attempted-integral-gluing). For a positive primitive triple, using all primes and the [project sup metric](KS-HEIGHT.md#testing-the-arithmetic-substitute), the shortest nonzero vector has norm $c/R_\theta$. Controlling this norm is the hard global step.

## What happens at 163, 181 and 5

On $E:Y^2=X^3+576$, take $P=(-15/4,183/8)$ and $t_n=(24-Y([n]P))/48$. For each good elliptic contact at $p\ge5$ write $m_p$ for its depth on $E$ at the given $n$. On the three-marked line the depth is $3m_p$ by [the local orbit formula](../orbits/DIVISION-DEPTH.md#an-exact-local-formula). Our [elliptic tangent $\mathbf U_p$](../descent/LOCAL-DIRECTION.md#an-integral-test-that-sees-every-unramified-contact) satisfies $d\log z(\mathbf U_p)\equiv 3\bmod p$. Consequently on this one-dimensional log fibre the Euler vector is $m_p\mathbf U_p$ modulo $p$.

| Multiple $n$ | Prime | $m_p$ on $E$ | $v_p(1-t_n)$ | Euler reading modulo $p$ | Image length over $\mathbf Z_p$ |
| ---: | ---: | ---: | ---: | ---: | ---: |
| 21 | 163 | 1 | 3 | 3 | 1 |
| 21 | 181 | 2 | 6 | 6 | 1 |
| 1 | 5 | 1 | 3 | 3 | 1 |
| 625 | 5 | 5 | 15 | 0 | 0 |

All four meet the label $1$. At 5 the initial depth follows from $1-t_1=125/128$. Multiplying the mark by $5^4$ adds four layers on the elliptic curve and preserves this label because $5^4\equiv1\bmod3$. The vanishing in the last row confirms that this differential can miss a contact even though the [jet comparison](../jets/JET-TRANSFER.md) still records its depth.

**Wild check.** Take $S=\mathbf Z_5[\pi]$ with $\pi^5=5$. The different has exponent $v_S(5\pi^4)=9$ and $L_S$ is cyclic of length 10. At $n=1$ the value of $d\log(1-t_1)$ is $15\,d\log\pi$, of image length 5. At $n=625$ the coefficient is $75$, of valuation 10, so the image vanishes. The cokernel lengths are 5 and 10. Both readings agree with (1). Simply reducing the two upstairs contact orders 15 and 75 modulo 5 would lose the distinction.

The coarser weight $q_w$ of [§11.3, (11.3) and Lemma 11.3](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/build/main.tex#L6001-L6079) equals $e_R$ at contacts and $\lambda_R$ elsewhere on this model. It gives 5 in both cases. For **new** marks over wild fields there is no universal ordering of the two weights. Taking $x=\pi$ itself gives $\lambda_S=10$ and $q_w=5$.

**Reproduction.** These exact PARI/GP commands use the rational curve. Run with `gp -s 64M -fq` to allow space for the last multiple.

```gp
E=ellinit([0,576]);
P=[-15/4,183/8];
check(n,p) = {my(Q=ellmul(E,P,n),t=(24-Q[2])/48); [n,p,valuation(Q[1],p),valuation(1-t,p)]};
print(check(21,163),check(21,181));
print(check(1,5),check(625,5));
print(valuation(nfdisc(x^5-5),5));
```

The [division test](../../scripts/verify_division_depth.gp) checks the 181 example independently using division polynomials and the elliptic logarithm. The [mark tests](../../scripts/check_logarithmic_mark.py) check the inertia columns and the fixed-residue obstruction.

## What the height theorem would give

**Conditional conclusion.** Assume the line specialization of [Theorem 11.2, p. 72](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/build/main.tex#L5952-L5965). For every degree bound $b$ and rational $\varepsilon>0$ we then have

$$
 h(x)\le\mathcal E_{\log}(x)+\varepsilon h(x)+C_{b,\varepsilon}
 \quad\text{for }[\mathbf Q(x):\mathbf Q]\le b,\quad x\notin D.             \tag{3}
$$

Indeed $\Omega^1(\log D)=\mathcal O(1)$ up to isomorphism. Use the whole cotangent line and the standard projective height for both heights. A proper exceptional subset of a curve is finite and can be absorbed into the constant. Work first over $F=\mathbf Q(x)$. The Euler lengths at the manuscript's good primes agree exactly with ours. Adding the remaining nonnegative terms preserves the inequality. Their total cost is bounded for fixed $b$ and a fixed omitted set $S_0$ of rational primes, since

$$
 \lambda_w\le\delta_w+1\le e_w(1+v_p(e_w)),\qquad
 \frac{1}{[F:\mathbf Q]}\sum_{p\in S_0}\sum_{w\mid p}\lambda_w\log Nw
 \le\sum_{p\in S_0}(1+\lfloor\log_p b\rfloor)\log p .
$$

For the second local inequality, in the Eisenstein derivative the nonzero terms have distinct valuations modulo $e_w$, so the valuation is at most that of its leading term. The weight of each added prime is then bounded by the local degree formula. After this calculation (1) permits **arbitrary** larger fields. The degree bound is on the mark itself.

For the orbit put $h_n=h(t_n)$. Write $a,b',c$ for the signed primitive triple of $t_n$, so $\log|ab'c|\le3h_n+\log2$. Subtract the Euler count at all $p\ge5$ from one third of this upper bound. The two omitted primes contribute at most $\log6$ to the Euler count. Using (3) yields

$$
 0\le E_n\le
 \sum_{\substack{p\ge5\\r_p\mid n}}
 \big(m_p-\mathbf1_{p\nmid m_p}\big)\log p
 \le\varepsilon h_n+C_{1,\varepsilon}+\log6+\tfrac13\log2 .            \tag{4}
$$

Here $r_p$ is the first positive multiple meeting the boundary at $p$ and $1+k_p$ is its elliptic depth. We have $m_p=1+k_p+v_p(n)$ on this support. The first-rank excess $E_n=\sum_{r_p=n}k_p\log p$ is a lower bound even after including all returns. Since $h_n=3\hat h_E(P)n^2+O(1)$, this implies $E_n=o(n^2)$ and the same bound for the full sum in (4). Via the [fixed-orbit comparison](../orbits/FIXED-ORBIT.md#a-vanishing-error-at-every-rank) it also implies subquadratic global conjugacy cost.

**Independent size check.** For rational $x=a/c$ the log radical exceeds $\mathcal E_{\log}$ by at most

$$
 \sum_{p\le T}\log p+\frac{\log|a(c-a)c|}{T}\ll\sqrt{1+h(x)}
 \qquad\text{at }T=\sqrt{1+h(x)}.
$$

Use Chebyshev’s bound for the first sum. Each suppressed prime above $T$ occurs to exponent at least $p>T$. The saving is therefore $O(n)$ at $t_n$ **without** a height conjecture. Replacing the radical by the Euler length alone cannot resolve the quadratic-scale estimate. The same argument shows that an external rational abc bound with arbitrarily small slope loss already suffices for the asymptotic in (4).

**Verification boundary.** The release includes [a Lean declaration for the truncated inequality](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/lean/OAI/NumberTheory/Vojta/Main.lean#L44-L65) with discriminant and count. We have not independently rebuilt that proof or certified the stronger determinant theorem used in (3). The project calculation above identifies a compatible local differential and the global input it would require. It does not produce an arithmetic Kodaira–Spencer class on a universal base.
