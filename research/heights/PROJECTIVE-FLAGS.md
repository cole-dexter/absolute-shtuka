# Simultaneous power conditions on the projective Witt jet

[Height consequence](EXPONENT-FLAGS.md) · [Jet extraction](FLAG-PROBES.md) · [The first jet](LINE-JETS.md)

**Project calculation.** We use the energy of [OpenAI, *The abc conjecture*, §§2–3](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/build/main.tex#L845-L1192). Working on the projective bundle of functions of bounded energy leaves one positive-slot distribution to count. The exact dimension cost of each substitution is a tail of this distribution. We require no concentration theorem for the two directional degrees and no assertion of simultaneous diagonalizability.

## Two filtrations on the same polynomials

Fix the number of marks $b\ge3$, length $s=m+1\ge2$ and an integer $M$. Put $P=p^m$ and $D=MP$ for a sufficiently large auxiliary prime $p$. Work over $\mathbf F_p$ with the length-$s$ Witt group. Slot $j$ has ordinary **weight** $p^j$ and **energy** $jp^j$, both additive on monomials. In a ring polynomial of usual degree at most $k$ in Witt inputs, the slot of index $j$ has weight at most $kp^j$ and energy at most $jp^j$. These bounds apply after specializing coefficients. They also bound substitutions of a polynomial of weight $d$ and energy $l$ by $kd$ and $l$ respectively.

For clarity, addition is homogeneous in weight and uses slots through $j$, and multiplication is bihomogeneous in the inputs. For the extra energy bound write a vector as the sum of pure terms $V^i[X_i]$, with $V$ Verschiebung and brackets denoting a Teichmüller lift. In characteristic $p$,
$$
               V^i[u]V^j[v]=V^{i+j}[u^{p^j}v^{p^i}].
$$
This follows from the Witt ghost formula over the integer polynomial ring, since the ghost entries agree modulo $p^{h+1}$ at index $h$, implying agreement of the slots modulo $p$ by induction. The displayed product respects energy, including the zero case when $i+j\ge s$. Distributivity and the sum rule give the assertion. The ideal of vectors with base zero has $s$th power zero.

Use a Witt coordinate $t=(t_0,\ldots,t_m)$ and, on $t_0\ne0$, write
$$
                 t=[t_0]N,\qquad
          N=(1,n_1,\ldots,n_m),\qquad n_j=t_j/t_0^{p^j}.
$$
Let $\mathcal A$ have basis the monomials $n^\alpha$ with
$$
 E_\alpha=\sum j p^j\alpha_j\le D,\qquad
 w_\alpha=\sum p^j\alpha_j,\qquad r=\dim\mathcal A.
$$
Every power $N\mapsto N^h$, positive or negative, preserves the energy cutoff. For inverse use the finite geometric series for $N^{-1}$ in $N-1$. For $p\nmid h$ it acts invertibly on $\mathcal A$. An inverse exponent modulo $p^s$ works since the group $1+I$, for $I$ the ideal of base zero, is killed by $p^s$ in multiplicative notation. Indeed $(1+I^j)^p\subset 1+I^{j+1}$ since $p\in I$.

The span of monomials with $w_\alpha\le u$ is a second filtration. It is **not** generally preserved by the power actions. We use its pullbacks, one flag for each exponent. A simultaneous logarithm of the units would simplify the power actions but spoil the pole count. For example at length three and $p>3$, writing $N=1+Vn$, one has
$$
         \log N=V(n-p n^2/2).
$$
Here the two components of $n$ are $n_1,n_2$. The last component inside the parentheses is $n_2-n_1^{2p}/2$. The second term has pole $2p^2$ in the original base coordinate, twice the pole of $n_2$. We retain the original weights.

## The vector space over the base line

For a projective Witt pair $U,V$ with unimodular bases use $t=U/V$ on $V_0\ne0$. The other chart is $1/t$ on $U_0\ne0$. Fibre polynomials in the $t_j$ for $j\ge1$ of energy $\le D$ form a rank-$r$ vector bundle $\mathcal A_D$ on the ordinary base $\mathbf P^1$. Indeed on the overlap the transition is $t_0\mapsto1/t_0$, $N\mapsto N^{-1}$. The normalizations only use units on the overlap. Any change of projective coordinates over the Witt base ring has this same regularity and energy bound. For an inverse with nonconstant unit base factor off its Teichmüller base first, then use the geometric series. Coefficients in the base have zero energy. Thus at each marked point we may work in a coordinate $t=U_i/V_i$ where the mark is $t_0=0$.

There is a global frame over the punctured base using $n^\alpha$. At zero regular coefficients in this frame are multiples of $t_0^{w_\alpha}$. At infinity the exponents are the same in the inverse frame given by the constant invertible matrix of $N\mapsto N^{-1}$ on $\mathcal A$. Consequently
$$
           \deg\mathcal A_D=-2\sum_\alpha w_\alpha.
$$
Equivalently, the determinant transition is the nonzero constant determinant of the inverse action times $t_0^{-2\sum w_\alpha}$. For the twist by $\mathcal O(d)$ the space of sections therefore has dimension at least
$$
                         (d+1)r-2\sum_\alpha w_\alpha.                   \tag{1}
$$
This is Riemann–Roch on the line. One can also start with all $r$ coefficients of degree $\le d$ in the punctured frame. Impose the low coefficient constraints at zero and the high ones in the inverse frame at infinity. Each list has size at most $\sum_\alpha w_\alpha$. This gives (1) directly.

A section in the original chart gives $F(U,V)=V_0^d f(U/V)$. It is polynomial on $V_0\ne0$, and also on $U_0\ne0$ by the transition. Hence it is an ordinary slot polynomial, since the two denominators are coprime. It is homogeneous of total weight $d$ by simultaneous Teichmüller scaling. Its global energy is at most $D$. To see this directly use the finite inverse formula for $V$ in the first chart with $V_0$ inverted. The denominator has zero energy, so clearing and cancelling it cannot create positive-slot terms of larger energy. These assertions hold in every system.

## Counting the requirements in one direction

At a mark expand $f(t)$ in the frame $n^\alpha$ as $\sum_{u\ge0} t_0^u f_u(N)$. Local regularity already implies that $f_u$ is spanned by the $n^\alpha$ of $w_\alpha\le u$. First require that all $u<D$ vanish. This uses at most
$$
                           \sum_\alpha(D-w_\alpha)
$$
conditions and ensures every monomial of $F$ has $U_i$-weight at least $D$. Indeed replacing $U_i$ by $[z]U_i$ scales $t_0$ by $z$ and preserves $N$ when $z$ is a unit. Testing in a polynomial variable $z$ and clearing base denominators proves the assertion.

Now fix an exponent $1\le e\le E<p$ and a number $t_{ie}\in[0,1]$. For $u\ge D$ require the coefficient of $n^\alpha$ in $f_u(N^e)$ to vanish when
$$
                   eu-w_\alpha < eD-Dt_{ie}.
$$
The number of **additional** conditions is at most
$$
        \sum_\alpha \left\lceil (w_\alpha-Dt_{ie})_+/e\right\rceil.        \tag{2}
$$
This counts the admissible integers $u-D\ge0$ strictly below $(w_\alpha-Dt_{ie})/e$. Only finitely many $u$ occur. We add (2) over all exponents, regardless of dependencies or incompatible flags.

The result ensures $G_0$-order at least $eD-Dt_{ie}$ after substituting $U_i=G^e Z$ for independent Witt variables $G,Z$. To see this, first put $V_i=Z=1$. Each coefficient of $G_0^{eu}$ in the normalized frame becomes a polynomial in the raw positive slots times the powers $G_0^{-w_\alpha}$. Exactly the prohibited terms have been removed. For general $Z,V_i$ take an $e$th root of $Z/V_i$ over an algebraic closure wherever both are units. The base root lifts through the nilpotent ideal since $p\nmid e$. Absorb this unit into $G$, multiplying its base by a nonzero scalar. Polynomiality and density give the assertion with no unit restriction. Equivalently one can check that multiplication of $N$ by a fixed unit of base one does not increase its positive weight. No finite-field point count is used for these identities.

## Limit of the count

Under the uniform law on the $r$ monomials the normalized weights $w_\alpha/D$ approximate the law of $W$ in [the height test](EXPONENT-FLAGS.md#statement-at-a-fixed-witt-length). Indeed $U_j=jp^j\alpha_j/D$ gives the rectangular grid in the simplex with mesh at most $m/M$. The product cells based at the grid points cover the simplex and are contained in the simplex enlarged by the factor $1+\sum_{j=1}^m j/M$. Their equal volumes and the Lipschitz bound give convergence for the mean and each tail $(W-t)_+$ as $M\to\infty$, uniformly in $p$. In particular one can choose $M$ before $p$.

Use the parameters $I,\Delta,\mu$ of [the proof of (1)](EXPONENT-FLAGS.md#why-1-follows) and $d=\lfloor b\mu D\rfloor$. Subtracting the $b$ lists of conditions from (1), dividing by $rD$, gives a lower bound
$$
         b\mu-2a-b(1-a)-I-o(1)
                     =\Delta/3-o(1).
$$
The possible ceiling loss is at most $bE/D$. Thus for fixed alphabet and all sufficiently large $M$ there is a nonzero section over $\mathbf F_p$ for every sufficiently large $p$. This calculation uses only ordinary linear equations. At this point the section may still vanish at the intended targets. [Extraction and integral comparison](FLAG-PROBES.md) take care of that.

[Checks using actual length-three powers and a simultaneous system](../../scripts/check_projective_flags.py)
