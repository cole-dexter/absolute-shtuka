# How many layers of a contact survive Frobenius?

**11 December 2026** · [Try the degree-17 field extension](https://cole-dexter.github.io/absolute-shtuka/#research/fields?view=residue) · [The isogeny comparison](../descent/ISOGENIES.md)

The fractions $3/128$ and $27/32$ both approach infinity at the prime 2. The denominators contain seven and five factors of 2. Why would an arithmetic theory count just one on each side?

Here are two ways to sharpen the question. First, ask which information survives repeated squaring after reduction modulo 2. Second, allow the counting rule to depend on the whole local field and ask what a single measurement can certify. Under the assumptions below, **one count in the displayed extension certifies one count at every depth in every dyadic field of ramification index at most 17**. The cutoff is sharp.

These are calculations for the project's rank-one comparison. The Frobenius criterion is a choice of what information to preserve. Its relevance to the proposed absolute shtuka remains open.

## From the full contact to a single residue

Let $K$ be a finite extension of $\mathbf Q_p$, with valuation ring $R$, uniformizer $\pi$, residue field $k$ and $v_K(\pi)=1$. Write $d=v_K(p)$. On the projective line with boundary $D=\{0,1,\infty\}$ take a section $x$ whose generic point misses $D$. When it meets the boundary, choose a local equation $z$ for that boundary point. For example, use $z=1/X$ at infinity in the affine coordinate $X$. The contact depth is $h=v_K(z(x))>0$.

Pull the logarithmic cotangent line back along the section and call the result $C_K$. The [residue sequence, Stacks Project, Lemma 50.15.2](https://stacks.math.columbia.edu/tag/0FMU) gives a surjection

$$
C_K\longrightarrow A=R/(\pi^h),\qquad
b\,d\log z\longmapsto b\bmod \pi^h .
$$

Keeping the whole residue ring counts $h$ layers. Reducing it modulo the rational prime gives $A/pA=R/(\pi^s)$ with $s=\min(h,d)$. At 2 this is exactly the [alternative capped rule](../descent/ISOGENIES.md#why-counting-each-prime-once-still-needs-an-assumption).

Now use Frobenius $F(b)=b^p$ on this characteristic-$p$ ring. The coefficient of a residue dies after $j$ iterations precisely when $p^j v_K(b)\ge s$. Thus the kernel of the composite from $C_K$ through the residue map, reduction and $F^j$ is

$$
N_{K,j}=\pi^{w_j} C_K,\qquad
w_j=\left\lceil\frac{\min(h,d)}{p^j}\right\rceil,\quad j\ge0.
$$

Frobenius here acts on residue coefficients. It is generally semilinear. The kernels are ordinary $R$-submodules. In the limit the kernel is $\pi C_K$. Indeed every nilpotent dies and Frobenius on $k$ is bijective. Equivalently, the **only nonzero quotient ring** of $A/pA$ with injective Frobenius is $k$. Every thicker quotient retains a nonzero nilpotent.

For a noncontact take $h=0$ and $N_K=C_K$. The dual of the limiting kernel is exactly the one-count tangent lattice used in the viewer.

### What the degree-three comparison misses

In $T_{17}=\mathbf Q_2(\sqrt[17]{2})$ the two contact depths become 119 and 85. Both give 17 layers after reduction modulo 2.

| Iterations of squaring | 0 | 1 | 2 | 3 | 4 | 5 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Layers counted on either side | 17 | 9 | 5 | 3 | 2 | 1 |
| Remaining length in the trace bound | 16 | 8 | 4 | 2 | 1 | 0 |

Every column gives equal counts across the isogeny. More generally, any fixed iteration number at 2, combined with one count elsewhere, passes the marked odd-degree tests. In the [potentially good case](../descent/ISOGENIES.md#why-the-two-corrections-vanish-in-odd-degree) the depths coincide. In the potentially multiplicative case both exceed $4d$, so the cap is the same. Each rule also passes the trace inequalities below, since $s$ scales by the relative ramification index $e$ and $0\le e\lceil u\rceil-\lceil eu\rceil\le e-1$.

## Where the logarithmic different comes from

For a finite extension $L/K$ let $B$ be its valuation ring, $\tau$ a uniformizer, $e$ its relative ramification index and $\delta$ its different exponent. The section and its line extend to $B$. For the limiting rule at a contact, compare the exact sequences ending in the residue fields over $R$ and $B$. The map on the residue terms is $B/\tau^e B\to B/\tau B$. Consequently

$$
N_L/(N_K\otimes_R B)\ \simeq\ \tau B/\tau^e B .
$$

The length $e-1$ measures exactly the nilpotents introduced by extending a reduced contact. The largest lattice allowed by coefficientwise trace back into $N_K$ is $\mathfrak D_{L/K}^{-1}(N_K\otimes_R B)$. Its quotient by $N_L$ therefore has length $\delta-e+1$ at a contact, and $\delta$ elsewhere. This explains the second row of the table since the degree-17 extension is tame and $\delta=16$.

There is an independent differential calculation. Pass through the maximal unramified subextension, which contributes no relative differentials and keeps $\pi$ as uniformizer. Let $f(T)=T^e+\pi a(T)$ be the Eisenstein polynomial of $\tau$ over that subextension. In relative logarithmic differentials for the closed points, $d\tau=\tau\,d\log\tau$. Since $\pi=-\tau^e/a(\tau)$, the relation $d\log\pi=0$ gives

$$
\left(e-\frac{\tau a'(\tau)}{a(\tau)}\right)d\log\tau
=\tau^{1-e}f'(\tau)\,d\log\tau=0.
$$

This is the sole needed relation on $d\log\tau$. The ordinary polynomial relation follows by multiplying by $\tau^e$. Since $v_L(f'(\tau))=\delta$, the logarithmic differential module and the trace quotient have the same zeroth Fitting ideal $(\tau^{\delta-e+1})$. This comparison determines their length without choosing an identification of generators. See [Sutherland, Proposition 12.22 and Theorem 12.25](https://math.mit.edu/classes/18.785/2017fa/LectureNotes12.pdf#page=8) and [Temkin, Theorem 5.4.9](https://math.huji.ac.il/~temkin/papers/Metrization_Pluriforms.pdf#page=33).

## A sharp finite test for field-dependent counts

Consider **any** family $w_K(h)$ over finite extensions of $\mathbf Q_2$. Assume the following.

1. For each field the weights are integers, positive for $h>0$, zero at zero and nondecreasing in depth.
2. Pullback and coefficientwise trace preserve the cotangent lattices $\pi^{w_K(h)}C_K$ in every tower. Equivalently, $0\le e w_K(h)-w_L(eh)\le\delta$ by [trace duality](../RESEARCH.md#when-two-tests-force-one-count-per-prime).
3. The two weights agree on the [degree-three correspondence](../RESEARCH.md#why-the-tangent-and-area-ratios-agree-for-a-whole-family) in each test field $T_n=\mathbf Q_2(\sqrt[n]{2})$ for odd $n$.

These assumptions permit different rules in different fields. They do not require injective Frobenius or the exact logarithmic different. Define

$$
W_n=w_{T_n}(5n),\qquad
B_2=\sup_{K,\ h>0}\frac{w_K(h)-1}{v_K(2)} .
$$

**Claim.** Each odd $n$ gives an interval of width $1/n$,

$$
\frac{W_n-1}{n}\le B_2\le\frac{W_n}{n}.
$$

**Proof.** First extend the test at depth $5n$ to arbitrarily large depths in the same field. On the degree-three chart take $t=-2^k$ for integers $k\ge2$. The depths are $n(3k+1)$ and $n(k+3)$, since $v_2(2+t)=1$ and $1\pm t,1+2t$ are units. Starting at $k=2$ and iterating the equality gives $w_{T_n}(nr_j)=W_n$ for $r_j=4+3^j$, $j\ge0$.

Fix a field $K$ and a depth $h>0$, set $d=v_K(2)$ and take $L=KT_n$. Write $a=e(L/K)$ and $b=e(L/T_n)$, so $ad=bn$. The extension $L/K$ is tame. Indeed, write $2=\pi^d u$ for a unit $u$. After an unramified extension we can extract an $n$th root of $u$ and all $n$th roots of unity by Hensel's lemma. Adjoining an $n$th root of $\pi$ then gives a tame field containing $L$.

Choose $j$ so $h\le d r_j$. The tame trace bound over $K$, monotonicity in $L$ and pullback from $T_n$ give

$$
1+a(w_K(h)-1)\le w_L(ah)\le w_L(bnr_j)\le bW_n.
$$

Hence $(w_K(h)-1)/d<W_n/n$. Taking the supremum gives the upper bound. The test field itself gives the lower bound.

In particular, $W_n=1$ forces $w_K(h)=1$ whenever $d\le n$, by the strict inequality and integrality. This includes wild fields. The cutoff is optimal. Fix odd $n$ and use $w_K(h)=\lceil\min(h,d)/n\rceil$. It passes all three assumptions by the same ceiling and cap arguments as before. It gives $W_n=1$ but counts twice at depth $5(n+1)$ in $\mathbf Q_2(\sqrt[n+1]{2})$.

## How much can the global radical change?

The intervals show $W_n/n\to B_2$ through odd $n$. Thus sublinear growth on this single family of tame contacts forces one count everywhere above 2.

Assume one count away from 2. For a number field $H$, define $R_w(x)$ by summing $w_{H_v}(h_v)\log\mathrm N v$ over finite contacts and dividing by $[H:\mathbf Q]$. Let $R(x)$ count each contact once. Then

$$
0\le R_w(x)-R(x)\le B_2\log 2,
$$

since $\sum_{v\mid2}v(2)\log\mathrm N v=[H:\mathbf Q]\log 2$. The upper bound is the exact supremum even for fixed $x=27/32$. In $H=\mathbf Q(\sqrt[n]{2})$ the unique dyadic place has depth $5n$ and residue degree one. Its excess is $(W_n-1)\log(2)/n$, tending to the bound.

A reading of one in the displayed degree-17 test therefore bounds the excess in **every** field by $\log(2)/17$. A height estimate with an adjustable additive constant could absorb that difference. Selecting the exact lattice and proving a height bound remain separate problems.
