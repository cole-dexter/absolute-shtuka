# A prime-free test for the arithmetic base

[Arithmetic rules](DERIVATION-BASE.md) · [Rational lattice criterion](FINITE-CRITERION.md) · [Addition and multiplication gates](ARITHMETIC-CIRCUITS.md)

**Project reduction for review.** The common residue in our arithmetic differential can be recovered from just **integrality on integer inputs**, up to an arbitrarily small loss in height. In particular the following uniform problem, whose statement involves no primes, is equivalent to the full realization criterion on rational sequences. We give a proof of equivalence. Existence of the uniform bounds remains conditional in our argument.

## An integer box

For $y\in\mathbf Z^r$ put $Y=\max(2,|y_1|,\ldots,|y_r|)$. Use the finite list of polynomials of total degree and absolute integer coefficients at most $N$ that vanish at $y$. Let
$$
 V_N(y)=\{v\in\mathbf Q^r:df_y(v)=0\ \text{for every polynomial on this list}\}.
$$
These are ordinary derivatives. Use the box
$$
 B_y(L)=\{v:|v_i|\le L\max(1,|y_i|)\ \text{for all }i\}.
$$

**Integer assertion.** For each $r,N$ and $\eta>0$ there is $M\ge N$ such that for all integer inputs
$$
 V_M(y)\ \subseteq\
       \operatorname{span}_{\mathbf Q}\big(
           V_N(y)\cap\mathbf Z^r\cap B_y(Y^\eta)\big).                 \tag{1}
$$
Allowing a constant factor on the radius makes no difference. Start with $\eta/2$ and enlarge $M$ to kill the finitely many bounded inputs by linear polynomials. Zero coordinates already have zero variation by the equation $X_i=0$.

For a generic sequence on a fixed affine locus, once $N$ includes generators of its defining equations, the two spaces on the left and inside the span stabilize to the same rational tangent space along the sequence for every fixed larger bound. In this case (1) asks for an entire basis of small **integral** tangent vectors. At special inputs the use of two bounds matters, just as in the [logarithmic test](HIDDEN-EQUATIONS.md).

## From the differential to the box

