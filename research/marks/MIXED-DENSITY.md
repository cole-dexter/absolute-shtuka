# How close can incompatible choices look?

**An exact test for our proposed global condition.** Work on $E:Y^2=X^3+576$ with $H=(12,48)$ and origin $O=[0:1:0]$. For an integer $b\ge0$, use the division tower of $[2^b]H$ at 2 and that of $O$ at all odd primes. This is a [trial object](../foundations/ABSOLUTE-CANDIDATE.md). Every finite collection of division classes comes from a single rational point by the Chinese remainder theorem. No point realizes all of them since $H$ generates the [free part](RANK-CERTIFICATES.md#checking-the-generator) and the coefficient would have to be zero in every odd completion and nonzero at 2.

At a good prime $q\ge5$ its reading $R_q$ is $[2^b]$ times the 2-primary projection of $\bar H$. In particular
$$
             R_q\ne O\quad\Longleftrightarrow\quad
             v_2(\operatorname{ord}(\bar H))>b .
$$
All these primes are available in the [generic test](REDUCTION-HEIGHT.md#a-definition-from-the-generic-action-alone) by the [residue order bound](../orbits/DIVISION-DEPTH.md#an-exact-local-formula).

**Result.** The proportion with $R_q\ne O$, both by prime count and by log weight, tends to
$$
 \boxed{\qquad c_b=\frac12\left(\frac{4^{1-b}}{15}+\frac{2^{1-b}}{3}\right).\qquad} \tag{1}
$$
The two terms inside the parentheses are the respective conditional proportions among split and inert primes of $K=\mathbf Q(\zeta)$, $\zeta^2+\zeta+1=0$. For the mixed example $b=1$ this says $1/5$. All $c_b$ are positive and strictly below $1/2$. They tend to zero. This calculation uses ordinary CM and Kummer theory. It tests our criterion without assuming any conjecture on absolute shtukas.

## What the height test sees

Use $\mu_j,D_j,b_j$ from [the height construction](REDUCTION-HEIGHT.md), with the index $j$ counting primes and $b$ held fixed. In the usual plane model the line $O$ has height zero, and its cost is precisely the log weight of the nonzero reductions. It is eventually the **unique cheapest line even over all number fields**. Indeed any different line costs at least $D_j-C_j(O)-\log2$ by the two-line inequality. Thus
$$
        \lim_{j\to\infty}\mu_j/D_j=c_b,\qquad
        \liminf_{j\to\infty} b_j/D_j\ge 1-c_b .
$$
For the second assertion an exact match eventually differs from $O$, so has at least that other cost. Concretely its primitive integer coordinate $Z$ must be nonzero and divisible by every prime where the target is $O$. Thus no fixed positive error fraction can replace the sublinear test for $\mu_j$. There is no comparable obstruction for the exact test with its different minimum.

**Small certificate.** At $b=1$ and the five primes 5, 7, 11, 13, 17 the only nonzero reading is $(6,0)$ at 11. The product of the primes is 85085. Since $85085>2\cdot11^2$, the minimum in (1) of the [height note](REDUCTION-HEIGHT.md#a-modification-on-the-fixed-arithmetic-base) is already $\log11$ at $O$. Every rational exact match has height at least $\log7735$. For the genuine $2H=[-30:183:8]$, the same five primes give minimum $\log183$ at the actual point since $85085>2\cdot183^2$. The [Python check](../../scripts/check_reduction_height.py) computes the readings by chord addition.

## The affine image at 2

Let $\mathcal O_2=\mathbf Z_2[\zeta]$. The Tate module is free of rank one over this ring by complex uniformization. Over $K$ the linear action commutes with CM, so acts by units. In this example it gives **all** units. To verify this, the Frobenius traces at 7 and 13 are $-1$ and $-7$ by direct counting. At the two places over each prime the Frobenius elements are conjugates with that trace and norm the given prime, by [the CM calculation](../orbits/RANK-RECIPROCITY.md#points-labels-and-the-choice-of-frobenius). They are
$$
                   1+3\zeta,\quad -3+\zeta
$$
and their conjugates. Modulo 8 they generate all 48 units. This is a [finite enumeration](../../scripts/check_reduction_height.py) using
$(x+y\zeta)(u+v\zeta)=(xu-yv)+(xv+yu-yv)\zeta$.
For $n\ge2$, squaring $1+2^n u$ gives $1+2^{n+1}u$ modulo $2^{n+2}$. Thus all subsequent successive unit quotients are hit, starting with the elements $1+4u$ modulo 8. Closedness gives the full image.

The translations for $H$ over the full 2-power torsion field are all of $T_2 E$. Indeed if their reduction modulo 2 vanished, the cocycle of halves would factor through the abelian unit image. Comparing products with the central element $\zeta$, for which $\zeta-1$ is a unit, shows the cocycle is a coboundary. This would give a $K$-rational half. There is no nonzero $K$-rational 2-torsion by the unit action, so this half would be unique and hence rational over $\mathbf Q$. But at 11, $\#E(\mathbf F_{11})=12$ and $\bar H$ has order 12, precluding a half. The nonzero translation subgroup modulo 2 is stable under $\mathbf F_4^\times$, hence full. The closed additive subgroup upstairs is a $\mathbf Z_2$-module, so Nakayama gives the assertion.

Over $\mathbf Q$ the other linear coset consists of maps $x\mapsto a\bar x$ with $a\in\mathcal O_2^\times$, by conjugation on CM. Both cosets have full translations. At each finite level the translation for the mark is therefore uniform conditional on the linear part.

## Computing the two probabilities

For Frobenius $g$ put $D=T_2 E/(g-1)T_2 E$. The finite field Kummer isomorphism identifies its translation class with the 2-primary projection of $\bar H$. This gives a uniform element of $D$ when conditioning on the linear action. To justify these probabilistic statements for primes it suffices to truncate the valuations below a fixed integer $n$. Then the linear conditions and the class upon which $[2^b]$ acts are all determined at a finite level, with conjugacy-invariant outcomes. Chebotarev applies. The discarded tails have proportions tending to zero by the following counts.

* **Split.** Here $g$ is multiplication by a uniform unit $a$. For $t=v_2(a-1)$ one has $\Pr(t\ge j)=1/(3\cdot4^{j-1})$ for $j\ge1$. Thus $\Pr(t=j)=4^{-j}$ for $j\ge1$, with the remaining mass $2/3$ at zero. The group $D$ is $(\mathbf Z/2^t)^2$.
* **Inert.** Here $g(x)=a\bar x$. Its reduction on $\mathbf F_4$ is a nonidentity involution, so $g-1$ has rank one modulo 2. Also $\det(1-g)=1-\mathrm N(a)$ by writing the matrix on $1,\zeta$. Thus $D$ is cyclic of order $2^t$ with $t=v_2(1-\mathrm N(a))$. The norm is uniform on $\mathbf Z_2^\times$. Indeed on the successive quotients $1+2^j u$ for $j\ge1$ it induces the surjective trace $\mathbf F_4\to\mathbf F_2$. Consequently $\Pr(t=j)=2^{-j}$ for $j\ge1$.

Put $d=4$ in the split case and $d=2$ in the inert case. For $t=j>b$ the probability of surviving $[2^b]$ is $1-d^{b-j}$. For smaller $j$ it is zero. Hence the conditional rate is
$$
                \sum_{j>b}d^{-j}(1-d^{b-j})=\frac{d^{1-b}}{d^2-1}.
$$
The equal split and inert densities give (1). Partial summation gives the log-weighted statement.

## Checking the prediction

Run `gp -fq scripts/verify_mixed.gp`. The [script](../../scripts/verify_mixed.gp) enumerates the finite unit model modulo 64 and sums its tail. Independently it computes orders at all 78,496 good primes through $10^6$, projects $H$ by the Chinese remainder theorem and checks the order of each successive double. The table uses 39,231 split and 39,265 inert primes.

| $b$ | Nonzero at split | Nonzero at inert | Log-weighted proportion | Predicted limit |
|---:|---:|---:|---:|---:|
| 0 | 10,445 | 26,183 | 0.4665670925 | $7/15$ |
| 1 | 2,612 | 13,066 | 0.1997536828 | $1/5$ |
| 2 | 672 | 6,538 | 0.0918425097 | $11/120$ |
| 3 | 161 | 3,326 | 0.0444336555 | $7/160$ |

The finite sample is a check on the formulas. The limiting assertion comes from the image and density argument. Nothing here bounds the extra contact depths along [the orbit of genuine points](../orbits/FIXED-ORBIT.md).
