# Making independent digits describe the same moving point

[Local expressions](CONTACT-FRAMES.md) · [Ordinary Taylor matrices](RATIONAL-PROBES.md) · [Global application](LOG-HEIGHT.md)

**Project argument for review.** A section on a variety gives identities on its jets. The inputs to a tensor test vary **independently**, including numerators, denominators and factorizations of the same value. Agreement only at the input integers is insufficient. The construction below uses a common formal point and multiplicative corrections to all those presentations. Compare [OpenAI's ambient-jet and arithmetic arguments, Appendices B–C](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/build/main.tex#L8229-L9140).

## One generic point for all charts

Use the [menu of integer inputs](CONTACT-FRAMES.md#a-finite-menu-of-inputs). Work at first before digit expansion. Write $Z$ for the fixed number of independent Witt variables representing those integers. Enlarge the input by finitely many further numerator-denominator pairs as follows. Choose a separating transcendence basis $t=(t_1,\ldots,t_n)$ on $X$ and a primitive element $y$ with polynomial $f(t,y)$ over $\mathbf Z[t]$. We may use $f=Y-1$ in degree one. On a dense open the resulting presentation is finite étale over an open of affine space. One can localize on the **base** by the leading coefficient, discriminant and norms of exceptional equations to retain all branches over that open. All the finitely many rational functions, frames, coordinates and inverses used below are defined there after shrinking. These data spread over a localization of $\mathbf Z$. For all sufficiently large $p$ the presentation still describes a dense open of a geometrically integral fibre. Supply the values of $t,y$ as separate fractions.

A centre is a consistent list of integer inputs attached to a rational point as above. After fixing any finite list we can use arbitrarily large primes avoiding every nonunit denominator and every zero of the fixed functions at the centres. The evaluation of a rational number at the centre is in $W_s(\mathbf F_p)=\mathbf Z/p^s$. Within this note all increment weights are $p^j$ in slot $j$. We use a cutoff by total increment weight, taking the quotient by the ideal of monomials above the cutoff. The base increments are then nilpotent and a Witt unit at a centre stays a unit.

Let $t,y$ temporarily denote the raw Witt fractions in $Z$. Introduce a fresh Witt displacement $\Delta$ in $t$. There is a common formal point with coordinates
$$
                        t+\Delta,\qquad y+h
$$
where $f(t+\Delta,y+h)=0$ after substitution of the actual residuals. To construct it introduce the error $R_0=f(t,y)$ first as an independent small Witt vector. Expand the equation as
$$
    f_Y(t,y)h=-R_0-
       \sum_{(\alpha,l)\ne(0,0),(0,1)}
                           c_{\alpha l}(t,y)\Delta^\alpha h^l .
                                                                    \tag{1}
$$
The derivative is a unit at all centres. Solve in positive powers of the small variables by ordinary implicit recursion in the Witt ring. At a centre $R_0$ vanishes as a **whole Witt vector**. Under arbitrary Witt increments of $Z$, each slot $j$ of $R_0$ has minimum increment weight $p^j$. For fractions this follows by subtracting their value, clearing unit denominators and using the [ring substitution rule](FLAG-PROBES.md#from-nonzero-to-nonzero-at-a-specified-input). The same rule holds after fixed étale lifts by unit division. Thus the series terminates in each increment quotient. Its value is the unique lift with the prescribed reduction modulo the increments, by the simple-root equation.

For each direction, hold its denominator inputs and its extracted factors $G$ or $G_i$ fixed. Replace every other numerator input by the one obtained from this common point. For example for $u=G^g Z'$ with $Z'=a'/b'$ use
$$
                  (a')^\#= b'\, u(t+\Delta,y+h)/G^g .
$$
Use the analogous prescription for the affine generators, the frame and the coordinate functions. In particular the redundant generator variables in a polynomial representative now evaluate on the variety.

Each replacement can be written $Z_l^\#=Z_l(1+\theta_l)$. Introduce the constant difference between the prescribed ratio at $(t,y)$ and 1 as another independent small error $R_l$. This is a fixed rational expression in the raw arguments, zero as a Witt vector at all centres. After solving (1) expand the remaining difference using the unit inverse series. Thus every $\theta_l$ has zero constant term in $\Delta,R$, where $R$ collects the errors. This procedure uses no chosen branch of an algebraic function at the ordinary Taylor variables.

## Cost of the corrections

Here is the degree estimate we use. All constants can depend on the fixed length, the menu and the presentation. They are uniform in $T,p$ and the later digit count. Put $d=T_0 P$ as in [the section calculation](TOROIDAL-ORDERS.md), $P=p^{s-1}$. Let $F_U$ be a local expression of the [specified form](CONTACT-FRAMES.md#writing-one-expression-for-each-direction). Clearing the chosen base monomial denominator of the part excluding the frame gives
$$
                 F_U(Z)=C_U(Z_0) F^+_U(Z),
                                                                    \tag{2}
$$
where $C_U$ includes the full frame multiplier and the inverse monomial denominator and $F^+_U$ is polynomial, of weight $O_s(d)$. When computing $F_U(Z^\#)$ to any fixed total weight in $\Delta,R$, the coefficient at weight $l$ can be written as $C_U(Z_0)$ times a sum of the following products.

* A polynomial term in the raw slots with the **same separate total weights** in each argument as a monomial of $F^+_U$.
* A rational function of the raw slots of numerator weight $O_s(l)$ and denominator a product of fixed base polynomials to exponents $O_s(l)$. At $l=0$ the second factor is constant.

For clarity, the exponents of a common denominator and the numerator degree **after padding** can both be bounded this way. We verify this estimate in three steps.

1. In the ordinary formal series for $h$ and each $\theta_l$, a coefficient of positive ordinary degree $b$ in the small variables is a rational Witt expression of numerator degree $O(b)$ and fixed polynomial denominators with exponents $O(b)$. Each term of the recursion tree in (1) either spends a small factor or joins at least two earlier terms, hence uses at most $2b-1$ vertices. Products, the fixed rational maps and the inverse series preserve a linear bound. The rational expressions here use ordinary ring polynomials **evaluated in the Witt ring**.
2. A slot $j$ of one homogeneous series term of degree $b$ has weight $b p^j$ in the small variables by separate homogeneity of multiplication. Its coefficient costs $O_s(b p^j)$ in the raw slots. Indeed a fixed inverse uses a base denominator to exponent $O_s(p^j)$ by the finite geometric series after factoring off the Teichmüller base. Witt addition combines such slot coefficients multiplicatively and additively. Their costs add on products in proportion to the small weight consumed. For sums, padding each of the fixed finitely many denominator exponents to its allowed bound still costs $O_s(l)$ at small weight $l$. Equivalently track numerator degree minus the weighted degree of the denominator, taking maxima in sums. This proves the estimate for the slots of $\theta_l$ and $1+\theta_l$, including the constant 1. No number of terms depending on $p$ enters the degree bound.
3. In $Z_l(1+\theta_l)$, treat the multiplier first as independent. Every slot $j$ is homogeneous of weight $p^j$ in $Z_l$. Base powers in $C_U$ retain their original factors, times ordinary powers of $1+\theta_{l,0}$, which expand in the small ideal also for negative exponents. The second step proves the asserted cost.

Substituting the actual rational Witt errors for $R$ in a coefficient of joint small weight $l$ adds $O_s(l)$ to the same bounds. Each slot used costs $O_s(p^j)$ and all the denominators again come from a fixed finite list. All denominator polynomials may be taken over $\mathbf Z$ before reduction of their base arguments. The list includes the raw base variables when needed.

## Finding a derivative at one target

Fix $0<\rho<1/10$. Divide the nonzero section by $e^{d/a}$ as in [the local expression](CONTACT-FRAMES.md#writing-one-expression-for-each-direction). In the finite étale presentation it is an element $F$ of a finite free algebra over the localized polynomial ring in the slots of $t$. More explicitly, adjoin the base root of $f(t_0,Y)$ and lift the other slots by the simple equation. Over the fraction field this algebra is a field because the base open is integral and the positive slots are independent. Thus the norm is nonzero.

After multiplication by a power of a fixed nonvanishing base polynomial, this norm is a polynomial of weight $O_s(d)$. To see the bound, write one local expression without extraction, with the coefficient degree estimate in [the local calculation](CONTACT-FRAMES.md#writing-one-expression-for-each-direction). Reduce the powers of the root in the fixed basis. The fixed multiplication table and all fixed inverses have bounded degrees and base denominators in that basis. A lifted slot $j$ costs $O_s(p^j)$ in numerator weight and denominator exponent by solving the equation successively, as in [the root calculation](MOVING-SECTIONS.md#witt-roots). The section therefore costs $O_s(d)$ and the determinant has fixed size.

At a split rational input the index of this polynomial, defined using Witt increments in $t$, is at least the index of the local scalar on the chosen branch. Indeed over the algebraic closure the norm in the increment quotient is the product over the étale lifts of **all** branches. The clearing factor is a unit. High order in any one factor forces high order of the product.

By the [multivariable zero estimate](MOVING-SECTIONS.md#choosing-points-in-every-embedding), all bases where the index is greater than $\rho d$ lie on a nonzero polynomial of bounded ordinary degree independent of $p$. This uses fixed $s,T_0,\rho$ before taking $p$ large. For a sequence eventually avoiding every fixed proper closed subset, the $t$ values also have this property by dominance. As in the cited selection, take a finite separated list longer than needed by the dimension of this fixed polynomial space. Arrange independence of every full set of monomial rows by avoiding finitely many proper spans at each step. After reduction this holds for all sufficiently large primes. Discard at most the excess number of labels and pass to infinitely many primes with the same surviving labels.

For each surviving target choose a coefficient in $\Delta$ of weight $\le\rho d$ giving nonzero value there. Expand **the same displacement in the same $t$** in every chart. Take this coefficient in $F_U(Z^\#)$ and raise to the power $T/T_0$ for a large multiple $T$ of $T_0$. Work through total weight $\rho TP$ in the errors $R$ in the resulting product before inserting the actual errors. We have spent at most $\rho TP$ on occurrences of $\Delta$ across the factors and at most $\rho TP$ on retained errors. Terms omitted vanish to the required precision in the raw increments. In particular the resulting rational expressions $\Phi_U$ agree to weight $\rho TP$ at every surviving label and have a common nonzero value at the target. Indeed after inserting the errors the formal point solves all equations, the factor presentations are exact, and the scalar $F$ is independent of chart. The choice of derivative at a target is allowed to depend on $p$, the matrices are not.

By (2) the original factors $C_U^{T/T_0}$ are retained. Apart from the products of $T/T_0$ monomials of the old weights, the total extra numerator weight and common denominator exponents are $O_s(\rho TP)$. The constants here are independent of $\rho$. The argument also works after the digit substitutions, because a Witt polynomial carries a zero displacement to a displacement with the requisite minimum slot weights. [Ordinary Taylor pairing](RATIONAL-PROBES.md) turns these rational expressions into common matrix tests.

[Independent Newton and correction tests](../../scripts/check_witt_retraction.py)
