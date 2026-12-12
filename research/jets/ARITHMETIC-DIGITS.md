# An arithmetic line whose leading terms are the elliptic jets

**Project derivation.** The [derivative calculation](STEPANOV-JETS.md) attached to an elliptic formal group a lattice of functions $\mathcal P_b$ and its dual operators. We can recover this lattice from functions on **actual integers**. One algebra over $\mathbf Z[1/6]$ distinguishes successive residue digits, recovers the CM field by testing points, and gives $\mathcal P_b$ on taking highest-degree terms. A deformation between the two recovers the critical radii of the division maps. The [construction on smooth curves](ARITHMETIC-MODIFICATION.md) removes one layer of each contact and realizes an arithmetic Kodaira–Spencer obstruction.

The ingredients include classical integer-valued polynomials, the Rees algebra, affine blowups and Chebotarev. We give proofs of the identifications used here. The proposal to use this line as a test for an arithmetic base is ours. It changes a model of the **line over** the integers. It does not endow $\operatorname{Spec}\mathbf Z$ with a nonzero ordinary tangent. We have no evidence that the announcement uses these rings.

## Start with the reduction of the curve

On $E:Y^2=X^3+576$ over $R=\mathbf Z[1/6]$ let $b_p=p^{f_p}$ be the length of the connected part of $E[p]$ in characteristic $p$. Here $f_p=1$ for ordinary and $2$ for supersingular reduction. The coefficient of $X^{p-1}$ in $(X^3+576)^{(p-1)/2}$ shows that $f_p=1$ for $p\equiv1\bmod3$ and $2$ for $p\equiv2\bmod3$. By the [divided function test](STEPANOV-JETS.md#a-definition-without-choosing-derivative-rows), $b_p$ can equally be read as the largest power of $p$ for which the formal exponential preserves that lattice in every degree. Neither test chooses an embedding of the CM ring.

Let $W_p$ be the integer ring of the unramified extension of $\mathbf Q_p$ of degree $f_p$. Define
$$
 \mathcal A=\{F\in\mathbf Q[T]:F(W_p)\subset W_p\text{ for every }p\ge5\},
 \qquad \mathcal A_{\le d}=\mathcal A\cap\mathbf Q[T]_{\le d}.
$$
Use all elements of $W_p$ as inputs. Testing just $\mathbf Z_p$ would give the wrong answer at every supersingular prime. In this example
$$
 \mathcal A=\{F\in\mathbf Q[T]:F(R[\zeta_3])\subset R[\zeta_3]\}
$$
by the completions of the Eisenstein integers, density and integrality at all the non-inverted places. The first definition makes sense before identifying this field.

## A basis at each prime

Fix $p$, put $b=b_p$, $S_b(i)=\sum_{j\ge1}\lfloor i/b^j\rfloor$, and use
$$
 T_0=T,\quad T_{j+1}=\frac{T_j^b-T_j}{p},\qquad
 N_i(T)=\prod_{j\ge0} T_j^{i_j},\quad i=\sum_j i_j b^j,\quad 0\le i_j<b .
$$
These are integer-valued on $W_p$ since the residue field has size $b$. Each $N_i$ has degree $i$ and leading coefficient $p^{-S_b(i)}$ by the digit identity $S_b(i)=\sum_j i_j(b^j-1)/(b-1)$.

**Optimality.** Choose representatives of the $b$ residues in $W_p$, starting with 0. Read the digits of $i$ in base $b$ as the digits of $a_i\in W_p$ in powers of $p$ using those representatives. Among $a_0,\ldots,a_i$, for each fixed $a_r$, at most $\lfloor i/b^j\rfloor$ other entries are equal to $a_r$ modulo $p^j$. This counts integers congruent to $r\bmod b^j$ on $[0,i]$. The Lagrange formula for the leading coefficient of an integer-valued polynomial of degree $i$ now bounds its denominator by $p^{S_b(i)}$. Subtract a multiple of $N_i$ and descend in degree. This proves that $N_0,\ldots,N_d$ form a $\mathbf Z_p$-basis locally. The $N_i$ have coefficients in $\mathbf Z[1/p]$, so they also belong to the global $\mathcal A$. Conversely integrality at $p$ bounds all coefficients in this basis. This is the classical factorial-ideal argument for integer-valued polynomials applied to unramified inputs and rational coefficients.

Set $B_i=\prod_{p\ge5}p^{S_{b_p}(i)}$. The leading coefficients in degree $i$ form $B_i^{-1}R$ by the local calculation and coprimality. Hence
$$
 \boxed{\operatorname{gr}_{\deg}\mathcal A=\bigoplus_{i\ge0} R\,z^i/B_i.} \tag{1}
$$
After completion at $p$ and truncation this is exactly $\mathcal P_{b_p}$. Its finite-order dual is the largest diagonal system of elliptic derivative rows compatible with changes of frame. We use the degree filtration here. The order of vanishing at zero is different.

There is an intrinsic generation rule. Start with $R[T]$ and close under $F\mapsto (F^{b_p}-F)/p$ for every good $p$. These operations preserve $\mathcal A$ at every place and produce the local bases, hence give the whole algebra. Addition and multiplication of inputs act on this ring. For example $F(X+Y)$ and $F(XY)$ are in $\mathcal A\otimes_R\mathcal A$ by successive expansion in the local bases in the two variables. The same interpolation works with coefficients in $\operatorname{Frac}(W_p)$, so every coefficient in the first expansion is integer-valued in the second variable. Substitution of one member of $\mathcal A$ into another is also allowed. We do not require the nonlinear operations for different primes to commute.

## Points in larger fields

Take a finite local extension $L/\mathbf Q_p$ with $v(p)=1$. For $h\ge0$ the exact condition for $T_0(x),\ldots,T_h(x)$ to be integral is
$$
 x\in\mathcal O_L,\qquad v(x-a)\ge h\text{ for some }a\in W_p. \tag{2}
$$
Compare in the compositum using absolute depth. For integral $x$, $T_1(x)$ is integral exactly if the reduction is in $\mathbf F_b$ and $x$ agrees to depth at least 1 with the corresponding root of $T^b-T$. The roots are in $W_p$ and differ by units. On one residue disk
$$
 v(T_1(x)-T_1(y))=v(x-y)-1
$$
since the divided difference of $T^b-T$ reduces to $-1$. On each such disk in $W_p$, $T_1$ maps onto $W_p$ by Hensel applied to $T^b-T-pc$. Lift a center approximating $T_1(x)$ in the correct disk and use induction. The converse follows from the same difference formula. The limit gives $\mathcal O_L\cap W_p$, even for wild ramification.

For a number field $L$ put $R_L=\mathcal O_L[1/6]$. An $R$-map from $\mathcal A$ to $R_L$ is determined by the image $x$ of $T$ since the target is torsion free. In fact
$$
 \boxed{\operatorname{Hom}_{R\text{-alg}}(\mathcal A,R_L)
              = R_{L\cap K},\qquad K=\mathbf Q(\zeta_3).}             \tag{3}
$$
Thus the construction recognizes the field through all intermediate extensions. Neither a choice between split primes nor a choice of residue lift is required.

**Sharp density test.** Let $N$ be the Galois closure of $K(x)$ over $\mathbf Q$, $G=\operatorname{Gal}(N/\mathbf Q)$ and $H=\operatorname{Gal}(N/K)$. Test integrality of $(x^{b_p}-x)/p$ at **all** places above each rational prime. The density of success equals
$$
        \frac{1+\#\{\sigma\in G\setminus H:\sigma^2=1\}}{2|H|}.       \tag{4}
$$
Ignore ramification and the finitely many primes where distinct conjugates of $x$ coincide after reduction or have a pole. At split primes Frobenius must fix all conjugates and already fixes $K$, hence is the identity on $N$. At inert primes its square must do this. Chebotarev gives (4). For $x\notin K$ this is at most $3/4$. Equality holds for $x=\sqrt2$ in the biquadratic compositum. Every element of $R_K$ satisfies the complete test by (2). This proves (3). Preserve the original $b_p$ in larger fields when testing descent.

## A flat interpolation and its cotangent module

The Rees algebra $\sum_{d\ge0} u^d\mathcal A_{\le d}\subset\mathbf Q[u,T]$ specializes at $u=1$ to $\mathcal A$ and at $u=0$ to (1). Locally put $Z_j=u^{b^j}T_j$. Through the generator of order $b^h$ the presentation over $\mathbf Z_p[u]$ is
$$
 p Z_{j+1}=Z_j^b-u^{b^j(b-1)}Z_j,\qquad 0\le j<h.                      \tag{5}
$$
The subalgebra contains arbitrary powers of $Z_h$. Successive reduction gives monomials with powers below $b$ on all earlier variables. Their degrees in $T$ are distinct, proving independence and flatness. The union is the whole Rees algebra by the local bases. In the special fiber $Z_0$ is a variable even though $Z_0=uT$ in the generic presentation.

Let $M_h$ be the relative cotangent module at the zero section. Linearizing (5) gives
$$
 p\,dZ_{j+1}=-u^{b^j(b-1)}dZ_j,\qquad
 \boxed{M_h\simeq (p^h,p^{h-1}u^{b-1},\ldots,u^{b^h-1})}.           \tag{6}
$$
Send $dZ_j$ to $(-1)^jp^{h-j}u^{b^j-1}$. Reduce a relation modulo $p$ to see that the last coefficient is divisible by $p$, eliminate it and repeat. The quotient by the ideal has length $\sum_{j=1}^h(b^j-1)$ by counting powers of $u$ for each successive power of $p$. The functions deform flatly, but their relative cotangent module fails to be a line at $(p,u)$ for $h>0$.

* At $u=0$ we get one free class and $h$ classes killed by $p$, as in the [elliptic calculation](STEPANOV-JETS.md#a-definition-without-choosing-derivative-rows).
* At $u=1$ the image in the generic cotangent line is $p^{-h}\mathbf Z_p\,dT$. The same answer holds at every $W_p$-valued input after scalar extension, since $bT_j^{b-1}-1$ is a unit. At the infinite stage the cotangent at a rational integral point is $\mathbf Q\,dT$ over $R$. There is no distinguished finite integral size left on this line.
* For $u$ of valuation $a$ in a DVR of absolute ramification index $e$, in uniformizer units, the torsion length of the specialized module is
  $$
   \min_{0\le j\le h}\{(h-j)e+(b^j-1)a\}
     =\sum_{j=0}^{h-1}\min\{e,b^j(b-1)a\}.                            \tag{7}
  $$
  The maximal minors of the relation matrix are the monomials in (6) up to signs. The minimum follows by choosing initial factors $b^j(b-1)a$ while they are cheaper. Use the presentation after tensoring. Substituting into the ideal and taking its image would discard the torsion.

The changes of slope in (7) as a function of $a/e$ are precisely the valuations $1/(b^j(b-1))$ of formal torsion of exact order $p^{j+1}$ for $0\le j<h$. The Newton polygon of $[p](z)/z$ goes from $(0,1)$ to $(b-1,0)$ on its negative-slope part. At each deeper level a target of positive valuation at most $1/(b-1)$ has formal preimages at that valuation divided by $b$, by the unique lowest term below the first radius. See [the boundary calculation](JET-RADIUS.md). The [Frobenius shift](FROBENIUS-SHIFT.md#a-formula-stable-under-ramification) realizes the whole length in (7) as the number of levels gained on the modified elliptic curve for positive integral input depth. The polynomials in (5) are not multiplication on the elliptic curve.

## How much degree is needed to see one digit?

Fix $x,y\in W_p$ with $v_p(x-y)=m\ge0$ and integer $d\ge1$. Let $h_p(d)=\lfloor\log_{b_p}d\rfloor$. Then
$$
 \boxed{\min_{F\in\mathcal A_{\le d}}v_p(F(x)-F(y))
                     =\max(0,m-h_p(d)).}                            \tag{8}
$$
Every local basis element through $d$ is a product of $T_0,\ldots,T_{h_p(d)}$. The disk calculation gives the bound and the iterate of order $\min(m,h_p(d))$ attains it. Later iterates need not keep the same value.

For distinct $x,y\in R$, the ideal of differences is consequently generated up to units by
$$
 \frac{z}{\gcd(z,H_d)},\qquad
 H_d=\prod_{p\ge5} p^{h_p(d)},\qquad z=\text{positive prime-to-6 part of }x-y.
$$
The polynomial is allowed to vary. For any finite set of places one can meet the local minima with a single polynomial for a fixed pair by combining the witnesses with integral CRT coefficients to sufficient precision. The ideal of derivatives $F'(x)$ for $F\in\mathcal A_{\le d}$ is $H_d^{-1}R$ by (5) at $u=1$. In particular
$$
                    \log H_d=\tfrac12 d+o(d).
$$
The first split layer contributes $\sum_{p\le d,\ p\equiv1\bmod3}\log p$ by the prime number theorem in progressions. The inert layer and all higher powers cost $O(\sqrt d\log d)$ by elementary prime counting. This quantifies the cost of retaining the integral cotangent at a given degree.

**Example.** At rank 21 the two local parameters at 163 and 181 have depths 1 and 2. Degree 163 separates the first contact at 163. At 181 the minimum depth has only dropped to 1 at degree 181. Degree $181^2=32761$ is necessary and sufficient to separate that pair modulo 181. Both primes are split. At the inert prime 5, degree 25 is needed for the first step. Try `#research/arithmetic-digits` in the [local viewer](../../README.md#run-locally). [Independent checks](../../scripts/check_arithmetic_digits.py)

**A limit on identification.** The leading terms alone cannot select the arithmetic line. For example specialize (5) to $u=p$ and retain the coordinate $Z_0$. The leading degree terms stay the same as at $u=1$, but integrality of $Z_1$ over $\mathbf Z_p$ now forces $p\mid Z_0$. At $h=1$ the special fiber has $b$ geometric components for $u=1$ and is nonreduced for $u=p$. The condition on actual inputs is essential.
