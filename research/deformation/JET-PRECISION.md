# How much of a supersingular lift survives reduction of its jets?

[The finite map](../jets/JET-PUSHOUT.md) · [Which frame changes erase the answer?](../descent/WITT-FRAMES.md) · [An earlier test using an extra endomorphism](KS-RECOVERY.md)

**Project derivation for review.** At a supersingular prime the kernel in the [pushout formula](../jets/JET-PUSHOUT.md#data-and-statement) has only the zero geometric point. Nevertheless its map into Witt vectors, with the vertical coordinate specified up to multiplication by a unit, recovers one new deformation digit every two orders. This gives a way to measure the lift without choosing an extra endomorphism over a larger field. The result concerns ordinary $p$-typical jets at a supersingular reduction, with a fixed identification of the special curve. The distinction between a scalar change of frame and an arbitrary additive change is essential.

## The precision theorem

Fix a supersingular elliptic curve $E_0/\mathbf F_p$ with $p\ge5$, written in short Weierstrass form. Consider lifts
$$
 E:y^2=x^3+Ax+B,\qquad E':y^2=x^3+A'x+B'
$$
over $\mathbf Z_p$ inducing the specified equation. If $B$ is a unit, fix $B=B'$ to one chosen lift and vary $A$. Otherwise fix $A=A'$ to a chosen unit lift and vary $B$. Call the varying coefficient $b$, respectively $b'$. These normalized equations classify lifts with the special fibre identified. Indeed the remaining short Weierstrass change uses a scaling congruent to one, and the required sixth or fourth root exists uniquely by Hensel's lemma. This works at each finite precision too.

Write $T=-x/y$, $\eta=dx/(2y)$ and let $\ell_E(T)$ be the formal logarithm with linear coefficient one. Use the same conventions for $E'$. Write $\chi_m(E)$ for the [vertical obstruction](../jets/JET-PUSHOUT.md#a-direct-torsion-construction-without-the-minimum-transfer) in this frame. All the local definitions apply over $\mathbf Z_p$. Alternatively choose integral approximations to the coefficients modulo $p^{m+1}$, since the order-$m$ special fibre functor uses Witt vectors killed by $p^{m+1}$.

**Claim.** For $m\ge1$ and units $c,c'\in\mathbf Z_p^\times$,
$$
 \boxed{\quad c\chi_m(E)=c'\chi_m(E')\quad\Longleftrightarrow\quad
 \begin{cases}
 b\equiv b'\pmod{p^{\lfloor m/2\rfloor+1}},\\
 c\equiv c'\pmod{p^{\lceil m/2\rceil}} .
 \end{cases}\quad}                                                       \tag{1}
$$
Equality means equality of homomorphisms of group schemes. The units act by multiplication on $W[m]$, the group of length-$m$ Witt vectors. Thus **order $2n$ is necessary and sufficient** to distinguish all framed lifts modulo $p^{n+1}$ for $n\ge1$, even if the differential is specified only up to a unit. Here a framed lift includes its special-fibre identification. The differential generator is a separate choice.

| Order $m$ | Precision in $b$ | Precision in the unit |
| ---: | ---: | ---: |
| 1 | $p$ | $p$ |
| 2 | $p^2$ | $p$ |
| 3 | $p^2$ | $p^2$ |
| 4 | $p^3$ | $p^2$ |

The input $E_0$ already gives $b\bmod p$. The first nontrivial deformation test is at order two.

## What the last ghost remembers

The trace is zero by supersingularity and Hasse's bound. Thus $V_E=-F_E$ on the special curve, and
$$
 H_m=\ker V_E^m=\ker F_E^m
       =\operatorname{Spec}\mathbf F_p[T]/(T^{p^m})
$$
as a scheme at the identity, with the induced formal group law. For a Witt tuple $t$ of length $m$ on this ring take arbitrary polynomial lifts of the components to $\mathbf Z_p[T]/(T^{p^m})$ and put
$$
 G_m(t)=\sum_{j=0}^{m-1}p^j\widetilde t_j^{p^{m-1-j}}\pmod{p^m}.
$$
This is independent of the lifts because a congruence modulo $p$ gains a power of $p$ at each $p$th power. It respects Witt addition and multiplication by scalars in $\mathbf Z_p$ by the integral ghost identities.

We claim
$$
             G_m(\chi_m(E))=p^{m-1}\ell_E(T)
                      \pmod {p^m,T^{p^m}}.                               \tag{2}
$$
The right side is integral since the coefficient of degree $n$ has denominator dividing $n$ locally. Work in $R=\mathbf Z_p[Z]/(Z^{p^{2m}})$, setting $T=Z^{p^m}$. This substitution preserves and reflects coefficient divisibility in the truncated rings. Modulo $p$ it gives a finite free cover. The point with parameter $Z$ is a Frobenius preimage of the universal point of $H_m$ under $F_E^m$.

