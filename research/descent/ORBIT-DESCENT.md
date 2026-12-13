# Five unoriented tensors determine a marked elliptic curve

[The tensor and its inverse formula](../foundations/ORBIT-BOX.md) · [Descent](README.md)

**Project theorem with a finite polynomial calculation.** Let $Z$ be a nontorsion point on an elliptic curve $E$ in characteristic zero. At each $n\ge2$ keep the isomorphism class of the three-site tensor (1) of [the orbit calculation](../foundations/ORBIT-BOX.md#which-information-survives-a-change-of-basis) with weights $\psi_{n-1+i+j+k}(Z)$. Allow **independent changes of basis** at every site and at every $n$. Keep the order of the tensors in the list. Write $[R_n]$ for the unordered pair $\{R_n,R_n^{-1}\}$ determined by one class.

* The five classes $[R_2],\ldots,[R_6]$ determine $(E,Z)$ up to unique isomorphism. Four can fail over a number field.
* Among pairs over $\mathbf Q$, the four classes $[R_2],\ldots,[R_5]$ suffice. Three can fail over $\mathbf Q$.
* If the five geometric classes of a marked curve over $\overline K$ are separately invariant under $\operatorname{Gal}(\overline K/K)$, the marked curve descends to $K$. The recovered models are compatible through intermediate fields.

The counts are for these **initial segments** and this specific construction. The theorem assumes elliptic origin of the classes. It concerns the group and point used to *form* the tensors. For the atlas this recovers the quotient with its mark, leaving the [choice of lift](../foundations/ORBIT-BOX.md#which-point-has-been-recovered-in-the-atlas). Isomorphism classes contain much more information than a list of scalar adelic scores.

## The three consistency tests

Write $r=R_2$, $s=R_3$. From the [chord recurrence](../foundations/ORBIT-BOX.md#inverting-the-two-ratios) we get
$$
 \begin{aligned}
 U=R_4&=\frac{rs-1}{rs^2(r-1)},\\
 V=R_5&=\frac{r^2s^2(r-1)(s-1)}{(rs-1)^3},\\
 W=R_6&=-\frac{(rs-1)^3(r^2s-2rs+1)}{r^3s(s-1)^3}.
 \end{aligned}                                                         \tag{1}
$$
The denominators do not vanish. Indeed $x(aZ)=x(bZ)$ for distinct positive $a,b$ would give $(a-b)Z=0$ or $(a+b)Z=0$. Thus $r,s,rs$ are nonzero and different from one, and $U\ne1$. The same restrictions apply to a second pair.

By the tensor classification any competing pair must invert $r$, $s$ or both. Inverting a value already equal to its inverse does nothing. **Only count a flip if it changes the value.** For any of $F=U,V,W$, write $F'$ for the expression after flipping. The test is
$$
                         (F-F')(FF'-1)=0 .                              \tag{2}
$$

Here is the full elimination. In rows 1–4 write $z$ for the flipped variable and $t$ for the other one. In rows 5–6 put $t=rs$ and $t=r$ respectively. The two rows for each choice of flip come from $U=U'$ and $UU'=1$, in that order.

| Row | Flips | Condition from $U$ | Rational roots left by $V$ | Common factor for $V,W$ |
|---:|---|---|---|---|
| 1 | $s$ | $z+z^{-1}=t$ | none | $t^2-t-1$ |
| 2 | $s$ | $z+z^{-1}=-t^3+2t^2+1/t$ | none | $t^2-t-1$ |
| 3 | $r$ | $z+z^{-1}=t+1$ | $-1$ | $t+1$ |
| 4 | $r$ | $z+z^{-1}=(2t^3+2t^2+t+1)/(t(t^2+t+1))$ | $-1$ | $t+1$ |
| 5 | $r,s$ | $(r,s)=(t^3,t^{-2})$ | $-1$ | $t^2+1$ |
| 6 | $r,s$ | $(r,s)=(t,t^{-2})$ | $-1$ | $t^2+1$ |

For example flipping $s$ in $UU'=1$ gives $r^2-r(s+s^{-1})+1=r^2(r-1)^2$. In row 4 a zero of $t^2+t+1$ would require $1-t=0$, impossible. For both flips the nontrivial equations reduce to $r^2s^3=1$ and $r^2s=1$ respectively. We discarded only factors known to be nonzero.

**How to check the table.** Take the numerator of (2), reducing the rational function first. In rows 1–4 take its remainder modulo $z^2-C(t)z+1$, using the indicated right side $C$. Both $z$ and $z^{-1}$ must be roots of that numerator because (2) is symmetric up to sign under swapping the two candidates. Both denominators are nonzero and the two roots are distinct by the flip convention. Thus the two coefficients of the linear remainder vanish. Take the gcd of their numerators in $\mathbf Q[t]$. In rows 5–6 the substituted numerator is already univariate. Remove factors $t,t-1$ throughout. All divisions in the remainder step are by powers of the displayed denominators.

For a shorter independent check, the following are the polynomials from the $V$ test up to nonzero constants. Write $L=t^2-t-1$ and $I=t^2+1$.
$$
\begin{array}{c|l}
1&L(t^3-t^2-2t+1)(t^5-3t^4+3t^3-2t^2+t-1)\\
2&LI(t^5-t^4+t^3+t^2-2t-1)\\
3&(t+1)^2 I\\
4&(t+1)^2 I(t^3-t^2-t-1)(t^3-t^2-1)(t^3+t^2+2t+1)\\
5&(t+1)I^2(t^2+t+1)(t^4+4t^3+8t^2+4t+1)\\
6&(t+1)I^2
\end{array}
$$
The rational root test only needs $1,-1$. The last column of the table takes the monic gcd with the polynomial from $W$. Run [the exact elimination](../../scripts/verify_orbit_box.gp) with `gp -fq scripts/verify_orbit_box.gp`. It computes all three tests as identities of rational functions and checks the gcds. This part has not been formalized in Lean.

## Why every surviving ambiguity is excluded

In rows 1–2, if $t^2-t-1=0$ then both right sides for $s+s^{-1}$ equal $r$. Hence $rs-1=s^2$, $r(r-1)=1$, and $U=1$, impossible. In rows 3–4 the only remaining possibility $s=-1$ gives $r+r^{-1}=0$, again $U=1$. In rows 5–6 the roots of $t^2+1$ give $s=-1$, so flipping both would not change both. Over $\mathbf Q$ use just the rational-root column. The candidate $t=-1$ in the last two rows gives $s=1$.

This proves uniqueness of the orientation and hence of the marked pair by [the inverse formula](../foundations/ORBIT-BOX.md#inverting-the-two-ratios). For descent apply the five-class result to each Galois conjugate. Both oriented ratios are fixed, so the same rational equation with the same mark works over $K$. The isomorphism returning it to the original pair is unique. This gives compatibility in towers, including when two ratios alone have a reciprocal ambiguity. The four-class result over $\mathbf Q$ compares *rational* candidates and should not be substituted for the geometric statement in this argument.

## Two sharp examples

**Three classes over the rationals.** Use the inverse formula on $(r,s)=(5/2,2)$ and $(5/2,1/2)$. They give $U=4/15$ in both cases. The first three classes agree, while the two different oriented values of $s$ prevent an isomorphism of marked curves. For the first model the good reductions at 7 and 19 have 8 and 19 points. For the second the good reductions at 7 and 11 have 10 and 9 points. Each pair of orders is coprime. Reduction at these primes injects the rational torsion, since at odd primes the formal kernel over $\mathbf Z_p$ is torsion free. Both points have infinite order.

**Four classes over a number field.** Take $s$ a primitive fourteenth root of unity, $r=s+s^{-1}$ and compare $(r,s)$ with $(r,s^{-1})$. Here $rs-1=s^2$. Equation (1) gives $U'=U$ and $V'=-s^7 V=V$. The oriented values of $s$ differ. To check that these models are smooth with points of infinite order, use the two places over 29 where $s$ reduces to 4 and 5. These are simple roots of the cyclotomic polynomial and the completions are $\mathbf Q_{29}$. The first model has good reduction with group orders 29 and 28. The second is its conjugate. This proves both claims as before.

[Exact curve, finite-field and tensor tests](../../scripts/check_orbit_box.py) · [Original point and quotient](../foundations/INTRINSIC-TENSOR.md)
