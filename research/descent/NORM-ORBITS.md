# Which fields force repeated prime factors?

[Joint contacts](../orbits/JOINT-CONTACTS.md) · [Exact marked descent](PRIME-PROFILE.md#least-field-and-intermediate-fields) · [Saturated first contacts](../foundations/INTRINSIC-TENSOR.md#the-tensor-of-first-contacts)

**Project deductions for review.** The norm of an elliptic denominator can have a large square factor even when the contact ideal upstairs has almost none. Two conjugate points can force the same prime into the norm. We compute a periodic main term for this loss, **conditionally** on the [arithmetic realization](../foundations/DERIVATION-BASE.md). The existence of a common elliptic curve for dependent conjugates and the lower bound they force require no height conjecture.

## The main term

Let $P\in E(K)$ be of infinite order on an elliptic curve over a number field $K$. Let $L/\mathbf Q$ be finite Galois containing $K$. Omit a fixed finite set of rational primes including ramified and bad primes. Write $B_n$ for the integral ideal of contact of $[n]P$ with zero and $b_n=\mathrm N_{K/\mathbf Q}B_n$ for its positive integer norm. Index the $d=[K:\mathbf Q]$ embeddings of $K$ in $L$ by $i$. Use $(E_i,P_i)$ for the conjugates and $B_{i,n}$ for their contact ideals in $L$. Then
$$
                      b_n\mathcal O_{L,S}=\prod_i B_{i,n}.              \tag{1}
$$
For instance over an unramified rational prime, a place of $K$ of residue degree $f$ contributes to $f$ embeddings at a fixed place of $L$. This explains why treating the norm as a mere union of supports could give the wrong answer.

For each nonempty subset $I$ of embeddings form the Zariski closure of the multiples of $(P_i)_{i\in I}$, its identity component $C_I$ and its component count $h_I$ as in the [joint calculation](../orbits/JOINT-CONTACTS.md#the-other-case-has-a-main-term). When $\dim C_I=1$ let $d_I$ be the degree of its projection to any one of the factors. It is independent of the choice since all the canonical heights of the conjugate marks agree and are positive. Put
$$
       A(n)=
       \sum_{\substack{\varnothing\ne I,\ \dim C_I=1\\ h_I\mid n}}
                 \frac{(-1)^{|I|+1}}{d_I}.
$$
The singleton terms are all one. This is a fixed periodic function with rational values. Under arithmetic realization, with $\lambda=\hat h_E(P)$,
$$
 \boxed{\quad
      \log\operatorname{rad} b_n=A(n)\lambda n^2+o(n^2),\qquad
      \log\#\operatorname{Nil}(\mathbf Z/b_n)
                     =(d-A(n))\lambda n^2+o(n^2).
        \quad}                                                        \tag{2}
$$
Indeed the reduced support in (1) is a union. Apply inclusion-exclusion to its normalized log mass in $L$. Each intersection is the radical of the gcd ideal. For $\dim C_I>1$ it has negligible mass by the independent-pair bound. Otherwise the mass is $\mathbf1_{h_I\mid n}\lambda n^2/d_I+o(n^2)$ by (4) of the joint calculation and the singleton estimate on $C_I$. Restricting from the normalized sum in $L$ back to rational primes gives the first equality. The total log mass before reduction is $d\lambda n^2+o(n^2)$ unconditionally, proving the second. The inequalities $1\le A(n)\le d$ also follow by comparing the union with one singleton and with their sum along each progression. When $E,P$ are already defined over $\mathbf Q$ every conjugate agrees, so $A(n)=1$.

A single dependent pair with $h_I\mid n$ forces loss at least $\lambda n^2/d_I+o(n^2)$ along those multiples **even without** arithmetic realization. At each place the loss on the product ideal is at least the minimum of their positive orders, and the full gcd has that asymptotic by the unconditional part of (4). Conversely, under realization, the loss is subquadratic for all $n$ precisely when every pair of conjugates has dense joint orbit. Full independence of all $d$ conjugates is a stronger hypothesis than needed.

## Which field does a collision detect?

For marked curves over $L$, use the equivalence relation of being isomorphic in the isogeny category with the point in $E(L)\otimes\mathbf Q$. Explicitly a nonzero homomorphism must carry a nonzero multiple of one mark to a nonzero multiple of the other. The relation is symmetric by dual isogenies and transitive by composition. It is exactly $\dim C_{\{i,j\}}=1$ for a pair. One direction uses the relation to put the orbit in a one-dimensional kernel. For the other compose the dual of the first projection of $C$ with its second projection and use the component multiplier $h$. Clearing torsion does not change the criterion.

Let $G=\operatorname{Gal}(L/\mathbf Q)$ and $H$ the stabilizer of this equivalence class of $(E,P)$. It contains $\operatorname{Gal}(L/K)$. Put $F=L^H\subseteq K$. The class actually **descends** to $F$. Here is an argument that avoids choosing isogenies or their scalar representatives.

Take the Weil restriction $\operatorname{Res}_{K/F} E$ with its $F$-point $T$ given by $P$. After extension to $L$ its components are precisely the factors indexed by embeddings fixing $F$, all in one equivalence class. The identity component $C$ of the closure of the multiples of $T$ is an elliptic curve over $F$. Indeed its projections are surjective, and its dimension is at most one because all pair images with the first factor are curves finite over that factor. With $h$ the component count, $[h]T\in C(F)$ is a nontorsion mark mapping over $K$ to $[h]P$ under the corresponding projection. This constructs a representative over $F$ up to the allowed multiples. Any field of definition of the class inside $L$ contains $F$ by the stabilizer condition. The class relation between marks defined over $L$ does not change after enlarging $L$, since a map sending the specified nonzero multiples is unique on a dense orbit and descends. Thus the construction is compatible through intermediate fields.

Under realization the subgroup $H$ can be read from the **full paired ideals** by
$$
 \sigma\in H
 \quad\Longleftrightarrow\quad
 \limsup_n
   \frac{\log\mathrm N_L\gcd(B_n\mathcal O_L,\sigma(B_n\mathcal O_L))}
        {n^2}>0 .
$$
This is a consequence of (3)–(4) of [joint contacts](../orbits/JOINT-CONTACTS.md). Passing the **strict half-share** test there in both directions instead detects the actual marked isomorphism class. The [sparse directed loss](CONTACT-LOSS.md) gives both distinctions unconditionally using a different scale. The scalar sequence $b_n$ alone need not retain individual conjugacy labels. In particular no assertion here identifies $H$ from scalar norms alone.

## A prediction at each first rank

Suppose all pairs are independent. For each $n$ use the ideal $F_n$ obtained by saturating $B_n$ against the product of $B_{n/q}$ over rational primes $q\mid n$. Thus ranks are assigned to **places of $K$** before taking norms. Under realization
$$
 \log\operatorname{rad}\mathrm N F_n
                  = d\lambda J_2(n)+o(n^2),\qquad
             J_2(n)=n^2\prod_{q\mid n}(1-q^{-2}).
$$
Indeed outside the fixed omissions the formal logarithm gives $m_{w,n}=m_{w,r_w}+w(n/r_w)$ at a return with $r_w\mid n$. The total normalized log weight of the return corrections is at most $\log n$. Apply [Möbius inversion](../orbits/DIVISION-DEPTH.md#proof-of-the-proportions) to the full masses. Its error stays $o(n^2)$ by summability of $1/m^2$. Taking radicals of the norms then costs at most the loss in (2) since $F_n$ divides $B_n$.

Up to log weight $o(n^2)$ the mass here comes from **one place of degree one above each rational prime, with depth one**. Every other prime occurs to exponent $e\ge2$ in the norm, with $e\le2(e-1)$. If $K/\mathbf Q$ is Galois, these degree-one primes split completely. In particular there is a new degree-one place at every sufficiently large rank with the stated uniqueness **among contacts at that multiple**. We have not ruled out the same rational prime occurring via another place at an earlier, unrelated rank.

## A quadratic example with independent conjugates

Use $K=\mathbf Q(i)$, $E:y^2=x^3-2$, $P_0=(3,5)$, $R=(1,i)$ and
$$
                   P=P_0+R=(2-5i/2,(-5+23i)/4).
$$
The doubles of $P_0$ and of $(-1,1)$ on $y^2=x^3+2$ have nonintegral abscissae. The second rational point corresponds to $R$ up to sign by twisting. Thus both $P_0,R$ are nontorsion by Nagell–Lutz. The geometric endomorphisms of $E$ are defined over $\mathbf Q(\sqrt{-3})$, disjoint from $\mathbf Q(i)$. An automorphism fixing the endomorphisms and sending $i$ to $-i$ fixes $P_0$ and negates $R$. Adding and subtracting a relation with its conjugate gives separate endomorphisms killing $P_0$ and $R$, which must be zero. Thus $P,\bar P$ are independent over the endomorphism ring. A one-dimensional joint closure would give a relation, so $A(n)=2$. The predictions above concern primes $p\equiv1\bmod4$.

Contrast the point $R$ alone, where $\bar R=-R$. Now the joint group is the graph of negation. The coefficient $A(n)$ is one, and the norm is already a square away from the omissions because the denominator ideals of $R$ and its rational quadratic twist agree after scalar extension. The full marked curve need not descend just because the class up to multiples does.

For a finite check put $N=\mathrm N B_n$ away from 2 and 3 and $g^2=\mathrm N\gcd(B_n,\bar B_n)$ with the same exclusions. The [direct rational-coordinate calculation](../../scripts/check_joint_contacts.py) and [independent PARI ideal computation](../../scripts/verify_joint_contacts.gp) agree through 64.

| $n$ | $N$ | $g$ |
| ---: | ---: | ---: |
| 2 | 277 | 1 |
| 3 | 4232225 | 5 |
| 4 | 6021521744773 | 23 |
| 5 | 16185480175313955467641 | 29 |
| 6 | 2140082924240604836834617387925 | 55 |
| 7 | 28150075754684827401744343481330014528420081 | 1 |
| 8 | 88720681049878422151434762587815676958551297243670646597 | 414023 |

The prediction concerns the scale of the logarithm, so even the large common factor at eight is compatible with it. These finite values do not certify an asymptotic.

[Exact quadratic and isogeny cases](../../scripts/check_joint_contacts.py)
