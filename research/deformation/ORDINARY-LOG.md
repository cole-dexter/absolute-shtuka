# Two cotangent lattices over a wild field

**Project derivation · 12 December 2026.** The [contact atlas](../jets/CONTACT-ATLAS.md#what-is-being-compared) compares a boundary ideal with the kernel of an arithmetic differential. For a point first defined over a ramified field the two lattices can occur in the reverse order. There is a canonical correction. Differentiate the **same point** once with ordinary differentials and once with logarithmic differentials. The difference of the two image lengths is exactly the part of the contact that the logarithmic test sees.

We prove the local formulas and give an unconditional family of quadratic points showing why the ordinary term matters globally. Only the height bound in the last section uses a claim from the [December 12 release](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/history.md#december-12-2026).

## The corrected quotient

Let $R$ be the integers in a finite extension of $\mathbf Q_p$, with maximal ideal $\mathfrak m$, normalized valuation $v$ and different exponent $\delta$. Let $\mathcal X$ be a smooth curve over $\mathbf Z_p$ with relative reduced boundary $B$ étale over the base. Fix $Q\in\mathcal X(R)$ with generic point off $B$. Put

$$
 I=Q^*\mathcal O_{\mathcal X}(-B)=\mathfrak m^m,\qquad
 C=Q^*\Omega^1_{\mathcal X/\mathbf Z_p}(\log B),\qquad
 J=Q^*\Omega^1_{\mathcal X/\mathbf Z_p}=I C .
$$

The identities are inside $R$ and $C$ respectively. Indeed in a boundary coordinate $a$ one has $da=a\,d\log a$, and $a(Q)\ne0$. The section may miss the boundary, in which case $m=0$.

For the [marked cubic](../jets/CONTACT-ATLAS.md#what-is-being-compared) take $p\ge5$, $\mathcal X$ the smooth projective model of $Y^2=X^3+576$ and $B=\{O,(0,\pm24)\}$. Logarithmic pullback under $t=(24-Y)/48$ identifies $C$ with the log line on the three-marked projective line evaluated at $t(Q)$. Moreover **$I=I_2$** for every such $Q$. At a branch, the coefficient of the second-order increment at $a(Q)$ in a map $u a^3+O(a^4)$ is $3u a(Q)+O(a(Q)^2)$ with $u$ a unit. The linear coefficient has twice that valuation. Away from the branch locus the linear coefficient is a unit. These statements require no unramifiedness of $R$.

Take the [arithmetic targets](EULER-LENGTH.md#the-arithmetic-target) with trivial log structure on $\mathbf Z_p$. Write $\Omega_R=\Omega^1_{R/\mathbf Z_p}$ and $A_R=\Omega_R$ when $m=0$. At a contact take

$$
 A_R=L_R=(\Omega_R\oplus R\,d\log\pi)/(d\pi-\pi\,d\log\pi)
$$

for a uniformizer $\pi$. The ordinary target embeds in $A_R$. Pullback along $Q$ gives a map $j:C\to A_R$ whose restriction to $J$ is ordinary differentiation into $\Omega_R$. Define

$$
 K=\ker j,\qquad
 \lambda=\operatorname{length}_R j(C),\qquad
 \rho=\operatorname{length}_R j(J).
$$

**Claim.** The least nonnegative exponent $b$ for which $\mathfrak m^b J\subseteq K$ is $\rho$. The corrected finite module and the exact lengths are

$$
 \begin{aligned}
 \mathcal D^+(Q)&=K/(K\cap J)=K/\mathfrak m^\rho J,\\
 \rho&=(\lambda-m)_+,\qquad
 \lambda-\rho=\min(\lambda,m),\\
 \operatorname{length}_R\mathcal D^+(Q)
   &=m+\rho-\lambda=(m-\lambda)_+ .
 \end{aligned}                                                            \tag{1}
$$

Here $u_+=\max(u,0)$. If the original quotient $K/J$ exists, (1) gives precisely that quotient.

**Proof.** The line $C$ has $K=\mathfrak m^\lambda C$. The image $j(J)$ is $\mathfrak m^m j(C)$ in a cyclic module of length $\lambda$. This proves the formula for $\rho$ and the assertion about the least exponent. Equivalently we have a canonical exact sequence

$$
 0\longrightarrow\mathcal D^+(Q)\longrightarrow C/J
 \xrightarrow{\ \bar j\ } A_R/j(J)
 \longrightarrow\operatorname{coker}j\longrightarrow0 .                  \tag{2}
$$

In particular the surviving image in (2) counts at most the geometric contact order. Off the boundary $\lambda=\rho$, so $\mathcal D^+=0$ even when the point contributes nonzero ordinary differentials.

## How much of the different enters?

Take an affine chart containing the reduction of $Q$. Let $T\subset R$ be the $\mathbf Z_p$-algebra of values of its regular functions at $Q$. By right exactness of ordinary differentials,

$$
 \Omega_R/j(J)=\Omega^1_{R/T},\qquad
 \rho=\delta-\operatorname{length}_R\Omega^1_{R/T} .
$$

Indeed the image is generated over $R$ by the differentials of those values and $\Omega_R$ has length $\delta$. Thus $0\le\rho\le\delta$. This is the local weight $q_w$ of [OpenAI, *Vojta’s conjecture and strong Bombieri–Lang*, (11.3)](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/build/main.tex#L5990-L6034) on the source curve with **empty boundary**. Formula (1) explains why it enters a comparison with a nonempty boundary.

For every extension of local integer rings $R\subset S$ of ramification index $e$, the [injection on log modules](EULER-LENGTH.md#exact-compatibility-through-intermediate-fields) and its ordinary counterpart give

$$
 m_S=e m_R,\qquad \rho_S=e\rho_R,\qquad \lambda_S=e\lambda_R,\qquad
 \mathcal D^+(Q_S)\simeq S\otimes_R\mathcal D^+(Q).
$$

Indeed the kernels extend by flatness and the target injections. Sums and intersections of the two lattices therefore extend as well. The isomorphisms are the natural ones in every tower. In contrast $\delta_S=e\delta_R+\delta_{S/R}$. Using the entire different as the exponent in (1) would add a spurious $\delta_{S/R}$ layers after extension. In particular $\rho=0$ on every base change of a rational point.

## A wild elliptic example at 5

Put $\pi^5=5$ and $R=\mathbf Z_5[\pi]$. The different exponent is 9, so $L_R$ has length 10. For each nonzero $a\in\mathfrak m$ take the actual elliptic point

$$
 Q_a=(a,Y_a),\qquad Y_a^2=576+a^3,\qquad Y_a\equiv24\bmod\pi .
$$

Hensel's lemma applies since $2Y_a$ is a unit. The coordinate $X$ is a parameter at this branch. Thus $m=v(a)$ and $j$ sends $d\log X$ to $d\log a$. For $a=\pi^m(1+\pi^s)$, $s>0$, set

$$
 b_a=m+\frac{s\pi^s}{1+\pi^s},\qquad
 d\log a=b_a\,d\log\pi,\qquad
 da=(a b_a/\pi)\,d\pi .
$$

Here $\lambda=(10-v(b_a))_+$ and $\rho=(9-v(a b_a/\pi))_+$. For $a=\pi$ take $b_a=1$.

| $a$ | $m$ | $v(b_a)$ | $\lambda$ | $\rho$ | Length of $\mathcal D^+$ |
| --- | ---: | ---: | ---: | ---: | ---: |
| $\pi$ | 1 | 0 | 10 | 9 | 0 |
| $\pi^5(1+\pi)$ | 5 | 1 | 9 | 4 | 0 |
| $\pi^5(1+\pi^6)$ | 5 | 5 | 5 | 0 | 0 |
| $\pi^{10}(1+\pi)$ | 10 | 1 | 9 | 0 | 1 |
| $\pi^{10}(1+\pi^4)$ | 10 | 4 | 6 | 0 | 4 |
| $\pi^{10}(1+\pi^6)$ | 10 | 5 | 5 | 0 | 5 |

Each abscissa generates the wild degree-five field. For the last five rows $\pi^m$ is rational and $\pi^s$ generates the field since $\gcd(s,5)=1$. The two rows of depth five require different corrections even for a fixed field and boundary label. The three rows of depth ten distinguish points with the same ordinary differential image.

This PARI/GP check computes both valuations independently of (1) using the unique prime over 5.

```gp
F=nfinit(x^5-5);
w=idealprimedec(F,5)[1];
pi=Mod(x,F.pol);
print([w.e,w.f,valuation(F.disc,5)]);
{
  for(i=1,6,
    v=[[1,0],[5,1],[5,6],[10,1],[10,4],[10,6]][i];
    m=v[1]; s=v[2];
    a=if(s>0,pi^m*(1+pi^s),pi);
    b=if(s>0,m+s*pi^s/(1+pi^s),1);
    l=max(0,10-nfeltval(F,b,w));
    r=max(0,9-nfeltval(F,a*b/pi,w));
    print([poldegree(minpoly(a)),nfeltval(F,a,w),nfeltval(F,b,w),l,r,m+r-l])
  )
}
```

## A quadratic obstruction with full height growth

Return to the marked cubic. For a number field $F$ defining $Q$, sum over $w\nmid6$ at finite places with weights $\log Nw/[F:\mathbf Q]$. Let $M$, $U$, $V$ and $D^+$ be the respective sums of $m_w,\rho_w,\lambda_w$ and $\operatorname{length}_w\mathcal D^+$. These quantities are independent of $F$ by the tower formulas. We have

$$
 D^+=M+U-V,\qquad 0\le D^+\le M,\qquad
 0\le U\le\frac{\log|\operatorname{disc}F|}{[F:\mathbf Q]} .          \tag{3}
$$

Put $t=t(Q)$ and use absolute logarithmic height. For $w\nmid6$, the positive parts of the valuations of $t,1-t,1/t$ sum to $3m_w$, by total ramification over the three labels. Therefore

$$
 M\le\frac{h(t)+h(1-t)+h(1/t)}3\le h(t)+\tfrac13\log2 .
$$

**Unconditional obstruction.** Even with $[\mathbf Q(Q):\mathbf Q]=2$ one can have $D^+/h(t)\to1$. Take integers $j\ge2$ and set

$$
 r=60j,\qquad s=84\left\lfloor\frac{r\log5}{84\log7}\right\rfloor,
 \qquad X=5^r/7^s,\qquad Y^2=576+X^3 .
$$

Here $s\ge84$, and both exponents are multiples of 12. Modulo 13 the abscissa is 1 and $Y^2$ is 5, a nonsquare. Hence $F=\mathbf Q(Y)$ is quadratic. Both 5 and 7 split. At 5 the radicand reduces to the nonzero square $576$. At 7 write it as $X^3(1+576/X^3)$ and use that $s,r$ are even and the second factor is 1 modulo 7.

At each place above 5 the depth is $r$ from the coordinate $X$. Above 7 it is $s/2$ from the parameter $-X/Y$ at infinity. There are no other contacts away from 2 and 3 since $X$ is otherwise a unit. At both split primes the depth is divisible by the residue characteristic, so the log image vanishes. All other good places have $\lambda_w=\rho_w$. Consequently

$$
 D^+=M=r\log5+\tfrac{s}{2}\log7,\qquad V=U .
$$

Write $N=5^{3r}+576\cdot7^{3s}$. Since $N$ is coprime to 7 and $1\le5^r/7^s<7^{84}$, we get

$$
 h(t)=h(Y)+O(1)=\tfrac12\log N+O(1)=\tfrac32r\log5+O(1)=D^++O(1).
$$

In fact
$$
 U=\tfrac12\sum_{p\ge5,\ v_p(N)=1}\log p .
$$
At 5 and 7 the ordinary differential target vanishes. Elsewhere above $p\ge5$ there is a contribution only if $v_p(N)=2k+1$ is odd, since otherwise the local quadratic algebra is unramified or split. In that case there is one ramified place, $Y$ is a local parameter on the curve at the reduction since $3X^2$ is a unit, and $Y=p^k\tau$ with $\tau$ a uniformizer of the tame quadratic field. The ordinary target has length one generated by $d\tau$. Thus $dY$ generates precisely for $k=0$. This proves the formula, including its factor of one half.

## What a uniform bound could say

**Conditional on the [line inequality (3)](EULER-LENGTH.md#what-the-height-theorem-would-give)** deduced there from the manuscript's Theorem 11.2, for $[\mathbf Q(t):\mathbf Q]\le b$ and any rational $\varepsilon>0$ one gets

$$
 \boxed{\quad D^+\le U+\varepsilon h(t)+O_{b,\varepsilon}(1).\quad}        \tag{4}
$$

Indeed $V$ equals the log weight on the line away from 2 and 3 by logarithmic pullback. At the omitted primes the line weight is bounded in terms of $b$ by computing first over $\mathbf Q(t)$, as in the linked proof. Substitution into (3) gives (4). The ordinary term has coefficient one. Any uniform estimate of this form for all quadratic marks and arbitrarily small $\varepsilon$ needs at least that coefficient, since the example has $D^+=h(t)+O(1)$ and $U\le\tfrac12\log N=h(t)+O(1)$.

For this family, (4) would also imply $\sum_{v_p(N)=1}\log p\sim\log N$ as $j$ grows. Indeed $N$ is coprime to 6, the sum is bounded above by $\log N$, and (4) gives the matching lower bound up to any fixed positive relative error for large $j$.

In a fixed field the term $U$ is bounded, and it vanishes on the rational orbit. The quadratic obstruction concerns variation of the field of the point. It leaves the [single-orbit estimate](../orbits/FIXED-ORBIT.md) untouched. Our local result specifies the two maps and their integral comparison. The independent global norm estimate and identification of an absolute shtuka remain open.
