# Transport for two Witt slots with explicit losses

[Distribution calculation](WITT-RECTANGLES.md) · [Putting the estimates together](TWO-SLOT-BOUND.md) · [The decoded equations](DECODED-COMPARISON.md)

**Source and scope.** This is a specialization and reworking of the packet, coefficient extraction and interpolation arguments of [OpenAI, *The abc conjecture*, §§6–7](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/build/main.tex#L2312-L3089). We use the integer Heisenberg group, four polynomial coordinates, ten elementary moves and a larger step between scales. We derive the estimates used below without invoking the manuscript's transport or assembly proposition. This is **not** an independent discovery of the method.

## Result

Fix $0<a<1/2$. Use $p$ an odd prime and $q\ge4$ an integer. A packet will be a $b$-dimensional space of jet coefficient functionals in a space $V$ of dimension at most $(7/a)^4 b$. Its centre is labelled by an integer triple. For a list of centres we take the direct sum of the packets in separate copies of $V$. Transport acts by a rational matrix on the list index alone. We measure loss by the fraction of this direct sum that fails to arrive in the prescribed packets, in the sense of (2) below.

For $L$ positive the box $\mathcal X_L$ consists of integer triples $(x,y,z)$ satisfying
$$
           |x|,|y|\le e^L,\qquad |z|\le e^{2L}.
$$
Give the box uniform mass. Start at $L_*$ sufficiently large depending only on $a$, and end at $L^+=(5/4)^j L_*$ for any integer $j\ge0$. For all sufficiently large $q$ depending on the path, there is a rational invertible transport $R$ between lists realizing the two uniform laws, whose common length is polynomially bounded in $q$ for the fixed path. We prove
$$
 \boxed{\quad
    \operatorname{loss}(R)\le e^{-L_*/5},\qquad
    h_{\rm row}(R),h_{\rm row}(R^{-1})\le C q e^{L_*/4} L^+ .
 \quad}                                                               \tag{1}
$$
Here $C$ is an absolute constant. The height is the sum of positive log maximum entry norms at finite places and the positive log maximum absolute row sum at infinity. The rational matrices are chosen **before** $p$. The loss bound holds at all sufficiently large $p$ after that choice. No quantitative bound for these primes is required.

## Four coordinates

For a ring $S$ put
$$
       (x,y,z)(u,v,w)=(x+u,y+v,z+w+xv).
$$
Write $X(u)=(u,0,0)$, $Y(v)=(0,v,0)$ and $Z(w)=(0,0,w)$. We use this law over the integers and over length-two Witt rings of $\mathbf F_p$-algebras, sending integers by the ring map. Write $[u]=(u,0)$ for a Teichmüller representative and $I$ for the ideal of Witt vectors with base zero. Since $I^2=0$, $H=I\times I\times0$ is a subgroup. The representative of the right coset of $g=(x,y,z)$ is
$$
 N(g)=\big([x_0],[y_0],z-[x_0](y-[y_0])\big).
$$
Indeed multiply this representative on the right by $(x-[x_0],y-[y_0],0)$. Normal representatives make up a four-dimensional affine space $\mathcal L$. Write $g\cdot L=N(gL)$ for the left action. Central translations just add their Witt parameter to the last entry.

The two degrees used on the four coordinates $(x_0,y_0,z_0,z_1)$ are

| | $x_0$ | $y_0$ | $z_0$ | $z_1$ |
|---|---:|---:|---:|---:|
| Polynomial degree for the ambient space | 1 | 1 | 2 | $2p$ |
| Weight for a jet at a centre | 1 | 1 | 1 | $p$ |

On a full group element the first two omitted slots $x_1,y_1$ have weight $p$ in both rows. Group multiplication and $N$ are homogeneous in the first row when all arguments vary. This follows from homogeneity of Witt addition and bihomogeneity of Witt multiplication. In the second row every monomial appearing in an increment slot of index $i$ has weight **at least** $p^i$ under $N$, inversion or multiplication of increments. Conjugating an increment by fixed $(x,y,z)$ just adds $xv-uy$ to its centre, so preserves the same lower bound. This last statement still holds when the fixed coordinates involve further parameters of nonnegative weight.

Take $V$ dual to the polynomials on $\mathcal L$ of first-row degree at most $6qp$. For a centre $g$ write $\mathcal B_g(u)$ for the span of functionals
$$
              f\longmapsto[\Delta^D]f(g\cdot\Delta)
                         \qquad (|D|_{\rm jet}\le uqp)
$$
with $\Delta\in\mathcal L$ a variable increment. Use $u\le a+1/4$. Using full group increments gives the same span by applying $N$ first and by restriction in the other direction. The span depends only on $N(g)$, since $N(gh\Delta)=N(g(h\Delta h^{-1}))$ for $h\in H$ and conjugation preserves the lower bound in both directions. Left translation permutes these spaces by its action on functionals, invertible since the first degree never increases after specializing the translating element.

Evaluate a functional on the ordinary monomials of jet weight through $uqp$. The resulting map is an isomorphism on $\mathcal B_g(u)$. Indeed substitution by $g$ on monomials has leading term the same monomial with all other terms of **lower first-row degree**, by joint homogeneity and evaluation at the identity. The indicated principal submatrix is unitriangular. This does not require stability of the second-row cutoff under translation. Write $b(u)$ for the number of these tests, $b=b(a)$, $\pi:V\to\mathbf F_p^b$ for the test map and $F_g:\mathbf F_p^b\to V$ for the inverse section at $a$.

Counting lattice points by sandwiching their unit cubes between simplices gives
$$
 \frac{(uqp)^4}{24p}\le b(u)\le \frac{(uqp+p+3)^4}{24p},\qquad
 \frac{\dim V}{b}\le(7/a)^4 .
$$
For the last estimate use the second-row count at $6qp$ as an upper bound and $q\ge4$. In particular $(b(a+\sigma)-b)/b=O_a(\sigma)$ when $0<\sigma\le1/4$ and $q\ge4/\sigma$. The dimensions are polynomial in $p$ for fixed $q$.

## Loss under a change of list

For lists $x,y$ of length $D$, write $\mathbf F_x$ for the block diagonal of the sections and $U_x$ for its image. For any invertible rational $D\times D$ matrix $R$ reducing invertibly put
$$
 \partial_{y,x}(R)=(R\otimes1_V)\mathbf F_x-\mathbf F_y(R\otimes1_b),\quad
 \operatorname{loss}(R)=\frac{\operatorname{rank}\partial_{y,x}(R)}{Db}
             =1-\frac{\dim((R\otimes1_V)U_x\cap U_y)}{Db}.                \tag{2}
$$
The equality holds since the common projection $\pi$ determines the coordinates of any member of the intersection. Each block of $\partial$ lands in $\ker\pi$. Direct expansion gives
$$
       \partial(SR)=(S\otimes1_V)\partial(R)+\partial(S)(R\otimes1_b).
$$
Loss is subadditive on composition, unchanged by inversion or simultaneous left translation of the lists, and averaged on direct sums. The row height is subadditive and invariant under repetition of the whole matrix on diagonal blocks. Permutations have height zero. Matching common entries in two lists gives a permutation with loss at most the total variation distance between the empirical distributions.

## Removing $p$ from interpolation

Fix a representative $g$ and an elementary line $e=X$ or $Y$. The packet of $g e(t)$ for $t\in\mathbf Z$ agrees with that for $g e([\bar t])$ by right $H$-invariance. The representative is held fixed on the line. We show that every vector of the packet at $t\in\mathbf F_p$ is the value at $t$ of a $V$-valued polynomial $w$ of degree $\le6q$ whose Taylor coefficient of order $h$ at $x\in\mathbf F_p$ belongs to
$$
                         \mathcal B_{g e([x])}(a+(h+1)/q)
                       \quad\text{if }(h+1)/q\le1/4 .                  \tag{3}
$$

Start with the same linear combination of the increment extractions at $g e([T])$ as gives the desired value at $t$. This vector polynomial $v(T)$ has degree at most $6qp$. Its coefficient of order $l$ at $x$ belongs to the packet with aperture $a+l/(qp)$ when this is $\le a+1/4$. To see this factor
$$
                  e([x+u])=e([x])e([u])h_u,\qquad h_u\in H .
$$
By right invariance the remaining increment may be taken as $e([u])h_u\Delta h_u^{-1}$. Conjugation has the jet lower bound in the increments alone, even though entries of $h_u$ can involve low powers of $u$. With $u$ of weight one, multiplying by $e([u])$ and taking $N$ preserves the bound in the joint variables. Thus extracting $u^l\Delta^D$ uses only weights through $l+|D|_{\rm jet}$.

Put $A(T)=(T-t)^{p-1}v(T)$ and take
$$
                   w(S)=\sum_{j\ge0}[T^{pj+p-1}]A(T)\, S^j .
$$
Expansion by exponents modulo $p$ gives $[u^h]w(x+u)=[u^{ph+p-1}]A(x+u)$, since $(x+u)^p=x+u^p$. At $x=t,h=0$ this gives the desired vector. The other coefficients use only orders $ph$ through $ph+p-1$ of $v$, proving (3).

## Moving a line of integer nodes

Choose $0<\sigma\le1/4$ and $q\ge4/\sigma$. Set
$$
             \nu=\lfloor\sigma q\rfloor,\qquad
             m=\lceil 6q/(\sigma\nu)\rceil \le 13/\sigma^2 .
$$
Use nodes $0,\ldots,m-1$, each repeated $\nu$ times. The entries in those copies represent Taylor coefficients of orders $0,\ldots,\nu-1$. Hermite evaluation identifies these lists with polynomials of degree $<m\nu$ over $\mathbf Q$. Changing to the nodes shifted by the same integer $t$ gives an invertible rational matrix $R_t$ with inverse $R_{-t}$ under these identifications. Reduction works for all sufficiently large $p$.

On the elementary line $g e(j)$ the matrix $R_t$ transports the packets to those at $g e(t+j)$ with loss $O_a(\sigma)$. To prove this, enlarge each packet by $\sigma$ temporarily. At each of the first $m'=m-\lceil6q/\nu\rceil$ nodes take a basis of the original packet and extend every vector by (3). Multiply each extension by each of the $\nu$ scalar cardinal polynomials of degree $<m'\nu$ prescribing one Taylor coefficient at that node and zeros at the other selected coefficients. The products have degree $<m\nu$, so $R_t$ carries their samples exactly. Every Taylor coefficient through order $\nu-1$ at both ends lies in an enlarged packet. On the first $m'$ nodes the columns of samples are triangular by order with the prescribed bases on the diagonal. They give $m'\nu b$ independent vectors in the enlarged intersection. Shrinking the two spaces costs at most $2m\nu(b(a+\sigma)-b)$ dimensions. Division by $m\nu b$ gives the loss bound.

For an arbitrary block diagonal of these matrices with $|t|\le T_*$ and common $m,\nu$, both row heights are
$$
                              O(m\nu\log(2+m+T_*)).
$$
For verification, at node $j$ take $Q_j(S)=\prod_{i\ne j}((S-i)/(j-i))^\nu$. Multiply by the Taylor polynomial of $U^h/Q_j(j+U)$ through degree $\nu-1$ with $U=S-j$. The first factor has denominator dividing $(m!)^\nu$. The inverse expansion uses products of at most $\nu-1$ reciprocals of nonzero integer differences, so a second $(m!)^\nu$ suffices for **all** blocks and all integer shifts. At infinity the coefficient sums of the first factors are at most $(m+1)^{m\nu}$. Each factor of the truncated inverse has coefficient sum at most $4^\nu$ by the negative binomial formula. The substitution $U=S-j$ costs at most $(m+1)^\nu$, and taking shifted samples at most $(1+m+T_*)^{m\nu}$. There are $m\nu$ entries per row. This proves the stated bound including inversion.

## Expanding one box by a factor of $5/4$ in log scale

Let $g$ be uniform on $\mathcal X_L$, $u$ independently uniform on $\mathcal X_{5L/4}$ and $M=\lceil e^{5L/4}\rceil$. Write $u=(x,y,z)$ as a product of at most ten elementary moves. Use $Y(y)X(x)$ first. Write $z=\varepsilon(dM+h)$, $0\le d\le M$, $0\le h<M$, $\varepsilon=\pm1$. Append the commutators $[X(d),Y(\varepsilon M)]$ and $[X(h),Y(\varepsilon)]$ with $[a,b]=aba^{-1}b^{-1}$. These add exactly the desired centre. Each moved integer has absolute value $\le M$.

For a prefix $F$ of this word, we want to go from the law of $gF$ to that of $gF e(t)$. Introduce a uniform offset $0\le j<m$, giving $gF e(j)$. Use the interpolation just proved in blocks at each fixed $g,u$. This produces $gF e(t+j)$. Remove the offset, using a matching permutation for each of the two changes of law. The laws at the two upper ends have no offset. Reorder without loss when continuing to the next move.

For each fixed $u,j$ the offsets have the same effect on $g$ at both ends, namely right multiplication by $F e(j)F^{-1}$. The horizontal displacement is at most $m$. The displacement in the centre of $g$ is at most $m(10M+e^L)$ by the group law. The proportion crossing the boundary in the three integer intervals bounds total variation by
$$
                  O\big(m e^{-L}+m M e^{-2L}\big)=O(e^{-L/4})
                  \quad\text{when }\sigma\ge e^{-L/4}.
$$
Indeed $m\le13e^{L/2}$. Finally match $gu$ to $u$ in distribution. Conditional on $g$ the horizontal displacement of $u$ is at most $e^L$, and the central displacement at most $e^{2L}+e^L M$. Relative to the larger box both give $O(e^{-L/4})$. Thus one step has loss $O_a(\sigma)$ and row height $O(qL/\sigma)$ in either direction. Realize the uniform laws on the product lists indexed by $g,u,j$ and the $\nu$ copies. This list length is polynomial in $q$ with the path fixed.

## Summing the losses

For $L=L_*,(5/4)L_*,\ldots,(4/5)L^+$ use
$$
              \sigma_L=e^{-L/4}+e^{-L_*/4}\sqrt{L/L^+}.
$$
Choose $L_*$ large and $q$ large after the whole path so the preceding conditions hold. The geometric grid gives $\sum \sigma_L=O(e^{-L_*/4})$ and $\sum L/\sigma_L=O(e^{L_*/4}L^+)$. Absorbing the fixed loss constant for sufficiently large $L_*$ yields (1). Repeat the lists to a common length, for instance the product of their lengths, which is polynomial in $q$ for this fixed path. With no steps take the identity.

This construction serves one Witt coordinate. To make the input error common to **all labels**, one must still factor the route through a fixed larger box and account for every exceptional subset of coordinates. See [the two-slot bound](TWO-SLOT-BOUND.md).

[Checks of the group law, line extraction and rational interpolation](../../scripts/check_heisenberg_transport.py)
