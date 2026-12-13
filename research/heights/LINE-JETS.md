# Vanishing profiles on the first Witt jet of a line

[Two-sample inequality](PROFILE-INEQUALITY.md) · [Integral probes](LINE-PROBES.md) · [The elliptic version](CUBIC-WRONSKIAN.md)

**Project derivation for review.** The analogue of the cubic displacement on the projective line is a determinant of weight $2p$. Its coefficients give a simultaneous dimension count with different vanishing requirements at different marked points. The use of a small horizontal derivative at a target is related to [OpenAI, *The abc conjecture*, §3](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/build/main.tex#L960-L1434). That argument uses much longer Witt vectors for its general theorem. The calculation here is restricted to two slots.

## Global sections

Let $p$ be a large odd prime. Write $U=(x,v)$, $V=(y,w)$ over $\mathbf F_p$, of weights $1,p$ in each Witt vector. On the open set where $x$ or $y$ is a unit, take the pair modulo simultaneous multiplication by a Witt unit. The base is $\mathbf P^1$. On $y\ne0$ the normalized pair has first coordinate
$$
         U/V=(t,z),\qquad t=x/y,\qquad
         z=\frac{D}{y^{2p}},\quad D=y^p v-x^p w .
$$
On $x\ne0$ the coordinates are $1/t,-z/t^{2p}$. These formulas follow directly from the multiplication law in length two. Thus the fibre coordinate changes linearly and the underlying surface is the total space of the Frobenius pullback of the tangent line.

Choose $0<\sigma<1/100$, $\mu=2+24\sigma$, and an integer $M\ge1000/\sigma$. Put $d=\lfloor\mu pM\rfloor$. The pullback of $\mathcal O(d)$ has the following sections polynomial in the fibres of degree at most $M$,
$$
               F=\sum_{j=0}^M f_j(x,y)D^j,\qquad
                        f_j\text{ homogeneous of degree }d-2pj.
$$
They are independent by using the first chart, and every such section has this form by the transition at infinity. Their dimension is
$$
                  (M+1)(d+1-pM)\ge(\mu-1)pM(M+1).                     \tag{1}
$$

In any new coordinates $(U_i,V_i)$ given by an invertible $2$ by $2$ Witt matrix, the same display holds with transformed coefficients. Indeed the new first slots are an invertible linear change, the second slots transform by the entrywise $p$th power of that matrix on base slots plus homogeneous polynomials of degree $p$ in $x,y$, and $D_i$ is the old determinant times a nonzero scalar plus a form of degree $2p$. This description also proves invariance of the degree cutoff without using a preferred lift of the matrix.

## Different requirements at each point

Take $b$ fixed coordinate systems. Let $a_i:[0,1]\to[0,1]$ be decreasing in the weak sense with
$\sum_i\int a_i=1+20\sigma$ and $\sum_i a_i(0)\le b$. Enlarge $M$ if necessary so $M\ge1000b/\sigma$. In the $i$th system require the $j$th coefficient to be divisible by
$$
                     x_i^{\lceil pM a_i(j/M)\rceil}.
$$
The number of conditions is at most
$$
           pM\big(M(1+20\sigma)+b\big)+b(M+1).
$$
This uses the upper Riemann sum bound for decreasing functions and remains valid when an entire coefficient must vanish. It is less than (1). Thus there is a nonzero section over $\mathbf F_p$ meeting every condition, regardless of any dependencies between them.

Put $\lambda_i(u)=\min_{0\le t\le1}(a_i(t)+tu)$ for the continuous profiles used in [the application](PROFILE-INEQUALITY.md#why-a-maximum-of-two-samples). Use infima for other profiles. In the coordinates $U_i,V_i$ each monomial has weight in the $U_i$ slots at least $pM\lambda_i(1)$, since each occurrence of $D_i$ uses weight $p$ there. Under $U_i=G^e Z$ in the Witt ring each monomial acquires the base factor $G_0$ to exponent at least
$$
                     e pM\lambda_i(1-1/e).
$$
In fact the base slot contributes $e$ per power and the second slot contributes at least $(e-1)p$ by the product formula. The term of $D_i$ containing $x_i^p$ contributes at least that much too.

The following version accounts for both extraction and residual increments. Replace $U_i$ by
$$
             G^e Z+\Delta + c(s,0)
$$
with a Witt constant $c$ and $s$ of weight one. Allow $V_i$ to be translated by $c'(s,0)$ too. The coefficient of any monomial of joint weight $h$ in $\Delta,s$ has $G_0$-order at least
$$
                    e\big(pM\lambda_i(1-1/e)-h\big).                   \tag{2}
$$
A base power loses at most $e$ per increment weight. A second slot in the sum consists of the original second slot, the second slot of the increment, and the terms of the degree-$p$ carry. The mixed term using increment weight $k$ has $p-k$ original base powers, hence order $e(p-k)\ge(e-1)p-ek$. The increment's own second slot has weight $p$. This proves (2) by multiplication. The same bookkeeping for $U_i$-degree before the substitution $G^e Z$ gives a loss at most $h$ in that degree. Every slot expression is weighted homogeneous when the increments are included.

## A bounded exceptional set of targets

Use the chart $V=(1,0)$ and write $f(t,z)$ for the chosen section there. Let $m\le M$ be its fibre degree and consider
$$
                   L=\partial_t-t^{p-1}\partial_z .
$$
Form the determinant of the coefficients in $1,z,\ldots,z^m$ of the rows $f,Lf,\ldots,L^m f$. It is nonzero for $p>M$. Indeed $L^p$ is a derivation killing $t$ and taking $z$ to $-(p-1)!=1$. If a first dependence occurred, the preceding row span over $\mathbf F_p(t)$ would be stable under $L$ and hence under $\partial_z$. It contains $f$, whose first $m+1$ successive ordinary $z$ derivatives including itself are independent. This is impossible.

The determinant has ordinary $t$-degree at most $(m+1)d$. Initially each term $t^a z^j$ has $a+2pj\le d$. In a derivative row this bound still holds, since differentiating in $z$ and multiplying by $t^{p-1}$ decreases that weight. The coarse bound suffices.

Take a target with $y\ne0$ and vary the original $U$ by Witt addition of $(s,0)$, keeping $V$ fixed. In the chart this adds $(s/y,0)$ modulo $s^p$ to $U/V$, since the remaining second slot after division is a multiple of $s^p$. The form $dz+t^{p-1}dt$ is additive under Witt addition. Thus the arc satisfies
$$
            \frac{d}{ds}f(t(s),z(s))=y^{-1}(Lf)(t(s),z(s))+O(s^{p-1}).
$$
The same holds for each derivative row. If every coefficient through $h_*=\lfloor p/2\rfloor$ vanishes, the row evaluations have orders at least $h_*+1-j$ for row $j$. Along the arc replace the constant column of the determinant by the column of evaluations by adding the other columns times $z(s)^k$. The determinant is unchanged, and $t(s)-t(0)$ has order one. Hence the base zero has order at least $h_*+1-m$. For $p>10M$ and $\mu<3$, at most $12 M(M+1)$ distinct base ratios can fail. This argument treats the coordinates as polynomials, even for rational targets over the finite field.

## Making the representative depend on the target

For any surviving target choose $0\le h\le h_*$ with
$$
              F_h(U,V)=[s^h]F(U+(s,0),V)
$$
nonzero there. The normalizing factor $y^d$ is constant on the arc. In each other coordinate system the extraction simply translates both Witt vectors by the corresponding scalar multiples of $(s,0)$. The polynomial has weight $d-h$. Put $T=MN$ for an integer $N\ge1$ and use $F_h^N$. It is nonzero at the target. Its degree is at most $\mu Tp$, and its $U_i$-weight in each monomial is at least
$$
                 Tp\big(\lambda_i(1)-1/(2M)\big).
$$
By (2), on substituting $U_i=G^e Z+\Delta$ the coefficient of any $\Delta$-monomial of weight at most $\rho Tp$ is divisible by $G_0$ to order at least
$$
                 eTp\big(\lambda_i(1-1/e)-1/(2M)-\rho\big).              \tag{3}
$$
Indeed in the product one may use $N$ separate extraction variables. Their total weight is $Nh\le Tp/(2M)$ and the residual increment is shared. This calculation requires only a power of a single section. The [digit argument](LINE-PROBES.md) explains why truncating the residual is legitimate even when the input digits vary independently.

[Small-prime checks of the determinant and simultaneous coefficient conditions](../../scripts/check_line_jets.py)
