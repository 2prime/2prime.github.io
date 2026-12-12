---
layout: modern
permalink: /
title: "Yiping Lu"
nav_key: home
description: "Yiping Lu is a tenure-track Assistant Professor at BICMR, Peking University, studying numerical analysis, applied probability, and machine learning."
redirect_from:
  - /about/
  - /about.html
---

<section class="shell hero">
  <h1>Yiping <span>Lu</span></h1>
  <div class="profile-aside">
    <img class="profile-photo" src="/images/profile-photo.webp" alt="Portrait of Yiping Lu" width="640" height="640">
    <div class="profile-contact">
      <a href="mailto:yipinglu@bicmr.pku.edu.cn">yipinglu@bicmr.pku.edu.cn</a>
      <span><span class="sr-only">Office:</span> 78 Jingchunyuan, 78105W-1</span>
    </div>
  </div>
  <div class="profile-body">
    <p class="hero-role">I’m a tenure-track assistant professor at the <a href="https://bicmr.pku.edu.cn/">Beijing International Center for Mathematical Research</a> (BICMR), Peking University.</p>
    <p>I studied applied mathematics here at PKU and did my PhD at Stanford. I taught at NYU’s Courant Institute and Northwestern University before returning to PKU in 2026.</p>
    <p>I work on numerical analysis, applied probability, and machine learning. One question I’ve been studying lately is how to spend a fixed budget for inference. Should a diffusion model take more steps to refine one image, or generate several and let us pick the best?</p>
    <div class="profile-links">
      <a href="https://www.overleaf.com/read/swtsssgpcwnz#b5c621" target="_blank" rel="noopener noreferrer">CV</a>
      <a href="https://scholar.google.com/citations?user=NmhvVBgAAAAJ" target="_blank" rel="noopener noreferrer">Google Scholar</a>
      <a href="/research/">Research</a>
      <a href="https://2prime.github.io/PKU-SCALE-Lab/">SCALE Lab</a>
    </div>
    <p class="profile-join">I’m recruiting undergraduates, graduate students, and postdocs. If you’d like to <a href="/students/#join">join my group</a>, email me a few lines about a problem that interests you.</p>
  </div>
</section>

