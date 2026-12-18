---
layout: modern
permalink: /publications/
title: "Publications"
nav_key: publications
description: "Selected publications by Yiping Lu in machine learning, scientific computing, optimization, probability, statistics, and numerical algorithms."
---

<header class="page-intro">
  <div class="shell publication-heading">
    <h1>Publications</h1>
    <a href="https://scholar.google.com/citations?user=NmhvVBgAAAAJ">Complete list on Google Scholar <span aria-hidden="true">↗</span></a>
  </div>
</header>

<section class="section">
  <div class="shell">
    <div class="publication-tools" aria-label="Publication filters">
      <label>
        <span class="sr-only">Search publications</span>
        <input class="publication-search" type="search" placeholder="Search title, author, venue, or year">
      </label>
      <div class="filter-row">
        <button class="filter-button" type="button" data-filter="all" aria-pressed="true">All</button>
        <button class="filter-button" type="button" data-filter="generative" aria-pressed="false">Generative AI</button>
        <button class="filter-button" type="button" data-filter="sciml" aria-pressed="false">Scientific ML</button>
        <button class="filter-button" type="button" data-filter="optimization" aria-pressed="false">Optimization</button>
        <button class="filter-button" type="button" data-filter="probability" aria-pressed="false">Probability</button>
        <button class="filter-button" type="button" data-filter="robust" aria-pressed="false">ML Theory</button>
      </div>
    </div>

    <div class="paper-list">
      <article class="paper" data-category="generative probability" data-pokemon="Lucario">
        <a class="paper-figure" href="/assets/figures/papers/stein-guidance.svg" title="Enlarge diagram">
          <img src="/assets/figures/papers/stein-guidance.svg" width="240" height="140" alt="Pairs of value queries guide a diffusion path toward a peak." loading="eager" decoding="async">
        </a>
        <div class="paper-context">
          <span class="paper-year">2026</span>
          <span class="paper-tag">Generative AI</span>
        </div>
        <div>
          <h3><a href="https://arxiv.org/abs/2611.28654">Stein Guidance without Gradients: Discretization Uniform Diffusion Inference Time Scaling beyond Particle SMC</a></h3>
          <p class="paper-authors">Youheng Zhu, Chenyang Wang, Minshuo Chen, <strong>Yiping Lu</strong></p>
          <p class="paper-note">Stein Guidance steers diffusion with as few as two value queries per step and corrects bias over the full path. <a href="/blog/diffusion-urge-stein/">Blog post</a></p>
        </div>
      </article>

      <article class="paper" data-category="probability optimization" data-pokemon="Piplup">
        <a class="paper-figure" href="/assets/figures/papers/dikin-walk.svg" title="Enlarge diagram">
          <img src="/assets/figures/papers/dikin-walk.svg" width="240" height="140" alt="Local ellipses change shape as a random walk approaches the boundary of a polytope." loading="eager" decoding="async">
        </a>
        <div class="paper-context">
          <span class="paper-year">2026</span>
          <span class="paper-tag">Sampling</span>
        </div>
        <div>
          <h3><a href="/files/QuadraticDikinwalk.pdf">Quadratic Mixing for the Lee–Sidford Dikin Walk</a></h3>
          <p class="paper-authors"><strong>Yiping Lu</strong>, arxiv forever</p>
          <p class="paper-note">Up to logarithmic factors, the mixing time of this walk on a polytope is at most quadratic in its dimension.</p>
        </div>
      </article>

      <article class="paper" data-category="robust probability" data-pokemon="Pachirisu">
        <a class="paper-figure" href="/assets/figures/papers/heavy-tails.svg" title="Enlarge diagram">
          <img src="/assets/figures/papers/heavy-tails.svg" width="240" height="140" alt="Shading highlights the heavier tails of the Cauchy density compared with a Gaussian density." loading="eager" decoding="async">
        </a>
        <div class="paper-context">
          <span class="paper-year">2026</span>
          <span class="paper-tag">Statistics</span>
        </div>
        <div>
          <h3><a href="https://arxiv.org/abs/2607.09547">High Dimensional Interpolators Can Be Fragile: Heavy Tails and High Dimensional Large Deviations</a></h3>
          <p class="paper-authors">Youheng Zhu, <strong>Yiping Lu</strong></p>
          <p class="paper-note">Ridgeless regression can predict well on average yet make extreme errors far more often than ridge regression.</p>
        </div>
      </article>

      <article class="paper" data-category="probability" data-pokemon="Victini">
        <a class="paper-figure" href="/assets/figures/papers/signed-bar.svg" title="Enlarge diagram">
          <img src="/assets/figures/papers/signed-bar.svg" width="240" height="140" alt="Oblique reflections push a path back into the positive quadrant at each boundary." loading="lazy" decoding="async">
        </a>
        <div class="paper-context">
          <span class="paper-year">2026</span>
          <span class="paper-tag">Probability</span>
        </div>
        <div>
          <h3><a href="https://arxiv.org/abs/2607.03639">An AI Assisted Solution to the Signed BAR Conjecture</a></h3>
          <p class="paper-authors"><strong>Yiping Lu</strong>, Youheng Zhu</p>
          <p class="paper-note">We prove uniqueness for signed BAR solutions under the conditions of Harrison and Reiman and construct counterexamples beyond them.</p>
        </div>
      </article>

      <article class="paper" data-category="optimization" data-pokemon="Miraidon">
        <a class="paper-figure" href="/assets/figures/papers/optimizer-width.svg" title="Enlarge diagram">
          <img src="/assets/figures/papers/optimizer-width.svg" width="240" height="140" alt="A highlighted row and column show how the same normalization acts at two network widths." loading="lazy" decoding="async">
        </a>
        <div class="paper-context">
          <span class="paper-year">2026</span>
          <span class="paper-tag">Optimization</span>
        </div>
        <div>
          <h3><a href="https://arxiv.org/abs/2603.09952">On the Width Scaling of Neural Optimizers Under Matrix Operator Norms I</a></h3>
          <p class="paper-authors">Ruihan Xu, Jiajin Li, <strong>Yiping Lu</strong></p>
          <p class="paper-note">MOGA normalizes rows or columns so a learning rate tuned on a narrow network can transfer to a wider one. <a href="/files/MOGA.pdf">Slides</a></p>
        </div>
      </article>

      <article class="paper" data-category="generative probability" data-pokemon="Zorua">
        <a class="paper-figure" href="/assets/figures/papers/urge.svg" title="Enlarge diagram">
          <img src="/assets/figures/papers/urge.svg" width="240" height="140" alt="After resampling, several particles share an ancestor. One complete path is highlighted." loading="lazy" decoding="async">
        </a>
        <div class="paper-context">
          <span class="paper-year">ICML 2026</span>
          <span class="paper-tag">Generative AI</span>
        </div>
        <div>
          <h3><a href="https://arxiv.org/abs/2605.17850">Simple Unbiased Derivative Free Inference Time Scaling for Diffusion Models via Sequential Monte Carlo on Path Measures</a></h3>
          <p class="paper-authors">Chenyang Wang, Weizhong Wang, Yinuo Ren, Jose Blanchet, <strong>Yiping Lu</strong></p>
          <p class="paper-note">URGE assigns weights to entire diffusion paths and resamples them without computing gradients.</p>
        </div>
      </article>

      <article class="paper" data-category="generative" data-pokemon="Gimmighoul">
        <a class="paper-figure" href="/assets/figures/papers/reward-model.svg" title="Enlarge diagram">
          <img src="/assets/figures/papers/reward-model.svg" width="240" height="140" alt="Estimated rewards guide the choice of a branch in a tree of candidate solutions." loading="lazy" decoding="async">
        </a>
        <div class="paper-context">
          <span class="paper-year">ICML 2026</span>
          <span class="paper-tag">Generative AI</span>
        </div>
        <div>
          <h3><a href="https://arxiv.org/abs/2602.01381">On the Power of Approximate Reward Models for Inference Time Scaling</a></h3>
          <p class="paper-authors">Youheng Zhu, <strong>Yiping Lu</strong></p>
          <p class="paper-note">For reasoning chains of length T, a Bellman error of order 1/T lets sequential Monte Carlo cut exponential cost to polynomial cost.</p>
        </div>
      </article>

      <article class="paper" data-category="generative probability" data-pokemon="Finizen">
        <a class="paper-figure" href="/assets/figures/papers/surge.svg" title="Enlarge diagram">
          <img src="/assets/figures/papers/surge.svg" width="240" height="140" alt="An observation constrains one coordinate of a particle cloud. The updated cloud concentrates near the observed value." loading="lazy" decoding="async">
        </a>
        <div class="paper-context">
          <span class="paper-year">ICML 2026</span>
          <span class="paper-tag">Generative AI</span>
        </div>
        <div>
          <h3><a href="https://arxiv.org/abs/2605.18745">SURGE: Unbiased Data Assimilation for Diffusion Models via Particle Filtering</a></h3>
          <p class="paper-authors">Lifu Wei, Yinuo Ren, Naichen Shi, <strong>Yiping Lu</strong></p>
          <p class="paper-note">SURGE uses noisy observations to guide a diffusion model, then reweights trajectories to correct the resulting bias.</p>
        </div>
      </article>

      <article class="paper" data-category="sciml probability" data-pokemon="Rotom">
        <a class="paper-figure" href="/assets/figures/papers/scasml.svg" title="Enlarge diagram">
          <img src="/assets/figures/papers/scasml.svg" width="240" height="140" alt="Local corrections move an approximate PDE solution toward a calibrated curve." loading="lazy" decoding="async">
        </a>
        <div class="paper-context">
          <span class="paper-year">ICLR 2026</span>
          <span class="paper-tag">Scientific ML</span>
        </div>
        <div>
          <h3><a href="https://arxiv.org/abs/2504.16172">Physics Informed Inference Time Scaling via Simulation Calibrated Scientific Machine Learning</a></h3>
          <p class="paper-authors">Zexi Fan, Yan Sun, Shihao Yang, <strong>Yiping Lu</strong></p>
          <p class="paper-note">SCaSML simulates a second PDE for the error of a trained solver and corrects its predictions without retraining. <a href="/files/scasml.pdf">Slides</a></p>
        </div>
      </article>

      <article class="paper" data-category="sciml optimization" data-pokemon="Glaceon">
        <a class="paper-figure" href="/assets/figures/papers/pinn-geometry.svg" title="Enlarge diagram">
          <img src="/assets/figures/papers/pinn-geometry.svg" width="240" height="140" alt="The same linear objective selects different directions on a Euclidean ball and a square norm ball." loading="lazy" decoding="async">
        </a>
        <div class="paper-context">
          <span class="paper-year">2025</span>
          <span class="paper-tag">Scientific ML</span>
        </div>
        <div>
          <h3>Unveiling the Scaling Law of PINNs under Non Euclidean Geometry</h3>
          <p class="paper-authors">Jasen Lai, Sifan Wang, Chunmei Wang, <strong>Yiping Lu</strong></p>
          <p class="paper-note">A descent rule inspired by Muon reveals how the prediction error of a PINN falls as the network widens.</p>
        </div>
      </article>

      <article class="paper" data-category="optimization" data-pokemon="Grafaiai">
        <a class="paper-figure" href="/assets/figures/papers/low-rank.svg" title="Enlarge diagram">
          <img src="/assets/figures/papers/low-rank.svg" width="240" height="140" alt="A rank two matrix factors into a matrix with two columns and one with two rows." loading="lazy" decoding="async">
        </a>
        <div class="paper-context">
          <span class="paper-year">2025</span>
          <span class="paper-tag">Linear Algebra</span>
        </div>
        <div>
          <h3><a href="https://arxiv.org/abs/2502.07993">What Is a Sketch and Precondition Derivation for Low Rank Approximation?</a></h3>
          <p class="paper-authors">Ruihan Xu, <strong>Yiping Lu</strong></p>
          <p class="paper-note">A random sketch preconditions inverse iteration so that larger sketches speed up convergence to the leading eigenspace. <a href="/files/sketchandprecondition.pdf">Slides</a></p>
        </div>
      </article>

      <article class="paper" data-category="optimization" data-pokemon="Tinkaton">
        <a class="paper-figure" href="/assets/figures/papers/refinement.svg" title="Enlarge diagram">
          <img src="/assets/figures/papers/refinement.svg" width="240" height="140" alt="Successive corrections bring an approximate solution closer to the intersection of two linear constraints." loading="lazy" decoding="async">
        </a>
        <div class="paper-context">
          <span class="paper-year">AISTATS 2025</span>
          <span class="paper-tag">Linear Algebra</span>
        </div>
        <div>
          <h3><a href="/files/SIRR.pdf">Randomized Iterative Solver as Iterative Refinement: A Simple Fix toward Backward Stability</a></h3>
          <p class="paper-authors">Ruihan Xu, <strong>Yiping Lu</strong></p>
          <p class="paper-note">SIRR combines iterative and recursive refinement to reduce the backward error of randomized least squares solvers.</p>
        </div>
      </article>

      <article class="paper" data-category="probability" data-pokemon="Emolga">
        <a class="paper-figure" href="/assets/figures/papers/orthogonal-bootstrap.svg" title="Enlarge diagram">
          <img src="/assets/figures/papers/orthogonal-bootstrap.svg" width="240" height="140" alt="The target splits into a projected component and an orthogonal remainder for simulation." loading="lazy" decoding="async">
        </a>
        <div class="paper-context">
          <span class="paper-year">ICML 2024</span>
          <span class="paper-tag">Uncertainty</span>
        </div>
        <div>
          <h3>Orthogonal Bootstrap: Efficient Simulation of Input Uncertainty</h3>
          <p class="paper-authors">Kaizhao Liu, Jose Blanchet, Lexing Ying, <strong>Yiping Lu</strong></p>
          <p class="paper-note">Computing the linear contribution analytically leaves only the orthogonal remainder to estimate by simulation.</p>
        </div>
      </article>

      <article class="paper" data-category="probability optimization" data-pokemon="Zoroark">
        <a class="paper-figure" href="/assets/figures/papers/synthetic-controls.svg" title="Enlarge diagram">
          <img src="/assets/figures/papers/synthetic-controls.svg" width="240" height="140" alt="Two groups project onto the principal axis with the same mean, marked by the central ring." loading="lazy" decoding="async">
        </a>
        <div class="paper-context">
          <span class="paper-year">UAI 2024 · Oral</span>
          <span class="paper-tag">Experiment Design</span>
        </div>
        <div>
          <h3><a href="https://arxiv.org/abs/2211.15241">Synthetic Principal Component Design: Fast Covariate Balancing with Synthetic Controls</a></h3>
          <p class="paper-authors"><strong>Yiping Lu</strong>, Jiajin Li, Lexing Ying, Jose Blanchet</p>
          <p class="paper-note">A spectral algorithm uses outcomes observed before treatment to balance the treatment and control groups.</p>
        </div>
      </article>

      <article class="paper" data-category="optimization robust" data-pokemon="Serperior">
        <a class="paper-figure" href="/assets/figures/papers/resnet-generalization.svg" title="Enlarge diagram">
          <img src="/assets/figures/papers/resnet-generalization.svg" width="240" height="140" alt="Training samples and new samples are shown as filled and open circles around a learned decision boundary." loading="lazy" decoding="async">
        </a>
        <div class="paper-context">
          <span class="paper-year">ICLR 2024 · Spotlight</span>
          <span class="paper-tag">Deep Learning</span>
        </div>
        <div>
          <h3><a href="https://openreview.net/forum?id=tMzPZTvz2H">Generalization Guarantees of Deep ResNets in the Mean Field Regime</a></h3>
          <p class="paper-authors">Yihang Chen, Fanghui Liu, <strong>Yiping Lu</strong>, Grigorios Chrysos, Volkan Cevher</p>
          <p class="paper-note">We bound the generalization error of deep ResNets by tracking how their Gram matrix changes during training.</p>
        </div>
      </article>

      <article class="paper" data-category="probability sciml" data-pokemon="Leafeon">
        <a class="paper-figure" href="/assets/figures/papers/control-variates.svg" title="Enlarge diagram">
          <img src="/assets/figures/papers/control-variates.svg" width="240" height="140" alt="Vertical segments show the residual left after subtracting a regression fit from each sample." loading="lazy" decoding="async">
        </a>
        <div class="paper-context">
          <span class="paper-year">NeurIPS 2023</span>
          <span class="paper-tag">Monte Carlo</span>
        </div>
        <div>
          <h3><a href="https://arxiv.org/abs/2305.16527">When Can Regression Adjusted Control Variates Help?</a></h3>
          <p class="paper-authors">Jose Blanchet, Haoxuan Chen, <strong>Yiping Lu</strong>, Lexing Ying</p>
          <p class="paper-note">Regression can accelerate Monte Carlo integration for smooth functions, but rare extremes can erase the gain.</p>
        </div>
      </article>

      <article class="paper" data-category="sciml" data-pokemon="Turtwig">
        <a class="paper-figure" href="/assets/figures/papers/multilevel-kernel.svg" title="Enlarge diagram">
          <img src="/assets/figures/papers/multilevel-kernel.svg" width="240" height="140" alt="Three nested resolutions capture progressively finer structure in the same kernel." loading="lazy" decoding="async">
        </a>
        <div class="paper-context">
          <span class="paper-year">ICLR 2023 · Spotlight</span>
          <span class="paper-tag">Operator Learning</span>
        </div>
        <div>
          <h3><a href="https://arxiv.org/abs/2209.14430">Minimax Optimal Kernel Operator Learning via Multilevel Training</a></h3>
          <p class="paper-authors">Jikai Jin, <strong>Yiping Lu</strong>, Jose Blanchet, Lexing Ying</p>
          <p class="paper-note">Learning different spectral components at different resolutions achieves the optimal rate for estimating linear operators between function spaces. <a href="/files/oplearning.pdf">Slides</a></p>
        </div>
      </article>

      <article class="paper" data-category="sciml" data-pokemon="Koraidon">
        <a class="paper-figure" href="/assets/figures/papers/sobolev.svg" title="Enlarge diagram">
          <img src="/assets/figures/papers/sobolev.svg" width="240" height="140" alt="The green curve and its red derivative are sampled at the same locations." loading="lazy" decoding="async">
        </a>
        <div class="paper-context">
          <span class="paper-year">NeurIPS 2022</span>
          <span class="paper-tag">Scientific ML</span>
        </div>
        <div>
          <h3><a href="https://arxiv.org/abs/2205.07331">Sobolev Acceleration and Statistical Optimality for Learning Elliptic Equations via Gradient Descent</a></h3>
          <p class="paper-authors"><strong>Yiping Lu</strong>, Jose Blanchet, Lexing Ying</p>
          <p class="paper-note">Including derivatives in the loss can reduce the number of training passes needed to reach optimal statistical accuracy.</p>
        </div>
      </article>

      <article class="paper" data-category="sciml" data-pokemon="Oshawott">
        <a class="paper-figure" href="/assets/figures/papers/elliptic-pde.svg" title="Enlarge diagram">
          <img src="/assets/figures/papers/elliptic-pde.svg" width="240" height="140" alt="Interior samples lie on a solution surface with zero boundary values." loading="lazy" decoding="async">
        </a>
        <div class="paper-context">
          <span class="paper-year">ICLR 2022</span>
          <span class="paper-tag">Scientific ML</span>
        </div>
        <div>
          <h3><a href="https://arxiv.org/abs/2110.06897">Machine Learning for Elliptic PDEs: Fast Rate Generalization Bound, Neural Scaling Law and Minimax Optimality</a></h3>
          <p class="paper-authors"><strong>Yiping Lu</strong>, Haoxuan Chen, Jianfeng Lu, Lexing Ying, Jose Blanchet</p>
          <p class="paper-note">For a model Schrödinger equation, both PINNs and a modified Deep Ritz method attain the minimax error rate. <a href="/files/mlpde.pdf">Slides</a></p>
        </div>
      </article>

      <article class="paper" data-category="robust optimization" data-pokemon="Clodsire">
        <a class="paper-figure" href="/assets/figures/papers/neural-collapse.svg" title="Enlarge diagram">
          <img src="/assets/figures/papers/neural-collapse.svg" width="240" height="140" alt="Three classes contract to the vertices of an equilateral triangle. Their centers are 120 degrees apart." loading="lazy" decoding="async">
        </a>
        <div class="paper-context">
          <span class="paper-year">ICLR 2022</span>
          <span class="paper-tag">ML Theory</span>
        </div>
        <div>
          <h3><a href="https://arxiv.org/abs/2110.02796">An Unconstrained Layer Peeled Perspective on Neural Collapse</a></h3>
          <p class="paper-authors">Wenlong Ji, <strong>Yiping Lu</strong>, Yiliang Zhang, Zhun Deng, Weijie J. Su</p>
          <p class="paper-note">In a model of the final layer, every global optimum exhibits neural collapse and every other critical point is a strict saddle.</p>
        </div>
      </article>

      <article class="paper" data-category="robust" data-pokemon="Fuecoco">
        <a class="paper-figure" href="/assets/figures/papers/importance-tempering.svg" title="Enlarge diagram">
          <img src="/assets/figures/papers/importance-tempering.svg" width="240" height="140" alt="Different margins separate a small group and a large group from the decision boundary." loading="lazy" decoding="async">
        </a>
        <div class="paper-context">
          <span class="paper-year">2022</span>
          <span class="paper-tag">ML Theory</span>
        </div>
        <div>
          <h3><a href="https://arxiv.org/abs/2209.08745">Importance Tempering: Group Robustness for Overparameterized Models</a></h3>
          <p class="paper-authors"><strong>Yiping Lu</strong>, Wenlong Ji, Zachary Izzo, Lexing Ying</p>
          <p class="paper-note">Choosing a separate temperature for each group can prevent minority classes from collapsing during training.</p>
        </div>
      </article>

      <article class="paper" data-category="optimization sciml" data-pokemon="Servine">
        <a class="paper-figure" href="/assets/figures/papers/mean-field-resnet.svg" title="Enlarge diagram">
          <img src="/assets/figures/papers/mean-field-resnet.svg" width="240" height="140" alt="A population evolves with network depth. Four slices show the distribution at different layers." loading="lazy" decoding="async">
        </a>
        <div class="paper-context">
          <span class="paper-year">ICML 2020</span>
          <span class="paper-tag">Optimization</span>
        </div>
        <div>
          <h3><a href="https://arxiv.org/abs/2003.05508">A Mean Field Analysis of Deep ResNet and Beyond</a></h3>
          <p class="paper-authors"><strong>Yiping Lu</strong>, Chao Ma, Yulong Lu, Jianfeng Lu, Lexing Ying</p>
          <p class="paper-note">In our continuum model of deep residual networks, every local minimum is also a global minimum.</p>
        </div>
      </article>

      <article class="paper" data-category="robust optimization" data-pokemon="Luxray">
        <a class="paper-figure" href="/assets/figures/papers/yopo.svg" title="Enlarge diagram">
          <img src="/assets/figures/papers/yopo.svg" width="240" height="140" alt="A full backward pass supplies information for repeated local updates at the first layer." loading="lazy" decoding="async">
        </a>
        <div class="paper-context">
          <span class="paper-year">NeurIPS 2019</span>
          <span class="paper-tag">ML Theory</span>
        </div>
        <div>
          <h3><a href="https://arxiv.org/abs/1905.00877">You Only Propagate Once: Painless Adversarial Training Using Maximal Principle</a></h3>
          <p class="paper-authors">Dinghuai Zhang, Tianyuan Zhang, <strong>Yiping Lu</strong>, Zhanxing Zhu, Bin Dong</p>
          <p class="paper-note">YOPO reuses one backward pass through the full network to update an adversarial perturbation several times at the first layer.</p>
        </div>
      </article>

      <article class="paper" data-category="sciml" data-pokemon="Floragato">
        <a class="paper-figure" href="/assets/figures/papers/symbolic-pde.svg" title="Enlarge diagram">
          <img src="/assets/figures/papers/symbolic-pde.svg" width="240" height="140" alt="A stencil estimates derivatives, which a symbolic network combines into the Burgers equation." loading="lazy" decoding="async">
        </a>
        <div class="paper-context">
          <span class="paper-year">JCP 2019</span>
          <span class="paper-tag">Scientific ML</span>
        </div>
        <div>
          <h3><a href="https://arxiv.org/abs/1812.04426">PDE-Net 2.0: Learning PDEs from Data with A Numeric-Symbolic Hybrid Deep Network</a></h3>
          <p class="paper-authors">Zichao Long, <strong>Yiping Lu</strong>, Bin Dong</p>
          <p class="paper-note">A symbolic network combines learned differential operators into an explicit equation that predicts how a system evolves.</p>
        </div>
      </article>

      <article class="paper" data-category="sciml" data-pokemon="Sprigatito">
        <a class="paper-figure" href="/assets/figures/papers/pde-net.svg" title="Enlarge diagram">
          <img src="/assets/figures/papers/pde-net.svg" width="240" height="140" alt="A local difference stencil acts on a spatial field to model its evolution over one time step." loading="lazy" decoding="async">
        </a>
        <div class="paper-context">
          <span class="paper-year">ICML 2018</span>
          <span class="paper-tag">Scientific ML</span>
        </div>
        <div>
          <h3><a href="https://arxiv.org/abs/1710.09668">PDE Net: Learning PDEs from Data</a></h3>
          <p class="paper-authors">Zichao Long, <strong>Yiping Lu</strong>, Xianzhong Ma, Bin Dong</p>
          <p class="paper-note">Constrained convolution filters learn spatial derivatives from data and help identify the equation governing the observed dynamics.</p>
        </div>
      </article>

      <article class="paper" data-category="sciml optimization" data-pokemon="Snivy">
        <a class="paper-figure" href="/assets/figures/papers/network-ode.svg" title="Enlarge diagram">
          <img src="/assets/figures/papers/network-ode.svg" width="240" height="140" alt="Discrete network layers follow an ODE trajectory. Arcs connect states two steps apart." loading="lazy" decoding="async">
        </a>
        <div class="paper-context">
          <span class="paper-year">ICML 2018</span>
          <span class="paper-tag">Deep Learning</span>
        </div>
        <div>
          <h3><a href="https://arxiv.org/abs/1710.10121">Beyond Finite Layer Neural Networks: Bridging Deep Architectures and Numerical Differential Equations</a></h3>
          <p class="paper-authors"><strong>Yiping Lu</strong>, Aoxiao Zhong, Quanzheng Li, Bin Dong</p>
          <p class="paper-note">Viewing residual layers as time steps leads to new network architectures based on linear multistep methods.</p>
        </div>
      </article>
    </div>
    <p class="paper-empty" hidden>No publications match this search.</p>
  </div>
</section>

<dialog class="paper-viewer" aria-labelledby="diagram-title" aria-describedby="diagram-caption">
  <div class="paper-viewer-body">
    <form method="dialog">
      <button type="submit" aria-label="Close diagram" autofocus>×</button>
    </form>
    <span class="eyebrow">Schematic</span>
    <h2 id="diagram-title" lang="en"></h2>
    <figure>
      <div class="diagram-canvas"></div>
      <figcaption id="diagram-caption"></figcaption>
    </figure>
  </div>
</dialog>
