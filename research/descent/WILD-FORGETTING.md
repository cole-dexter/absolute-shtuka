# The linear category can forget the wild field

[Splitting and morphisms](../foundations/STRATIFICATIONS.md) · [Horizontal component](ROOT-OVERLAP.md) · [Recovering the ring with a fibre functor](../foundations/TENSOR-RECOVERY.md)

**Project rigidity and failure test.** Retain the additive symmetric tensor categories of local stratifications and their scalar extension functors. At the level of a specified diagram of fields these categories and functors can be computed using only the maximal tame integers, their embeddings and the absolute ramification indices. In particular they are insensitive to wild breaks beyond that input. This is a statement about diagrams on a given indexing category. That indexing category itself might encode substantial field information.

## An explicit presentation

Use $e=tw$, $Y$, $A$, $W$, $\pi$, $u$, $\varpi=\pi^w u$ as in [the root overlap](ROOT-OVERLAP.md#the-overlap-at-one-field), so $p=c\varpi^t$ for a Teichmüller unit $c$ and $u\equiv1\bmod\pi$. Label lines by $\alpha\in\mathbf Z_p$ and use finite lists of lines as objects. For a map from $\alpha$ to $\beta$ let $d=\alpha-\beta$ and let $k(d)$ be the least nonnegative residue of $d$ modulo $w$. Use coefficients in the following submodule of $A$:
$$
    B_d=pA+
       \begin{cases}
           W\varpi^{(d-k(d))/w}& d\in\{0,\ldots,e-1\},\\
           0&\text{otherwise}.
       \end{cases}
$$
An actual morphism with this coefficient $b$ is multiplication by $r_d b$ where
$$
                         r_d=\pi^{k(d)}u^{(k(d)-d)/w}.
$$
This is precisely [the Hom formula](../foundations/STRATIFICATIONS.md#every-matrix-entry). For differences $d,d'$ the product of the two actual scalars is the actual scalar with coefficient
$$
                  b b'\varpi^{\lfloor(k(d)+k(d'))/w\rfloor}.             \tag{1}
$$
This follows by adding the exponents of $\pi$ and of $u$. Use (1) for composition and tensor product, with ordinary sum over the intermediate index for matrices. The unit, associativity and permutation maps have the evident identity entries. The local splitting theorem makes this presentation a tensor equivalence. Its coefficients and rules use only $A$, a tame uniformizer as above and $w$. We can start with any tame uniformizer having $t$th power $p$ times a Teichmüller unit. The residue of $\varpi/\pi^w$ for an arbitrary uniformizer $\pi$ has a unique $w$th root in $k^\times$, so rescaling $\pi$ by its Teichmüller lift gives the required $u$.

## Even the functor between two levels has a tame formula

In an embedding $R\to S$ let $a=e_S/e_R$ and $b=t_S/t_R$. Then $a w_R=b w_S$. Write $\pi_R=\pi_S^a c_0 v$ where $c_0$ is a Teichmüller unit and $v$ has residue one. We have
$$
            \varpi_R=c_0^{w_R}\varpi_S^b,\qquad
            u_R=u_S^b v^{-w_R}.                                        \tag{2}
$$
Indeed $\varpi_R/\varpi_S^b$ has $t_R$th power a Teichmüller unit and is thus one itself, and reduction gives its residue. Consequently $c_0$ is read from the **tame embedding alone**, by the unique $w_R$th root on residues.

Send $\alpha$ to $a\alpha$. If the difference is $d$ and $k=k_R(d)$, then $k'=k_S(a d)$ is the remainder of $a k$ modulo $w_S$. The coefficient rule for a map with coefficient $h$ is
$$
                 h\longmapsto h\ c_0^k\varpi_S^{(a k-k')/w_S}.           \tag{3}
$$
Indeed the isomorphism from the pulled-back line to the standard line of weight $a\alpha$ is given by $v^\alpha$. Thus the transported scalar is $v^{-d}r_{R,d}h$. Substitute (2) to get (3) times $r_{S,a d}$. In a composite the principal units multiply with the ramification power from substituting the intermediate uniformizer. Their powers $v^\alpha$ therefore give compatible comparison isomorphisms. This proves the assertion for diagrams up to these tensor isomorphisms, including automorphisms.

## A pair at two

Compare
$$
                     K_1=\mathbf Q_2(\sqrt2),\qquad
                     K_2=\mathbf Q_2(i).
$$
The Eisenstein generators $\sqrt2$ and $i-1$ have minimal polynomials $X^2-2$ and $X^2+2X+2$. Their derivatives at the generators have orders three and two respectively. Nevertheless both fields have $A=W=\mathbf Z_2$ and $w=e=2$. The categories and even the functors from $\mathbf Q_2$ have identical descriptions above. Their [first logarithmic differential modules](../deformation/EULER-LENGTH.md#the-arithmetic-target) have different lengths, four and three. A recovery theorem for those lengths cannot use this unframed tensor diagram alone.

For a more local failure, two units $x$ and $1$ always give isomorphic lines. The transport matrix of $x$ in its specified frame is $t'(x)/s(x)$ and can have nonzero first derivative. Removing the frame can therefore erase part of the Euler reading as well as the field. This motivates retaining the [integral fibre functor](../foundations/TENSOR-RECOVERY.md), or using [the tower of ordinary maps](../foundations/TAME-RECONSTRUCTION.md) directly.