<section class="section" id="research-directions">
  <div class="shell">
    <div class="home-heading">
      <h2>Research interests</h2>
      <a href="/publications/">Publications</a>
    </div>
    <div class="research-grid">
      <article class="research-card">
        <h3><a href="/research/#inference">Inference and sampling</a></h3>
        <p>A low score halfway through a solution can rule out a promising line of reasoning. We study how errors in these scores affect the number of samples a language model needs to find the right answer.</p>
        <details class="selected-works">
          <summary aria-label="Selected works (2): Inference and sampling">Selected works <span class="work-count">(2)</span></summary>
          <div class="selected-work-list">
            <article class="selected-work">
              <div class="project-meta">Generative AI · 2026</div>
              <h4>URGE</h4>
              <p>Unbiased derivative free inference time scaling for diffusion models through sequential Monte Carlo on path measures.</p>
              <a href="https://arxiv.org/abs/2605.17850" aria-label="Read URGE paper">Paper ↗</a>
            </article>
            <article class="selected-work">
              <div class="project-meta">LLM Reasoning Theory · 2026</div>
              <h4>On the Power of Approximate Reward Models for Inference Time Scaling</h4>
              <p>A theory of when approximate reward models reduce the complexity of long-horizon LLM reasoning from exponential to polynomial through SMC inference-time scaling.</p>
              <a href="https://arxiv.org/abs/2602.01381" aria-label="Read approximate reward models paper">Paper ↗</a>
            </article>
          </div>
        </details>
      </article>
      <article class="research-card">
        <h3><a href="/research/#sciml">Scientific machine learning</a></h3>
        <p>With PDE Net, we inferred differential equations from data. In more recent work, we start with a known equation and use it to correct a neural network’s approximate solution.</p>
        <details class="selected-works">
          <summary aria-label="Selected works (5): Scientific machine learning">Selected works <span class="work-count">(5)</span></summary>
          <div class="selected-work-list">
            <article class="selected-work">
              <div class="project-meta">AI for Science · ICLR 2026</div>
              <h4>Simulation Calibrated Scientific ML</h4>
              <p>Inference time defect correction improves high dimensional PDE solvers without retraining the learned model.</p>
              <a href="https://arxiv.org/abs/2504.16172" aria-label="Read SCaSML paper">Paper ↗</a>
            </article>
            <article class="selected-work">
              <div class="project-meta">Equation Discovery · ICML 2018</div>
              <h4>PDE Net: Learning PDEs from Data</h4>
              <p>Learns differential operators and nonlinear dynamics through constrained convolution filters to identify PDEs from observed data.</p>
              <a href="https://proceedings.mlr.press/v80/long18a.html" aria-label="Read PDE Net paper">Paper ↗</a>
            </article>
            <article class="selected-work">
              <div class="project-meta">Equation Discovery · JCP 2019</div>
              <h4>PDE Net 2.0</h4>
              <p>Combines learnable differential operators with symbolic neural networks to recover explicit PDE models and predict their dynamics.</p>
              <a href="https://arxiv.org/abs/1812.04426" aria-label="Read PDE Net 2.0 paper">Paper ↗</a>
            </article>
            <article class="selected-work">
              <div class="project-meta">PDE Learning Theory · ICLR 2022</div>
              <h4>Machine Learning for Elliptic PDEs</h4>
              <p>Establishes sharp generalization bounds and minimax rates for PINNs and a modified Deep Ritz method in a prototype elliptic PDE setting.</p>
              <a href="https://arxiv.org/abs/2110.06897" aria-label="Read elliptic PDE learning paper">Paper ↗</a>
            </article>
            <article class="selected-work">
              <div class="project-meta">Operator Learning · ICLR 2023 Spotlight</div>
              <h4>Minimax Optimal Kernel Operator Learning via Multilevel Training</h4>
              <p>Develops minimax optimal rates and a multilevel algorithm for learning linear operators between infinite dimensional function spaces.</p>
              <a href="https://arxiv.org/abs/2209.14430" aria-label="Read multilevel kernel operator learning paper">Paper ↗</a>
            </article>
          </div>
        </details>
      </article>
      <article class="research-card">
        <h3><a href="/research/#optimization">Neural network optimization</a></h3>
        <p>When does a learning rate tuned on a small network still work on a much wider or deeper one? We use matrix operator norms to see how the answer depends on the architecture and the optimizer.</p>
        <details class="selected-works">
          <summary aria-label="Selected works (3): Neural network optimization">Selected works <span class="work-count">(3)</span></summary>
          <div class="selected-work-list">
            <article class="selected-work">
              <div class="project-meta">Optimization · 2026</div>
              <h4>Scaling Neural Optimizers</h4>
              <p>Matrix operator norm geometry explains width scaling, row and column normalization, and hyperparameter transfer.</p>
              <a href="https://arxiv.org/abs/2603.09952" aria-label="Read Scaling Neural Optimizers paper">Paper ↗</a>
            </article>
            <article class="selected-work">
              <div class="project-meta">Statistics · 2026</div>
              <h4>Fragility of Interpolators</h4>
              <p>Heavy tailed risk and high dimensional large deviations reveal failure modes hidden by benign average case behavior.</p>
              <a href="https://arxiv.org/abs/2607.09547" aria-label="Read interpolator fragility paper">Paper ↗</a>
            </article>
            <article class="selected-work">
              <div class="project-meta">Feature Geometry · ICLR 2022</div>
              <h4>An Unconstrained Layer Peeled Perspective on Neural Collapse</h4>
              <p>Studies neural collapse through the implicit bias of gradient flow and the optimization geometry of an unconstrained model of features and classifiers.</p>
              <a href="https://arxiv.org/abs/2110.02796" aria-label="Read neural collapse paper">Paper ↗</a>
            </article>
          </div>
        </details>
      </article>
      <article class="research-card">
        <h3><a href="/research/#reasoning">AI and mathematical reasoning</a></h3>
        <p>While working on the signed BAR conjecture for reflected Brownian motion, we used AI to try different algebraic reformulations and look for counterexamples.</p>
        <details class="selected-works">
          <summary aria-label="Selected works (1): AI and mathematical reasoning">Selected works <span class="work-count">(1)</span></summary>
          <div class="selected-work-list">
            <article class="selected-work">
              <div class="project-meta">Probability · 2026</div>
              <h4>Signed BAR Conjecture</h4>
              <p>Uniqueness in the Harrison–Reiman class and a completely S class obstruction for a longstanding problem in reflected Brownian motion.</p>
              <a href="https://arxiv.org/abs/2607.03639" aria-label="Read Signed BAR paper">Paper ↗</a>
            </article>
          </div>
        </details>
      </article>
      <article class="research-card">
        <h3><a href="/research/#differential-equations">Differential equations and deep learning</a></h3>
        <p>A residual block looks like one step of Euler’s method. We borrowed an idea from linear multistep methods and built networks in which each layer uses information from several earlier layers.</p>
        <details class="selected-works">
          <summary aria-label="Selected works (3): Differential equations and deep learning">Selected works <span class="work-count">(3)</span></summary>
          <div class="selected-work-list">
            <article class="selected-work">
              <div class="project-meta">Network Architectures · ICML 2018</div>
              <h4>Beyond Finite Layer Neural Networks</h4>
              <p>Interprets neural architectures as numerical discretizations of differential equations and uses linear multistep methods to design more efficient residual networks.</p>
              <a href="https://proceedings.mlr.press/v80/lu18d.html" aria-label="Read Beyond Finite Layer Neural Networks paper">Paper ↗</a>
            </article>
            <article class="selected-work">
              <div class="project-meta">Optimal Control · NeurIPS 2019</div>
              <h4>You Only Propagate Once (YOPO)</h4>
              <p>Formulates adversarial training as a differential game and uses Pontryagin’s maximum principle to reduce repeated propagation through the full network.</p>
              <a href="https://arxiv.org/abs/1905.00877" aria-label="Read You Only Propagate Once paper">Paper ↗</a>
            </article>
            <article class="selected-work">
              <div class="project-meta">Optimization Theory · ICML 2020</div>
              <h4>A Mean Field Analysis of Deep ResNet and Beyond</h4>
              <p>Develops a continuum model of deep residual networks and establishes optimization guarantees through mean field analysis and overparameterization from depth.</p>
              <a href="https://proceedings.mlr.press/v119/lu20b.html" aria-label="Read deep ResNet mean field paper">Paper ↗</a>
            </article>
          </div>
        </details>
      </article>
    </div>
  </div>
