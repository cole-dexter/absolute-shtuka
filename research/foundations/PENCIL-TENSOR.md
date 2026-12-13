# One trilinear form for all the bounded equations

[The finite test](FINITE-CRITERION.md) · [A tensor recovering an elliptic mark](ORDERED-TENSOR.md) · [Where adelic comparison is used](../heights/DECODED-COMPARISON.md)

**Unconditional project construction.** There is a single integer trilinear form for each dimension $n$ and complexity bound $N$. It realizes the entire space $C_N(x)$ in [the rational criterion](FINITE-CRITERION.md#the-test) by varying two kernel vectors. We do not need to change $x$, bound the heights of the kernel vectors, approximate their entries by integers, or add any primes to the test. This gives a precise link between a tensor, the logarithmic cotangent space and an arithmetic question about integer vectors.

## A tensor with three roles

Use $X_0,\ldots,X_n$ at the first site. For the other sites take row and column vectors $b,c$. We will construct a matrix $M(X)$ homogeneous linear in the $X_i$ with entries in
$$
                   \{0,\ \pm X_0,\ \ldots,\ \pm X_n\}.
$$
Write $M_i$ for the coefficient matrices. At a point $X=(1,x)$ define
$$
 \begin{split}
        T(X,b,c)&=b^\mathsf{t}M(X)c,\\
        \mathcal G_T(x)
          &=\{\, (x_i b^\mathsf{t} M_i c)_{1\le i\le n}:
                      b^\mathsf{t} M(1,x)=0,\quad M(1,x)c=0 \,\}.
 \end{split}                                                          \tag{1}
$$
Use rational kernel vectors, permitting zeros. Thus the derivatives in the second and third arguments vanish. The remaining logarithmic derivative in the first argument is the output. The missing zeroth coordinate would be minus the sum of the others by homogeneity. Keep the coordinate frame at the first site, which also specifies what its valuations mean.

**Result.** For the form $T_{n,N}$ constructed below,
$$
                        \boxed{\mathcal G_{T_{n,N}}(x)=C_N(x).}          \tag{2}
$$
The left side is an image, with no operation of taking a linear span. Even one fixed right kernel vector depending only on $x$ suffices for all the outputs. In particular simultaneous cancellation among different equations is included. The construction works over any field with the corresponding polynomial list.

## One square block for an equation

For a nonzero integer polynomial $f$ in the finite list, write it as a sum of signed monomials with repetitions. Use a column variable $y_0$ and, for each summand $\sigma X_{i_1}\cdots X_{i_l}$, introduce fresh variables along a path. Start from $y_0$. Each step from $u$ to $v$ with label $i$ gives the row
$$
                              X_0 y_v-X_i y_u .
$$
For a constant summand use a path of length one with label zero. Thus each summand ends at its own variable. Add one final row
$$
                          X_0\sum_{\rm paths}\sigma y_{\rm end}.
$$
This is the block $M_f(X)$. There are as many rows as variables and each entry has the promised form. Equations shared between different monomials can be reused, as long as a fresh terminal copy is supplied when needed. The uncompressed construction suffices here.

At $X_0=1$ the path rows have a unit triangular minor obtained by deleting the $y_0$ column. Prescribing $y_0=1$ gives the column $c_f(x)$ of values of successive products. Then
$$
                   M_f(1,x)c_f(x)=(0,\ldots,0,f(x))^\mathsf{t}.
                                                                    \tag{3}
$$
This is a polynomial identity. Thus the block is invertible for $f(x)\ne0$ and has corank **exactly one** for $f(x)=0$, even at a singular point of the hypersurface. At a zero, take the unique left kernel vector $b_f(x)$ with last entry one, using the same triangular minor. Differentiate (3) and pair with $b_f(x)$ **after** taking the derivative. The term containing the derivative of $c_f$ vanishes. Hence
$$
                     b_f(x)^\mathsf{t} M_{f,i}c_f(x)=f_{X_i}(x).         \tag{4}
$$
This proof also explains why using just a determinant with the desired zero set can fail. A larger corank could make its first derivative identically zero at the point.

Take the direct sum of the blocks over the list of all nonzero polynomials of degree and coefficient bound $N$, sharing the **same** first site. Inactive blocks have zero kernels. In active blocks use $c_f(x)$ in a single column and arbitrary multiples of $b_f(x)$ in the row. Formula (4) gives every linear combination of the required rows. Conversely the two kernels are direct sums of the one-dimensional active kernels, and there are no cross terms between blocks. This proves (2). The size is large. For one concrete system one may use only its chosen equations, and then the identity concerns their row span.

## A direct test on an arbitrary pencil

The same criterion can be stated without quantifying over the universal block construction. For **every fixed rational trilinear form** $T$ with a distinguished first coordinate, and every $\epsilon>0$, ask for $L,\kappa>0$ such that
$$
 \begin{split}
    z\in\mathbf Z^n,\quad p\mid v_p(\textstyle\prod_i x_i^{z_i})
                         \text{ for every }p,\quad
    \operatorname{dist}(z,\mathcal G_T(x))<\kappa e^{-\epsilon h(x)}
       \quad\Longrightarrow\quad z\in\mathcal G_{T_{n,L}}(x).
 \end{split}                                                          \tag{5}
$$
Take $L$ an integer, $h(x)=\max_i h(x_i)$ and distance as an infimum. For rational subspaces this equals distance to the real span. The condition includes the possible choice of a different kernel pair at each input. There is no integrality condition on that pair.

This family is equivalent to (1) of [the finite test](FINITE-CRITERION.md#the-test). The reverse direction follows by testing $T_{n,N}$. In the forward direction, for any fixed pencil there is $N_T$ with
$$
                           \mathcal G_T(x)\subset C_{N_T}(x)
$$
for every $x$. Indeed put $r=\operatorname{rank} M(1,x)$ and choose an invertible $r$ by $r$ minor. Complete it by one extra row and column. The determinant of the enlarged minor vanishes. Its differential at the point, divided by the nonzero chosen minor up to sign, is $b^\mathsf{t}(dM)c$ for the left and right kernel vectors with the corresponding extra coordinates one and all other extra coordinates zero. This is Schur complementation, since the remaining scalar entry after elimination is zero. These vectors give bases, so bilinearity suffices. At rank zero take the one-by-one minors. At full row or column rank the output is zero. The finitely many minors have bounded degrees and integer coefficients after clearing fixed denominators. Multiplying the partials by $x_i$ proves the inclusion. Now apply the finite test and (2).

Thus (5), the finite logarithmic criterion and the existence of the [arithmetic representation](DERIVATION-BASE.md) stand or fall together. By the [height implication](../heights/DIFFERENTIAL-HEIGHT.md), proving (5) intrinsically for this small class of tensors would already suffice for a qualitative truncated height bound for bounded-degree points.

## What kind of tensor comparison this gives

There are two different roles for tensors in our work. Here the tensor is a presentation of the equations. Two kernel arguments give all their differential constraints. In [the adelic argument](../heights/DECODED-COMPARISON.md) the tensors carry many simultaneous matrix tests at sites in a spectral plane. We have a conditional route from the latter comparison to (5) through heights. We do **not** have an argument that the local adelic value of the single presentation tensor bounds the distance in (5).

The scaling by $x_i$ and the prime tolerances belong to the arithmetic problem. Even rescaling one of $X_1,\ldots,X_n$ can change the tuple of valuations. Forgetting the distinguished torus and keeping only an abstract tensor up to arbitrary changes at all sites would lose the formulation of the test.

[Exact kernel and gradient tests](../../scripts/check_pencil_tensor.py) · [Why the extra equations matter](HIDDEN-EQUATIONS.md)
