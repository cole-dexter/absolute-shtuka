# Szpiro’s inequality on the marked cubic family

**Project derivation.** Every marked cubic in the reconstruction satisfies
$$
\operatorname{logMinDisc}(E)\le 4\operatorname{logTameCond}(E)+3\log3
$$
over every number field. The coefficient four is sharp even on curves over the rationals carrying the specified interior mark. This verifies an infinite family of cases of the released Szpiro statement using only changes of Weierstrass equation and valuations. [The marked cubic](../foundations/POINTED.md#the-pointed-cover) · [Alpöge’s statements-only archive](https://alpo.ge/statements_only.tar.gz)

## Number fields

For a nonzero $m\in F$, the change $X=4x$, $Y=8y+4m$ takes $Y^2=X^3+16m^2$ to
$$
y^2+my=x^3,\qquad c_4=0,\quad c_6=-216m^2,\quad \Delta=-27m^4.
$$
Multiplying $m$ by a cube gives an isomorphic curve. The marked section at $t\ne0,1$ uses $m=t(1-t)$ up to cubes. [Cubic cover and twist](../foundations/SYMMETRY.md#archimedean-mass-and-the-cubic-cover)

In `SzpiroConjecture.lean`, lines 39–63 define $d_v$ as the least discriminant valuation among integral local models up to change over $F$. The weight $f_v$ is zero if $d_v=0$, one if a minimal model has unit $c_4$ at a bad place, and two otherwise. The two logarithms in the display above sum these exponents against $\log\mathrm N v/[F:\mathbf Q]$. [Source archive](https://alpo.ge/statements_only.tar.gz)

At each place independently choose a cube multiple of $m$ of valuation $s\in\{0,1,2\}$. The displayed integral local model gives $d_v\le 3v(3)+4s$. Every isomorphic equation has $c_4=0$, so $f_v=2$ whenever $d_v>0$. At every place this gives $d_v\le 3v(3)+4f_v$. Summing proves the estimate since $\sum_{v\mid3}v(3)\log\mathrm N v=[F:\mathbf Q]\log3$. Away from 3 the equation actually has minimal exponent $4s$, since it is below twelve and discriminant valuations of isomorphic integral models differ by multiples of twelve. No global generator for the minimal differential lattice is needed.

**Comparison with the released constants.** Lines 79–87 and 175–176 ask, for each index $n\ge0$ and $d=[F:\mathbf Q]$, for slope $6+1/(n+1)$ multiplying $\operatorname{logTameCond}+\log|D_F|/d$. The additional constant is $7\,\mathrm{sharpConstant}(d,36n+40)+72$, with the tower defined on lines 11–23. Both terms multiplying that slope are nonnegative and $72>3\log3$. Thus our bound implies the stated field inequality for every $n$ on these curves. The final theorem also has a separate computability conjunct and ends in `sorry` on line 193. [Source archive](https://alpo.ge/statements_only.tar.gz)

Our [Mathlib checks](../../formal/CubicDiscriminant.lean) cover the Weierstrass identities, the exponent arithmetic and the weighted bound with the stated local hypotheses. We also [proved the separate computability clause](../../formal/SzpiroConstant.lean) for all inputs by primitive recursion. Thus the three clauses have different verification levels. The geometric arguments here are on the cubic family and the computability proof uses no restriction on the inputs.

## The separate rational conductor

Over $\mathbf Q$ take $m$ to be its positive cube-free integer representative for a positive triple $a+b=c$. The displayed model has discriminant valuations at most eleven including at 3, so it is globally minimal and
$$
|\Delta_{\min}|=27m^4,\qquad N_{\rm tame}=\exp(\operatorname{logTameCond})=\operatorname{rad}(3m)^2 .
$$
The rational conclusion on lines 181–186 uses another integer $N$. Its exponent is the infimum of the Ogg witnesses on lines 95–160. Here is enough of that calculation to test the actual conclusion.

* At $p\nmid3m$, the displayed model of type $I_0$ witnesses exponent zero.
* At $p\ge5$ dividing $m$, let $s=v_p(m)$. The displayed model satisfies the file’s $IV$ predicate if $s=1$ and $IV^*$ if $s=2$. Indeed $a_3=m$, $b_6=m^2$, and $a_1,a_2,a_4,a_6,b_2,b_8$ vanish. These predicates have three and seven components respectively. Both give $f=v_p(\Delta)+1-\#\mathrm{components}=2$.
* To check the infimum, any other integral model has discriminant exponent $k=4s+12j$ with $j\ge0$. Types $I_n$ are excluded since $k>0$ and $c_4=0$. For $I^*_n$ with $n\ge1$, the coefficient conditions give $v_p(a_2)=1$, $v_p(a_1)\ge1$, $v_p(a_3)\ge2$, $v_p(a_4)\ge3$. Then $v_p(b_2)=1$ and $v_p(b_4)\ge3$, contradicting $b_2^2=24b_4$. For $I_0^*,IV^*,III^*,II^*$ the respective conditions force $k\ge6,8,9,10$. These bounds follow by substituting the coefficient orders from lines 135–146 in $\Delta=-b_2^2 b_8-8b_4^3-27b_6^2+9b_2b_4b_6$, with $4b_8=b_2b_6-b_4^2$. Thus at $k=4$ at most three components are possible and at $k=8$ at most seven. For $k\ge16$ all remaining types have at most nine components. Every witness has $f\ge2$.

It follows that $N\ge\prod_{p\ge5,\ p\mid m} p^2$, and cube-freeness gives $m\le36N$ regardless of the exponents at 2 and 3. For any globally minimal integral equation of this curve the rational statement’s left side is $1728|\Delta_{\min}|=6^6m^4$, by $c_4^3-c_6^2=1728\Delta$. Lines 170–171 and 181–186 take $\varepsilon=1/(n+6)$ and $K=\mathrm{tower}(3,12(n+5)+90)\ge1$, giving
$$
 B^{12}=6^{12}\big(K(36N)^{1+\varepsilon}\big)^{6/(1-5\varepsilon)}
 \ \ge\ 6^{12}(36N)^6 \ \ge\ 6^6m^4 .
$$
This proves the rational inequality on the same family for all $n\ge0$. Only the prime-to-six part of the Ogg computation was needed. [Source archive](https://alpo.ge/statements_only.tar.gz)

## Why four is sharp with a marked point

For an odd positive integer $r$ put $Q=r(2r-1)(2r+1)(4r^2+1)$. When $Q$ is square-free, the primitive Pythagorean identity
$$
a=(4r^2-1)^2,\qquad b=(4r)^2,\qquad c=(4r^2+1)^2,\qquad a+b=c
$$
has $abc=16Q^2$. Its parameter $t=a/c$ marks a rational point on $C_m$ with $m=2Q^2$, since $t(1-t)=m(2/c)^3$. One of $r,2r-1,2r+1$ is divisible by three. Therefore $N_{\rm tame}=4Q^2=2m$ and
$$
|\Delta_{\min}|=(27/16)N_{\rm tame}^{\,4}.
$$
For $r=1$ the triple is $9+16=25$, $m=450$, and PARI/GP gives minimal discriminant $-1107168750000$.

Infinitely many odd $r$ qualify. The four odd factors of $Q$ are pairwise coprime. For an odd prime $p$ their polynomials have at most five roots in total modulo $p^2$, by their simple roots modulo $p$. For $p\le Y$, imposing the square-free conditions and odd parity gives a positive density by the Chinese remainder theorem, bounded below by $\tfrac12\prod_{p>2}(1-5/p^2)>0$. For $r<X$, a larger prime whose square divides any one factor must satisfy $p\le 3X$. The count lost is at most $5X\sum_{p>Y}p^{-2}+O(\pi(3X))$. The second term is $o(X)$. Taking $Y$ large proves positive lower density. Thus $N_{\rm tame}$ is unbounded, ruling out a smaller slope with any constant independent of the marked curve.

The square in $16m^2$ matters. A general $j=0$ equation $y^2=x^3+B$ has a sextic twist parameter. For $B=p^5$ with $p\ge5$ prime the minimal exponent at $p$ is ten and the tame exponent is two. The contributions at 2 and 3 are bounded independently of $p$. Hence even slope four cannot cover all sextic twists. Within the cubic family the proven inequality measures the curve. The [fixed-twist examples](../foundations/SYMMETRY.md#a-fixed-twist-can-miss-arbitrarily-many-contacts) have unbounded heights of the mark on a single curve, so the missing estimate on sections remains open.