</section>

<section class="section" id="blog">
  <div class="shell home-blog">
    <div class="home-heading">
      <h2 class="magi-home-wordmark" translate="no">MAGI <span class="magi-blog-label">Blog</span></h2>
      <a data-blog-link href="{{ '/blog/' | relative_url }}">All posts</a>
    </div>
    <div class="blog-grid">
      {% for post in site.posts limit: 3 %}
        {% include blog-card.html post=post %}
      {% else %}
        <p class="blog-empty">New notes will appear here.</p>
      {% endfor %}
    </div>
  </div>
</section>

<section class="section" id="teaching">
  <div class="shell">
    <div class="home-heading">
      <h2>Course materials</h2>
      <a href="/teaching/">All courses</a>
    </div>
    <div class="course-archive-grid">
      <a class="course-archive-link" href="/teaching/2026-UQ">
        <span>Northwestern · IEMS 407</span>
        <strong>Uncertainty Quantification</strong>
      </a>
      <a class="course-archive-link" href="/teaching/2024-SL-Da">
        <span>Northwestern · IEMS 304</span>
        <strong>Statistical Learning for Data Analysis</strong>
      </a>
      <a class="course-archive-link" href="/teaching/2025-Statistical-Learning">
        <span>Northwestern · IEMS 402</span>
        <strong>Statistical Learning</strong>
      </a>
      <a class="course-archive-link" href="/teaching/2024-linear-algebra">
        <span>NYU Courant · MATH-UA 140</span>
        <strong>Linear Algebra</strong>
      </a>
    </div>
  </div>
</section>
