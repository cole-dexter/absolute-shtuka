# A finite set of first Witt carries or a binomial tangent space

[The finite criterion](FINITE-CRITERION.md) · [Sharp example](HIDDEN-EQUATIONS.md) · [Tensor presentation](PENCIL-TENSOR.md)

**Unconditional project argument.** A first arithmetic jet supplies a way to trade coefficient size for degree in the finite logarithmic test. Either it gives such an operation at an input, or the old differential constraints already have an integer basis of bounded size. In the second case there is a uniform gap to any integer vector outside their span. This dichotomy is specific to rational or real inputs in the argument below.

## One active carry

Write $\mathcal L f(x)=(x_i f_{X_i}(x))_i$ and let $G$ be a nonzero integer polynomial of degree $\le N$ and coefficient sum norm $B=\|G\|_1$. Fix a prime $p>B$. Define
$$
             Q=\frac{G(X)^p-G(X^p)}p,\qquad R=-G(X^p)/p .
$$
Here $X^p$ is componentwise. Frobenius modulo $p$ gives $Q\in\mathbf Z[X]$ and $\|R\|_1=B/p<1$. The operation is the negative of the $p$-derivation on the polynomial algebra for the lift $X_i\mapsto X_i^p$ fixing the integers. Equivalently, evaluate $G$ at the Teichmüller inputs in length-two Witt vectors over a torsion-free polynomial algebra. The first positive slot is $-Q$ by the ghost equation. Thus integer coefficients contribute their own Witt coordinates.

Suppose $x\in(\mathbf Q^\times)^n$, $G(x)=0$ and $G(x^p)\ne0$. For any nonzero integral relation $F(x)=0$ choose $j$ with
$$
                 (B/p)^j\|F\|_1<1/2 .
$$
The polynomial $U=(Q^j-R^j)F/G$ is rational since $Q-R=G^p/p$. Round its coefficients to nearest integers, giving $U'$. The new integral relation
$$
                A=Q^j F-GU'=R^j F+G(U-U')
$$
satisfies
$$
 \begin{split}
      \deg A&\le \deg F+j pN,\qquad
             \|A\|_\infty\le\lfloor B/2\rfloor,\\
      \mathcal L A(x)&=Q(x)^j\mathcal L F(x)-U'(x)\mathcal L G(x).
 \end{split}                                                         \tag{1}
$$
Indeed the error contributed by $G(U-U')$ is at most $B/2$ per coefficient, and the other term costs strictly less than $1/2$. Use integrality, also when $B$ is odd. Since $Q(x)\ne0$, every new normal direction is retained modulo the original row. The amount of additional degree is logarithmic in the original coefficient sum norm, with constants depending only on $G,p$.

## What if all the carries vanish?

Let $l$ be the number of terms of $G$. Choose any $l$ distinct odd primes larger than $B$. If $G(x^p)=0$ for all of them, group the monomials $X^\alpha$ of $G$ by the positive real number $t=|x^\alpha|$. Write $a_t$ for the sum in a group of the integer coefficients multiplied by $\operatorname{sign}(x^\alpha)$. Then
$$
                           \sum_t a_t t^p=0
$$
at those primes. All $a_t$ vanish. In fact a nonzero combination of $l'$ distinct positive exponentials in a real variable has at most $l'-1$ distinct real zeros. Divide by the smallest exponential, apply Rolle's theorem to differentiate away the constant, and induct. Here $l'\le l$.

Thus the terms cancel separately in each group. Choose a representative $\beta$ in a group and put $\sigma_\alpha=x^\alpha/x^\beta\in\{\pm1\}$. That part of $G$ is a linear combination of the binomials $X^\alpha-\sigma_\alpha X^\beta$ vanishing at $x$. Each binomial has degree at most $N$, and its log gradient is $x^\alpha(\alpha-\beta)$. In particular the row of $G$ lies in the span of integral vectors of Euclidean length at most $2N$ which themselves belong to $C_N(x)$.

## The whole system

Let $B_*=N\binom{N+n}n$ and use a common list of $\binom{N+n}n$ odd primes greater than $B_*$. All the following constants are independent of $x$. Exactly the following alternatives are needed, without any claim of exclusivity.

* Some vanishing relation from the original bounded list has a nonzero carry at a prime on the list. Fix this one $G,p$ at the input. For every $M\ge N$, every gradient in $C_M(x)$ is in the sum of $C_N(x)$ and the span of gradients of equations with **coefficient bound $\lfloor B_*/2\rfloor$**, of degree at most
$$
     M+p_{\max}N\left\lceil
       \frac{\log(3 M\binom{M+n}n)}{\log(p_{\min}/B_*)}\right\rceil .
                                                                    \tag{2}
$$
  This follows directly from (1). In particular the extra degree is $O_{n,N}(\log(2M))$.
* Otherwise $C_N(x)$ is spanned by the binomial directions above, by applying the preceding argument to each nonzero vanishing relation. If $r$ is its dimension, any integer $z\notin C_N(x)$ has distance at least $(2N)^{-r}$. Indeed wedge $z$ with $r$ independent integral spanning vectors. This is a nonzero integer exterior vector of norm at least one, and the norm of the wedge of just those $r$ vectors is at most $(2N)^r$. This includes $r=0$.

Consequently in [the uniform criterion](FINITE-CRITERION.md#the-test) one may demand **a fixed coefficient bound for the enlarged list, depending only on the original $n,N$**, and allow just its degree to increase. In the second case decrease $\kappa$ to at most $(2N)^{-n}$ and no enlargement is needed. In the first use (2), retaining the original list. Conversely any such restricted conclusion is included in $C_M$ for some larger $M$.

The argument also works for an original system consisting only of explicitly chosen equations, if one includes their active binomials in the starting list. The [three-term example](HIDDEN-EQUATIONS.md) uses one carry with nonzero value and has coefficient bound two.

This operation derives a concrete use of first Witt jets directly from the finite criterion. It does **not** prove that a very close admissible integer vector always lies on an extra relation of bounded degree. That remaining uniform assertion is the substantive height problem.

[Exact integer tests of the rounding operation](../../scripts/check_carry_compression.py)