Use its Teichmüller parameter $[Z]$ as a lift in the torsion recipe. Write $f=[p^m]_E$ in the formal parameter and compute $f([Z])$ in $W[m+1](R)$ with slots $y_0,\ldots,y_m$. These are finite series evaluations since $Z$ is nilpotent. We have $y_0=f(Z)\in pR$ because $[-p]$ reduces to $F_E^2$. Its last ghost gives
$$
 \sum_{j=0}^{m-1}p^j y_{j+1}^{p^{m-1-j}}=(f(T)-y_0^{p^m})/p .
$$
On the vertical group the additive coordinate is $t\mapsto\ell_E(pt)/p$ applied in the length-$m$ Witt ring to the tail after the initial zero. Applying this restricted series to the lifted tail and then taking the last ghost gives $\ell_E(f(T)-y_0^{p^m})/p$. Since $p^m\ge m+1$, the term $y_0^{p^m}$ can be dropped modulo $p^{m+1}$ before division. The logarithm preserves these congruences on $pR$, by the denominator bound above. Now $\ell_E(f(T))=p^m\ell_E(T)$ gives (2).

As a consequence,
$$
 c\chi_m(E)=c'\chi_m(E')\quad\Longleftrightarrow\quad
 [T^n](c\ell_E-c'\ell_{E'})\in p\mathbf Z_p\quad(1\le n<p^m).                \tag{3}
