# Passing from the plane to a finite grid

[Geometric input](PLANAR-INPUT.md) · [Rational height proof](RATIONAL-HEIGHT.md)

**Status.** This is a reworking for rational tensors of [OpenAI, *Adelic comparison for tensors and Hodge filtrations*, §A.4](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/build/main.tex#L919-L1173). The two grids, the line labels, smoothing and the minimality argument come from that section. Our local calculation averages over a distance parameter to get the microscopic estimate with a single difference of integrals. All geometric claims use the [spectral geometry inputs](PLANAR-INPUT.md#what-we-import).

## Statement

Use the minimal homogeneous plane $H$ of the [preceding note](PLANAR-INPUT.md#midpoints-and-a-minimal-plane). Fix a nonzero tensor $T$ at finitely many integral offsets $S\subset\mathbf Z^2$, including zero, and a finite menu of other tensors in its format. Let $l$ be the length of a tree joining $S$ and $W_*=1+4l$.

Choose a fine dyadic mesh $B$ of the **whole** unit square as the retained positions. The $J$-grid of mesh $1/J$ is a separate set of hidden sites. Put a copy of $T$ on $x+S/J$ for every grid origin $x$ where it fits. There are $J^2+O(J)$ such tiles. On each horizontal and vertical line of the grid include at each end an anchor in $B$ nearest that end. Divide the line into consecutive pieces with lengths in grid steps comparable to $\sqrt J$, consecutive pieces sharing one site. Include the anchors in the end pieces. For each piece share a label of size $q$ on **all** its sites. Call the product of these labels $L_J$ and the product including all tiles $G_J$. Put
$$
                   A=\log q,\qquad N=2A+H(T).
$$
There are $O(J^{3/2})$ labels and only $O(J)$ ends at retained sites. For fixed $q$, the log of the entrywise $\ell^1$ norm of $L_J$ is $o(J^2)$. The sum of the log dimensions at the retained sites is $O(J)$.

Normalize spectral functionals on $B$ by its Euclidean width. For some $q,B$ and an open neighborhood $\mathcal U$ of $H|_B$ in the ordinary spectrum, the following hold for all large $J$.

1. Every **blocked** extension of a member of $\mathcal U$ to the full list, with the same scale on $B$, satisfies $p(G_J)\ge (N-1)J$.
2. Every member of $\mathcal U$ has an **ordinary** extension $p$ with $p(L_J)\le(2A+1)J$ and tile widths at most $W_*/J$. At the tile origins there are $e_x\ge0$ with average at most one and
$$
              Jp(F\text{ at }x+S/J)\le H(F)+e_x
$$
for every nonzero $F$ on the fixed menu.

The first assertion is about *all* extensions for one order. The second requires the existence of just *one* extension for the other order. Their roles in the [height proof](RATIONAL-HEIGHT.md#two-comparisons-on-a-fixed-list-of-sites) are different.

## Looking at one cell

Consider maps $g_J$ on an open square into complete geodesic spectral spaces with Lipschitz constants at most $1+o(1)$. Assume the values at the images of every fixed configuration converge to $H$, hence distances converge uniformly on compact subsquares by the Lipschitz bound. Write $g=g_J$. For $x$ uniform on a compact interior subsquare and fixed rational offsets $w_i$, we claim the following.

* Scaled distances between the $g(x+w_i/J)$ converge in mean to their Euclidean values at $w_i$.
* For any fixed nonzero tensor at these points, the positive part of its value times $J$ minus $H$ at the $w_i$ tends to zero in mean.
* For blocked spaces the full difference tends to zero in mean.

Set $h=1/J$ and choose a fixed small interval $a\le u\le 2a$ of positive lengths such that the longer displacements used below stay inside the domain. For one vector $w$ use
$$
 f(x,u)=d(g(x),g(x+uw)),\qquad
 D(x,u)=\frac{f(x,u)-f(x+hw,u-h)}{h}.
$$
Both distances use the same far endpoint. Hence
$$
           D(x,u)\le h^{-1}d(g(x),g(x+hw))\le(1+o(1))|w|.
$$
The mean of $D$ over $x,u$ tends to $|w|$. Indeed $f-u|w|=o(1)$ uniformly. In the integral of its difference, the integration box and its translate overlap except for volume $O(h)$, so after division by $h$ this contributes $o(1)$. The difference quotient of $u|w|$ is exactly $|w|$. The uniform upper bound gives convergence of $D$ and the squeezed distance in mean. Use the same argument on boxes translated by $hw_i$ for pairwise distances.

Replace $g(x+hw)$ by the point at fraction $h/u$ along the geodesic from $g(x)$ to $g(x+uw)$. The squared midpoint inequality extended to arbitrary fractions bounds $h^{-2}$ times the squared displacement of this replacement by
$$
       (1-h/u)(1+o(1))|w|^2-2 fD/u+(h/u)D^2+f^2/u^2 .
$$
This follows by substituting $f-hD$ for the distance to the far end. The mean tends to zero, since all terms are bounded and $u\ge a$. The replacement at $w=0$ is exact. Make the replacements for all legs with the same $x,u$. Joint convexity from the coincident configuration bounds $J$ times the spectral value of the replacements by $1/u$ times the value at $g(x+uw_i)$. The latter bound converges to $H$ at the $w_i$, by translation invariance, homogeneity and uniform convergence on these compact parameter sets. The leg movement estimate proves the second assertion.

If the third fails, boundedness gives a fixed deficit on sets of positive area along a subsequence. Choose points of these sets where the first two estimates hold asymptotically on increasing finite lists of tests. There are countably many rational tensors and rational offsets, and the first two estimates hold in measure. By a diagonal subsequence the scaled values give a coherent blocked functional on the rational plane with Euclidean distances, dominated by $H$ and strictly smaller on one test. Extend it by the movement bound to the whole plane. This contradicts minimality.

## Smoothing the placement

Take dyadic meshes refining to the square and neighborhoods imposing convergence on every fixed dyadic test as well as a uniform additive distance error tending to zero on the meshes. Such choices require only finitely many conditions at each refinement. Let $b(x)$ be the position of a nearest anchor in the spectral enlargement. Suppose a step map $f$ with finite image has $\int d(f(x),b(x))\,dx=o(1)$. Take its barycenter against a smooth, radial, radially nonincreasing probability kernel of small fixed radius centered at $x$. Work away from the edge, and denote the result by $g(x)$.

We use the barycenter minimizing the mean squared distance. For finite distributions existence follows by taking a minimizing sequence and applying the squared midpoint inequality to show it is Cauchy. The inequality along segments gives the variance bound
$\mathbf E d(y,X)^2\ge\mathbf E d(b_X,X)^2+d(y,b_X)^2$
at the minimizer $b_X$. To see Jensen's inequality here, take independent samples and form successive geodesic means by moving a fraction $1/n$ toward sample $n$. The squared distance inequality and variance bound give expected squared distance to $b_X$ at most $\mathbf E d(b_X,X)^2/n$ by induction. Convexity along each update and continuity on the bounded configurations in use give Jensen by passing to the limit. Apply this also in products, whose barycenters are taken componentwise. In particular distance between barycenters is at most the mean distance under any coupling, and a jointly convex spectral value on barycenters is at most its average on the coupled configurations.

For $f=b$ the smoothed point is uniformly $o(1)$ from the anchor at its center. One verification is to approximate the kernel by the masses on a fixed fine partition, incurring at most the partition diameter plus the mesh errors by coupling. For fixed many atoms take a metric ultralimit of any counterexamples with convergent centers. The meshes there give a Euclidean square. The barycenter of the atoms lies in that square since projection to the closed convex square decreases distances to it. The finite barycenters converge there by the minimizing property, including with varying weights, and the Euclidean mean of the original kernel is its center. Shrink the partition diameter. For general $f$ the further error is at most the supremum of the kernel times $\int d(f,b)$. Thus all macroscopic spectral values converge by dyadic approximation and the movement bound.

For two centers differing by $h$, couple the common mass identically and reflect the remaining mass in their perpendicular bisector. Radial monotonicity puts the excess on the corresponding nearer side. Displacements are nonnegative multiples of $h$, with mean length exactly $|h|$ by the means of the two kernels. The excess densities are $O(|h|)$ by smoothness. Thus on that excess the integrated errors from $d(f,b)$ and the additive mesh error are $o(1)|h|$. Barycenter contraction proves $\operatorname{Lip}(g)\le1+o(1)$.

## The two extensions

For the upper estimate fix $A$, refine the meshes and take $J\to\infty$. Smooth the anchor map in an ordinary enlargement and precompose with a homothety of ratio $r<1$ about the center of the square. Use radius small enough that the resulting map is defined on a slightly enlarged square. Apply the one-cell estimate after rescaling values by $1/r$. Before this rescaling the limiting upper bounds are $rH(F)\le H(F)$. Assign hidden sites using the map after a common uniform random shift in a grid cell. The tree length gives the tile width bound. The average positive excess for a finite menu has expectation tending to zero by integrating over the shifted grid cells, hence some shift works. The sum of widths along each line is bounded by the length of its path including jumps to the anchors, at most $1+O(1-r)+o(1)$. Choose $r$ sufficiently near one for the fixed $A$. This proves the upper estimate for sufficiently fine meshes and neighborhoods and large enough $J$ by contradiction along sequences.

For the lower estimate suppose there were no simultaneous choices. Let $A$ tend to infinity. Choose refinements as above satisfying the upper estimate, with meshes and distance errors $o(1/A)$, and blocked counterexamples for arbitrarily large $J$ for each choice. We may take $J$ arbitrarily large compared to $A$. In a blocked enlargement the labels cost at least $(2A-o(1))J$ by endpoint distances. On each line the sum of piece diameters minus the distance between end anchors is nonnegative. These excesses have mean tending to zero over lines since the tiles have nonnegative cost and $p(G_J)<(N-1)J$.

At a grid point the triangle excess relative to the line endpoints is at most the line excess plus the diameter of the piece containing the point. This last term has mean $O(J^{-1/2})$ times the bounded mean sum of diameters per line. The squared distance inequality therefore places almost every point close to both the row and column geodesics. More explicitly, for distances $a,b$ to endpoints at distance $d$ the point on their segment at fraction $a/(a+b)$ is at squared distance at most $ab(1-d^2/(a+b)^2)$, when $a+b>0$. On lines of small excess the distances are bounded. The grid point is close in measure to the corresponding anchor. Otherwise an ultralimit would give a point on the two limiting orthogonal segments of the Euclidean square different from their intersection. A bound by a constant plus the line excess upgrades this to mean convergence.

Use the hidden position at the lower-left grid corner on each cell as the step map for smoothing. On a fixed compact interior subsquare $Q$, the blocked one-cell calculation gives convergence of the integral of $J$ times the smoothed tile value to $|Q|H(T)$. By Jensen's inequality, using the same shift on all legs, this integral is at most
$$
                 J^{-1}\sum_{\rm tiles} p(T\text{ on that tile}).
$$
Indeed the offsets are integral grid displacements, so the unsmoothed values are constant within each cell. Each cell has integrated convolution weight at most its area $J^{-2}$. All costs are nonnegative. Choose the smoothing radius small and $Q$ large enough that the loss from $H(T)$ is less than $1/2$. Adding the label lower bound contradicts the assumed counterexamples. This proves the two estimates.
