# Polarizing Witt polynomials by truncating distribution generators

[The square probes](SQUARE-PROBES.md) · [Moving packets](HEISENBERG-TRANSPORT.md) · [Height comparisons](README.md)

**Status and sources.** The problem, the moment condition, the passage to duals and the positive commutator method come from [OpenAI, *The abc conjecture*, §5](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/build/main.tex#L1863-L2311). We give an alternative proof using the actual divided distributions of the Witt group, a smaller rectangular quotient, and first relations only. It works at any fixed length. The bound here uses $1/32$ in place of the smaller constant in that section. We do not assume the polarization lemma or the global obstruction. The calculation is a paper proof for review.

## Statement

Fix $s,f,n,q$ with $s,f\ge1$, $q\ge2$. Use a matrix of signs $A=(a_{ij})$ of size $n\times f$, with rows $a_i$, such that for real $v$
$$
               \sum_i(a_i v)^2=n\|v\|^2,\qquad
               \sum_i(a_i v)^4\le3n\|v\|^4 .                            \tag{1}
$$
For example take all sign rows equally often. Independence and expansion give the second moment and $3\|v\|^4-2\sum_j v_j^4$ for the mean fourth moment. We have no need to minimize $n$ in the fixed-orbit argument.

For all sufficiently large primes $p$ put $P=p^{s-1}$ and give the slots of the length-$s$ Witt group $W_s$ weights $1,p,\ldots,P$. Use $A$ also as an additive map $W_s^f\to W_s^n$. Through total weight
$$
                              D=\lfloor nqP/32\rfloor
$$
there is a graded $\mathbf F_p$-linear operation $h\mapsto\widetilde h$ from polynomials on $W_s^f$ to polynomials on $W_s^n$, preserving $1$, giving weight at most $sqP$ in **each** output Witt vector, and satisfying
$$
                    \widetilde h(X+AZ)
                      =\widetilde{h(\,\cdot+Z)}(X).                      \tag{2}
$$
On the right the operation acts on the indicated argument and leaves the translating variables alone. In particular $\widetilde h(AZ)=h(Z)$. If a translated polynomial has zero coefficients through some weight, (2) and gradedness give that vanishing in **all** output directions. We will apply this entrywise to a matrix, where multiplication by any constant matrix commutes with the operation.

## The distributions before any specialization

Use the graded dual of the polynomial ring on $W_s$. Multiplication of two functionals tests a polynomial on the sum of the two Witt arguments. The coefficient functional on $X_0^{p^j}$, all other slots absent, will be denoted $u_j$. Then
$$
 \boxed{\quad
       \operatorname{Dist}(W_s)
        =\mathbf F_p[u_0,u_1,\ldots]/(u_j^{p^s}:j\ge0),\qquad
        \operatorname{wt}(u_j)=p^j .
       \quad}                                                         \tag{3}
$$
Here $\operatorname{Dist}$ means the direct sum of the homogeneous duals. The relation uses the actual carries. For instance at length two, $u_0^p$ extracts the coefficient of $X_1$.

**Proof.** Under convolution the $p$th power of any pure coefficient extraction at $X_l^{p^j}$ is the extraction at $X_{l+1}^{p^j}$, zero above the last slot. In the iterated sum of $p$ separate pure-slot arguments, specialize their parameters to the same variable $t$. In the coefficient of $t^{p^{j+1}}$, all exponent tuples other than the constant tuple have cyclic orbits of size $p$, with equal coefficients, and cancel. The specialized sum is multiplication by $p$ on $W_s$, which shifts the slot and raises its parameter to $p$. This proves the claim.

It remains to check independence. Write each exponent $e_j<p^s$ in base $p$ with digits $e_{jl}$, and put $b_l=\sum_j e_{jl}p^j$. In $\prod_j u_j^{e_j}$ the separate factors now extract pure powers at the indicated slots. They pair triangularly with coordinate monomials ordered by the exponents starting from the **last** slot. Indeed the top-slot test factors can only be supplied by that output slot, which is a sum of the separate top entries plus terms in lower slots. The top exponent must be at least $b_{s-1}$ by ordinary degree in the top entries. At equality the top-slot factors use the whole top power, with no carry term, and we continue down the slots. At the vector $(b_l)$ the diagonal entry is $\prod_{j,l}e_{jl}!$ by the base-$p$ multinomial formula, a unit. The digit arrays are in bijection with all exponent vectors and preserve weight. This proves (3).

For a product of groups take tensor products of (3). In the pushforward on distributions, input generator $u_{j,h}$ for input coordinate $h$ has image
$$
             \sum_{i=1}^n a_{ih}u_{j,i}
                      + \text{a polynomial in levels strictly below }j . \tag{4}
$$
Here the second occurrence of the index after the comma denotes an output coordinate. Weight gives the form up to the linear coefficients. Test on the additive polynomial $X_{i,0}^{p^j}$. All products of two positive distributions kill it, and the linear coefficient is $a_{ih}^{p^j}=a_{ih}$. This gives (4), including for negative signs.

## A rectangular quotient

Take $p>\max(q,nq)$ as well as the fixed-prime exclusions below. Only levels $0\le j<s$ occur in the input range and no input relation in (3) is reached. In each output coordinate quotient the algebra in (3) by
$$
         u_{j,i}^{\,q p^{s-1-j}}=0 \quad(0\le j<s),\qquad
         u_{j,i}=0 \quad(j\ge s).
$$
Denote the product of these quotients by $B$. Its dual lies in the desired output polynomial space, since the maximum weight in any one coordinate is $\sum_{j<s}(qP-p^j)<sqP$. The rectangular condition is imposed **on generators of the distribution algebra**. It is not a claim about a rectangle in the original Witt coordinate exponents.

For each fixed weight use the increasing filtration by exponent totals at the levels, in lexicographic order starting with level $s-1$. Terms below level $j$ in (4) lower this filtration. The associated graded action thus uses only the linear forms with matrix $A$. We show that $B$ has homogeneous free generators as a module over the input algebra through degree $D$, meaning that their multiples by input monomials of the appropriate weight form a basis in every such degree. For this it suffices to work with the linear actions. In fact the bases below are homogeneous also in the level totals, so lifting their products under (4) gives triangular basis changes separately in each weight.

Fix a level and write $h=p^{s-1-j}$. Its output algebra is
$$
       B_j=\mathbf F_p[x_1,\ldots,x_n]/(x_i^{qh}),\qquad
                  z_k=\sum_i a_{ik}x_i\quad(1\le k\le f).
$$
Complete the $z_k$ to a basis of linear forms, possible by (1) for $p>n$. Over the subalgebra $S$ of $h$th powers, the monomials in **all** the $z_k$ with exponents below $h$ form a basis. The $h$th powers are linear combinations of the $x_i^h$, so reduction of exponents proves generation and dimensions give independence. In $S=\mathbf F_p[X_i]/(X_i^q)$, $X_i=x_i^h$, the forms $z_k^h$ for $k\le f$ act by the same signs.

Use the linear statement below for $S$ through degree $\lfloor nq/32\rfloor$. Multiply its free generators by monomials of exponents below $h$ in $z_{f+1},\ldots,z_n$. These generate $B_j$ freely over the first $f$ forms through ordinary degree $\lfloor nqh/32\rfloor$. To see it, split each exponent at $k\le f$ into its quotient and remainder modulo $h$. The quotients give exactly the free multiples in $S$ and the remainders complete the stated basis over $S$. This degree range contains every contribution of level $j$ through weight $D$. Tensoring the bases over the levels proves the assertion for the linear actions, and (4) lifts it.

## Why there are no unexpected first relations

Over $\mathbf R$ let $S=\mathbf R[X_1,\ldots,X_n]/(X_i^q)$ and $E_j=\sum_i a_{ij}X_i$. We need freeness through ordinary degree $d_0=\lfloor nq/32\rfloor$. Give the monomials orthogonal squared norms
$$
                          \prod_i \frac{d_i!(q-1)!}{(q-1-d_i)!}
               \qquad\text{on }X^d .
$$
The adjoint $X_i^*$ lowers with coefficient $d_i(q-d_i)$ and $[X_i^*,X_i]$ acts by $q-1-2d_i$. On a monomial of degree at most $d_0$ the matrix of commutators $([E_i^*,E_j])_{ij}$ is positive definite. Indeed $\lambda_l=d_l/(q-1)\in[0,1]$ has $\sum_l\lambda_l^2\le n/16$. By (1) and Cauchy–Schwarz,
$$
 \sum_l(q-1-2d_l)(a_l v)^2
       \ge(q-1)n(1-\sqrt{3}/2)\|v\|^2 .
$$

Consider homogeneous relations $\sum_j E_j w_j=0$ with $w_j$ in degree $d-1$, $1\le d\le d_0$. The standard pair relations have components $E_j u,-E_i u$ in positions $i,j$. A relation orthogonal to them satisfies $E_j^* w_i=E_i^* w_j$ for every $i,j$. At degree one both sides vanish. Then
$$
 0=\left\|\sum_j E_j w_j\right\|^2
   =\sum_{i,j}\langle [E_i^*,E_j]w_j,w_i\rangle
                    +\sum_{i,j}\|E_i^* w_j\|^2 .
$$
Positivity forces every $w_j=0$. Thus the pair relations span all relations in these degrees.

Choose lifts of a homogeneous basis of $S/(E_1,\ldots,E_f)$, including $1$. They generate by degree induction. To see they do so freely through $d_0$, take a relation in degree $d$ among their formal polynomial multiples. Its constant coefficients on degree-$d$ lifts vanish in the quotient. Write the relation as $\sum t_j W_j$ using formal variables $t_j$. The images of $W_j$ in $S$ form a relation of the kind just proved. Express it by pair relations and lift their coefficients using generation in degree $d-2$. Subtract the corresponding formal pair relations from the tuple $(W_j)$. This leaves the formal sum unchanged, while each entry now maps to zero and has degree $d-1$. Induction makes each entry zero. This proves freeness without requiring higher exterior degrees. Choose rational lifts by linear algebra and exclude the finitely many primes at which the resulting rational basis matrices fail to reduce invertibly. The same proof of the required basis statement now holds in characteristic $p$ for these fixed $q,n,A$.

## Return to polynomials

After lifting the generators for $B$, project onto the free summand of $1$ through $D$, with value zero in larger degrees. This gives a graded linear map $L$ into the input distribution algebra truncated above $D$. It satisfies
$$
                 L((A_*u)b)=u L(b),\qquad L(1)=1
$$
by the free basis, with both sides vanishing above the cutoff. Its transpose, included into polynomials by the dual of the quotient onto $B$, is the required operation. Testing (2) by separate coefficient extractions $b,u$ gives exactly this equality. At no point are arbitrary summands thrown away on the polynomial side.

**What this buys and what it does not.** A polynomial of large total weight can now be tested after signed summation with a fixed weight budget on each coordinate. Even if one allows every coefficient in a small proportion of the coordinates, their joint order can fit into the original jet. This is the input to [the two-slot transport](HEISENBERG-TRANSPORT.md). Polarization alone gives no height bound.

[Checks of actual Witt carries, rectangular bases and pair relations](../../scripts/check_witt_rectangles.py)
