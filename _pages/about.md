---
layout: modern
permalink: /
title: "Yiping Lu"
nav_key: home
description: "Yiping Lu is a tenure-track Assistant Professor at BICMR, Peking University, working across machine learning, scientific computing, probability, and numerical algorithms."
redirect_from:
  - /about/
  - /about.html
---

<section class="shell home-intro" aria-labelledby="home-name">
  <h1 id="home-name" translate="no"><span lang="en">Yiping Lu</span> <span lang="zh-CN">陆一平</span></h1>
  <div class="home-aside">
    <img class="home-photo" src="/images/profile-photo.webp" alt="Portrait of Yiping Lu" width="640" height="640">
    <address class="home-contact">
      <a href="mailto:yipinglu@bicmr.pku.edu.cn">yipinglu@bicmr.pku.edu.cn</a>
      <span><span class="sr-only">Office:</span> 78 Jingchunyuan, 78105W-1</span>
      <div>
        <a href="https://www.overleaf.com/read/swtsssgpcwnz#b5c621" target="_blank" rel="noopener noreferrer">CV</a>
        <a href="https://scholar.google.com/citations?user=NmhvVBgAAAAJ" target="_blank" rel="noopener noreferrer">Google Scholar</a>
        <a href="https://github.com/2prime">GitHub</a>
      </div>
    </address>
  </div>
  <div class="home-letter">
    <p>I’m a tenure-track assistant professor at the <a href="https://bicmr.pku.edu.cn/">Beijing International Center for Mathematical Research</a>, Peking University. I studied applied math here and did my PhD at Stanford. I taught at NYU’s Courant Institute and Northwestern before returning to PKU in 2026.</p>
    <p>Two papers I worked on as an undergraduate in 2018 took opposite approaches. In one, we used neural networks to <a href="https://proceedings.mlr.press/v80/long18a.html">discover differential equations from data</a>. In the other, we used numerical methods for differential equations to <a href="https://proceedings.mlr.press/v80/lu18d.html">design neural networks.</a></p>
    <p>My students and I at <a href="https://2prime.github.io/PKU-SCALE-Lab/" translate="no">SCALE Lab</a> use numerical analysis and probability to design optimizers for large neural networks and samplers for diffusion models.</p>
    <p class="home-invite">I’m looking for undergraduates, graduate students and postdocs to <a href="/students/#join">join our group</a>. You’re welcome to <a href="mailto:yipinglu@bicmr.pku.edu.cn">email me</a> about a question you’d like to work on.</p>
  </div>
</section>

