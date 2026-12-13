# Comparing probes over different number fields using one rational test

[Height tests](EXPONENT-FLAGS.md) · [The decoded inequality](DECODED-COMPARISON.md) · [Moving fields](MOVING-FIELDS.md)

**Project reduction for review.** The planes and the final height estimate used here need only concern rational tensors. Each label may use its own number field of the same degree. We give a rational representation of the integral probes and a descent of the choice of representative at each place. This avoids passing the adelic inequality to the compositum of a long list. We still require tests in **every branch** at the simulation prime. This is stronger than one test at one chosen place. The method is prompted by the treatment of varying fields in [OpenAI, *The abc conjecture*, §§14–16](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/build/main.tex#L5075-L6290).

## A local choice over one field

For one label let $K$ have degree $d_0$ and $\delta_K=\log|\operatorname{disc}K|/d_0$. Use the usual extensions of rational absolute values with weights $n_w=[K_w:\mathbf Q_v]/d_0$. For nonzero integral $r\times d$ matrices $S_a$ over $\mathcal O_K$ let
$$
  g_w=\min_a\log|S_a|_w,\qquad g=\sum_w n_w g_w,\qquad
  u_w=\max_a\log^+|S_a|_w
$$
using maximum entry norms. Suppose the matrices have full column rank and pairwise disjoint row supports. For a scale $h$ assume
$$
         g\le-\zeta h,\qquad \sum_w n_w u_w\le3h,\qquad 0<\zeta\le1.
$$
We need $h$ sufficiently large relative to $(1+\delta_K)/\zeta$, the degree fixed.

At finite places take the ideal $I$ with order the **largest** of the content orders of the probes. Thus $g_w\le0$ there and $\nu(I)=-\sum_{w<\infty} n_w g_w$ where $\nu$ is normalized log norm. Choose $0\ne\lambda\in I^{-1}$ with
$$
    \log|\lambda|_w\le g-g_w+O_{d_0}(1+\delta_K)\quad(w\mid\infty).
$$
Indeed the prescribed logs have mean $\sum_{w<\infty}n_w g_w=\nu(I^{-1})$ at infinity. Minkowski's convex body theorem for the lattice $I^{-1}$ and boxes of radii $2\exp(g-g_w+\delta_K/2)$ gives such an element. Then
$$
 \log|\lambda|_w+g_w\le
       \begin{cases}
          0 & w \text{ finite},\\
          -\zeta h+O_{d_0}(1+\delta_K) & w\mid\infty .
       \end{cases}                                                     \tag{1}
$$
Do not require all the scaled probes to be integral. The small representative at each place suffices.

Fix an integral basis and let $\rho$ denote the regular representation by multiplication. At finite $v$, $\rho$ sends integral elements of $\mathcal O_K\otimes\mathbf Z_v$ to integral matrices. At infinity choose a basis with log sizes of it and the inverse embedding matrix $O_{d_0}(1+\delta_K)$. For instance the lattice of integers has minimum bounded below by the product formula. Minkowski's second theorem bounds the largest successive minimum by $O_{d_0}(\sqrt{|\operatorname{disc}K|})$. The usual basis bound in terms of successive minima gives such a basis. One can also take independent vectors with these lengths and lift a basis in triangular form for the intermediate lattice between their span and its index denominator enlargement. In coordinates of the independent vectors the diagonal entries of the triangular basis are at most one because $\mathbf Z^{d_0}$ is contained, and the other entries can be reduced to the same bound. The inverse embedding matrix estimate follows from the determinant formula for the discriminant. Thus
$$
      \log|\rho(B)|_v\le\max_{w\mid v}\log |B|_w
                  +O_{d_0}(1+\delta_K)\mathbf1_{v=\infty}+\epsilon_v
$$
for any matrix $B$, with $\epsilon_v=\log v$ at finite ramified primes and zero elsewhere. There is no factor depending on the probe dimensions. At a finite $v$ use $\lceil\max_{w\mid v}\log |B|_w/\log v\rceil$ as the denominator exponent when needed. More precisely the rounding cost there is less than $\log v$, and it is **zero** for integral inputs and at unramified primes. We account for this rounding below.

Define the rational probes $S'_a=\rho(\lambda S_a)$ of dimensions $d_0r\times d_0d$. At each rational place $v$ there are $c_{a,v}\in K$ with $\sum_a c_{a,v}=1$ and
$$
 S'_v=\sum_a S'_a\,\rho(c_{a,v}1_d)
$$
satisfying $|S'_v|_v\le1$ at finite primes, $\log|S'_\infty|_\infty\le-3\zeta h/4$ for sufficiently large $h$. Indeed at each $w\mid v$ first take the selector for the minimum in (1), then approximate all but one coefficient simultaneously in $K$ by weak approximation. Obtain the last by the sum condition. The target integrality at finite places is open and includes equality in (1). At infinity absorb a factor two into the error. Outside a finite set use the first probe. Disjoint row supports make these representatives nonzero.

For the costs of the other terms, the product formula on any nonzero entry of a fixed probe gives $\sum_{w<\infty}(-n_w g_w)\le3h$. At each infinite $w$ it also gives $g_w\ge-3d_0h$, by applying it separately to a nonzero entry of each probe. Thus the positive logs of the scaled rational probes, maximized over $a$ then summed over rational places, cost at most $12d_0 h$ for sufficiently large $h$. Indeed the finite part is at most $3d_0 h+\log|\operatorname{disc}K|$ by $\log|\lambda|_w\le-g_w$ and the possible rounding at ramified primes. The infinite part is at most $6d_0 h+O_{d_0}(1+\delta_K)$. The differences from the selected local representatives cost at most an additional $\log2$. The choices require no control of the coefficients $c_{a,v}$ at the *other* places.

## The stack calculation over the rationals

Use the [decoded argument](DECODED-COMPARISON.md#the-finite-problem) with these $S'_a$ at each label. All scales can be replaced by
$$
                  h'=20d_0 h,\qquad \zeta'=\zeta/(40d_0).
$$
We explain two changes. We require the separation and transport estimates with $h',\zeta'$, and use the [full log size allowance](RATIONAL-HEIGHT.md#the-application-to-nilradicals) if using the rational sum norm. The first label can be chosen sufficiently large for all estimates.

* In the stack $U_j$ retain the differences with the first probe, indexed by the other $a$. Their maximum positive log norms summed over rational places are bounded by $3h'$. Full rank and disjoint row supports remain true by restriction of scalars, and the aspect ratio is unchanged. The two wire bounds are the same with the scaled dimensions. The old-stack estimate needs only the sum of the positive costs, even though denominators at finite places are now possible.
* In [the placewise decomposition](DECODED-COMPARISON.md#using-a-different-representative-at-every-place) use $S'_v$ in the distinguished position. Its total log maximum cost is at most $-3\zeta h/4\le-\zeta' h'$. The difference is produced entirely at the **column and tag site** $M$, since
$$
            S'_1-S'_v=\sum_{a\ne1}(S'_1-S'_a)\rho(c_{a,v}1_d).
$$
  Thus it is still a restriction of the next stack power, controlling the choice of a distinguished position by its tag. There is no added transmission across a wire. The positive-part bounds for either tensor are covered by $10h'$ as in the rational proof. The argument uses only a finite menu at this fixed label.

These changes give [the same upper estimate (6)](DECODED-COMPARISON.md#using-a-different-representative-at-every-place). There is no need for a spectral functional invariant under field automorphisms.

## Why every split branch matters

Fix the finite list and let $p$ grow through primes split completely in its compositum, avoiding all exceptional primes. At label $i$, $\rho$ becomes a direct sum of the $d_0$ scalar embeddings, by an invertible matrix over $\mathbf F_p$. In particular $\lambda$ acts invertibly. Suppose for each target we have a **single** matrix polynomial in the free Witt digit variables with $d_0d$ rows and $d_0r$ columns. Its products with the unscaled $\rho(S_a)$ agree in the required jets for every label and equal the identity at the target. Before evaluating it in the packet argument, multiply its output at the target by $\rho(\lambda_{\rm target}^{-1}1_d)$. At each label $\rho(\lambda)$ can be moved to the right of the probe because multiplication in its field is commutative. Thus the differences still vanish in the jets, and at the target one gets the identity. The polynomial has the same weight bound.

The [transport construction](MOMENT-GROUP.md#using-these-packets) and the [two rank bounds](DECODED-COMPARISON.md#extracting-the-two-ranks-directly-from-the-decoded-equations) now apply to rational matrices. Neither the mask counts nor the relative error nor the ratio $r/d$ incurs a field degree per tensor copy. The only cost of the degree is in the fixed constants and actual matrix sizes. The bases for $\rho$ may vary between labels **only** if the same polynomial works in those bases. In [the construction](BRANCH-PROBES.md) all non-target equalities are obtained by multiplication by scalars in each residue algebra with universal coefficients. Only the target inverse needs a matrix in a particular basis.

Testing a single conjugate would leave an uncontrolled kernel in the other coordinates and would not prove the identity required by the decoder. The same issue occurs if one constructs unrelated polynomial tests for each label. [The simultaneous construction](BRANCH-PROBES.md) addresses both points.

[Finite checks of descent and local selections](../../scripts/check_field_blocks.py)
