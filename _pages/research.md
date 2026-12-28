---
layout: modern
permalink: /research/
title: "Research"
nav_key: research
description: "Yiping Lu’s research on scaling laws for generative AI, reasoning, physical AI, and differential equations for deep learning."
---

<header class="page-intro">
  <div class="shell research-heading">
    <h1>Research</h1>
    <a href="/publications/">Publications <span aria-hidden="true">→</span></a>
  </div>
</header>

<div class="shell research-index">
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
        <summary>Other work in learning theory and numerical linear algebra</summary>
        <p>In learning theory, I study how features cluster by class and why models that fit the training data exactly can still make rare, large errors.</p>
        <div class="research-sources">
          <a href="https://arxiv.org/abs/2110.02796">Neural collapse</a>
          <a href="https://arxiv.org/abs/2607.09547">Heavy tails in interpolation</a>
        </div>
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
      <h3>Which unfinished solutions are worth pursuing?</h3>
      <p>A language model can try several approaches in parallel. I study how accurately a reward model must score partial solutions to guide the search.</p>
      <div class="research-sources">
        <a href="https://arxiv.org/abs/2602.01381">Approximate reward models</a>
      </div>
      <p id="inference">A diffusion model faces a similar choice at each denoising step. We track several paths and correct for the bias introduced by favoring promising ones.</p>
      <div class="research-sources">
        <a href="https://arxiv.org/abs/2605.17850" translate="no">URGE</a>
        <a href="https://arxiv.org/abs/2605.18745" translate="no">SURGE</a>
        <a href="https://arxiv.org/abs/2611.28654">Stein Guidance without Gradients</a>
        <a data-blog-link href="/blog/diffusion-urge-stein/">Interactive notes</a>
      </div>
      <p>We used AI to search for identities and counterexamples in the signed BAR conjecture for reflected Brownian motion. We proved uniqueness in the Harrison–Reiman class.</p>
      <div class="research-sources">
        <a href="https://arxiv.org/abs/2607.03639">The signed BAR conjecture</a>
      </div>
    </div>
  </section>

  <section class="research-topic" id="sciml" aria-labelledby="physical-title">
    <header>
      <h2 id="physical-title">Physical AI</h2>
      <img src="/assets/figures/papers/elliptic-pde.svg" width="240" height="140" loading="lazy" alt="Interior samples lie on a solution surface with zero boundary values.">
    </header>
    <div>
      <h3>How do you correct a neural solver when the exact solution is unknown?</h3>
      <p>Substitute its prediction into the differential equation and measure the residual. We use simulation to turn that residual into a correction without retraining the model.</p>
      <div class="research-sources">
        <a href="https://arxiv.org/abs/2504.16172" translate="no">SCaSML</a>
        <a href="/files/scasml.pdf">SCaSML slides</a>
      </div>
      <p>Sometimes the equation itself is unknown. We learn differential operators from observations using constrained convolutions, then combine them into a symbolic equation.</p>
      <div class="research-sources">
        <a href="https://arxiv.org/abs/1710.09668" translate="no">PDE-Net</a>
        <a href="https://arxiv.org/abs/1812.04426" translate="no">PDE-Net 2.0</a>
      </div>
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

  <section class="research-topic" id="differential-equations" aria-labelledby="depth-title">
    <header>
      <h2 id="depth-title">Differential Equations for Deep Learning</h2>
      <img src="/assets/figures/papers/network-ode.svg" width="240" height="140" loading="lazy" alt="Discrete network layers follow an ODE trajectory. Arcs connect states two steps apart.">
    </header>
    <div>
      <h3>What can a neural network borrow from a numerical solver?</h3>
      <p>Think of a residual layer as one time step. A multistep method then suggests a network that uses several earlier layers to compute the next one.</p>
      <div class="research-sources">
        <a href="https://arxiv.org/abs/1710.10121">Beyond Finite Layer Neural Networks</a>
      </div>
      <p>In adversarial training, we use Pontryagin’s maximum principle to reuse one backward pass for several updates at the first layer.</p>
      <div class="research-sources">
        <a href="https://arxiv.org/abs/1905.00877">You Only Propagate Once</a>
      </div>
      <p>As depth grows, I use a mean field model to track the distribution of network parameters and study when gradient descent converges.</p>
      <div class="research-sources">
        <a href="https://arxiv.org/abs/2003.05508">Deep ResNet mean field analysis</a>
      </div>
    </div>
  </section>
</div>
