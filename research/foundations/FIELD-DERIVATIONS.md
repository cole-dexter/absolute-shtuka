# Extending the same variations through every finite field

[The rational rules](DERIVATION-BASE.md) · [The local target](../deformation/EULER-LENGTH.md) · [Determinants](../heights/DIFFERENTIAL-HEIGHT.md)

**Project derivation.** Assume a representation [satisfying (3)–(4)](DERIVATION-BASE.md#the-field-algebra-and-arithmetic-rules). No additional height inequality over number fields is used here. The idea of lifting short vectors over a cover selecting one conjugate comes from [OpenAI, *Vojta's conjecture and strong Bombieri–Lang*, §10](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/build/main.tex#L5632-L5787). Here we extend scalar logarithmic differentials in codimension one on a normalization, using normality for their coefficients. A resolution verifies identities on traits through its singular locus.

## Which field is the algebraic closure?

Inside $\overline{\mathbf Q}^{\mathcal U}$ take
$$
         \bar F=\{x=[x_i]:[\mathbf Q(x_i):\mathbf Q]=O(1),
                                  \ h(x_i)=O(H_i)\}.
$$
This is an algebraic closure of $F$. Indeed a bounded-degree element has a monic equation given by its ordinary minimal polynomial at each index, of constant degree along the filter. The rational coefficients have height $O(H_i)$ by the elementary symmetric functions and the height inequalities. Conversely a tuple of polynomial coefficients in $\bar F$ lies indexwise in fields of bounded degree. Each root has bounded degree and height $O(H_i)$ by the polynomial root bound. Taking all roots at each index gives splitting in $\bar F$.

Put $F'=F^{\mathcal V}$. It is a regular extension of $F$ in characteristic zero. Indeed a fixed polynomial over $F$ has only finitely many roots in $F$, so any root in this ultrapower is constant. Hence $F'$ and $\bar F$ are linearly disjoint over $F$. Their compositum is a subfield of $\bar F^{\mathcal V}$. Separability gives
$$
     \Omega^1_{\bar F/\mathbf Q}
           =\bar F\otimes_F\Omega^1_{F/\mathbf Q}.
$$
Thus the injective representation of the symmetric algebra extends injectively by scalar extension into $\bar F F'$. For a minimal equation $f$ of $x$,
$$
           \partial_j x=-(\partial_j f)(x)/f'(x)
$$
where only coefficients are differentiated in the numerator. This is the unique extension, commutes with $\operatorname{Gal}(\bar F/F)$ acting trivially on $F'$, and agrees on every intermediate field. In particular at almost every outer index it uses values in the **same inner fields** as $x_i$ by using the rational polynomial with roots its conjugates. Its derivative at $x$ is nonzero as a polynomial derivative by separability. No compositum of all the fields as $i$ varies is needed.

## Fixed primes

There is extra divisibility in (4). For any fixed rational prime $p$, any fixed $b\ge1$ and $x\in F^\times$,
$$
                         \partial_j\log x\in p^b\mathbf Z_p               \tag{1}
$$
at the inner indices, in the outer-then-inner sense of (4). In particular the claimed sets of indices may depend on $b$.

To prove this, $c_{i,p}=0$ by the constant test $p$. Write $x_i=p^{m_i}u_i$ with $u_i$ a $p$-unit. Both factors are moderate, since $|m_i|\log p\le h(x_i)$. Divide the signed integer $m_i$ by $p^b$ with bounded remainder. The remainder is constant along the filter. Thus the derivative of the logarithm of the first factor is $p^b$ times that of a moderate argument and this latter reading is $p$-integral. For $u$ take the constant integer representative $a$ of its residue modulo $p^b$ along the filter. Either $u=a$, or $\partial_j u=(u-a)\partial_j\log(u-a)$ is divisible by $p^b$. Divide by the unit $u$. This proves (1), including for sequences tending to zero or infinity at $p$.

## A scalar differential on a finite cover

Let $x\in\bar F^\times$. Take the rational coefficients of its monic equation of bounded degree just used. On a fixed smooth projective model $Y$ of their function field over $\mathbf Q$, these coefficients give a generic sequence $y_i$. We may restrict to an open where the equation is monic, separable, has nonzero constant term and the coefficients are regular. Resolve the complement to a strict normal crossings boundary $E$. In dimension zero the element is algebraic over $\mathbf Q$, hence a constant sequence, and all derivative assertions below hold directly outside finitely many primes, with (1) at the remainder.

Let $\pi:V\to Y$ be the finite normalization in the extension selecting the root $x$. Use the factor satisfying that root. The extension is finite étale over a suitable open as above, and the root is a unit there. At the generic point there is a unique rational section
$$
                      \beta_x\ \text{of}\ \pi^*\Omega^1_Y(\log E)
$$
whose ordinary differential image is $d\log x$ on $V$. In fact $\beta_x$ is **regular everywhere**.

It suffices by normality to check the coefficients in a pulled-back local frame at codimension-one points of $V$. Off $E$ the claim follows by étaleness. Every remaining such point maps to a generic boundary point by finiteness and dimension. Both varieties are smooth there over the characteristic-zero ground field. If $t=0$ is the base branch and $z$ a local uniformizer above, $\pi^*t=u z^e$ with $u$ a unit. The pullback of $d\log t$ has residue $e\ne0$. The tangential differentials remain a basis in the residue fields because the residual extension is finite separable. Hence the log differential matrix on the discrete valuation ring is invertible. Writing $x$ as a unit times an integral (possibly negative) power of $z$ proves regularity there. A locally free sheaf on a normal variety is the intersection of its height-one lattices locally, proving the assertion.

For the identity on traits, take a smooth projective resolution $V'\to V$ with strict normal crossings boundary containing the inverse boundary and the zeros and poles of $x$. The pullback of $\beta_x$ followed by the log differential map is **equal to $d\log x$** as a regular log form on $V'$, by generic equality. Spread this entire finite diagram and identity over one localization of $\mathbf Z$. This last step avoids an inference from equality of rational differentials to equality of torsion-valued pullbacks on a singular model.

## The same table at all places above a prime

A derivation of $F$ gives a tangent vector $v_j$ at $y$ by restriction to the rational coordinate functions. After fixing the finite data it is a sequence of rational tangent vectors in the inner indices. All assertions about finitely many functions can be read together at almost every outer index. The following are consequences of (4) alone.

* Choose a finite cover by log charts on $Y$. The values of the finitely many local functions used in the frames lie in $F$. At infinity choose a compact portion, so regular coordinates are bounded. For an ordinary coordinate $a$, use $\partial_j a=a\partial_j\log a$ (or zero for a zero function). Together with the log parameters these give $\|v_j\|_\infty\le\exp(o(H_i))$. At each fixed omitted prime the same argument with (1) makes the norm arbitrarily small by a fixed power of that prime.
* At a good prime choose a chart containing the reduction. For an integral ordinary coordinate $a$, the reading $p\partial_j a=a(p\partial_j\log a)$ is zero modulo $p$, whether $a$ is a unit or has positive order. On a boundary coordinate the reading is $c_{i,p}v_p(a)$. This proves (1) of [the tangent calculation](../heights/SHORT-TANGENTS.md) with the prescribed scalar, simultaneously at all good primes.

By construction $\partial_j\log x=\beta_x(v_j)$. The regular section on $V$ has bounded operator norm at infinity and at the fixed omitted primes. For the latter it suffices to take the finitely many local extensions of bounded degree up to isomorphism and use compactness. Consequently the absolute values at **all** archimedean embeddings are $\le\exp(o(H_i))$, and (1) holds at each fixed prime also over the algebraic fields.

At a good $p$ and $w\mid p$ put $R=\mathcal O_{\mathbf Q(x_i)_w}$, restricting away from the fixed small primes to ensure tame ramification. Use the [intrinsic local map](../deformation/EULER-LENGTH.md#comparison-with-the-euler-vector)
$$
              \vartheta_w(x_i)= d\log x_i\in L_R\simeq R/pR,
                 \qquad d\log p\longmapsto1 .
$$
The generic lift extends over $R$ to $V'$ by properness. Evaluating the log differential identity there by this map gives
$$
  \boxed{\qquad
       p\,\partial_j\log x_i\in R,\qquad
       p\,\partial_j\log x_i\equiv c_{i,p}\vartheta_w(x_i)\pmod{pR}.
       \qquad}                                                         \tag{2}
$$
Indeed on the rational base trait the evaluation is the ordinary residue vector already computed, and the pullbacks agree. In (2) the derivative notation denotes the inner representative, never differentiation of a single algebraic number. The same scalar works for all $w$, all conjugates and every requested member of a finite list. The good set may initially depend on that list. At any further fixed excluded prime $c_{i,p}=0$ and (1) gives integrality. Constants algebraic over $\mathbf Q$ also obey (2), as they are unramified units outside finitely many primes.

For subsequent extensions one can use the kernel of $d\log$ with values in $L_R$ without choosing a tame generator upstairs. The [injection into $L_S$ after scalar extension](../deformation/EULER-LENGTH.md#exact-compatibility-through-intermediate-fields) preserves this kernel even in wild extensions. We make no identification $L_S=S/pS$ in the wild case. Thus the arithmetic rules have been transported using only the rational representation and fixed algebraic geometry on a finite family.