$$
Necessity follows from (2). For sufficiency use induction in $m$, starting with the single slot. The lower degrees give equality at order $m-1$. The [truncation rule](../jets/JET-PUSHOUT.md#descent-along-verschiebung) then identifies the first $m-1$ components at order $m$ by precomposition with $V_E$. Choose equal lifts of these components. The remaining ghost congruence says that $p^{m-1}$ times the difference of the final components vanishes modulo $p^m$, proving equality. A lone ghost value over the nonreduced residue ring would not allow this inference.

## A recurrence with integral coefficients

Put
$$
 D_E(T)=\ell_E(T)+p^{-1}\ell_E(T^{p^2}).
$$
The series $R_E(T)=[p]_E(T)+_E T^{p^2}$, where $+_E$ is formal addition, belongs to $p\mathbf Z_p[[T]]$ since $F_E^2=[-p]$ on the special curve. Therefore $D_E=\ell_E(R_E)/p$ is integral.

Suppose $s=v_p(b-b')<\infty$, so $s\ge1$. All coefficients of the two formal laws agree modulo $p^s$ by base change, as do the invariant differential coefficients. Hence $R_E-R_{E'}\in p^s\mathbf Z_p[[T]]$. Evaluating either logarithm on two such congruent series in $p\mathbf Z_p[[T]]$ preserves their congruence. In degree $j$ of the outer series one loses at most $v_p(j)$ and gains at least $j-1$ extra powers. Replacing the logarithm itself at a fixed input in $p\mathbf Z_p[[T]]$ costs no precision either. It follows that
$$
 \begin{aligned}
 D_E-D_{E'} &\in p^{s-1}\mathbf Z_p[[T]],\\
 [T^n](D_E-D_{E'}) &\in p^s\mathbf Z_p \quad(1\le n<p).
 \end{aligned}                                                           \tag{4}
$$
For the second line use $n<p$ directly in the original logarithms. The loss of one power first occurs **exactly at degree $p$**.

### Checking the first loss

Set $r=(p-1)/2$ and $H(A,B)=[x^{p-1}](x^3+Ax+B)^r$. Over characteristic zero the coefficient $[T^p]D_E$ is $H(A,B)/p$. Indeed $[T^{p-1}]\eta/dT$ is the residue at the origin of
$$
              T^{-p}\eta=-\frac{(x^3+Ax+B)^r}{2x^p}\,dx .
$$
The function $x$ has pole order two there, so only the $dx/x$ term contributes and gives exactly $H$. Integrality of $D_E$ shows $H$ vanishes at the supersingular reduction.

Here is an elementary simplicity check. Work over the algebraic closure of the residue field. Write the three roots as $t,t+u,t+u\lambda$, where $u\ne0$, $\lambda\ne0,1$. Centering the roots determines $t=-u(1+\lambda)/3$. A translation preserves the coefficient of $x^{p-1}$ in a polynomial of degree at most $3r<2p-1$ since $\binom{j}{p-1}=0\bmod p$ for $p\le j<2p-1$. Substitution $x=t+uX$ therefore expresses $H$ as
$$
           (-1)^r u^r P(\lambda),\qquad
           P(\lambda)=\sum_{i=0}^r\binom ri^2\lambda^i .
$$
The coefficient recurrence gives, in characteristic $p$,
$$
 \lambda(1-\lambda)P''+(1-2\lambda)P'-r^2 P=0 .
$$
At a root off $0,1$ of multiplicity $e\ge2$, the term of order $e-2$ could not cancel, since $e\le r<p$. Varying $\lambda$ at fixed $u$ now shows that the gradient of $H$ in $A,B$ is nonzero. Weighted homogeneity gives $4AH_A+6BH_B=(p-1)H=0$ there. Thus $H_A$ is a unit if $B$ is a unit, and $H_B$ is a unit when $B$ reduces to zero. Taking the difference quotient in the normalized varying coefficient proves
$$
                v_p([T^p](D_E-D_{E'}))=s-1.                              \tag{5}
$$

## Separating the curve and the frame

Unrolling the integral recurrence coefficient by coefficient gives
$$
             \ell_E(T)=\sum_{j\ge0}(-p)^{-j}D_E(T^{p^{2j}}).
$$
For the difference $\ell_E-\ell_{E'}$ every coefficient of degree below $p^{2s-1}$ lies in $p\mathbf Z_p$. Indeed $j\le s-2$ is covered by the first line of (4), and the $j=s-1$ term uses degrees below $p$ in the second line. At degree $p^{2s-1}$ precisely that last term has valuation zero by (5). All later terms start beyond this degree.

For $h=v_p(c-c')<\infty$, the first coefficient of $(c-c')\ell_{E'}$ outside $p\mathbf Z_p$ is instead at degree $p^{2h}$. This follows from the same series, using the unit linear coefficient of $D_{E'}$. In
$$
        c\ell_E-c'\ell_{E'}=c(\ell_E-\ell_{E'})+(c-c')\ell_{E'}
$$
the two possible first exponents have different parity in the power of $p$ and cannot cancel. An identical pair of curves or frames contributes no first exponent in its respective term. Applying (3) now proves (1), including equality at the truncation threshold. Choosing $b'=b+p^n$ proves sharpness at order $2n-1$.

**Consequence for reconstruction.** A compatible infinite tower of these characters up to scalar frame changes determines the entire lift by completeness. In fact at each finite order one can test all normalized residue classes and keep the unique matching coefficient class, if any. Compatibility gives nested classes by (1). This is a recognition test for the curve at one supersingular prime. It does not supply the global height inequality.

## One number, independent of the differential unit

There is an economical decoder. Let $a_i=[T^i]\ell_E$ in the normalized parameter and form
$$
 U_n=(-p)^{n-1}a_{p^{2n-2}},\qquad
 C_n=(-p)^{n-1}a_{p^{2n-1}},\qquad R_n=C_n/U_n .
$$
The first pair is $(1,H/p)$. For either sequence, its increment from $n-1$ to $n$ is $(-p)^{n-1}$ times the corresponding coefficient of $D_E$. Thus $U_n\in1+p\mathbf Z_p$, $C_n\in\mathbf Z_p$ and $R_{n+1}\equiv R_n\bmod p^n$. The ratio cancels common differential rescaling. Both coefficients are available modulo $p^n$ after scaling from (2) at order $2n$. The parameter on $H_{2n}$ stays fixed.

If the varying coefficients differ at valuation $s$, then for **every** $n\ge1$
$$
                   v_p(R_n(E)-R_n(E'))=s-1 .                             \tag{6}
$$
Indeed, initially the $U$ difference is zero and the $C$ difference has valuation $s-1$ by (5). Every later increment difference in either sequence is in $p^s\mathbf Z_p$ by (4). Division by the units preserves the leading difference. Thus $R_n\bmod p^n$ identifies the $p^n$ normalized lifts modulo $p^{n+1}$ bijectively with $\mathbf Z/p^n$. The limit is a coordinate on the deformation disk. One can invert it digit by digit using the nonzero slope in (5). This is a local coordinate in the fixed special parameter, with no assertion of a single such parameter across primes.

## Checking the precision

For odd $d$ the same residue calculation used at $p$ gives
$$
 d[T^d]\ell_E=\sum_{4i+6j+1=d}
 \frac{(2i+3j)!}{i!\,j!\,(i+2j)!} A^i B^j .
$$
Even degrees vanish by inversion. The [coefficient check](../../scripts/check_inert_precision.py) evaluates this formula modulo prime powers and checks small degrees against direct integer arithmetic. It finds the following first differences for the step $b\mapsto b+p^s$. The entries are the residues of $[T^{p^{2s-1}}](\ell_{b+p^s}-\ell_b)$ for successive $s$ starting at one.

| $p$ | $(A,B)$ | First differences | Distinct $R_n\bmod p^n$ for successive $n$ tested exhaustively |
| ---: | --- | --- | --- |
| 5 | $(0,576)$ | $2,3,2,3$ | $5,25,125$ |
| 7 | $(1,0)$ | $3,4,3$ | $7,49$ |
| 11 | $(0,576)$ | $3,8,3$ | $11,121$ |
| 13 | $(1,4)$ | $8,5,8$ | $13,169$ |

At 5 the script also compares the complete coefficient profiles in (3) of 25 normalized lifts against 20 differential units modulo 25. The 500 pairs fall into exactly 4, 20, 100 and 500 classes at orders one through four.

[JetPrecision.lean](../../formal/JetPrecision.lean) checks the arithmetic of the two thresholds given the initial residues, units and congruence recurrences. Its even and odd sequences use $(-1)^j U_{j+1}$ and $(-1)^j C_{j+1}$, so consecutive differences of two lifts alternate in sign modulo $p^s$. One can take integer representatives at sufficiently high precision for each index. This part suffices for the two families of powers of $p$. The general logarithm bounds, geometry and [equivalence under target isomorphisms](../descent/WITT-FRAMES.md) remain paper proofs.
