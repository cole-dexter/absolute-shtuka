# A test over the ordinary rational numbers

[Universal differential](DERIVATION-BASE.md) · [Case of the three marks](../deformation/EULER-LENGTH.md#rational-marks) · [One internal table fails](CONSECUTIVE-INTEGERS.md)

**Project reduction for review.** The existence of the [differential representation](DERIVATION-BASE.md#the-field-algebra-and-arithmetic-rules) has an equivalent statement using integer vectors, valuations and distance to a rational linear space. This reformulation needs no theorem about algebraic geometry or arithmetic tensors. **Proving the uniform estimate** is a different matter. Our route to it still uses [the conditional height argument](../heights/LOG-HEIGHT.md) and [its geometric consequences](../heights/SHORT-TANGENTS.md).

## The test

Fix $n,N\ge1$. Input $x=(x_1,\ldots,x_n)\in(\mathbf Q^\times)^n$ and put $h=\max_i h(x_i)$. For every polynomial $f\in\mathbf Z[X_1,\ldots,X_n]$ of total degree at most $N$ with coefficients of absolute value at most $N$ and $f(x)=0$, take the row
$$
                       (x_i f_{X_i}(x))_{i=1}^n .
$$
Let $C_N(x)$ be their rational span and $T_N(x)=C_N(x)^\perp$. Use their real spans for distances and the standard Euclidean metric. Put
$$
    u_p=(v_p(x_i))_i,\qquad
    D(x)=\{z\in\mathbf Z^n:p\mid z\cdot u_p\text{ for all primes }p\}.
$$
Only finitely many primes occur. Equivalently every prime divides its own signed exponent in $\prod_i x_i^{z_i}$. No factorization of that huge product is needed.

**Uniform assertion.** For every $n,N$ and $\epsilon>0$ there exist $M\ge N$ and $\kappa>0$, independent of $x,z$, such that
$$
 \boxed{\quad z\in D(x),\quad
         \operatorname{dist}(z,C_N(x))<\kappa e^{-\epsilon h}
                         \quad\Longrightarrow\quad z\in C_M(x).\quad}    \tag{1}
$$
Thus an unusually close integer vector must already be an **exact** linear combination of logarithmic gradients of relations of bounded complexity. The space on the right may be larger. For example at a tuple with an accidental rational constant, the equation defining that constant may require larger coefficients.

This is a uniform implication involving finite tests at each input. It does not specify an effective $M$ or a last exceptional height.

## Exact linear algebra at one input

Define
$$
      A(x)=\mathbf Z^n+\sum_{p:u_p\ne0}\mathbf Z\,u_p/p,\qquad
      \Lambda_N=A(x)\cap T_N(x).
$$
Membership in $A$ is exactly the common residue requirement (4) on the tuple of log derivatives. At $p$ the residue column may use a single scalar multiplying $u_p\bmod p$. By duality
$$
             A^\vee=D(x),\qquad
             \Lambda_N^\vee=\operatorname{pr}_{T_N}D(x).                \tag{2}
$$
For the latter, $\Lambda_N$ is saturated in $A$, so each integral linear functional extends by completing a lattice basis. This proves equality even when the original tuple does not give independent directions.

Suppose $T_M\ne0$. Let $L$ be the smallest radius such that the span of the vectors of $\Lambda_N$ in that closed ball contains $T_M$. Let $\mu$ be the minimum of $\operatorname{dist}(z,C_N)$ over $z\in D(x)\setminus C_M$. It is attained by (2) and discreteness. Then
$$
                              1\le L\mu\le c_n .                         \tag{3}
$$
For the lower bound some short vector pairs nontrivially with the projected minimizing vector, giving a nonzero integer. For the upper bound take independent vectors $b_i$ at the successive minima of $\Lambda_N$ in its span. Their product of lengths is at most $c_n\operatorname{covol}(\Lambda_N)$ by Minkowski's second theorem. For each $i$ multiply the dual basis vector $b_i^*$ by the index of their span as a sublattice. The result belongs to $\Lambda_N^\vee$, and by the cofactor formula its norm is at most
$$
             \frac{\prod_{j\ne i}\|b_j\|}
                         {\operatorname{covol}(\Lambda_N)}
                  \le c_n/\|b_i\|.
$$
Some index with $\|b_i\|\ge L$ has $b_i^*$ nonzero on $T_M$, since all shorter vectors together fail to span it. This gives (3). For $T_M=0$ the span condition and (1) are automatic. Thus (1) is equivalent, with a change of constant, to
$$
         T_M(x)\ \subseteq\
           \operatorname{span}_{\mathbf Q}
           \{\lambda\in\Lambda_N(x):\|\lambda\|\le C e^{\epsilon h}\}.   \tag{4}
$$
The short vectors used in (4) may lie outside $T_M$. Requiring them all to satisfy the stronger relations would change the question.

## Equivalence with the arithmetic realization

Assume first [the representation](DERIVATION-BASE.md) for all height scales. If (4) fails, fix $n,N,\epsilon$ and choose tuples violating it with $M\to\infty$ and $C\to\infty$. Heights tend to infinity since bounded-height rational tuples form a finite set and all their individual defining linear equations eventually occur. Use $H=h$ and take any nonprincipal ultrafilter.

At the limit tuple the rational polynomial relation ideal is finitely generated. Choose an integer $B\ge N$ including a set of generators after clearing denominators. For each fixed degree and coefficient bound, the list is finite, so the relations through that bound stabilize on an ultrafilter set. The log derivatives of the limiting tuple span $T_B$ over the extension field. Indeed the relation rows generate the kernel of the map from the coordinate differential space to $\Omega^1_{\mathbf Q(x)/\mathbf Q}$ by the presentation of differentials and passage to the fraction field. Since every $x_i$ is nonzero, multiplication by $x_i$ just changes the frame. Injectivity of (3) in [the definition](DERIVATION-BASE.md#the-field-algebra-and-arithmetic-rules) makes a full minor of the realized derivatives nonzero. A finite list of these column vectors thus spans $T_B$ and satisfies the residue requirements with subexponential norms, simultaneously at some outer index. At almost every inner index they lie in $\Lambda_N$, span $T_B$ and hence span a space containing $T_M$ since $M\ge B$ eventually. This is a contradiction.

Conversely assume (4) for all $n,N,\epsilon$. Take a finite realization problem over $F$ as in [the finite-tests proof](DERIVATION-BASE.md#proof-of-realization-on-finite-tests). Include every nonzero argument and field generator in one tuple $x$. Choose $N$ large enough for generators of the rational relation ideal. At every fixed $M\ge N$ the spaces $T_N(x_i)$ and $T_M(x_i)$ then agree along the ultrafilter. Indeed the larger list of bounded polynomials is finite, and each relation at the limit is a polynomial combination of the chosen generators, with its differential a linear combination of their differentials on their common zero locus.

Apply (4) with $\epsilon=1/k$ successively. For each fixed $k$ the corresponding $M$ is fixed, and $h(x_i)=O(H_i)$. The log of the last successive minimum of $\Lambda_N$ is therefore at most $o(H_i)$ in the upper-bound sense. More explicitly its positive part divided by $H_i$ has limit at most $C'/k$ for every $k$, hence zero. Choose independent vectors at the successive minima. Their common-residue condition bounds their coordinate heights as in (4) of the definition, so they lie in $F$. They give a basis of derivations of the generated field with values in $F$ by the presentation of differentials. The [bounded grid and finite-list construction](DERIVATION-BASE.md#one-map-from-all-finite-tests) now gives the full injective representation. Constant tuples require no nonzero directions.

## Exactly abc in one special case

Let $x=(a/c,b/c)$ with $a+b=c$, primitive signed nonzero integers. On the line $x_1+x_2=1$, for each **fixed** $M$ all but finitely many rational inputs have
$$
                  C_1=C_M=\mathbf Q(a,b).
$$
Indeed a bounded polynomial not vanishing on the whole line cuts out finitely many points there. A polynomial vanishing on the line has gradient normal to it. At a prime dividing $a,b,c$ respectively, $D(x)$ requires $p$ to divide $z_1,z_2,z_1+z_2$ respectively if $p$ does not divide the corresponding multiplicity. Since the three integers are pairwise coprime this says exactly
$$
                   R_\theta\mid b z_1-a z_2,\qquad
        R_\theta=\prod_{p\mid abc,\ p\nmid v_p(abc)}p .
$$
Every multiple occurs by Bézout. Therefore the shortest positive distance is exactly
$$
                            R_\theta/\sqrt{a^2+b^2}.                     \tag{5}
$$
The [elementary comparison](../deformation/EULER-LENGTH.md#independent-size-check) shows that replacing $R_\theta$ by the radical costs $o(h)$ in the logarithm. Since $h=\log\max(|a|,|b|,|c|)$, (1) on this family is equivalent to qualitative rational abc. The full assertion ranges over every polynomial relation system. A proof only on this line cannot be substituted for that assertion.

[Rational lattice tests](../../scripts/check_finite_criterion.py) · [One tensor for all the equations](PENCIL-TENSOR.md) · [Necessary complexity of the extra equations](HIDDEN-EQUATIONS.md)
