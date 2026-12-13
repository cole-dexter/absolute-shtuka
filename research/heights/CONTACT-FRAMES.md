# Paying for a common prime only once

[The geometric conditions](TOROIDAL-ORDERS.md) · [Agreement under variation](WITT-RETRACTION.md) · [Global application](LOG-HEIGHT.md)

**Project argument for review.** This is a way of applying the idea of a common Witt divisor from [OpenAI, *Vojta's conjecture and strong Bombieri–Lang*, §6](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/build/main.tex#L3188-L3382) to sections on the pair itself. We separate a bounded list of exact orders from high powers. In particular the list of geometric conditions is independent of the jet length.

## Choosing the axes and the modifications

Use the data $X,D,A,L$ of [the section calculation](TOROIDAL-ORDERS.md#the-assertion). Let $x$ be a rational point off the boundary, $H=h_A(x)\ge1$. We can exclude finitely many fixed proper closed subsets throughout. Work in a finite collection of affine charts with étale coordinates including the local boundary parameters. They may be taken principal opens in projective embeddings. Shrink and refine to trivialize all the fixed bundles being used. Put $aL$ integral for a fixed positive integer $a$ and fix a rational frame $e$ of $aL$. In chart $U$ write
$$
                      e=r_U e_U,
$$
using a local frame. On modifications we can pull these frames back by refining the cover. All choices spread over a fixed localization of $\mathbf Z$.

Use normalized rational absolute values and initially omit finitely many finite places. At each remaining prime $q$ choose one chart containing the reduction of $x$. All its regular generators, boundary parameters and coordinate functions are $q$-integral. Let $v_i$ be the valuations of its boundary parameters. Since their product locally cuts out $D$, the sum
$$
             \sum_q\sum_i v_i\log q\le C H+O(1)                         \tag{1}
$$
uses a constant independent of any further subdivision. This follows from the height of the effective divisor $D$ and a lower bound on its other local heights. Equivalently use the fixed rational functions in the original charts and their numerator heights. The heights of values of any fixed rational functions on any of the fixed modifications are $O(H)$ by homogeneous evaluation at $x$.

Fix an integer $M\ge2$. Include the identity modification with $g=1,M$ for each component in the list of [pole conditions](TOROIDAL-ORDERS.md). For each possible support and vector of positive orders with $\max v_i\le M^2$, include the following modification, using $g=\gcd_i v_i$ on the support.

* As long as there are at least two positive entries, blow up the intersection of two of the corresponding boundary divisors. In the chart of the smaller order the two entries $b\ge c>0$ become $b-c,c$. For a tie the quotient of the parameters is a unit. Other entries do not change.
* The sum decreases and the gcd is unchanged. The final reduction meets exactly one boundary component $E$ with order $g$. Include that $(Y,E,g)$. Include all possible components if an intersection is disconnected. These are blowups along smooth closed strata, allowing all connected components at a step. Work on a finite cover around $E$ away from the other boundary divisors with only the one boundary equation $u$.

The operations take place over the ground field for a strict normal crossings divisor. Distinct branches that meet are distinct smooth divisors. In a chart where a further boundary parameter is a unit it remains a unit over this reduction. For example, $(6,10)$ goes to $(6,4)$, then $(2,4)$, $(2,2)$ and $(2,0)$. One takes a square root in the **test on polynomials**, without adjoining a square root to the arithmetic point.

## A finite menu of inputs

Take one direction for each chart and role below, repeating a direction if needed. At a rational point all the input lists for the menu are supplied at once. Use the same slots in the list for all points. Group primes by the role and chart actually chosen. Empty products are 1. Write every rational function value using its coprime signed numerator and positive denominator. All integer inputs below are nonzero after excluding the fixed zero loci and identically zero functions. Use a separate variable for each occurrence, even if two values happen to agree.

* **No contact.** Use the original chart with the ordinary and normalized log coordinates directly.
* **Bounded nonzero contact.** Use the chosen modification with just $E$ at the reduction. For this direction take $G$ the product of its assigned primes and $Z=u(x)/G^g$. Thus $u=G^g Z$ at the input, and $Z$ is a unit at each of those primes.
* **Large contact.** Use the original chart. Set $G_i$ equal to the product of $q^{\lfloor v_i/M\rfloor}$ for the assigned primes and $Z_i=t_i(x)/G_i^M$. At each such prime $v_q(Z_i)$ is the remainder modulo $M$.
* **Infinity.** Use the original charts without extraction. Choose one on a compact portion of its real open on which all the regular functions being used are bounded. Such portions cover by properness and local compactness. No lower bound for the absolute values of the boundary parameters is needed.
* **The finitely many omitted primes.** Use the large-contact role on the original charts, choosing compact portions over $\mathbf Q_q$ as above. Take positive parts of orders in forming $G_i$. Negative orders of each of the finitely many generators are bounded. After splitting, both the positive and negative orders of $Z_i$ are bounded.

All the affine generators needed in a chart and the nonboundary coordinates are entered separately. Use the frame ratio $r_U(x)$ as a separate input too. If a chart is unused one still enters the function values. The point has been restricted to a common dense open. All inputs have log size $O_M(H)$, including the factors by (1) and the corresponding bound on the positive orders at the finitely many omitted primes. The same bound holds there by applying the rational function height bound to the numerator. Constants marked $O_M$ may include the fixed geometric data.

## Writing one expression for each direction

Let $s,d,p$ and the section be as in [the section calculation](TOROIDAL-ORDERS.md). First use independent Witt arguments for the **integer** inputs, with their ordinary bases denoted by subscript 0. Witt fractions use ring division on the open of unit denominators. A local scalar expression represents the section divided by $e^{d/a}$, so the frame multiplier is
$$
                    r_{U,0}^{-d/a}=(b_{r,0}/a_{r,0})^{d/a}               \tag{2}
$$
for numerator and denominator $a_r,b_r$. Give this multiplier its own variables. All statements here concern identities when these arguments come from a consistent point and satisfy the specified factorizations. [The retraction](WITT-RETRACTION.md) enforces this on jets.

Use a polynomial in affine generators of the **base** to represent each regular coefficient. Degree $O_s(d)$ suffices, allowing all fixed charts and $M$ in this constant. Here is a justification independent of any choice of the section.

Choose each affine chart as the complement of a hyperplane after a Veronese embedding, refining as necessary. A coefficient is regular there. At a generic point of any complementary divisor use a second chart regular there. The transition between the two jet frames involves only finitely many fixed rational functions and the solution of fixed étale equations. In slot $j$ their denominators and numerator degrees in the base on a fixed common open are $O_s(p^j)$. This follows successively from the ordinary Witt weight bound, division by the base Jacobian raised to $p^j$ at level $j$ and the inverse rule for units. The same argument works in a finite system of étale equations with invertible Jacobian. These bounds hold as pole bounds at each complementary divisor since the equations, open and denominators can be chosen in characteristic zero and spread. Thus a monomial of weight $O_s(d)$ and its twist cost pole order at most $O_s(d)$. Addition of terms with regular coefficients in the second frame uses the maximum of the pole bounds. Clearing by a power of the complementary hyperplane section now works globally by normality. Relative Serre vanishing gives a homogeneous representative of degree $O_s(d)$ uniformly after spreading. Include its projective coordinate ratios among the generators. The same argument applies after a constant change of frame, and after dividing out known powers $O_s(d)$ of fixed functions as long as the result is regular in the chart.

For the role with $u=G^g Z$ expand $N_u=N_G^g N_Z$, writing $N_W=W/[W_0]$ for any fraction or integer $W$. In the resulting expression a monomial of positive weight $w_G$ in $N_G$ has coefficient divisible by
$$
                           u_0^{\lceil(w_G-d)_+/g\rceil}.
$$
Indeed in the polynomial on the normalized variables absorb the fixed unit $N_Z$ into $N_G^g$ by taking a $g$th root. The positive weight in $N_G$ cannot increase on multiplying it by a fixed unit of base one. This follows from the weight bound for a slot of the product specialized in one argument. Equivalently take an inverse exponent on normalized units, obtaining a polynomial identity for independent $N_Z$. Collect coefficients **before** expressing them by affine generators.

For the large-contact role, do this simultaneously with $N_{t_i}=N_{G_i}^M N_{Z_i}$. Each coefficient is divisible on the chart by
$$
                 \prod_i t_{i0}^{c_i},\qquad
       c_i=\max\{0,\lceil(w_{G_i}-d)/M\rceil,w_{Z_i}-d\}.                \tag{3}
$$
For the last bound use the order-one condition and multiply $N_{Z_i}$ by the unit $N_{G_i}^M$. Substitutions in the other coordinates do not alter divisibility. The product follows from the distinct prime divisors locally, or normality and the divisor criterion. Express the remaining regular coefficient by the preceding degree estimate. Restore the displayed powers using the actual factorizations $t_{i0}=G_{i0}^M Z_{i0}$, and do the same in the single-component role. This step matters. A general polynomial representative of the coefficient need not display its known zeros.

The resulting expressions are Laurent polynomials in the base integer variables, polynomial in positive slots. All exponents, and total weighted absolute degrees, are $O_s(d)$. Indeed inversion in length $s$ uses the finite geometric series after removing the base Teichmüller factor. There are only fixed finitely many arguments. We record two sharper properties of the scalar expression **excluding (2)**.

1. At a finite assigned prime every monomial has a denominator dividing the product of powers of the corresponding **base variables**. We use the maximum negative exponent separately in each variable, over all monomials. At a good prime the only contributions are at most $d$ copies of $G$ in the bounded role or $d$ copies of each $G_i$ and each numerator of $Z_i$ in the large role. Indeed $N_W$ at weight $w$ costs at most $w$ inverse bases of $W$. In a fraction $Z=b/c$, $N_Z=N_b/N_c$, and specializing one factor to a fixed unit bounds the weight in $N_b$ by the original weight. The denominator $c$ is a unit. Formula (3) cancels the excess exactly. No contact costs nothing, since the log parameters are units there. At omitted primes there is at most the stated $G_i$ cost plus $O_s(d)$ in valuation by boundedness of all the other denominator orders.
2. In the archimedean role the scalar expression is a polynomial in bounded ordinary ratios and their positive Witt slots and in normalized boundary variables. For an ordinary fraction $b/c$, each raw slot of the fraction has equal and opposite total weights in the two arguments under separate Teichmüller scalings, with nonnegative weight in $b$ and only negative powers of $c_0$ possible. For a normalized fraction $N_b/N_c$ both weights are zero separately. These homogeneities survive sums monomial by monomial, including coefficients written in the bounded base ratios.

## The resulting charge

Choose safe common denominator exponents in the preceding descriptions, of size $O_s(d)$, independent of the section. The nonunit exponents in part 1 can be taken to be exactly $d$ whether or not needed. Divide their total assigned log cost by $d$. The bounded role contributes at most $\sum\log q$ over its primes. At a large-contact prime,
$$
    \sum_i\left(\lfloor v_i/M\rfloor+(v_i\bmod M)\right)
       \le (1+n)\sum_i v_i/M
$$
because $\max v_i>M^2$. At an omitted prime use $\sum_i (v_i)_+/M$ plus $O_{M,s}(1)$. With $N^{(1)}(D,x)$ counting the **union** at the good finite places, the overall bound is therefore
$$
            N^{(1)}(D,x)+ C_0 H/M+O_{M,s}(1),                           \tag{4}
$$
where $C_0$ is independent of $M,s$. The $H/M$ term uses only the original chart functions. The finitely many bad primes may depend on $M$ but their contribution to the sum of positive orders is still bounded by the same total log numerator heights on the original fixed charts.

The frame cost over all places is separately
$$
                   -\frac1a\sum_v\log|r_{U(v)}(x)|_v=h_L(x)+O_M(1).      \tag{5}
$$
This is the model definition of the height using rational section $e$. At good places the chosen frame has norm one. At the remaining places it has norm bounded above and below on the chosen compact portions. In [the matrix calculation](RATIONAL-PROBES.md) the archimedean degree of the remaining numerator and the denominator evaluation cancel to small error by part 2. One must retain the frame numerator in (2) in that calculation, including at finite primes.

[Checks in dimensions one through four](../../scripts/check_toroidal_orders.py)
