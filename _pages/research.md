---
layout: modern
permalink: /research/
title: "Research"
nav_key: research
description: "Yiping Lu’s research on scaling laws for generative AI, reasoning, physical AI, machine learning theory, and differential equations for deep learning."
---

<header class="page-intro">
  <div class="shell research-heading">
    <h1>Research</h1>
    <a href="/publications/">Publications <span aria-hidden="true">→</span></a>
  </div>
</header>

<div class="shell research-index">
  <nav class="research-jumps" aria-label="Research directions">
    <a href="#optimization">GenAI Scaling Laws</a>
    <a href="#reasoning">Reasoning</a>
    <a href="#sciml">Physical AI</a>
    <a href="#ml-theory">ML Theory</a>
    <a href="#differential-equations">Differential Equations for Deep Learning</a>
  </nav>
  <section class="research-topic" id="optimization" aria-labelledby="scaling-title">
    <header>
      <h2 id="scaling-title">GenAI Scaling Laws</h2>
      <img src="/assets/figures/papers/optimizer-width.svg" width="240" height="140" alt="A highlighted row and column show how the same normalization acts at two network widths.">
    </header>
    <div>
      {% include optimizer-focus.html level=3 %}
      <h3>Width scaling through the optimizer</h3>
      <p>As a layer gets wider, changing each weight by the same amount can have a larger effect on its output. We use matrix operator norms to derive update rules that normalize rows or columns and yield smoothness bounds independent of width.</p>
      <div class="research-sources">
        <a href="https://arxiv.org/abs/2603.09952">Width scaling</a>
        <a href="/files/MOGA.pdf">MOGA slides</a>
        <a href="/files/row_norm_pku.pdf">Dimension dependence of neural optimizers</a>
      </div>

      <h3 class="depth-scaling">Depth scaling through the architecture</h3>
      <p>Updates across residual blocks can accumulate as we add layers. At fixed width, we prove that scaling each of the K residual branches by 1/K keeps the bound on L independent of depth when the branches satisfy uniform regularity conditions.</p>
      <div class="research-sources">
        <a href="https://arxiv.org/abs/2610.14344">Depth transfer</a>
      </div>

      <details class="other-research">
        <summary>Numerical linear algebra</summary>
        <p>Random projections can speed up a linear solver at the cost of precision. I use iterative refinement to recover that precision.</p>
        <div class="research-sources">
          <a href="https://arxiv.org/abs/2502.07993">Sketching and preconditioning</a>
          <a href="/files/sketchandprecondition.pdf">Slides on sketching</a>
          <a href="/files/SIRR.pdf">Randomized iterative refinement</a>
        </div>
      </details>
    </div>
  </section>

  <section class="research-topic" id="reasoning" aria-labelledby="reasoning-title">
    <header>
      <h2 id="reasoning-title">Reasoning</h2>
      <img src="/assets/figures/papers/reward-model.svg" width="240" height="140" loading="lazy" alt="Estimated rewards guide the choice of a branch in a tree of candidate solutions.">
    </header>
    <div>
      {% include research-focus.html topic="reasoning" level=3 %}
      <p id="inference">In diffusion models, we follow several denoising paths at once. URGE reweights entire paths to correct the bias introduced by steering samples toward a desired outcome, without evaluating reward gradients.</p>
      <div class="research-sources">
        <a href="https://arxiv.org/abs/2605.17850" translate="no">URGE</a>
        <a href="https://arxiv.org/abs/2605.18745" translate="no">SURGE</a>
        <a href="https://arxiv.org/abs/2611.28654">Stein Guidance without Gradients</a>
        <a data-blog-link href="/blog/diffusion-urge-stein/">Interactive notes</a>
      </div>
      {% include research-focus.html topic="bar" level=3 %}
    </div>
  </section>

  <section class="research-topic" id="sciml" aria-labelledby="physical-title">
    <header>
      <h2 id="physical-title">Physical AI</h2>
      <img src="/assets/figures/papers/elliptic-pde.svg" width="240" height="140" loading="lazy" alt="Interior samples lie on a solution surface with zero boundary values.">
    </header>
    <div>
      {% include research-focus.html topic="sciml" level=3 %}
      <h3>Learning solution operators</h3>
      <p>How many samples do we need to learn a solution operator? The answer depends on the smoothness of the solutions and how we measure error.</p>
      <div class="research-sources">
        <a href="https://arxiv.org/abs/2110.06897">Elliptic equations</a>
        <a href="https://arxiv.org/abs/2209.14430">Multilevel operator learning</a>
        <a href="https://arxiv.org/abs/2205.07331">Sobolev acceleration</a>
      </div>
      <p>For expensive simulations, I study when regression and control variates can reduce the cost of a Monte Carlo estimate at a given precision.</p>
      <div class="research-sources">
        <a href="https://arxiv.org/abs/2305.16527">Control variates</a>
        <a href="/files/debiasandprecondition.pdf">Debiasing and preconditioning</a>
      </div>
    </div>
  </section>

  <section class="research-topic" id="ml-theory" aria-labelledby="theory-title">
    <header>
      <h2 id="theory-title">ML Theory</h2>
      <img src="/assets/figures/papers/neural-collapse.svg" width="240" height="140" loading="lazy" alt="Three classes contract to the vertices of an equilateral triangle. Their centers are 120 degrees apart.">
    </header>
    <div>
      {% include research-focus.html topic="ml-theory" level=3 %}
      <p>With imbalanced data, different minority classes can become indistinguishable. We show how choosing a temperature for each group can keep them separate.</p>
      <div class="research-sources">
        <a href="https://arxiv.org/abs/2209.08745">Importance tempering</a>
      </div>

      <h3>Generalization and rare errors</h3>
      <p>How well does a trained model predict on new data? For deep ResNets, we bound the generalization error by tracking how the Gram matrix evolves during training.</p>
      <div class="research-sources">
        <a href="https://openreview.net/forum?id=tMzPZTvz2H">Generalization of deep ResNets</a>
      </div>
      <p>An average error bound can miss rare failures. In high dimensional linear regression, we show that fitting every training point exactly can make severe errors far more frequent than with ridge regularization.</p>
      <div class="research-sources">
        <a href="https://arxiv.org/abs/2607.09547">Heavy tails in interpolation</a>
      </div>
    </div>
  </section>

  <section class="research-topic" id="differential-equations" aria-labelledby="depth-title">
    <header>
      <h2 id="depth-title">Differential Equations for Deep Learning</h2>
      <img src="/assets/figures/papers/network-ode.svg" width="240" height="140" loading="lazy" alt="Discrete network layers follow an ODE trajectory. Arcs connect states two steps apart.">
    </header>
    <div>
      {% include research-focus.html topic="differential-equations" level=3 %}
      <h3>Training in the limit of many layers</h3>
      <p>As depth grows, I use a mean field model to track the distribution of network parameters and study when gradient descent converges.</p>
      <div class="research-sources">
        <a href="https://arxiv.org/abs/2003.05508">Deep ResNet mean field analysis</a>
      </div>
    </div>
  </section>
</div>
