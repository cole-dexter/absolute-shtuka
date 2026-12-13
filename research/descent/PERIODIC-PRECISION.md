# Optimal precision has a fixed slope and an eventually periodic correction

[The comparison and the earlier bounds](WILD-PRECISION.md) · [The two limits](../foundations/PERFECTED-DISC.md)

**Project theorem for review.** For a fixed finite extension of local integer rings $R\subset S$ of residue characteristic $p$, let $d$ be the $p$-part of the relative ramification index. Let $M(n)$ be the *smallest* positive output order sufficient to recover order $n$ of every lower expansion after source scalar extension to $S$, exactly as in [test (5)](WILD-PRECISION.md#why-a-single-truncation-can-be-misleading). Then
$$
       \boxed{\quad M(n)=d(n-1)+1+c(n),\quad
          0\le c(n)=O_{S/R}(1),\quad c(n)\text{ eventually periodic}.\quad}  \tag{1}
$$
No Galois hypothesis is needed. In particular the slope is multiplicative in towers. A degree-six example below shows the correction can be positive, even over $\mathbf Z_2$. This is an integral precision problem. The [reduced source](../foundations/PERFECTED-DISC.md#normalize-the-precision-at-the-source-residue-field) measures a different precision.

## Remove one factor of the increment

Use the series $U\mapsto V(T)$ from [wild base change](WILD-PRECISION.md#the-map-is-finite-free-before-truncation), with $V(0)=0$, linear coefficient nonzero, and order $d$ modulo the uniformizer of $S$. Write
$$
      G(U)=F_R(U)/(pU),\quad
      C=S[[U]]/(pG(U)),\qquad D=S[[T]]/(pG(V(T))).
$$
The quotient defining $G$ has integral coefficients, $G(0)\ne0$ and $G$ is nonzero modulo the uniformizer. The map $C\to D$ is finite free of rank $d$ by the same preparation proof. Both $U$ in $C$ and $T$ in $D$ are nonzero divisors by the constant terms of the relations. By [cancellation (7)](WILD-PRECISION.md#a-sufficient-bound-for-arbitrary-extensions) the question is exactly
$$
                   h\in C,\quad h(V)\in T^M D
                               \quad\Longrightarrow\quad h\in U^n C.    \tag{2}
$$
Write $\tau$ for a uniformizer of $S$ and $E=v_S(p)$. A witness against $M=d(n-1)$ is
$$
                        h=\tau^{E-1}G(U) U^{n-1}.
$$
Its class modulo $U^n$ is nonzero since $\tau^{E-1}G(0)$ is nonzero modulo $pG(0)$. In $D$, multiplication by $\tau^{E-1}G(V)$ kills $\tau$, and $V\bmod\tau$ has order $d$. Thus (1) has the stated lower bound.

## Two finite-index enlargements

We can make a finite scalar extension to the integers $O$ of a splitting field of the prepared polynomials for $G$ and $G(V)$. This leaves (2) unchanged by faithful flatness. Indeed the issue is whether the image in $C/U^n C$ of the kernel of $C\to D/T^M D$ is zero. Write $C,D$ also for the extended rings and let $v$ be the integral valuation of $O$. Use $\mathfrak m=(\xi)$ for its maximal ideal and $E'=v(p)$. Put $A=O/pO$.

Let $\alpha$ run over the roots of $G$ of positive valuation and $\beta$ over the roots of $G(V)$ of positive valuation. These are simple and nonzero. For the first statement on simplicity use the separable Eisenstein equation. For the second use $p V G(V)$ equal to $F_S$ times a unit. For each $\alpha$ there are exactly $d$ roots $\beta$ with $V(\beta)=\alpha$, since $V(T)-\alpha$ prepares to degree $d$. Its constant term gives
$$
               v(\alpha)=\sum_{\beta\mapsto\alpha}v(\beta)
                       \le d\,m_\alpha,\qquad
                  m_\alpha=\max_{\beta\mapsto\alpha}v(\beta).           \tag{3}
$$
All sets may be empty if $G$ is a unit.

Reduction modulo $p$ and evaluation at the roots embed the two rings into
$$
          \widetilde C=A[[U]]\times\prod_\alpha O,\qquad
          \widetilde D=A[[T]]\times\prod_\beta O .
$$
These embeddings have finite cokernel as additive groups. Indeed $(p)\cap(G)=(pG)$, the overlap modulo $(p,G)$ has finite length by preparation, and the split evaluation matrix for the horizontal polynomial is a Vandermonde matrix of nonzero determinant. The proof is identical for $D$. Consequently there are fixed positive integers $l,b$ with
$$
                 U^l\widetilde C\subset C,\qquad
                             T^b\widetilde D\subset D.                  \tag{4}
$$
For example the cokernels are finite length over the original local rings and the increments belong to the maximal ideals. The comparison on the enlarged rings uses $V$ on the series and repeats each horizontal component at all its preimages.

## The upper bound

Suppose $h(V)\in T^M D$. In the vertical factor $A[[T]]$, $T^d\in(V,\xi)$. Thus $T^M$ is a multiple of $V^{\lfloor M/d\rfloor-E'+1}$ if this exponent is nonnegative, since $\xi^{E'}=0$. The substitution $A[[U]]\to A[[T]]$ is faithfully flat by preparation. It follows that the vertical part of $h$ is divisible by $U^{n+l}$ for $M\ge d(n+l+E'-1)$.

At a horizontal component the same assumption implies
$$
                  v(h(\alpha))\ge M m_\alpha .
$$
One must use the **largest** valuation in the fibre because the condition holds at every lift. By (3) this implies divisibility by $\alpha^{n+l}$ when $M\ge d(n+l)$. Hence $h\in U^{n+l}\widetilde C\subseteq U^n C$ by (4). This proves the bounded error in (1).

## Why the error repeats

For each of the finitely many possible offsets $k$ test (2) at $M=dn+k$. A failure is equivalent to existence of
$$
       g=h/U^n,\qquad U^n g\in C,\qquad g\notin C,\qquad
                            T^{-dn-k}h(V)\in D.                         \tag{5}
$$
Work in the enlarged product after inverting the increment. We describe these tests using variables within fixed valuation bounds, so for large $n$ the remaining constraints depend on $n$ only periodically.

**Vertical variables.** In $A((T))$ let $W(T)=V(T)/T^d$. It is invertible, and all integral powers $W^j$, including negative ones, have Laurent order bounded below by one fixed constant $-B$. Indeed factor it as a power series unit times $1+N$ where $N$ is a Laurent series with coefficients in the nilpotent ideal $(\xi)$. The binomial expansion for $1+N$ stops before degree $E'$. For each fixed Laurent cutoff, the coefficients of $W^n$ below that cutoff are periodic in $n$. A sufficiently large $p$-power kills $N$ in the multiplicative factor and sends the positive-degree terms of the power series unit above any fixed cutoff. The remaining constant is a finite-order unit in $A$. Taking the resulting power to agree with one through the desired cutoff plus $B$ proves periodicity, also after multiplying by any $W^n$.

Write $g_0$ for the vertical input. The vertical component of the last expression in (5) is
$$
                              T^{-k} W^n g_0(V).
$$
Integrality forces $g_0(V)$ to have Laurent order at least $k-B$. Fix $q\ge\max(0,B-k)$. Then $V^q g_0(V)$ is integral, so $U^q g_0\in A[[U]]$ by faithful flatness, clearing any remaining denominator first. Thus we need only $g_0\in U^{-q}A[[U]]$. Conversely on this domain the necessary tests for $g\in C$ and the last expression in (5) to belong to $D$ use only finitely many Laurent coefficients by (4). Their dependence on $n$ is periodic by the calculation with $W$. In particular there is a common bound on the possible pole orders of the output, since $V$ is a unit in $A((T))$ and $q$ is fixed.

**Horizontal variables.** For each $\alpha$ choose $\beta_*$ with valuation $m_\alpha$. Parametrize the corresponding input component by
$$
                g_\alpha=(\beta_*^d/\alpha)^n z_\alpha .
$$
The output at any $\beta$ above $\alpha$ in (5) is then
$$
                    \beta^{-k}(\beta_*/\beta)^{dn} z_\alpha .
$$
The bound at $\beta_*$ forces $v(z_\alpha)\ge k m_\alpha$. All bases raised to $n$ in these two formulas are integral by (3) and the maximal choice of $\beta_*$. In a fixed finite quotient of $O$ their powers are eventually periodic, also after allowing the fixed denominators of $z_\alpha$ and $\beta^{-k}$. This proves eventual periodicity of all the bounded precision membership tests in (4).

For these variables the first condition $U^n g\in C$ is automatic for all sufficiently large $n$ by the lower bounds on $g_0,g_\alpha$ and (4). We may therefore work on one domain independent of $n$, with the other two membership tests controlled by finitely many residues just described. Their truth sets on this domain are eventually periodic, and so is existence of a witness. Since only finitely many $k$ are needed by the two bounds, (1) follows.

## Exact repetition from the start over a tame lower field

When the lower field is tame over $\mathbf Q_p$, $G$ is a unit. In (2) we simply have $C=(S/pS)[[U]]$, $D=(S/pS)[[T]]$. Take any power $q$ of $p$ with $q\ge v_S(p)$. Then
$$
              V^q=T^{dq}\cdot\text{unit in }D,\qquad
                           M(n+q)=M(n)+dq\quad(n\ge1).                  \tag{6}
$$
Indeed Frobenius kills every coefficient in the maximal ideal of $S/pS$ at this power. Thus $V^qD=T^{dq}D$, whose contraction is $U^q C$ by faithful flatness. For an output divisible by $T^{M(n)+dq}$ the input is therefore divisible by $U^q$. Divide by it, using the unit in (6) and cancelling $T^{dq}$ in $D$, and apply (2) for $n$. Conversely a witness to failure at $M(n)-1$ multiplied by $U^q$ gives a witness to failure at $M(n)+dq-1$. This includes $M(n)=1$ with the vacuous order zero test. The same contraction gives $M(q)\le dq$, so a single finite calculation through output order $dq$ suffices.

## A correction already over the dyadic integers

Let $R=\mathbf Z_2$, $\tau^6=2(1+\tau)$ and $S=\mathbf Z_2[\tau]$. This is Eisenstein. Here $d=2$, $G=1$, and $S/2=\mathbf F_2[x]/(x^6)$ for $x=\tau/(1+\tau)$. Modulo 2 the series is
$$
               V(T)=\frac{(1+T)^6}{1+xT}-1
                    =\frac{xT+T^2+T^4+T^6}{1+xT}.
$$
Take $h=x^5 U+x^3 U^2$. Direct expansion gives first nonzero term $(x^3+x^5)T^4$ in $h(V)$. Thus order four fails for $n=2$, whereas the pure radical formula would have given three.

In fact $M(2)=5$. Suppose $h(V)=0\bmod T^5$ with $h=\sum c_i U^i$, $c_i\in S/2$. The constant must vanish. If $c_1\ne0$, the linear term forces $c_1=x^5$. The quadratic term then gives $x^2 c_2=x^5$, so $c_2\equiv x^3\bmod x^4$. The cubic term gives $x^3 c_3=0$. In degree four the term of $x$-order three from $c_2 V^2$ cannot be cancelled. The $c_1$ term has order at least five, the $c_3 V^3$ term at least five and the $c_4 V^4$ term at least four. This contradiction proves the upper bound. The unknown higher coefficients of the input were allowed throughout.

Here $q=8$ works in (6). Exact binary elimination gives one full period.

| $n$ | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| $M(n)$ | 1 | 5 | 9 | 10 | 11 | 13 | 14 | 15 |
| $c(n)$ | 0 | 2 | 4 | 3 | 2 | 2 | 1 | 0 |

For each output order $m$ use the columns $x^iV^j\bmod T^m$ with $0\le i<6$ and $0\le j<m$. All higher terms vanish. Eliminate in decreasing $j$. Test (2) holds exactly when **every** column for $j<n$ increases the rank, including dependencies on the columns for $j\ge n$. The script goes on to check eight periods. Formula (6) proves the repetition, so the table determines the answer in every degree.

[Independent finite-field elimination and tower tests](../../scripts/check_arithmetic_diagonal.py)