<section class="shell home-section" id="research-directions" aria-labelledby="research-directions-title">
  <header>
    <h2 id="research-directions-title">Research</h2>
    <a href="/research/">Overview</a>
    <a href="/publications/">Publications</a>
  </header>
  <div>
    <article class="home-topic">
      <h3><a href="/research/#inference">Inference and sampling</a></h3>
      <p>Halfway through a math problem, a language model may have several promising ideas. Can a reward model tell which ones are worth pursuing?</p>
      <details class="selected-works">
        <summary aria-label="Selected works (2): Inference and sampling">2 papers</summary>
        <div class="selected-work-list">
          <article class="selected-work">
            <div class="project-meta">Generative AI · 2026</div>
            <h4><a href="https://arxiv.org/abs/2605.17850">URGE</a></h4>
            <p>Unbiased derivative free inference time scaling for diffusion models through sequential Monte Carlo on path measures.</p>
          </article>
          <article class="selected-work">
            <div class="project-meta">LLM Reasoning Theory · 2026</div>
            <h4><a href="https://arxiv.org/abs/2602.01381">On the Power of Approximate Reward Models for Inference Time Scaling</a></h4>
            <p>A theory of when approximate reward models reduce the complexity of long-horizon LLM reasoning from exponential to polynomial through SMC inference-time scaling.</p>
          </article>
        </div>
      </details>
    </article>
    <article class="home-topic">
      <h3><a href="/research/#sciml">Scientific machine learning</a></h3>
      <p>Once a neural network gives us an approximate solution to a PDE, can we use a little more simulation to correct it without retraining?</p>
      <details class="selected-works">
        <summary aria-label="Selected works (5): Scientific machine learning">5 papers</summary>
        <div class="selected-work-list">
          <article class="selected-work">
            <div class="project-meta">AI for Science · ICLR 2026</div>
            <h4><a href="https://arxiv.org/abs/2504.16172">Simulation Calibrated Scientific ML</a></h4>
            <p>Inference time defect correction improves high dimensional PDE solvers without retraining the learned model.</p>
          </article>
          <article class="selected-work">
            <div class="project-meta">Equation Discovery · ICML 2018</div>
            <h4><a href="https://proceedings.mlr.press/v80/long18a.html">PDE Net: Learning PDEs from Data</a></h4>
            <p>Learns differential operators and nonlinear dynamics through constrained convolution filters to identify PDEs from observed data.</p>
          </article>
          <article class="selected-work">
            <div class="project-meta">Equation Discovery · JCP 2019</div>
            <h4><a href="https://arxiv.org/abs/1812.04426">PDE Net 2.0</a></h4>
            <p>Combines learnable differential operators with symbolic neural networks to recover explicit PDE models and predict their dynamics.</p>
          </article>
          <article class="selected-work">
            <div class="project-meta">PDE Learning Theory · ICLR 2022</div>
            <h4><a href="https://arxiv.org/abs/2110.06897">Machine Learning for Elliptic PDEs</a></h4>
            <p>Establishes sharp generalization bounds and minimax rates for PINNs and a modified Deep Ritz method in a prototype elliptic PDE setting.</p>
          </article>
          <article class="selected-work">
            <div class="project-meta">Operator Learning · ICLR 2023 Spotlight</div>
            <h4><a href="https://arxiv.org/abs/2209.14430">Minimax Optimal Kernel Operator Learning via Multilevel Training</a></h4>
            <p>Develops minimax optimal rates and a multilevel algorithm for learning linear operators between infinite dimensional function spaces.</p>
          </article>
        </div>
      </details>
    </article>
    <article class="home-topic">
      <h3><a href="/research/#optimization">Neural network optimization</a></h3>
      <p>A learning rate that works well for a small network can fail on a larger one. I study when the same rate works across widths and depths.</p>
      <details class="selected-works">
        <summary aria-label="Selected works (3): Neural network optimization">3 papers</summary>
        <div class="selected-work-list">
          <article class="selected-work">
            <div class="project-meta">Optimization · 2026</div>
            <h4><a href="https://arxiv.org/abs/2603.09952">Scaling Neural Optimizers</a></h4>
            <p>Matrix operator norm geometry explains width scaling, row and column normalization, and hyperparameter transfer.</p>
          </article>
          <article class="selected-work">
            <div class="project-meta">Statistics · 2026</div>
            <h4><a href="https://arxiv.org/abs/2607.09547">Fragility of Interpolators</a></h4>
            <p>Heavy tailed risk and high dimensional large deviations reveal failure modes hidden by benign average case behavior.</p>
          </article>
          <article class="selected-work">
            <div class="project-meta">Feature Geometry · ICLR 2022</div>
            <h4><a href="https://arxiv.org/abs/2110.02796">An Unconstrained Layer Peeled Perspective on Neural Collapse</a></h4>
            <p>Studies neural collapse through the implicit bias of gradient flow and the optimization geometry of an unconstrained model of features and classifiers.</p>
          </article>
        </div>
      </details>
    </article>
    <article class="home-topic">
      <h3><a href="/research/#reasoning">AI and mathematical reasoning</a></h3>
      <p>For the signed BAR conjecture, we used AI to explore transformations and look for counterexamples. The challenge was turning those ideas into a proof people could check.</p>
      <details class="selected-works">
        <summary aria-label="Selected works (1): AI and mathematical reasoning">1 paper</summary>
        <div class="selected-work-list">
          <article class="selected-work">
            <div class="project-meta">Probability · 2026</div>
            <h4><a href="https://arxiv.org/abs/2607.03639">Signed BAR Conjecture</a></h4>
            <p>Uniqueness in the Harrison–Reiman class and a completely S class obstruction for a longstanding problem in reflected Brownian motion.</p>
          </article>
        </div>
      </details>
    </article>
    <article class="home-topic">
      <h3><a href="/research/#differential-equations">Differential equations and deep learning</a></h3>
      <p>One layer of a residual network looks like a single Euler step. What kind of network do we get if we use a multistep method instead?</p>
      <details class="selected-works">
        <summary aria-label="Selected works (3): Differential equations and deep learning">3 papers</summary>
        <div class="selected-work-list">
          <article class="selected-work">
            <div class="project-meta">Network Architectures · ICML 2018</div>
            <h4><a href="https://proceedings.mlr.press/v80/lu18d.html">Beyond Finite Layer Neural Networks</a></h4>
            <p>Interprets neural architectures as numerical discretizations of differential equations and uses linear multistep methods to design more efficient residual networks.</p>
          </article>
          <article class="selected-work">
            <div class="project-meta">Optimal Control · NeurIPS 2019</div>
            <h4><a href="https://arxiv.org/abs/1905.00877">You Only Propagate Once (YOPO)</a></h4>
            <p>Formulates adversarial training as a differential game and uses Pontryagin’s maximum principle to reduce repeated propagation through the full network.</p>
          </article>
          <article class="selected-work">
            <div class="project-meta">Optimization Theory · ICML 2020</div>
            <h4><a href="https://proceedings.mlr.press/v119/lu20b.html">A Mean Field Analysis of Deep ResNet and Beyond</a></h4>
            <p>Develops a continuum model of deep residual networks and establishes optimization guarantees through mean field analysis and overparameterization from depth.</p>
          </article>
        </div>
      </details>
    </article>
  </div>
</section>

<section class="shell home-section" id="blog" aria-labelledby="blog-title">
  <header>
    <h2 id="blog-title"><span translate="no">MAGI</span> Blog</h2>
    <a data-blog-link href="{{ '/blog/' | relative_url }}">All posts</a>
  </header>
  <div>
    {% for post in site.posts limit: 3 %}
      {% include blog-card.html post=post %}
    {% else %}
      <p>New notes will appear here.</p>
    {% endfor %}
  </div>
</section>

<section class="shell home-section" id="teaching" aria-labelledby="teaching-title">
  <header>
    <h2 id="teaching-title">Teaching</h2>
    <a href="/teaching/">All courses</a>
  </header>
  <div>
    <a class="home-course" href="/teaching/2026-UQ"><span>Uncertainty Quantification</span><small>Northwestern · IEMS 407</small></a>
    <a class="home-course" href="/teaching/2024-SL-Da"><span>Statistical Learning for Data Analysis</span><small>Northwestern · IEMS 304</small></a>
    <a class="home-course" href="/teaching/2025-Statistical-Learning"><span>Statistical Learning</span><small>Northwestern · IEMS 402</small></a>
    <a class="home-course" href="/teaching/2024-linear-algebra"><span>Linear Algebra</span><small>NYU Courant · MATH-UA 140</small></a>
  </div>
</section>
