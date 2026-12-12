# Extra class group maps at composite levels

**Project derivation.** The [composite-level calculation](../orbits/CROSS-RANK.md) gives upper and lower bounds on the class group correction, with an exact answer when the excess vanishes. We determine the answer at all sufficiently high torsion levels, express the gap at lower levels by one localization map per prime and give a sharper estimate at the actual first-rank levels. In particular the upper bound there is an equality whenever no interaction uses full $p^2$-torsion. This allows both exceptional primes and interactions in the same rank.

Let $E:y^2=x^3+576$, $P=(-15/4,183/8)$, $K=\mathbf Q(\zeta_3)$, $\mathcal O=\mathbf Z[\zeta_3]$. Take any finite set $\Sigma$ of primes at least five of the **same** [first rank](../orbits/DIVISION-DEPTH.md#an-exact-local-formula) $n$. Thus $r_p=n$ means the reduction of $P$ has order $n$ modulo the order-three boundary group. Write $k_p$ for the divisibility depth of $P$ in $E(\mathbf Q_p)$. Set
$$
 M=\prod_{q\in\Sigma}q^{a_q},\qquad a_q\ge1,\qquad
 F_M=K(E[M]),\qquad G_M=\operatorname{Gal}(F_M/K).
$$
We study **all** additive equivariant maps
$$
 \mathcal H_M=\operatorname{Hom}_{G_M}(\operatorname{Cl}(F_M),E[M]),\qquad
 \mathcal H_{M,p}=\operatorname{Hom}_{G_M}(\operatorname{Cl}(F_M),E[p^{a_p}]).
$$
The target splits into its primary factors. We allow arbitrary positive exponents, including the original choice $a_p=1+k_p$.

## A formula from pairs of primes

For distinct $p,q\in\Sigma$ let $h_{pq}$ be the largest $j\ge0$ for which the whole $E[p^j]$ is rational over the residue field at a place of $K$ above $q$. Write $g_q$ for the number of such places. These are the [local test](../orbits/CROSS-RANK.md#the-local-test) quantities before truncating at $a_p$.

| $q$ | $g_q$ | $h_{pq}$ |
| --- | ---: | --- |
| $q\equiv2\bmod3$ | 1 | $v_p(q+1)$ |
| $q\equiv1\bmod3$ | 2 | $v_p(m_q)$ where $E(\mathbf F_q)\simeq\mathbf Z/m_q\oplus\mathbf Z/m'_q$, $m_q\mid m'_q$ |

Indeed at an inert prime Frobenius over $\mathbf F_{q^2}$ is $[-q]$ by trace zero. At a split prime the two residue fields are both $\mathbf F_q$. Put
$$
 H_p=\max_{q\in\Sigma\setminus\{p\}} h_{pq}
 \quad(\max\varnothing=0),\qquad
 t_{pq}=\min(a_p,h_{pq}),\qquad J_p=\prod_{q\in\Sigma\setminus\{p\}}p^{g_q t_{pq}},\qquad J=\prod_p J_p.
$$

**Result.** With $a=a_p$ and $s=\min(a,k_p)$ there is an integer $e_p(a)$ such that
$$
 \boxed{\begin{aligned}
 \sqrt{\#\mathcal H_{M,p}}&=p^{s-e_p(a)}J_p,\\
 0\le e_p(a)&\le\big(s+\min(a,H_p)-a\big)_+ .
 \end{aligned}}
 \tag{1}
$$
The group is independent of the positive exponents at the other primes via its realization inside $H^1(K,E[p^a])$.

* If $k_p=0$, **all** the extra local contributions occur at every level. If $H_p=0$, the single-prime formula is exact at every level.
* For $a\ge k_p+H_p$ the square root is exactly $p^{k_p}J_p$. Even at low levels, a single exponent $e_p(a)$ bounded by the largest local contribution accounts for every possible loss across all $q$.
* At the level $a=1+k_p$ of the [first-rank product](DIVISION-DISCRIMINANT.md#the-theorem), the error is at most $\min(k_p,(H_p-1)_+)$. It vanishes whenever the other residue fields contain no full $p^2$-torsion.

**Recovering individual layers.** Fix a desired precision $c\ge1$. Taking $a\ge H_p+c$ suffices to read the first $c$ layers with no advance knowledge of $k_p$. Indeed (1) gives
$$
 \boxed{\quad
 \min\left(c,\tfrac12 v_p(\#\mathcal H_{M,p})-v_p(J_p)\right)=\min(c,k_p).
 \quad} \tag{2}
$$
If $s<c$ the loss in (1) vanishes. Otherwise $s-e_p(a)\ge c$. In particular a single exponent $a=H_p+1$ detects whether any excess occurs even when other primes of the same rank interact with $p$.

## Local conditions in the comparison

Fix $p\in\Sigma$, put $R=\mathcal O\otimes\mathbf Z_p$, $R_j=R/p^jR$ with $R_0=0$, and $A_a=E[p^a]$. This last module is free of rank one over $R_a$. We use the following established or previously proved inputs.

* By [the CM image calculation](DISCRIMINANT-TOWER.md#the-global-inertia-quotient), $G_M=(\mathcal O/M)^\times$. For any $v\mid q\mid M$ its inertia at $v$ has order $(Q_v-1)Q_v^{a_q-1}$ with $Q_v$ the residue cardinality. Only the factor at $v$ ramifies.
* By the [rank and BSD calculation](../orbits/FIXED-ORBIT.md#why-the-class-group-formula-is-exact), the usual $p^a$-Selmer group $\mathcal U_a$ over $K$ is $R_a P$ under Kummer. Its localization in the product of the local Kummer groups above $p$, identified with $R_a$ by $\log_E/p$, has image $p^{k_p}R_a$ and kernel isomorphic to $R_s$. This uses vanishing of the $p$-primary Tate–Shafarevich group over $K$.
* At every $v\mid q\in\Sigma\setminus\{p\}$, the localization of **all** of $\mathcal U_a$ is zero. In fact the order of $\bar P$ divides $3n$ and is prime to $p$. Division by $p^a$ is possible on its cyclic subgroup and on the formal kernel at $q$. The same holds after applying every CM endomorphism. This is where the common rank matters.

By [the composite descent argument](../orbits/CROSS-RANK.md#the-local-test), $\mathcal H_{M,p}$ is the subgroup of $H^1(K,A_a)$ cut out by the zero condition above $p$, the usual Kummer condition outside $M$, and classes whose inertia restriction vanishes over $F_M$ at each $v\mid q$ with $q\in\Sigma\setminus\{p\}$. This identification uses no relation between $a_p$ and $k_p$. We need its compatibility as $a_p$ varies.

At $v\mid q\ne p$ in the support, choose once a generator of the pro-$p$ part of tame inertia. The module $A_a$ is unramified there. Let $\alpha_v\in\mathcal O$ be the CM Frobenius of norm $Q_v$. The image $t$ of the chosen generator must satisfy $(\alpha_v-Q_v)t=0$ by Frobenius equivariance and $(Q_v-1)t=0$ by the ramification index above. These conditions suffice by cohomological dimension one of the residue Galois group, with kernel the unramified local Kummer subgroup. Equivalently both $\alpha_v-1$ and $\bar\alpha_v-1$ annihilate $t$.

In $R$ these two elements generate $p^{h_{pq}}R$. At inert $p$ the valuations coincide. At split $p$ conjugation exchanges the factors and their minimum valuation determines the largest full level fixed by Frobenius. Thus the allowed local classes modulo the usual Kummer subgroup form
$$
             Y_{v,a}=A_a[p^{h_{pq}}]\simeq R_{\min(a,h_{pq})}.
 \tag{3}
$$
The identification uses the same generator at every level. Put $Y_a=\bigoplus_{q\ne p}\bigoplus_{v\mid q}Y_{v,a}$, with $q$ in $\Sigma$.

## A single localization map accounts for the loss

Let $\mathcal B_a$ impose the allowed conditions above, except that at $p$ we first keep the usual local Kummer subgroups. Then
$$
             0\longrightarrow\mathcal U_a
             \longrightarrow\mathcal B_a
             \longrightarrow Y_a\longrightarrow0
 \tag{4}
$$
is exact. Surjectivity is the global step. Apply [Cassels–Poitou–Tate, Česnavičius, Theorem 6.2](https://arxiv.org/pdf/1410.2621#page=24) to the ordinary Selmer conditions, including all places over $6M$ and the archimedean places in the finite set. The Weil pairing identifies the Cartier dual of $A_a$ with $A_a$. The local Kummer subgroups are their own orthogonal complements by [Poonen–Rains, Proposition 4.11](https://math.mit.edu/~poonen/papers/selmer.pdf#page=18), using the polarization $[p^a]$. The obstruction to prescribing the local classes modulo Kummer lies in the dual of $\mathcal U_a$ and pairs them against localizations of $\mathcal U_a$. For elements of $Y_a$ it is zero by the common-rank vanishing above. This proves (4).

For $y\in Y_a$ choose any lift in $\mathcal B_a$ and localize it above $p$. Changing the lift adds an element of $p^{k_p}R_a$. This gives an $R$-linear map
$$
 \partial_a:Y_a\longrightarrow R_a/p^{k_p}R_a=R_s,\qquad
 0\longrightarrow R_s\longrightarrow\mathcal H_{M,p}
    \longrightarrow Y_a\xrightarrow{\partial_a} R_s ,
 \tag{5}
$$
where exactness is asserted through $Y_a$. Indeed a lift can be made zero at $p$ precisely when its localization comes from $\mathcal U_a$. The first term is the single-prime group, pulled back to the larger torsion field. Equivalently, the maps in this first term factor through the [quotient of classes selected by ranks](DISCRIMINANT-TOWER.md#an-exact-class-group-test-away-from-the-level). That quotient is $E[\prod_{q\in\Sigma}q^{\min(k_q,a_q)}]$. Its equivariant maps into $A_a$ factor through $E[p^s]$ and are $R$-linear since the units of $R_a$ span the ring. They have order $p^{2s}$ and the marked Kummer maps in the first term factor through this quotient.

**Dual interpretation.** The dual of the zero condition at $p$ allows every local class there. Denote the group with this relaxation at $p$ and ordinary conditions elsewhere by $\mathcal U_{\rm rel}$. By the same Poitou–Tate sequence, $\mathcal U_{\rm rel}/\mathcal U_a$ is dual to $R_a/p^{k_p}R_a$. Under this pairing the transpose of $\partial_a$, up to sign, localizes a relaxed class at $v\mid q\ne p$ and pairs it with $Y_{v,a}$. Indeed pair the relaxed class with a global lift in (4). The sum of all local pairings vanishes by reciprocity. Only the places over $p$ and over the other primes of $\Sigma$ can contribute, since elsewhere both classes satisfy the self-dual Kummer conditions. Thus $\#\operatorname{im}\partial_a$ is precisely the index $[\mathcal U_{\rm rel}:\mathcal S^*]$ of the dual group in [the initial comparison](../orbits/CROSS-RANK.md#the-local-test).

**Counting the obstruction.** The image of $\partial_a$ is an ideal of $R_s$ stable under conjugation. Indeed all places over each rational prime occur, the curve, mark and differential are rational, and we use the product of all localizations over $p$. Since $p$ is unramified in $K$, the image has order $p^{2e_p(a)}$ for some $0\le e_p(a)\le s$. In the split case the exponents in the two factors agree by conjugation. Counting in (5) gives the equality in (1).

To prove the sharper bound, a generator at $v\mid q$ need only be lifted at level $j=\min(a,h_{pq})$. When $j>0$, include $A_j$ into $A_a$. This takes $\mathcal B_j$ into $\mathcal B_a$ with the same set $\Sigma$. Indeed the inertia descriptions at $q\ne p$ are compatible under inclusion and the Kummer class of $W$ at level $j$ maps to the Kummer class of $[p^{a-j}]W$ at level $a$. At $v$ the map on the allowed quotients is onto by (3). Lift at level $j$ by (4) and include. Its localization at $p$ lies in $p^{a-j}R_a$. Hence
$$
             \operatorname{im}\partial_a\subseteq
                  p^{a-\min(a,H_p)}R_s .
$$
This gives (1). In particular, once $a\ge k_p+H_p$ every allowed collection of local inertia values has a global lift vanishing above $p$.

### All lower levels from finitely many localizations

For a fixed $p$ and fixed support even the possible errors in (1) are linked. For each $v\mid q$ with $h=h_{pq}>0$, choose a generator of $Y_{v,h}$ over $R_h$ and a lift in $\mathcal B_h$ with all other inertia components zero. Let $\xi_v\in R$ lift its localization at $p$ in $R_h$ and write
$$
                 w_v=\min\big(k_p,h,\max\{i:\xi_v\in p^i R\}\big),
$$
using infinity for the last entry when $\xi_v=0$. Changes of the global lift add multiples of $p^{k_p}$ modulo $p^h$, and changing the generator multiplies by a unit. Thus $w_v$ is well defined. Then
$$
 e_p(a)=\max_{v:\,h_{pq}>0}
              \big(\min(a,k_p)-w_v-(a-h_{pq})_+\big)_+ ,
 \tag{6}
$$
with value zero for the empty set. For $a<h$ multiply the torsion module at level $h$ by $p^{h-a}$ to reach $A_a$. This sends a generator of the local inertia part to a generator and reduces the local Kummer coordinate modulo $p^a$. For $a\ge h$ the inclusion above instead multiplies the coordinate by $p^{a-h}$. These elements generate the image in (5). In the split case the minimum valuation across both components suffices because the image is stable under conjugation. Truncating the initial valuation at $\min(k_p,h)$ has no effect on the positive parts in (6).

In fact there is an explicit module presentation. Put $\lambda=\log_E(P)/p\in R$. Use the chosen lifts at levels $h_{pq}$, taking their images at smaller levels by multiplication, or at larger levels by inclusion. The resulting class in $\mathcal B_a$ for the place $v\mid q$ is killed by $p^{t_{pq}}$ and lifts a generator of the corresponding summand of $Y_a$. These lifts therefore split (4) over $R$, giving
$$
 \mathcal H_{M,p}\simeq
 \ker\left(
 R_a\oplus\bigoplus_{q\ne p}\bigoplus_{v\mid q}R_{t_{pq}}
 \longrightarrow R_a,\quad
 (x,(y_v))\longmapsto\lambda x+\sum_{q\ne p}\sum_{v\mid q}p^{a-t_{pq}}\xi_v y_v
 \right),
$$
where terms with $t_{pq}=0$ are omitted. The choice of splitting is auxiliary.

There is also one finite group controlling the entire sequence for the fixed support. Let $a_0=\max(1,k_p+H_p)$ and $M(a)$ denote the level with $p$-exponent $a$ and the other exponents fixed. Then
$$
 \mathcal H_{M(a),p}\simeq
       \mathcal H_{M(a_0),p}[p^a]\quad(a\ge1).
 \tag{7}
$$
For $b\ge a$, the inclusion of torsion modules identifies $H^1(K,A_a)$ with the $p^a$-torsion in $H^1(K,A_b)$ by the long exact sequence and $E(K)[p]=0$. The zero condition at $p$ is reflected by this inclusion since $E(K_v)[p]=0$ there. Away from $p$ the inertia conditions above are reflected too, and at the bad places the local invariants vanish. Thus the same assertion holds for the strict groups. Their sizes are constant for $a\ge a_0$ by (1), proving (7). No splitting of the extension in (5) is required.

## One dual class tests every other prime

The loss can also be read without constructing separate lifts for the pairs $(p,q)$. For fixed $p,a$ take $\mathcal U_{\rm rel}$ as above. It is independent of the support at the other primes. Suppose $s>0$. Choose one class
$$
 z\in\mathcal U_{\rm rel}
 \quad\text{generating}\quad
 \mathcal U_{\rm rel}/\mathcal U_a
 \quad\text{over }R.
$$
Such a generator exists because the quotient is dual to $R_s$. The trace pairing of the unramified ring $R$ is perfect, and the adjoint action of $\mathcal O$ under the Weil pairing is conjugation. Thus the dual, including this conjugation, is free of rank one over $R_s$.

At $v\mid q\ne p$ in the support, the class $z$ is unramified. Its value on arithmetic Frobenius modulo $(\alpha_v-1)A_a$ is well defined. Write $t=t_{pq}$. Since $(\alpha_v-1)A_a\subseteq p^t A_a$, there is a further well-defined image
$$
                    z_v\in A_a/p^t A_a .
$$
Then
$$
 \boxed{\quad
 e_p(a)=\max_{q\ne p}\max_{v\mid q}
       \min\{e\ge0:p^e z_v=0\}.
 \quad} \tag{8}
$$
The empty maximum is zero. Changing $z$ by an ordinary Selmer class has no effect by the common-rank condition. Changing the generator only multiplies each image by a unit.

To prove (8), local duality gives a perfect pairing of the unramified local Kummer group $A_a/(\alpha_v-1)A_a$ with the full quotient by local Kummer. The latter quotient is $A_a[\alpha_v-Q_v]$ by tame inertia. Its subgroup killed by $p^t$ is exactly $Y_{v,a}$ by (3). Its annihilator on the unramified side is therefore $p^t$ times that side. This proves that the transpose of (5) kills $p^e z$ exactly when $p^e z_v=0$ for all $v$ in (8). Since $z$ generates modulo ordinary classes, the least such exponent kills the whole image of the transpose. The image of $\partial_a$ is an ideal of order $p^{2e_p(a)}$ stable under conjugation, hence has exponent $p^{e_p(a)}$. Its dual has the same exponent, proving (8).

**Splitting test.** Represent $z$ by a cocycle. For $0<j\le a$ let $Z_j/K$ be the finite Galois extension cut out by the affine action
$$
 \sigma:\ T\longmapsto \sigma T+[p^{a-j}]z(\sigma)
                      \quad(T\in E[p^j]),
$$
and put $Z_0=K$. For $j\le t_{pq}$ the linear part of Frobenius at $v\mid q$ is already the identity. Thus (8) gives
$$
 e_p(a)\le e\quad\Longleftrightarrow\quad
 \text{every }v\mid q,\ q\in\Sigma\setminus\{p\},
 \text{ splits completely in }Z_{(t_{pq}-e)_+}.
$$
Changing the cocycle by a coboundary merely conjugates the affine action.

**In fact one class works at every level.** Put $k=k_p>0$ and choose a relaxed generator at $a=k$, denoted $z^{(k)}$. For $a\ge k$ include it via $A_k\subseteq A_a$. For $a\le k$ apply $[p^{k-a}]:A_k\to A_a$. Each resulting class generates the relaxed quotient at its own level. To see this, identify that quotient with the dual of $R_a/p^kR_a$. By naturality of the Tate pairing, inclusion of torsion is adjoint under the Weil pairings to multiplication down to the smaller torsion level. For $a\ge k$ the resulting map on the local Kummer quotients is reduction from $R_a/p^kR_a$ to $R_k$, an isomorphism. For $a\le k$ the adjoint map from $R_a$ to $R_k$ is multiplication by $p^{k-a}$. Its dual is surjective. Thus generators map to generators in both cases.

Let $Z^{(k)}_j$ denote the fields of the preceding splitting test for this one class, $0\le j\le k$. For $a\ge k$ inclusion shifts a Frobenius value by $a-k$ powers of $p$ in compatible bases, while for $a\le k$ the value is simply reduced. Consequently the simultaneous criterion for all $a$ is
$$
 e_p(a)\le e\quad\Longleftrightarrow\quad
 \text{every }v\mid q,\ q\in\Sigma\setminus\{p\},
 \text{ splits completely in }
 Z^{(k)}_{\left(\min(a,h_{pq})-(a-k)_+-e\right)_+}.
$$
For example, if $k=1$ and $a=2$, a nonzero loss occurs precisely when some $q$ with $h_{pq}\ge2$ has a place failing to split in $Z^{(1)}_1$. We have no general procedure here to construct the relaxed generator cheaply.

## Sharper cutoffs for the loss

Keep the notation $J_p,J$ at the chosen level. At $M=M_n$ take $\Sigma$ to be the entire rank. Put $J^{(1)}=\prod_{p\in\Sigma}\prod_{q\ne p,\ h_{pq}>0}p^{g_q}$. Then
$$
 e^{E_n}J^{(1)}\ \le\ \sqrt{\#\mathcal H_M}\
 =e^{E_n}J\prod_{p\in\Sigma}p^{-e_p(1+k_p)}
 \ \le\ e^{E_n}J.
 \tag{9}
$$
Indeed the loss at a fixed $p$ is at most the largest positive $t_{pq}$ minus one when there is any interaction, so at least one layer per nonzero local term survives. Thus the single-prime product predicts the composite order exactly if and only if $J=1$. The upper bound in (9) is an equality whenever all $t_{pq}\le1$, with no restriction on the $k_p$. This covers [the computed examples](../orbits/CROSS-RANK.md#exact-examples).

The discrepancy from the **upper** estimate has better cutoffs than the [whole local correction](../orbits/CROSS-RANK.md#how-large-can-the-correction-be). More generally fix an integer $b\ge1$ and take $a_p=k_p+b$. At each $p$ with nonzero loss, (8) and the simultaneous criterion give a witnessing $q$ with $h_{pq}\ge b+1$.

For fixed $0<\delta<2$ and $\epsilon>0$, take **any subset** of the rank satisfying
$$
 \begin{cases}
 q\le n^{2b+4-\delta}&q\text{ split},\\
 q\le n^{b+2-\delta}&q\text{ inert}.
 \end{cases}
$$
With $M$ and $J$ formed on this subset,
$$
 0\le \sum_{p\in\Sigma}k_p\log p+\log J-\tfrac12\log\#\mathcal H_M
        \ll_{b,\delta,\epsilon} n^{2-\delta+\epsilon}.
 \tag{10}
$$
Indeed for inert $q$ a witness needs $3np^{b+1}\mid q+1$, impossible for large $n$ since $p>n$. At split $q$, write $D_q$ for the norm of the annihilator ideal of the quotient point. By [the group-order bound](../orbits/CROSS-RANK.md#how-large-can-the-correction-be),
$$
                 3D_q p^{2b+2}\mid N_q=\#E(\mathbf F_q).
$$
Thus $D_q\ll n^{2-\delta}$ by Hasse. Assign each nonzero $e_p(a_p)$ to one $q$ attaining the maximum in (8). The costs $e_p(a_p)\log p$ assigned to a given $q$ total at most $\log N_q$, since $e_p(a_p)\le t_{pq}$ and the prime factors are distinct. Now sum over split $q$ with $D_q\ll n^{2-\delta}$. The [ideal mass formula](../ranks/IDEAL-MASS.md#the-exact-ideal-and-the-estimate) bounds the total $\log q$ for a given ideal by a constant times its norm, and there are at most $\tau(n^2)$ ideals. This proves (10).

At the actual levels $b=1$, these cutoffs are $n^{6-\delta}$ and $n^{3-\delta}$. Equation (10) estimates the loss **after** retaining the computable factor $J$. It does not estimate $J$ itself. [Counting the possible witnesses](../orbits/LAYER-BOUNDS.md#paying-for-only-one-witness) extends these two cutoffs to $n^{14-\delta}$ and $n^{7-\delta}$ and gives separate estimates for $J$.

## Exact comparison without cutoffs

For $\Sigma$ the whole rank and $L=\prod_{p\in\Sigma}p$, take $A\ge1$ with $A\ge\max_p(k_p+H_p)$. Then (1) gives
$$
 E_n=\tfrac12\log\#\mathcal H_{L^A}
     -\sum_{p\in\Sigma}\sum_{q\ne p}g_q h_{pq}\log p.
 \tag{11}
$$
One can take $A=n^2$ for all sufficiently large $n$. Indeed $k_p\log p=O(n^2)$ by the [weighted rank bound](../ranks/IDEAL-MASS.md#how-many-new-primes-are-forced), and $h_{pq}\log p\le\log N_q\ll\log q=O(n^2)$ by that same bound and Hasse. Also $p>n$. Thus the input to (11) can be specified using the first-rank primes and residue groups without knowing any $k_p$. The class group size in (11) remains difficult to estimate. No conclusion of order $E_n=o(n^2)$ follows from these comparisons alone.

## Removing interactions from an asymptotic test

The preceding bounds permit a two-stage test using **uncorrected group orders in the second stage**. There is no cutoff on the size of a rank prime or its depth. The first stage only uses a torsion level at most the square of the rank radical. Its purpose is to avoid mistaking interactions between ordinary primes, as at [rank 2](../orbits/CROSS-RANK.md#exact-examples), for the obstruction to the height estimate.

For any subset $T$ of the rank let
$$
 R(T)=\prod_{p\in T}p,\qquad
 J_\infty(T)=\prod_{q\in T}\prod_{p\in T\setminus\{q\}}p^{g_q h_{pq}},
 \qquad H_p(T)=\max_{q\in T\setminus\{p\}} h_{pq}.
$$
Take the empty product to be one and the empty maximum zero. We use the elementary budget
$$
        \prod_{p\in T}p^{H_p(T)}\mid J_\infty(T),
 \qquad J_\infty(T)\le \prod_{q\in T}\frac{N_q}{3D_q}\le R(T). \tag{12}
$$
The first assertion compares maxima and sums. The second is [the group order bound](../orbits/CROSS-RANK.md#how-large-can-the-correction-be) without truncation, with $D_q=n$ for inert $q$. The last inequality follows from $N_q\le(\sqrt q+1)^2<3q$ for $q\ge5$.

**First stage.** Let $\Sigma$ be the whole rank. Set
$$
 S=\prod_{p\in\Sigma}p^{1+H_p(\Sigma)}\le R(\Sigma)^2,
 \qquad B=\sqrt{\#\mathcal H_S}/J_\infty(\Sigma),\qquad T=\{p\in\Sigma:p\mid B\}.
$$
Then $B$ is an integer, and $T$ consists of **exactly** the primes with $k_p>0$. This follows from (1) and (2) with $c=1$. We need only the rank support, residue groups and the order of $\mathcal H_S$. In particular this selects the support without computing local logarithms of the mark or specifying the multiplicities in $M_n$.

**Second stage.** Form $U=R(T)^{n^2}$ and put $L_n=\tfrac12\log\#\mathcal H_U$, taking $L_n=0$ for $T$ empty. For all sufficiently large $n$,
$$
 \boxed{\qquad
 E_n\ \le\ L_n=E_n+\log J_\infty(T)
        \ \le\ E_n+\log R(T)\ \le\ 2E_n .
 \qquad} \tag{13}
$$
Indeed (11) applies to the subset $T$, which retains all the excess. Apply (12) on that subset and use $k_p\ge1$ there. In particular the desired bound is equivalent to $L_n=o(n^2)$. There is no subtraction of two potentially large terms in this last test. If the first exceptional layers alone have negligible mass, then $L_n-E_n=o(n^2)$ even if the higher layers are large.

We can also control the loss at the **actual levels on $T$**. Let $U_0=\prod_{p\in T}p^{1+k_p}$ and take $J$ at these levels within $T$. Put $A=\{p\in T:e_p(1+k_p)>0\}$, where $e_p$ is computed on $T$. By (1) and (12),
$$
 \sum_{p\in A}(1+e_p)\log p\le\log J_\infty(T)\le\log R(T).
$$
Consequently $\sum_{p\in A} e_p\log p\le\log R(T\setminus A)$. The left side is also at most $\sum_{p\in A}k_p\log p$. Since each prime in $T\setminus A$ has at least one exceptional layer, twice the loss is at most $E_n$. Hence
$$
       E_n/2\ \le\ \tfrac12\log\#\mathcal H_{U_0}-\log J\ \le\ E_n . \tag{14}
$$
The restriction to $T$ matters in this proof. A prime with $k_q=0$ can supply a large allowance to other primes without paying any excess itself.

### Keeping the levels small

There is an exact adaptive alternative to $R(T)^{n^2}$, beginning with the first stage. In each subsequent round use the support $T$ and level
$$
 U(\mathbf c)=\prod_{p\in T}p^{H_p(T)+c_p}
$$
with positive integer caps $c_p$. At every round the quotient $\sqrt{\#\mathcal H_{U(\mathbf c)}}/J_\infty(T)$ has $p$-valuation $b_p$ satisfying $\min(c_p,b_p)=\min(c_p,k_p)$ by (2). Thus if $b_p<c_p$ we know $k_p=b_p$. Otherwise double the cap. Start with $c_p=2$ since every selected $p$ passed the test at one. Keep finished caps fixed. Every cap stays at most $2k_p$, since a doubling is allowed only when the old cap is at most $k_p$.

By (12), **every subsequent level** satisfies
$$
       \log U(\mathbf c)\le\log R(T)+2 E_n\le3E_n.
$$
After $O(\log n)$ rounds all valuations are known since $k_p=O(n^2/\log n)$. This bounds the bit lengths of the levels used in the comparison. Computing the class group maps in fields of these degrees remains impractical in general. The two-stage test and the adaptive version still require an independent global estimate on the resulting groups to prove the orbit bound.