Apply the realization criterion to a hypothetical sequence of failures with $M$ tending to infinity, at scale $\log Y$. Heights must tend to infinity by linear equations. At the limit tuple, the finite generators of the ideal of polynomial relations show that realized derivatives in the different copies span $V_B$ for some fixed $B\ge N$. Indeed the exact presentation of differentials identifies the rank with the dimension of this kernel. The nonvanishing of a full minor survives by injectivity, as in the [rational argument](FINITE-CRITERION.md#equivalence-with-the-arithmetic-realization). The size rule gives the desired boxes along the sequence. For a nonzero integer $a$, the allowed denominator of $\partial\log a$ divides $\operatorname{rad}(|a|)$, so $\partial a$ is integral. All these finitely many tests hold at one outer index. Thus along the sequence we obtain vectors on the right spanning $V_B\supseteq V_M$, a contradiction.

## Passing tangent vectors through a fixed map

We will use this elementary uniformity fact. Let $\pi$ be a fixed rational map on a specified open domain in affine $r$-space with values in $(\mathbf G_m)^n$, over $\mathbf Q$. For every $B$ there is $M$ such that, on all rational inputs $y$ in that domain, with $x=\pi(y)$,
$$
          T_M(x)\ \subseteq\ d\log\pi_y\big(V_B(y)\big).               \tag{2}
$$
Here $T_M$ uses the [logarithmic coordinates](FINITE-CRITERION.md#the-test), and $d\log\pi_y$ has rows $d\pi_i/\pi_i$. Extend $V_B$ to rational tuples by the same formula. No regularity at an exceptional point outside the domain is asserted.

Suppose (2) fails with $M\to\infty$. Take the limit tuple $y$ in any nonprincipal ultrapower of $\mathbf Q$. Then $x=\pi(y)$ and $\mathbf Q(x)\subseteq\mathbf Q(y)$. Every derivation on the smaller field into the ultrapower extends to the larger one, by a transcendence basis and separability. The derivatives at $y$ belong to $V_B(y)$. For a fixed bound $M_0$ including generators of the relation ideal of $x$, their logarithmic images therefore contain $T_{M_0}(x)$. Containment of these fixed finite spaces is decided by matrix ranks and the vanishing of finitely many polynomials, so holds on a set in the ultrafilter. There $M\ge M_0$ eventually, a contradiction. The proof gives no size estimate for $M$.

For a rational map to affine space, using ordinary differentials in both source and target proves the corresponding assertion for $V_M$ with no restriction on zero coordinates. One can also use smooth strata and generic smoothness in place of the ultraproduct.

## Recovering a common table

Assume (1). We prove the [short-vector form of the rational test](FINITE-CRITERION.md#exact-linear-algebra-at-one-input) with loss $\epsilon>0$, for $n$ nonzero rational inputs $x_i$ of log height at most $h=\max h(x_i)$. Fix an integer $k\ge2$, to be chosen just using $n,\epsilon$. For every prime write
$$
 v_p(x_i)=k t_{p,i}+r_{p,i},\qquad |r_{p,i}|<k ,
$$
by truncation toward zero, so no cancellation is introduced. Group the primes by their **entire** vector $r=(r_{p,i})_i$ of remainders. Define
$$
 B_r=\prod_{p:r_p=r}p\quad(r\ne0),\qquad
 C_i^+=\prod_{t_{p,i}>0}p^{t_{p,i}},\qquad
 C_i^-=\prod_{t_{p,i}<0}p^{-t_{p,i}} .
$$
Empty products are one. These are the integer coordinates of $y$. There are $(2k-1)^n-1+2n$ coordinates, fixed before seeing $x$. For one of finitely many sign choices we have
$$
           x_i=\pi_i(y)=\pm(C_i^+/C_i^-)^k\prod_{r\ne0}B_r^{r_i}.
$$
The $B_r$ are pairwise coprime and squarefree. Also
$$
          B_r\le e^{2nh},\quad C_i^\pm\le e^{h/k},\quad
          D=\Big(\prod_i C_i^+C_i^-\Big)^2\le e^{4nh/k}.              \tag{3}
$$

Choose $N$ for the rational test. Clear monomial denominators in every bounded relation $f\circ\pi$ on the input. Their degrees and coefficients are bounded by some $N'$ depending only on $n,k,N$ including all sign choices. At a zero of $f$ the monomial differentiated in this clearing contributes zero. Thus $d\log\pi_y$ maps $V_{N'}(y)$ into $T_N(x)$.

Take **any integral vector** $v\in V_{N'}(y)$ in the box (1). Use coordinates $v_r,v_i^\pm$. Its scaled image is
$$
  \lambda_i=D\left(\sum_{r\ne0} r_i\frac{v_r}{B_r}
                      +k\left(\frac{v_i^+}{C_i^+}-\frac{v_i^-}{C_i^-}\right)\right).
                                                                         \tag{4}
$$
At a prime dividing some $C_i^\pm$, every term is integral, since the square in $D$ also clears a possible factor of that prime in a $B_r$. Use table entry zero. At every other prime all $t_{p,i}$ vanish. If $p\mid B_r$, then
$$
          p\lambda_i\equiv
           \frac{D v_r}{B_r/p}\ v_p(x_i)\pmod p
                          \qquad\text{for every }i.
$$
There is **one** scalar for all inputs. The remaining primes have integral readings. Thus (4) belongs to $\Lambda_N=A(x)\cap T_N(x)$. Formula (3) gives
$$
                \|\lambda\|\le C_{n,k,\eta}
                    \exp\big((4n/k+2n\eta)h\big).
$$
Take $k>8n/\epsilon$, then $0<\eta<\epsilon/(4n)$. In (1) take the input bound $N'$ and let $B$ be its output bound. By (2) a fixed $M\ge N$ suffices for the image of $V_B(y)$ to contain $T_M(x)$. The common factor $D$ is nonzero, so (4) spans a space containing $T_M(x)$. This is precisely the required rational test. It yields the [full representation](DERIVATION-BASE.md), including independence of all the polynomial tests, by the finite-list argument.

Only the proof used prime factorization. The input problem (1) is a system of affine polynomial relations, integer kernels and ordinary boxes. The change in dimension and in the auxiliary equation bound is real. The assertion does not turn a prime-by-prime verification on one tuple into a proof of a global theorem.

## What the equivalence says about integrality

In particular, one can replace the residue condition of the [definition](DERIVATION-BASE.md#the-field-algebra-and-arithmetic-rules) by requiring integer sequences to have integral derivatives at the inner indices, with the same quantifiers over arguments, copies and filters. Keep injectivity and the archimedean rule on logarithmic derivatives. The first implication to (1) uses only these weaker conditions. The converse just proved produces a representation with the common table. This asserts equivalence of **existence**. A given collection of integral derivatives was never shown to have the exact residues without the auxiliary inputs and the small common rescaling.

[Finite checks of the construction](../../scripts/check_integer_tangents.py)
