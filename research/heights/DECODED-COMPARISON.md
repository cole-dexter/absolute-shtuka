# A simultaneous adelic bound from the decoded equations

[Contact lengths](COUPLED-TENSORS.md) · [Square probes](SQUARE-PROBES.md) · [A determinant with masks](MASK-BUDGET.md)

**Status and dependence.** This is a conditional project derivation. We use OpenAI's [adelic tensor theorem A.1](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf#page=5) and consequences in [*The abc conjecture*, §§9–10](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/build/main.tex#L3412-L4133). The four points, stacks of matrices, distinguished position and test are adapted from [§§11–12](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/build/main.tex#L4134-L4905) of that manuscript. We give a different hypothesis on the finite-field maps, a projection argument deriving the two rank estimates directly from the decoded equations, and a quantitative inequality for the whole list. No assertion of independent verification of the external theorems is made.

**Result for the orbit.** The [two-slot proof](TWO-SLOT-BOUND.md) derives the finite input below and [the geometric rules](ADELIC-RULES.md) reduce the functional requirements to A.1. There is also a shorter route using the paper's **assembly** proposition in §8. In either case the conditional bound is $\log\#\operatorname{Nil}(R/F_j)=o(j^2)$ for the marked cubic via our [two-slot construction](SQUARE-PROBES.md). This route does not use the paper's abc conclusion, its finite obstruction theorem as a black box, or its incompatibility proposition. It still uses substantial parts of the proof of that theorem, including the transport to small integral matrices. The [last section](#using-the-assembly-proposition) gives the shorter route.

A [wire-chain variant](WIRE-CHAINS.md) uses just the geometric height estimate and a slightly enlarged width in (4). It needs neither a simultaneous distribution of local functionals nor the exact local rule for general shared labels.

## The finite problem

For labels $i=1,\ldots,N$, $N\ge2$, take three integral $r\times d$ matrices $S_{i,a}$ of column rank $d$ with disjoint row supports at fixed $i$. Take $R_i\in\mathrm{GL}_P(\mathbf Q)$ with column and row symbols $\alpha(x)$, $\delta(y)$ in alphabets of sizes $M_-,M_+$ respectively. Each map is independent of $i$ and has equal-sized fibres. Write $|\cdot|_v$ for the maximum entry norm at a rational place and $h(R)=\sum_v\log^+ |R|_v$. For $0<\zeta\le1$ suppose
$$
 \log\max_a|S_{i,a}|_\infty\le3h_i,\qquad
 \sum_v\min_a\log|S_{i,a}|_v\le-\zeta h_i,\qquad
 h(R_i)\le\zeta h_i/4 .                                                 \tag{1}
$$
The $h_i$ include the degree scale $T$ of the square probes. Choose an integer $m\ge2$ satisfying
$$
 \begin{split}
 h_{i+1}&\ge(1+64m/\zeta)h_i,\qquad h_1>4\log(2)/\zeta,\\
 \tfrac12\log\!\left[m(2N M_- M_+P^2rd)^m\right]&\le\zeta h_1/8 .
 \end{split}                                                           \tag{2}
$$

For arbitrarily large primes $p$ split in a fixed totally imaginary field, allow the following data over $\mathbf F_p$ for each target $i\ge2$. Rational matrices are reduced implicitly. The input space $B$ has dimension $b\ge1$ polynomially bounded in $p$. For each symbol pair take
$$
       K_{\delta,\alpha}: B\otimes\mathbf F_p^r\longrightarrow B\otimes\mathbf F_p^d .
$$
There is a subspace $\mathcal U\subset B^P$ of codimension at most $\epsilon P b$, $0\le\epsilon<1$, such that for $u\in\mathcal U$, $z\in\mathbf F_p^d$, and every $y$,
$$
 \begin{aligned}
 \sum_x R_{j,yx}K_{\delta(y),\alpha(x)}(u_x\otimes(S_{j,1}-S_{j,a})z)&=0
                                  &&(j<i,\ a=2,3),\\
 \sum_x R_{i,yx}K_{\delta(y),\alpha(x)}(u_x\otimes S_{i,1}z)&=(R_i u)_y\otimes z .
 \end{aligned}                                                         \tag{3}
$$
Even the differences at the target are unnecessary in (3). The space and maps can depend on $i,p$. Our last condition bounds a **single matrix rank**. Let $V$ be the span of the images of
$$
 F_\alpha:u\longmapsto
       \left(u,\big[z\mapsto K_{\delta,\alpha}(u\otimes z)\big]_\delta\right)
 \quad\text{in}\quad
 B\oplus\bigoplus_\delta\operatorname{Hom}(\mathbf F_p^r,B\otimes\mathbf F_p^d).
$$
Suppose $\dim V\le C b$ for a fixed $C\ge1$. Write $\pi:V\to B$ for projection, $D_\delta$ for evaluation on the indicated component. Then $\pi F_\alpha=1$ and $D_\delta(F_\alpha\otimes1)=K_{\delta,\alpha}$. Any known factorization with these properties gives an upper bound on $\dim V$ by mapping its middle space to the displayed one.

## A numerical inequality

Choose $\ell,t,G>0$. Place $A=(-1,0)$, $L=(0,t)$, $M=(\ell,t)$ and $T=(\ell+G,0)$, with $T$ here denoting a site. Put
$$
 \begin{aligned}
 a&=|AL|,\quad c=|MT|,\quad s=|AT|=1+\ell+G,\quad
 w=(a+\ell+c+s)/2,\quad e=w-s,\quad \omega=a+\ell-|AM|,\\
 D_0&=(a-1)\log M_-+(c-G)\log M_+,\qquad D_1=c\log(r/d),\\
 Q&=\ell\log(1/\epsilon)-t\log(N M_- M_+)-G\log C-D_1 .
 \end{aligned}
$$
Set $Q=+\infty$ for zero error. With $\sigma=\zeta/2$, $\theta=\sigma/(2(\sigma+20))$, put $L_c=w\log(3/(2^\theta-1))$. Define
$$
 \Gamma=(e-\omega)\log m-D_0-L_c
     -w\log\left(\exp((D_1+s\log C)/w)+2\exp((e\log m-Q)/w)\right).
$$
Then under the cited tensor inputs,
$$
                 \boxed{\qquad (N-1)\Gamma\le m(D_0+D_1).\qquad}           \tag{4}
$$
If only some targets satisfy (3), replace $N-1$ by their number. This is useful when $\Gamma>0$. The dependence on $M_+$ through two different small coefficients is important. The [elementary determinant](MASK-BUDGET.md) would charge $M_+$ itself.

### Rules being used

Let $H$ be the geometric functional from A.1 over the fixed field. Rational local logs add with total normalized weight one above each rational place. Use the following consequences from §§9–10 of the cited paper.

* Values add on tensor products. A wire of dimension $q$ between two points has value their distance times $\log q$. Local linear maps cannot increase $H$. Moving a leg of dimension $q$ costs at most the distance times $\log q$. A direct sum at every site has value $w\log\sum_j \exp(H_j/w)$, and this is an upper bound for an ordinary sum by folding. The value at zero is $-\infty$.
* For a finite menu $X=E_v+Y_v$ with $E_v\ne0$, assume $\sum n_v\log F_v(E_v)\le-\sigma h$ and both sums of positive log norms are at most $10h$, with $h>2\log(2)/\sigma$. Here $F_v$ is maximum norm at finite places and Euclidean norm at infinity. Then $H(X)\le\max_v H(Y_v)+L_c$. This [placewise choice](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/build/main.tex#L3661-L3717) is where the global arithmetic inequality enters.
* The [residue comparison](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/build/main.tex#L3718-L3813) supplies $H_p$ agreeing with $H$ on any fixed finite list after reduction up to $o(1)$. The tensor operations above work over the residue field with $o(1)$ errors on a fixed finite calculation of polynomial size in $p$. We use joint convexity in placement, the copying cost $\omega\log m$ for extending a label already at $A,M$ to $L$, and the rectangle bound $\ell\log r_h+t\log r_v$ for ranks between the two columns and between the two rows of a rectangle of width $\ell$, height $t$. See [§10](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/build/main.tex#L3814-L4133).

## The common bound before a target is chosen

Write $W_j$ for the array $R_{j,yx}$ at $L,M$, with extra copies of $\alpha(x),\delta(y)$ at $A,T$. Put probe columns at $M$, rows at $T$. A stack is a sum with a separate block tag at $M$ only. Let $U_i$ stack all $W_j\otimes(S_{j,1}-S_{j,a})$ for $j\le i$, $a=2,3$. Put
$$
          B_0=a\log M_-+\ell\log P+c\log(M_+d).
$$
Projection onto any block, and the independent wires on $AL,LM,MT$, give
$$
 B_0-D_0\le H(U_i)\le B_0+D_1,\qquad H(W_j)+c\log d\ge B_0-D_0 .        \tag{5}
$$
For the upper bound start with wires of sizes $M_-,P,M_+r$ respectively. At $L$ retain $x$ and send its input mask to $A$. At $M$ the common $x$ permits one linear map producing all tagged coefficients, sending the row symbol and probe row to $T$. This costs no extra wire for the labels. Every probe difference has rank $d$ by disjoint row support.

For the lower bound first set the common height of $L,M$ to zero. At $L,M$ keep just the within-symbol indices, of sizes $P/M_-,P/M_+$. Moving these to $A,T$ recovers $R_j$ of rank $P$ there. Subtract the moving costs from $s\log P$ to get $\log M_-+\ell\log P+G\log M_+$. This is also the wire upper bound for $W_j$ at height zero. The upper bound as a function of the common height has derivative zero there. By joint convexity the value of $W_j$ cannot decrease when the height increases. This proves (5). In particular $\Delta_i=H(U_i)-H(U_{i-1})\ge0$ and $\sum_{i=2}^N\Delta_i\le D_0+D_1$.

## Using a different representative at every place

Fix a target $i$. Write $U=U_{i-1}$, $H_0=H(U)$ and $C_i=W_i\otimes S_{i,1}$, padded with a fixed tag at $M$. For $k=m,m-1$ put
$$
 X_k=\sum_{j=1}^k e_j^{(M)}\otimes
        U^{\otimes(j-1)}\otimes C_i\otimes U^{\otimes(k-j)} .
$$
At $v$ replace $S_{i,1}$ by the smallest probe for the maximum entry norm. The resulting tensor $E_v$ is nonzero. The difference $Y_v$ is zero or a restriction of $U_i^{\otimes k}$. Retain precisely the words with one occurrence of the indicated new difference and all other blocks old. At $M$ move the position into the new tag.

For the old blocks the sum of positive local log maximum norms of $U$ is at most $(3+\zeta/4)\sum_{j<i} h_j$. The cost of $m$ copies is at most $\zeta h_i/8$ by (2). The new transport costs at most $\zeta h_i/4$. The last bound of (2) pays for the passage to Euclidean norm at infinity. The disjoint position tags give the product of the maximum norms on each word for $E_v$. Thus (1) leaves a saving of at least $\zeta h_i/2$. For either piece the positive part costs at most $10h_i$, using the same estimates with $3h_i$ for the probe or difference. Placewise choice now gives
$$
                         H(X_k)\le kH_0+k\Delta_i+L_c.                     \tag{6}
$$

## Extracting the two ranks directly from the decoded equations

Here is the change to the transport argument. Give a test an auxiliary wire $A T$ with space $V$. At $A$ apply the transpose of $F_\alpha$, controlled by the mask. At $T$ apply $D_\delta$ to the other end and the probe row. Keep both masks. Denote this operation by $\mathcal A$. Its desired outputs on $U,C_i$ are respectively zero and
$$
       C_{\rm id}=W_i\otimes D_{MT}(d)\otimes D_{AT}(b) .
$$
We prove that both error values under $H_p$ are at most
$$
                         B_0+s\log b-Q+o(1).                             \tag{7}
$$

For each $j<i$ and each $\delta$, let $L_{j,\delta}\subset V$ be the simultaneous kernel of all maps
$$
        v\longmapsto D_\delta\big(v\otimes(S_{j,1}-S_{j,a})z\big)
        \qquad (a=2,3,\ z\in\mathbf F_p^d).
$$
At $j=i$ take instead the simultaneous kernel of
$$
        v\longmapsto D_\delta(v\otimes S_{i,1}z)-\pi(v)\otimes z .
$$
Choose **one** endomorphism $Q_{j,\delta}$ with this kernel and $1-Q_{j,\delta}$ mapping to the kernel, by projecting along it onto a complement. Form the block array
$$
             \mathcal E_{j,y,x}= R_{j,yx}\, Q_{j,\delta(y)} F_{\alpha(x)} .
$$
Retain $j<i$ together for the old stack, or $j=i$ alone for the target. Place $x$ at $L$ and $(j,y)$ at $M$, with the input $B$ and output $V$ directly below these two points at height zero.

* As a map from $B^P$ to the sum over $(j,y)$, the array kills $\mathcal U$ by (3). At the target use $\pi F_\alpha=1$. Thus its rank across the two columns is at most $\epsilon P b$.
* Each block belongs to the span of $Q_{j,\delta}F_\alpha$ as $(j,\delta,\alpha)$ varies. Its rank across the two rows is at most $NM_-M_+$. In particular there is no factor $r,d,b$ or $P$ in this bound.

The rectangle estimate therefore gives $\ell\log(\epsilon P b)+t\log(NM_-M_+)+o(1)$ for a nonzero array. Now send the two lower legs to $A,T$, copy the masks from $L,M$, and use the label at $M$ to insert the probes, sending the row to $T$. These operations add at most
$$
             \log b+G\log(Cb)+a\log M_-+c\log M_++c\log r+o(1).
$$
For the old stack applying $D_\delta$ gives exactly the error because the discarded component is killed by every required map. For the target use the linear map $D_\delta-\pi\otimes L_i$, where $L_i S_{i,1}=I_d$ is any fixed left inverse over the residue field. This realizes the difference from $C_{\rm id}$ and kills the discarded component. Adding the bounds gives (7). If the array is zero, so is the corresponding error. This argument does not require any factorization into channels or a prescribed splitting of an error into two smaller terms.

## From one target to the whole list

Use $X_m$ in the residue field. Share the choice of a test position $j$ between $A,T$ with an $m$-wire and apply $\mathcal A$ there, leaving the position tag at $M$ untouched. The sites can do this with a single $V$-wire by controlled permutations. Write $Y$ for this tensor and $Y_*$ for its ideal version, in which only the match with the actual position survives. Put
$$
             Z_0=(m-1)H_0+B_0+s\log b+s\log m .
$$
The following three bounds all have an implicit $o(1)$ as $p$ tends to infinity.
$$
 \begin{aligned}
 H_p(Y)-Z_0 &\le m\Delta_i+L_c+D_1+s\log C,\\
 H_p(Y_*)-Z_0 &\ge (e-\omega)\log m-D_0,\\
 H_p(Y-Y_*)-Z_0 &\le m\Delta_i+L_c-Q+e\log m+w\log2 .
 \end{aligned}                                                         \tag{8}
$$
The first uses (6) and the two wires. For the second, the same tag is already at $A,M,T$ on $Y_*$. Extend it to $L$ at cost at most $\omega\log m$. The resulting direct sum gains $w\log m$ and each term contains $m-1$ copies of $U$ and $C_{\rm id}$. Apply (5).

For the third, at fixed $j$ the error for a match is the target error times $m-1$ copies of $U$. All mismatches together give $X_{m-1}$ times the old-stack error, with the position tag relabeled by skipping $j$. This is just a reordering for fixed $j$. By (6) and (7) the sum of these $2m$ contributions costs at most $w\log(2m)$ above the largest bound. This proves the third inequality. Apply the ordinary sum rule to $Y_*=Y-(Y-Y_*)$ and keep its two exponential terms. Subtract $Z_0$ and let $p$ tend to infinity to obtain $m\Delta_i\ge\Gamma$. All formats are polynomial in $p$ because the list and $m$ were fixed first. Sum over targets using (5) to obtain (4).

## Using the assembly proposition

Apply [the assembly proposition of §8](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/build/main.tex#L3245-L3411) to the data of [the square probes](SQUARE-PROBES.md). The coefficients are rational, and we can use primes split in $\mathbf Q(\sqrt{-3})$. Use the paper's length $s_{\rm Witt}=2$ and three probes. The scale below is denoted by $B_*$ to distinguish it from the vector space $B$. The number of channels is $n$.

The characteristic-zero data in (1)–(2) follow by tensoring the channel transports, taking $P=D^n$ and the tuple masks. For fixed $B_*,n$ the assembly permits $h_1/(1+\log(rD))$ arbitrarily large. For (3) take $F_\alpha$ to be the product of the input sections and $D_\delta$ the given decoder. Our effective space is a quotient of the span of the input sections, so $C\le C_{\rm dim}^n$. The [common-kernel argument](MASK-BUDGET.md#how-this-applies-to-the-manuscript) gives
$$
 \epsilon\le 3^n\big(e^{-\lambda_0 B_*\beta n/2}
                       +N e^{-\kappa B_*\beta n/2}\big)
       \le e^{-\lambda_0\beta n B_*/4}
$$
for sufficiently large $B_*$, where $\lambda_0,\beta>0$ are fixed, $\kappa=10000/\beta$. Use the parameters
$$
 N=\lceil e^{1000n B_*}\rceil,\qquad m=\lceil e^{100n B_*}\rceil,\qquad
 \log M_-\le n B_*,\quad \log M_+\le C_{\rm mask}n B_*,\quad
 \log(r/d)\le n.
$$
Take $\ell=1/100$, $G=2 C_{\rm mask}$, and fix $t\in(0,1]$ sufficiently small **before** taking $B_*$ large. Then
$$
 D_0\le5e n B_*,\qquad \omega\le e/10,\qquad
 Q\ge 200e n B_* .
$$
Indeed $t^2/6\le e\le t^2/2$ by rationalizing the square roots, and $\omega\le\ell t^2/2$ by integrating the derivative of $\sqrt{x^2+t^2}-x$ from $1$ to $1+\ell$. The positive coefficient $\ell\lambda_0\beta/4$ in the lower bound for $Q/(nB_*)$ is fixed. The vertical charge is at most $t(1003+C_{\rm mask})$, the cost $200e$ tends to zero with $t$, and the other charges vanish uniformly in $n$ as $B_*$ grows.

Consequently $\Gamma\ge85e n B_*-O(1+n)$, uniformly, whereas $m(D_0+D_1)/(N-1)=o(1)$ uniformly for $n\ge1$. This contradicts (4) for large $B_*$. In choosing the parameters, first fix a hypothetical positive proportion of excess, then the assembly constants, $B_*$, the digit parameter $k$, the input and aspect bounds, and $n$. Only then choose the list of orbit points and allowable degrees. The square-probe argument now gives the claimed conditional estimate.

**What this leaves open.** The raw [three-site elliptic tensors](../foundations/ORBIT-BOX.md) were not used to produce (3). In the shorter route we used the paper's polarization, interpolation and assembly via §8. The [longer route](TWO-SLOT-BOUND.md) reworks those arguments for two slots. Deriving a factorization of the decoded equations with the required height and rank bounds directly from the intrinsic elliptic tensors would remove that input. The quantitative comparison here uses the external adelic theory throughout.

[Finite linear-algebra checks](../../scripts/check_decoded_comparison.py) · [Lean numerical implication](../../formal/DecodedComparison.lean)
