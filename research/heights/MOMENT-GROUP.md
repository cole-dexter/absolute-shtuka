# Transport at every length using the action on moments

[The two-slot construction](HEISENBERG-TRANSPORT.md) · [Distribution calculation](WITT-RECTANGLES.md) · [Height application](EXPONENT-FLAGS.md)

**Project construction for review.** This adapts the packet and interpolation method of [OpenAI, *The abc conjecture*, §§5–8](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/build/main.tex#L1863-L3411). Their upper unitriangular group has $s(s+1)/2$ scalar entries. We use a semidirect product with $s+1$ entries. Only two integer one-parameter subgroups are needed. We include the integer lattice since a naive replacement of the upper triangular group by moments can lose the ability to translate by one.

## Group law and integral lattice

Fix $s\ge2$. A point is $(x,y)$ with $y=(y_0,\ldots,y_{s-1})$. The product is
$$
  (x,y)(u,v)=(x+u,y+A(x)v),\qquad
        (A(x)v)_j=\sum_{k=0}^j\binom jk x^{j-k}v_k .
$$
By the binomial theorem $A(x+u)=A(x)A(u)$. The action is translation on the moments of a measure. The maps $X(t)=(t,0)$ and $Y(t)=(0,t e_0)$ are additive. The last vertical entry is central. Use this law also over Witt rings. Give $x$ degree one and $y_j$ degree $j+1$. Every coordinate of the product and inverse is homogeneous in these degrees, including the inputs from both arguments of the product.

For the lattice let $S(j,k)$ denote the Stirling numbers of the second kind and $C_{jk}=k!S(j,k)$. Write $y=Cz$. Then in $z$ coordinates the action is
$$
      (B(x)z)_j=\sum_{k\le j}\binom{x}{j-k}z_k .
$$
Indeed $C$ sends the vector of binomial polynomials $\binom{t}{k}$ to the vector of powers $t^j$. Translating $t$ proves the identity $A(x)C=CB(x)$ since these vectors span over the rationals. Use integer $x,z$, including negative integers. This is a group since the binomial polynomials are integer-valued. The two elementary subgroups are unchanged. The central move
$$
             Z(v)=(0,C e_{s-1}v)=(0,(s-1)!\, e_{s-1}v)
$$
has last **lattice** coordinate $v$. We divide by $(s-1)!$ when reading out the central Witt vector. We always take $p>s$.

### Bounded words at all scales

Use the uniform law on the box $\mathcal X_L$ in lattice coordinates
$$
       |x|\le e^L,\qquad |z_j|\le e^{(j+1)L}.
$$
Its log size is at most $d_s L+(s+1)\log3$ with $d_s=1+s(s+1)/2$. For $M=\lceil e^L\rceil$ every such element has a word of bounded length depending only on $s$ in $X,Y$ with integer parameters of size $O_s(M)$. Here are details.

Commuting $X(a)$ with $(0,Cv)$ applies $B(a)-1$ to $v$, with the convention $[g,h]=ghg^{-1}h^{-1}$. Iterating $j$ times on $Y(b)$ gives zeros below index $j$ and coefficient $b\prod_{i=1}^j a_i$ at $j$. If all parameters are $O_s(M)$, every higher coefficient $k$ is $O_s(M^{k+1})$. To make any integer of size $O_s(M^{j+1})$ at $j$, write it as a signed base-$M$ expansion through $M^j$ with leading digit allowed size $O_s(M)$. Use one such commutator for each digit, with as many $a_i=M$ as the power requires and the remainder one. The case $j=0$ just uses $Y$. Starting at $j=0$ correct the vector in increasing order. Higher errors stay within the stated bounds, with constants depending only on the finitely many steps. Append $X(x)$ last. All prefixes obey these bounds too.

## A quotient that retains the central Witt vector

Over $W_s$ write $I_r$ for the ideal with slots below $r$ zero. Thus $I_s=0$, $I_i I_j\subset I_{i+j}$ by the pure-slot formula, using zero beyond length. Use the subgroup
$$
       \mathcal H=\{x\in I_1,\ y_j\in I_{j+1}\}.
$$
Here and below membership conditions in a display apply to the corresponding coordinates of the group element. The product and inverse preserve them by the group law. In particular the full centre survives. Representatives for right cosets have $x$ supported on the base and each $y_j$ supported in slots $0,\ldots,j$. Denote their affine space by $\mathcal L$. Its dimension is $d_s$.

To find the unique representative $N(g)$ write $g=(x',y')(u,v)$ with $(u,v)\in\mathcal H$. Put $x'=[x_0]$, $u=x-x'$. In increasing $j$, remove $\sum_{k<j}\binom jk(x')^{j-k}v_k$ from $y_j$, truncate the result after slot $j$ to get $y'_j$, and take the Witt difference as $v_j$. This is a polynomial algorithm, homogeneous for the **ambient degree** in a slot of index $l$ given by
$$
   p^l\ \text{in }x,\qquad(j+1)p^l\ \text{in }y_j .
$$
The action on representatives is $g\cdot L=N(gL)$. Central translation adds its Witt parameter to the last entry with the indicated factorial. In particular the centre need not be read in lattice coordinates at any other stage.

Use **jet weight** $p^l$ in every slot of index $l$. Every monomial in an output slot $l$ of $N$, multiplication or inversion of increments has joint jet weight at least $p^l$. For multiplication by a fixed element this lower bound concerns the increment after removing the fixed output. Conjugation of an increment by a fixed element preserves the lower bound directly. Its vertical part is $A(x)v+(1-A(u))y$ for increment $(u,v)$ and fixed $(x,y)$. Every term contains an increment, so the ring-polynomial rule applies even when the fixed entries have additional parameters of nonnegative weight.

## Packets and interpolation

Take $P=p^{s-1}$, $K=2s^2$, $0<a_0<1/2$ and a large integer $q$. Use $V$ dual to scalar polynomials on $\mathcal L$ of ambient degree at most $KqP$. Let $\mathcal B_g(u)$ be the span in $V$ of the functionals extracting coefficients through jet weight $u qP$ at $g\cdot\Xi$ with $\Xi$ an increment in $\mathcal L$. We use $u\le a_0+1/4$. All the following statements use fixed $s,a_0$.

1. Full increments give the same span by applying $N$ and by restriction. Right multiplication of $g$ by $h\in\mathcal H$ leaves the span unchanged, since $N(gh\Xi)=N(g(h\Xi h^{-1}))$ and conjugation has the lower weight bound in both directions. Left translation acts invertibly on $V$ since specializing its argument does not increase ambient degree.
2. The test map given by the ordinary monomials of jet weight at most $u qP$ is an isomorphism on $\mathcal B_g(u)$. They fit in the ambient cutoff since their ambient degree is at most $s u qP$. The substitution by $g$ has leading term the original monomial with all other terms of strictly lower ambient degree, by joint homogeneity and specialization at the identity. This gives a unitriangular principal matrix. Write $b(u)$ for the number of these monomials, $b_*=b(a_0)$, $\pi$ for the test map at $a_0$ and $F_g$ for its inverse section into $\mathcal B_g(a_0)$.
3. Comparing the grid cells with the simplex at $u qP$ and $u qP+d_sP$ gives $\dim V/b_*\le C_s$ and $(b(a_0+\sigma)-b_*)/b_*=O_{s,a_0}(\sigma)$ for $0<\sigma\le1/4$, $q\ge d_s/\sigma$. Here $C_s$ can depend on $a_0$, for example $((K+d_s)/a_0)^{d_s}$. These dimensions are polynomially bounded in $p$ with $s,q$ fixed. Arbitrary functionals are spanned by increment extractions through jet weight $KqP$, by translation and the ambient cutoff.

For $e=X$ or $Y$ the point $ge(t)$ at integer $t$ has the same packet as $ge([\bar t])$, since the difference on the right belongs to $\mathcal H$. Fix a vector of the packet at $t$. Use the same linear combination of extractions on the variable line $ge([T])$ to get a $V$-valued polynomial $v(T)$ of degree at most $KqP$ with the specified value. Its coefficient of order $l$ at $x\in\mathbf F_p$ belongs to $\mathcal B_{ge([x])}(a_0+l/(qP))$ in the indicated range. Indeed
$$
                 e([x+h])=e([x])e([h])h',\qquad h'\in\mathcal H.
$$
After right cancellation the increment is $e([h])h'\Xi(h')^{-1}$. Its slots have the joint lower weight bound in $h,\Xi$, as above. This accounts for the carries in the varying right factor.

The [coefficient extraction for the Heisenberg line](HEISENBERG-TRANSPORT.md#removing-p-from-interpolation) now uses $P$ in place of $p$. Take the coefficients of $T^{Pj+P-1}$ in $(T-t)^{P-1}v(T)$ as the coefficients of $S^j$ in a polynomial $w(S)$ of degree at most $Kq$. At $x\in\mathbf F_p$ the coefficient of order $h$ of $w$ is the coefficient of order $Ph+P-1$ of the original product, by splitting powers modulo $P$ and using $x^P=x$. Hence $w(t)=v(t)$ and its coefficients through order $h$ lie in the packet enlarged by $(h+1)/q$ whenever this is at most $1/4$.

The [integer Hermite interpolation argument](HEISENBERG-TRANSPORT.md#moving-a-line-of-integer-nodes) therefore applies with
$$
             \nu=\lfloor\sigma q\rfloor,\qquad
             k=\lceil Kq/(\sigma\nu)\rceil=O_s(\sigma^{-2}).
$$
Use $k$ consecutive offsets each with $\nu$ copies. For explicitness the rational matrix takes Taylor data of degree $<k\nu$ to the data at the translated integers. The vector-valued extension times scalar Hermite cardinal polynomials on $k-\lceil Kq/\nu\rceil$ nodes gives that many independent groups of $\nu b_*$ vectors in the enlarged intersection. Removing both enlargements and the missing nodes costs relative dimension $O_{s,a_0}(\sigma)$. The denominator bound $(k!)^{2\nu}$ is common to every integral shift. As in the cited calculation, the positive log height using the maximum row sum at infinity and entry norms elsewhere, in both directions, is $O(k\nu\log(2+k+\max|t|))$ even for the block diagonal over all shifts. Loss and composition use exactly [the common section identity](HEISENBERG-TRANSPORT.md#loss-under-a-change-of-list).

## Expanding the integral boxes

Take $\delta=1/(4s)$, $L'=(1+\delta)L$, $M=\lceil e^{L'}\rceil$. Let $g,u$ be independent uniform elements of $\mathcal X_L,\mathcal X_{L'}$. Use the bounded word for $u$, padding by zero steps. At prefix $F$ insert the uniform interpolation offset $i<k$ just before moving by $e(t)$, transport to the nodes shifted by $t$, then remove the offset. Relative to $g$ the change at either end is right multiplication by $F e(i)F^{-1}$. Here $k=O_s(\sigma^{-2})$, and we require $\sigma\ge e^{-\delta L}$.

For fixed $F,i$, the change in $x$ is at most $k$ and the change in lattice entry $z_j$ is $O_s(k M^j)$. To verify this use the same conjugation formula with $B$ replacing $A$. For $Y(i)$ one gets $B(x_F)i e_0$. For $X(i)$ use $(1-B(i))z_F$, where $|\binom{i}{l}|\le O_s(k^l)$ for $l>0$ and $k\le M$ for large $L$. Right multiplication by the displaced element also applies $B(x_g)$ with $|x_g|\le M$, which preserves the same bounds. Thus the relative boundary loss is
$$
 O_s\!\left(k e^{-L}+\sum_{j<s} k M^j e^{-(j+1)L}\right)
                =O_s(e^{-\delta L}).
$$
Right multiplication permutes the lattice, so counting the boundary controls total variation. Finally match $gu$ to $u$ in law. For fixed $g$ the $j$th displacement of $u$ is $O_s(e^L M^j)$ by the product law, so this costs $O_s(e^{-\delta L})$ as well. Use matching permutations and block interpolation on product lists as in [the two-slot construction](HEISENBERG-TRANSPORT.md#expanding-one-box-by-a-factor-of-54-in-log-scale). Each step has loss $O_{s,a_0}(\sigma)$ and row height $O_s(qL/\sigma)$ in either direction.

On a geometric path from $L_*$ to $L^+$ take
$\sigma_L=e^{-\delta L}+e^{-\delta L_*}\sqrt{L/L^+}$.
The sums of the two costs give, for $L_*$ large enough and $q$ sufficiently large after the path,
$$
               \operatorname{loss}\le e^{-\delta L_*/2},\qquad
               h_{\rm row}\le O_s(q e^{\delta L_*}L^+).                  \tag{1}
$$
All steps are rational matrices independent of $p$. The list length can be made common by repetitions and is polynomial in $q$ for the fixed path.

## Using these packets

Here are the modifications to [the separated-list proof](TWO-SLOT-BOUND.md). The number of directions is fixed at $b$. The numerical constants below are independent of the digit dimension, heights and $q,p$.

* Choose $\gamma=1/(128(s+4))$, $a_0=\rho\gamma/4$, $\beta=a_0/K$. Take $\lambda_0=\delta/(4d_s)$, $\kappa=10000/\beta$, $v$ a power of $1+\delta$ with $v\lambda_0\ge\kappa+1$. Use $L_-=B_*/(2d_s),\, L_+=v L_-$, so the two log alphabet budgets per channel are $B_*,vB_*$ for large $B_*$. Take the digit parameter sufficiently large after these choices, then the channel and label counts as [there](TWO-SLOT-BOUND.md#constants-and-quantifiers), in particular $N=\lceil e^{1000 nB_*}\rceil$ and the number of tensor copies $\lceil e^{100 nB_*}\rceil$.
* Use the same shared expansion $P_0$ and individual expansion, permutation and reverse transport $Q_{ij}$ as [there](TWO-SLOT-BOUND.md#one-transport-shared-by-all-labels). Replace the scale ratio by $1+\delta$ and use the central shift $Z(y_{ij})$. Its boundary loss is at most $e^{3H_i/k-sL_i}$ with $10H_i/k\le L_i\le13H_i/k$, writing $k$ now for the digit parameter. By (1) the losses of $P_0,Q_{ij}$ are at most $e^{-\lambda_0 B_*},e^{-\kappa B_*}$ respectively, after increasing starting heights. The total row height on $n$ channels is at most $C(s,B_*,v)nqH_i/k$. Take $k$ sufficiently large in advance and $T$ a multiple of $T_0$ between $\gamma nq$ and $2\gamma nq$. This gives $h(R_i)\le\zeta TH_i/4$, and $q$ can pay the fixed-list logarithmic dimension bound.
* The [distribution calculation](WITT-RECTANGLES.md) applies since $(s+4)T\le nq/32$. Each polarized channel has weight $\le sqP$. Evaluate it on the last vertical coordinate of $N(\delta_j^{-1}L_j)$ divided by $(s-1)!$, with $\delta_j$ here the output symbol. This uses ambient degree at most $s^2qP$. Including the ordinary test monomial costs another $sa_0 qP$, within $KqP$. At the prescribed centre the argument is $y_{ij}$ plus the last increment divided by that unit. For at most $\beta n$ arbitrary factors, total jet weight is at most $(a_0+K\beta)nqP<\rho TP$. Thus the [same decoding equations](TWO-SLOT-BOUND.md#building-the-finite-field-tests) hold, with effective dimension factor $C_s^n$.
* Impose the [common kernel conditions](TWO-SLOT-BOUND.md#a-common-input-subspace) on $\lfloor\beta n/2\rfloor+1$ factors. The resulting error is at most $\exp(-\lambda_0\beta n B_*/4)$. The [last numerical comparison](TWO-SLOT-BOUND.md#the-contradiction) uses only these exponents, the two alphabet budgets and $\log C_s^n=O(n)$. In the size bound with $b$ directions use $(b-1)N$ in place of $2N$ as in [the line argument](LINE-PROBES.md#using-the-two-slot-comparison). In the [sum norm version](RATIONAL-HEIGHT.md#the-application-to-nilradicals) increase $q$ further and use the enlarged width in that comparison. The height of the two middle sites can still be chosen sufficiently small before $B_*$ since all constants are fixed.

This rules out the separated list with the [orders from the projective calculation](FLAG-PROBES.md), subject to the [stated external hypotheses](EXPONENT-FLAGS.md#scope-of-the-evidence). It does not give an unconditional finite-height bound on any exception.

[Checks of the lattice, centre, quotient and interpolation](../../scripts/check_moment_group.py)
