# Three tests in one matrix

The sharpest local version of our [candidate](../foundations/RECONSTRUCTION.md) has two free digits at each step. One moves the elliptic curve. The other moves its mark. We can separate three questions.

1. Does the **mark** retain order $p$?
2. Does **Frobenius** lift as a group endomorphism of the curve?
3. Does it lift **fixing the mark**?

Even two yes answers to the first two questions can leave the third answer no. This happens at 53 already modulo $53^2$.

**Scope.** Fix $p\ge5$, an elliptic curve $E_0/\mathbf F_p$ with exactly $p$ rational points, and a generator $G$ of that group. Work with lifts $(E,P)$ over $\mathbf Z_p$, with their reductions identified with $(E_0,G)$. All isomorphisms of lifts respect this identification. This is a local normal form for the marked 1-motive model using established crystalline and deformation theory. It leaves the identification with an unpublished object open.

## A basis chosen once on the special fiber

Write $D$ for the rank-three crystalline lattice of the special 1-motive, $H$ for the rank-two submodule, and $F$ for the rational homological Frobenius of [the definition](../foundations/RECONSTRUCTION.md#definition). At residue degree one it is linear. There is an integral basis $h_1,h_2,e$, with $\tau(e)=1$, in which
$$
 \boxed{\quad
 F=\begin{pmatrix}
  1/p&-1&1\\
  1/p&0&0\\
  0&0&1
 \end{pmatrix},\qquad
 F^{-1}=\begin{pmatrix}
  0&p&0\\
  -1&1&1\\
  0&0&1
 \end{pmatrix},\qquad
 s=\begin{pmatrix}1\\1/p\\1\end{pmatrix}.
 \quad} \tag{1}
$$
Here $Fs=s$. The matrix is fixed while the Hodge plane varies.

**Proof.** On $H$, $M=pF$ satisfies $M^2-M+p=0$ since the trace is 1. Modulo $p$ its two eigenvalues are distinct. Choose $h_1$ so that $h_1,Mh_1$ are independent modulo $p$, and put $h_2=Mh_1-h_1$. Then $Mh_2=-p h_1$. Choose $e$ above 1 reducing into the kernel of $pF\bmod p$ by lifting from the Hodge plane of any deformation. Write $Fe-e=c_1 h_1+c_2h_2$ with integral coefficients. Replacing $e$ by $e+c_2h_2$ makes the column $(c_1-c_2,0)$. Now $s=e+(c_1-c_2)(h_1+h_2/p)$ with the new $e$. The exact denominator of $s$ is $p$ since $G$ has order $p$ by [the splitting calculation](../foundations/RECONSTRUCTION.md#two-measurements). Hence $c_1-c_2$ is a unit. Rescale both $h_i$ by this unit to get (1). All choices can now be held fixed throughout the disk.

## Two parameters classify the pointed lift

Since the kernel of $pF\bmod p$ is $x=0$, every lifted Hodge plane has a unique equation
$$
 \mathcal P(t,b):\quad x+pt\,y+pb\,z=0,\qquad (t,b)\in\mathbf Z_p^2 .
$$
Use the invariant differential for which projection of $h_1$ has value 1. Its restriction to $H$ depends only on the curve. The fixed-lift formula reads
$$
 \ell(P)=1+t+pb. \tag{2}
$$
Modulo $p^{n+1}$ the two parameters are read modulo $p^n$.

**Why these are all the lifts.** By Grothendieck–Messing deformation theory (Messing, *The crystals associated to Barsotti–Tate groups*, Lecture Notes in Mathematics 264, Chapter V, Theorem 1.6) applied with the nilpotent divided powers on $(p)\subset\mathbf Z/p^{n+1}$, the deformations of the $p$-divisible group correspond to lifts of the Hodge line in $H$. [Serre–Tate, as stated by Katz, Theorem 1.2.1](https://web.math.princeton.edu/~nmk/old/serretatelocmod.pdf#page=7) transports this classification to the elliptic curve. In particular $t$ runs freely and determines the curve with its special fiber identified. One can work level by level and then algebraize the elliptic curve, or use lifts of Weierstrass coefficients at each finite level.

On a given curve, any two lifts of $G$ differ by a formal point. The logarithm is an isomorphism of the formal kernel onto $p\mathbf Z_p$, preserving every deeper filtration. By (2), changing $P$ to $P'$ changes $b$ by exactly $\ell(P'-P)/p$. Thus every $b$ occurs once, with the same assertion modulo $p^n$. This proves the classification without requiring an additional deformation theorem for the marked motive. The plane comparisons are compatible with reduction by the integral crystalline comparison for 1-motives.

## Reading the three answers

Define
$$
 K=1+t+pb,\qquad C=1+t+pt^2,\qquad B=b-t^2.
$$
Then $K-C=pB$. For $n\ge1$ the following are exact tests modulo $p^{n+1}$.

| Condition | Criterion |
| --- | --- |
| $P$ retains order $p$ | $K\equiv0\bmod p^n$ |
| Special Frobenius lifts as a group endomorphism | $C\equiv0\bmod p^n$ |
| Such a lift fixes $P$ | $C\equiv B\equiv0\bmod p^n$ |

**Mark.** Since $[p]P$ is formal its logarithm $pK$ vanishes modulo $p^{n+1}$ exactly when the point does. The reduction already has order $p$.

**Curve.** On $H$ the map induced by the special geometric map on points $(x,y)\mapsto(x^p,y^p)$ is $F^{-1}$ in this convention. It sends the Hodge generator $(-pt,1,0)$ to $(p,1+pt,0)$. Evaluating the plane gives $pC$. Grothendieck–Messing and Serre–Tate give the criterion by preservation of the line. Equivalently the unique canonical parameter $t_0\equiv-1\bmod p$ is the root of $1+t_0+pt_0^2=0$, by the same necessary calculation on the canonical lift and Hensel uniqueness. Since $C=(t-t_0)(1+p(t+t_0))$, this agrees with the [independent test by auxiliary points](HIGHER-KS.md).

**Pointed curve.** On the canonical lift there is a unique Frobenius-fixed lift $P_{\rm can}$ of $G$. The difference of Frobenius and the identity is an automorphism on the formal kernel by its unit derivative, so it corrects any initial lift uniquely. The endomorphism satisfies its special characteristic equation by rigidity, hence $[p]P_{\rm can}=O$. By (2) its parameter is $b_0=-(1+t_0)/p=t_0^2$. At finite precision, whenever the curve is canonical to that precision its Frobenius lift is unique and the same derivative argument gives the unique fixed point over $G$. Thus being the fixed lift means $t=t_0,\ b=t_0^2\bmod p^n$, precisely the last row.

There is a direct matrix check. Apply $F^{-1}$ to the other plane generator $(-pb,0,1)$. Its value under the plane equation becomes $p(b+t+ptb)$, and
$$
 b+t+ptb=(1+pt)B+tC.
$$
Since $1+pt$ is a unit, preservation of the whole plane and preservation of the mark give identical tests. Allowing translations of the curve would change the last question. We require an endomorphism preserving the origin.

## Where the mark and the curve diverge

If $K,C$ both vanish modulo $p^n$, the value
$$
 \frac{K-C}{p^n}=\frac{B}{p^{n-1}}\pmod p
$$
already detects the remaining digit for a fixed point at that precision. Testing $K$ and $C$ separately just for zero modulo $p^n$ loses it. One can see the loss at every level by taking $t=t_0$ and $b=t_0^2+p^{n-1}$. Then $K=p^n$ and $C=0$, while the mark fails the last test modulo $p^{n+1}$.

**The actual example.** On $y^2+y=x^3+Ax$ take $A\equiv1271\bmod53^2$ and $U=(0,0)$. Both of the first two tests pass modulo $53^2$. Choose the auxiliary generator $G_2$ of order $53^2$ with $[53]G_2=\bar U$, and any lift $X_2$. Modulo $53^2$ the point $[53]X_2$ is exactly the canonical fixed lift. In fact it is independent of how we lift $G_2$, since $[53]$ kills the reduction kernel at this precision. We can evaluate it on the canonical curve, using the unique unramified torsion lift of $G_2$ there. Its multiple reduces to $\bar U$ and is Frobenius fixed by uniqueness of the torsion lift.

In the Weierstrass differential $dx/(2y+1)$ the [two division polynomial computations](../../scripts/verify_higher_ks.gp) give, for $A=1271+53^2i$,
$$
 \frac{\ell([53]U)}{53^2}\equiv35-21i,\qquad
 \frac{\ell([53^2]X_2)}{53^2}\equiv33-21i\pmod {53}.
$$
Subtracting gives $\ell([53]X_2-U)/53\equiv-2\bmod53$. Therefore **the unique group lift of Frobenius moves the mark modulo $53^2$**. This conclusion is independent of the choice of unit differential. The two next digits, $37$ and $47$, are the zeros of the two displayed expressions. [The modular polynomial check](MODULAR-CHECK.md) verifies the curve digit without adjoining any auxiliary point.

The extra entry in the Hodge plane thus detects a concrete obstruction invisible to both separate yes-or-no tests. The result is local to a fixed special fiber. It does not turn these digits at different primes into one global direction.

## Counting the ambiguity

There are $p^{2n}$ framed pointed lifts modulo $p^{n+1}$. Of these $p^n$ retain the order of the mark, since for every $b$ there is just one $t$ solving $K=0\bmod p^n$. Another count of $p^n$ lift Frobenius on the curve, since $t=t_0\bmod p^n$ leaves $b$ free. Exactly **$p$** pass both tests, since now $b=t_0^2\bmod p^{n-1}$. Exactly **one** has a Frobenius lift fixing the mark.

Thus the paired yes answers leave one whole base-$p$ digit undetermined at every precision. These are counts of framed deformations of the fixed special object, with no probability assumption about global rational curves. [Lean](../../formal/PointedPlane.lean) verifies the matrix algebra and the plane preservation criterion, conditional on the basis and geometric input. [The finite check](../../scripts/check_reconstruction.py) enumerates eight small spaces of planes using the matrix itself.

## How many digits can be lost over a larger residue field?

The count has an intrinsic version. Let $E_0/k$ be any ordinary elliptic curve over a finite field of size $q=p^f$, $G\in E_0(k)$ of order $r$ and $a=v_p(r)$. Work modulo $p^{n+1}$ in $W(k)$. Require a group lift of the **$q$-power** Frobenius and use framed deformations. Then
$$
 \#\{\text{lifts retaining order }r\text{ and admitting Frobenius}\}
       = q^{\min(a,n)},\qquad
 \#\{\text{lifts admitting Frobenius fixing the mark}\}=1 .
$$

Indeed [the ordinary lifting criterion](MODULAR-CHECK.md#a-coordinate-compatible-with-unramified-towers) forces the canonical curve to that precision. Write $\Psi$ for its lifted Frobenius. Since $\Psi-1$ acts invertibly on the formal kernel, $G$ has a unique fixed lift $P_0$. The point $[r]P_0$ is fixed in the formal kernel and thus zero. Every other lift differs by a formal point $T$. In logarithm coordinates this kernel is $pW(k)/p^{n+1}$ and retaining order means $r\log T=0$ there. This kills exactly $q^{\min(a,n)}$ choices. In particular at primes where the mark has order prime to $p$ the two separate tests suffice.

There is an explicit way to find the correct lift, even if $a>0$. On the special fiber choose any $Y$ with $[p^n]Y=G$ over a finite residue extension. Lift it arbitrarily to $\widetilde Y$ on the canonical curve over the corresponding unramified extension. Then
$$
 P_0=[p^n]\widetilde Y\pmod{p^{n+1}} .
$$
Changing a lift adds a formal point killed by $p^n$ at that precision. To see independence of $Y$, extend to a common finite field where all the chosen preimages are rational. Uniqueness for the corresponding power of $\Psi$ gives a group section of reduction by taking fixed lifts. Applying $[p^n]$ to that section at $Y$ gives its value at $G$. The original $P_0$ is fixed by the same power, so the answer already descends to $W(k)/p^{n+1}$. The same reasoning works through any intermediate unramified field.

On the canonical curve this section is functorial under homomorphisms of special elliptic curves and their canonical lifts. The lifted homomorphisms commute with the corresponding Frobenius maps by rigidity, so they preserve the unique fixed lifts. For a point carried to an extension of residue degree $s$, the group trace of its lifted image is $[s]P_0$. This gives compatibility of the marking itself, in addition to the [coordinate check for the curve](MODULAR-CHECK.md#a-coordinate-compatible-with-unramified-towers).
