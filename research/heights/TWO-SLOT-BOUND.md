# Bounding all first-contact nilradicals from two Witt slots

[Square probes](SQUARE-PROBES.md) · [Witt distributions](WITT-RECTANGLES.md) · [Transport](HEISENBERG-TRANSPORT.md) · [Adelic calculation](DECODED-COMPARISON.md)

**Conditional project result for review.** Assume [OpenAI, *Adelic comparison for tensors and Hodge filtrations*, Theorem A.1](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf#page=5). Together with classical background and the paper arguments linked below, we obtain for the fixed cubic
$$
  \boxed{\quad
     \log\#\operatorname{Nil}(R/F_j)=o(j^2),\qquad R=\mathbf Z[1/6].
  \quad}                                                              \tag{1}
$$
Here $F_j$ is the **first** contact ideal of the quotient mark, including every prime of that rank. This bounds the full sequence, not just its averages. It also bounds the [weighted end windows](COUPLED-TENSORS.md#how-to-avoid-losing-sparse-exceptional-ranks) and transfers across [fixed marked isogenies](../descent/MARKED-MAPS.md#transport-of-the-entire-family-of-nilradicals).

**Dependence is substantial.** This argument follows the architecture of [OpenAI, *The abc conjecture*, §§4–12](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/build/main.tex#L1435-L4905), especially the shared expansion of [§8](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/build/main.tex#L3245-L3411). The steps here are a rederivation and specialization with different intermediate estimates. We do not take the conclusion of abc, the finite obstruction theorem or its assembly proposition as hypotheses. The [geometric rules](ADELIC-RULES.md) are derived from A.1. We have **not** independently verified A.1, nor formalized this chain in Lean. The result is for a fixed family and does not establish a general abc theorem or identify an unpublished definition.

**A weaker input suffices.** By [joining repeated wires](WIRE-CHAINS.md) one can replace A.1 by the earlier height estimate of the same manuscript together with its geometric functional. The argument below is unchanged through the construction of the common input space. The [modified final margin](WIRE-CHAINS.md#why-this-suffices-for-the-rectangle-and-the-target) absorbs the larger width of the auxiliary rectangle.

The [rational height derivation](RATIONAL-HEIGHT.md) goes one step further by taking the [geometric results](PLANAR-INPUT.md#what-we-import) as input. It uses an entrywise sum norm at infinity and a [deterministic digit trace](DIGIT-TRACE.md). Thus there is a route to (1) that uses OpenAI's modular tensor geometry without a separate adelic or arithmetic height theorem. This remains a reworking of the manuscript arguments.

There is also a [second proof on the projective line](PROFILE-INEQUALITY.md#a-sharp-boundary-case). It yields (1) for the cubic without first using Roth approximation. The two-sample bound there applies to any fixed rational marks.

## What must be ruled out

Assume for contradiction that the [lattice loss](SQUARE-PROBES.md#a-square-factor-measures-the-problem) is at least $\eta H$ infinitely often, for some $0<\eta\le1$ and $H$ the logarithmic height of the orbit triple. This follows in particular from failure of (1) since $H\asymp j^2$ and the loss dominates the first-contact excess. We use the following outputs of the [two-slot cubic construction](SQUARE-PROBES.md#the-common-digit-array). Its geometric input is the [first arithmetic jet of the smooth diagonal cubic](CUBIC-WRONSKIAN.md).

* Fix $\rho,\zeta>0$ and $T_0$ as there. Take the digit parameter $k$ sufficiently large. From an infinite subsequence of unbounded heights the same signed pattern and digit lengths work. There are $f$ integer coordinates $z_i$ per label, each of absolute value at most $\exp(2H_i/k)$.
* For any finite list and sufficiently large multiple $T$ of $T_0$, the three integral probes $S_{i,\nu}$ of size $r\times d$ have disjoint row blocks and full column rank. Their norms satisfy the first two bounds of [the decoded comparison, (1)](DECODED-COMPARISON.md#the-finite-problem) with $h_i=T H_i$. The aspect ratio has a bound $A_0$ depending on the fixed digit parameters, and $r$ grows polynomially in $T$ for the fixed list.
* At arbitrarily large primes $p\equiv1\bmod3$ every target has a polynomial matrix $G$ on $W_2^f$ of weight $\le8Tp$ giving equality of the three products $GS_{i,\nu}$ in the jets at $z_i$ through weight $\rho Tp$. The target product is the identity to this order. This occurs simultaneously over the same prime. The polynomials may depend on the target and on $p$.

The goal is to get the [decoded equations (3)](DECODED-COMPARISON.md#the-finite-problem) with small common error and small rank, at negligible transport height. The letters for the constants in the next two sections are separate from the site coordinates in that estimate.

## Constants and quantifiers

Set
$$
    \gamma=1/512,\quad a=\rho\gamma/4,\quad
    \beta=a/6,\quad \lambda_0=1/25,\quad \kappa=10000/\beta .
$$
Choose $v$ a power of $5/4$ with $v\lambda_0\ge \kappa+1$. Fix a large real $B_*$ and set
$$
        L_-=B_*/5,\qquad L_+=vL_- .
$$
The two mask alphabets consist of the integer Heisenberg boxes at those scales. Their log sizes are $\le B_*$ and $\le vB_*$ respectively, since the bound for a box is $4L+3\log3$. Take $B_*$ large enough for the estimates at the end, independently of the later $k,n$.

Choose $k$ after $B_*$ sufficiently large as specified below, then fix the digit pattern, $f,A_0$. Choose $n\ge\log A_0$ a positive multiple of $2^f$ and use all sign rows equally often in $A$. Set
$$
                N=\lceil e^{1000 nB_*}\rceil,\qquad
                m=\lceil e^{100 nB_*}\rceil .
$$
Select $N$ labels with $H_{i+1}\ge(1+64m/\zeta)H_i$, starting high enough for the digit estimates and
$$
          H_1/k\ge\max(1,\log f,L_+,(\kappa B_*+\log 2)/10).
$$
Put $y_{ij}=(A z_i)_j\in\mathbf Z$, so $|y_{ij}|\le e^{3H_i/k}$. Take $L_i$ to be the first scale $L_+(5/4)^u$, $u\ge0$, at least $10 H_i/k$. In particular $L_i\le 13H_i/k$.

Only now let $q$ grow arbitrarily large, and take a multiple $T$ of $T_0$ with $\gamma nq\le T\le2\gamma nq$. All rational transports are then fixed before $p$ is allowed to grow. The choice of $q$ can absorb constants depending on the entire finite list of heights.

## One transport shared by all labels

Use [the two-slot transport estimate (1)](HEISENBERG-TRANSPORT.md#result). First expand from $L_-$ to $L_+$ by **one common matrix** $P_0$. For each label and channel expand from $L_+$ to $L_i$. At $L_i$ match the box to its translate by the central element $Z(y_{ij})$ by a permutation. Then reverse the latter expansion on the translated lists. Call this last three-part transport $Q_{ij}$. Left translation preserves the loss under the reversal. All lists can be repeated to a single length $D$, polynomially bounded in $q$ for the fixed list, and consistently ordered so that the input mask $\alpha$ and output mask $\delta$ are each uniform and independent of the label. The final centre is $\delta Z(y_{ij})$ with the output **symbol** $\delta$ unchanged.

The permutation loses at most $|y_{ij}|/(2\lfloor e^{2L_i}\rfloor+1)\le e^{-17H_i/k}$. Thus for large enough $B_*$
$$
             \operatorname{loss}(P_0)\le e^{-\lambda_0 B_*},\qquad
             \operatorname{loss}(Q_{ij})\le e^{-\kappa B_*}.
$$
Indeed the latter is bounded by $2e^{-L_+/5}+e^{-17H_i/k}$. Put $R_{ij}=Q_{ij}P_0$ and $R_i=\bigotimes_{j=1}^n R_{ij}$, of size $P=D^n$. The maximum row sum is multiplicative on tensor products. By the row-height bound,
$$
 h(R_i)\le n C q\big(e^{L_-/4} L_+ +2 e^{L_+/4} L_i\big)
      \le n C q (e^{L_-/4}L_++26 e^{L_+/4})H_i/k .
$$
Thus $k\ge4C(e^{L_-/4}L_++26 e^{L_+/4})/(\zeta\gamma)$ suffices to obtain $h(R_i)\le\zeta T H_i/4$. This condition was independent of all the subsequent choices. Both $P$ and $r$ grow polynomially in $q$ with the list fixed, whereas $h_1\ge\gamma nq H_1$. Hence the remaining dimension bound in [the decoded problem (2)](DECODED-COMPARISON.md#the-finite-problem) holds for all sufficiently large $q$.

## Building the finite-field tests

Use the space $V$, test map $\pi:V\to B=\mathbf F_p^b$ and sections $F_g$ of [the four-coordinate calculation](HEISENBERG-TRANSPORT.md#four-coordinates). The [distribution argument](WITT-RECTANGLES.md) applies since $8T\le nq/32$. Write $\widetilde G$ for the polarized certificate for a fixed target. Its weight per channel is at most $2qp$. For an output tuple $\delta$ evaluate it at the central Witt entries of
$$
                   N(\delta_j^{-1} L_j),\qquad L_j\in\mathcal L .
$$
Call the resulting matrix $G_\delta$. Its first-row degree in each group coordinate block is at most $4qp$. For any product $M$ of the $n$ monomial tests used by $\pi^{\otimes n}$, define
$$
       \big(D_\delta(v\otimes z)\big)_M
                   =\langle v,M G_\delta\rangle z,\qquad
       D_\delta:V^{\otimes n}\otimes\mathbf F_p^r
                         \longrightarrow B^{\otimes n}\otimes\mathbf F_p^d.
$$
This is defined by the first-row degree bound $(4+2a)qp\le6qp$. At the centre $\delta_j Z(y_{ij})$, undoing the mask leaves the central argument $y_{ij}$ plus the central Witt increment. Equation (2) of the distribution argument therefore gives the required certificate identities through **joint** jet weight $\rho Tp$. Multiplication by $M$ preserves all the zero congruences and turns the identity congruence into $M$ times the identity.

If at most $\beta n$ factors of a product in $V^{\otimes n}$ are arbitrary and the other factors belong to the prescribed packets at these centres, this test still works. In an arbitrary factor, coefficient extractions through jet weight $6qp$ span $V$ by invertible translation and the first-degree cutoff. The total jet weight used is at most
$$
                       (a+6\beta)nqp <\rho Tp .
$$
Consequently the decoder kills the probe differences, and on the target probe it gives $\pi^{\otimes n}(v)\otimes z$. In particular any perturbation having a factor in $\ker\pi$ gives zero there too.

For each input tuple put $F_\alpha=\bigotimes_j F_{\alpha_j}$ and use
$$
                    K_{\delta,\alpha}=D_\delta(F_\alpha\otimes1).
$$
The [effective rank](DECODED-COMPARISON.md#the-finite-problem) is at most $(\dim V)^n\le C_{\rm dim}^n b^n$, with $C_{\rm dim}=(7/a)^4$. This controls the joint dimension independently of the number of output symbols.

## A common input subspace

The discrepancy formula of [transport (2)](HEISENBERG-TRANSPORT.md#loss-under-a-change-of-list) writes each transported section as the ideal section times the scalar transport, plus
$$
       (Q_{ij}\otimes1_V)\partial(P_0)
                   +\partial(Q_{ij})(P_0\otimes1_B).
$$
Each error has all its blocks in $\ker\pi$. For the first error the same map $\partial(P_0)$ is applied first for **every** label. Its rank is at most $e^{-\lambda_0B_*}Db$. For the second error the rank is at most $e^{-\kappa B_*}Db$.

In the expansion over $n$ factors, products with at most $\beta n$ errors work as just proved, with all nonempty error terms giving zero. To kill the remaining terms, put $l=\lfloor\beta n/2\rfloor+1$. For each subset of $l$ factors impose the kernel condition of applying $\partial(P_0)$ there, identity elsewhere. Impose also, for each label, the analogous condition on each subset for the second error maps. Every term with more than $\beta n$ errors factors through one of these maps. The common subspace $\mathcal U$ in $(B^D)^{\otimes n}$ has relative codimension at most
$$
 \epsilon\le \binom nl \big(e^{-\lambda_0B_*l}
                               +N e^{-\kappa B_* l}\big)
                 \le e^{-\lambda_0\beta nB_*/4}
$$
for large $B_*$ uniformly in $n$. The second term pays for the union over labels, while the first pays for that common expansion only once. Reading the output one row at a time now gives exactly (3) of the decoded comparison with $B^{\otimes n}$ as the input space and the stated $K_{\delta,\alpha}$. Its dimension $b^n$ is polynomial in $p$ with $q,n$ fixed.

## The contradiction

Use [the decoded inequality (4)](DECODED-COMPARISON.md#a-numerical-inequality), with
$$
 \log M_-\le nB_*,\qquad \log M_+\le vnB_*,\qquad
 C=C_{\rm dim}^n,\qquad \log(r/d)\le n .
$$
Use $G=2v$, $\ell=1/100$, and fix the height $t>0$ of the two middle sites sufficiently small before $B_*$, depending only on the fixed constants. In the notation of that inequality,
$$
 D_0\le5en B_*,\qquad \omega\le e/10,\qquad Q\ge200en B_*.
$$
For the first two bounds use $t^2/6\le e\le t^2/2$ for $0<t\le1$, $\sqrt{x^2+t^2}-x\le t^2/(2x)$ and the derivative bound $\omega\le\ell t^2/2$. For the third, the coefficient of $nB_*$ from $\ell\log(1/\epsilon)$ is at least $\ell\lambda_0\beta/4>0$. The vertical cost divided by $nB_*$ is at most $t(1003+v)$. The other costs in $Q$ have size $O(n)$. Take $t$ small and then $B_*$ large. The scale $e$ is now a strictly positive constant.

It follows directly that $\Gamma\ge85en B_*-O(1+n)$ while $m(D_0+D_1)/(N-1)=o(1)$ uniformly for $n\ge1$ as $B_*$ grows. This violates the decoded inequality. The choice of $B_*$ was possible before the digits and list, as required. This proves (1) under the stated dependencies. In fact the full lattice loss is $o(j^2)$ by the same contradiction.

## What this changes

The [single triangle inequality](TRIANGLE-COMPARISON.md) can lose all depth at finite places. Here different representatives may be chosen at different places. Their differences are tested on a **common** subspace, and one geometric comparison concerns a whole separated list. This is how the adelic input can rule out an unbounded sequence of exceptional ranks. We still use the ordinary digit expansion of the point, the auxiliary Heisenberg group and the external tensor theorem. We do not know how to force these operations from the class of the elliptic tensor alone.

[Checks of the transport](../../scripts/check_heisenberg_transport.py) · [Common-subspace and numerical tests](../../scripts/check_two_slot_bound.py)
