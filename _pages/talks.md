---
layout: modern
permalink: /talks/
title: "Talks"
nav_key: talks
description: "Selected research talks, tutorials, and lecture slides by Yiping Lu."
---

<header class="page-intro">
  <div class="shell lecture-index">
    <h1>Talks</h1>
    <nav aria-label="Talk sections">
      <a href="#recent">Recent talks</a>
      <a href="#scientific-ml">Scientific machine learning</a>
      <a href="#algorithms">Algorithms and robustness</a>
    </nav>
  </div>
</header>

<article class="shell talk-overview talk-overview-spread" id="genai" aria-labelledby="overview-title">
  <div>
    <p class="talk-overview-kicker">Featured</p>
    <h2 id="overview-title"><a href="/files/numerical_analysis_for_genai.pdf?v=14">Numerical Analysis for GenAI</a></h2>
    <p class="talk-overview-summary">How do neural optimizers scale during training, and how can we correct diffusion samples at inference time?</p>
    <div class="button-row">
      <a class="button" aria-describedby="overview-title" href="/files/numerical_analysis_for_genai.pdf?v=14">View slides <span aria-hidden="true">↗</span></a>
      <a class="talk-overview-download" aria-describedby="overview-title" href="/files/numerical_analysis_for_genai.pdf?v=14" download>Download PDF</a>
    </div>
  </div>
  <a class="talk-overview-plate" aria-labelledby="overview-title" href="/files/numerical_analysis_for_genai.pdf?v=14">
    <img src="/assets/images/genai_density_surface.webp" width="1400" height="651" alt="" fetchpriority="high">
  </a>
</article>

<section class="section lecture-group" id="recent" aria-labelledby="recent-heading">
  <div class="shell">
    <h2 id="recent-heading">Recent talks</h2>
    <article class="lecture-entry lecture-preview" id="bellman-defect-correction" aria-labelledby="bellman-talk-title">
      <div class="lecture-label">Inference algorithms<time datetime="2026-10">October 2026</time></div>
      <div class="lecture-copy">
        <h3 id="bellman-talk-title">Bellman Defect Correction</h3>
        <div class="lecture-subtitle">Inference Time Algorithms for SciML and GenAI</div>
        <p>I show how to refine an initial prediction in scientific computing, diffusion sampling, scientific discovery and LLM reasoning.</p>
        <div class="lecture-links">
          <a aria-describedby="bellman-talk-title" href="/files/bellman_defect_correction.pdf?v=20261222">60 min · 59 pages</a>
          <a aria-describedby="bellman-talk-title" href="/files/diffusion_models_30min.pdf?v=20261204">30 min · 40 pages</a>
          <a aria-describedby="bellman-talk-title" href="/files/bellman_defect_correction.pdf?v=20261222" download="Bellman_Defect_Correction_60min.pdf">Download 60 min PDF</a>
        </div>
        <small>English PDF</small>
      </div>
      <a class="lecture-cover" href="/files/bellman_defect_correction.pdf?v=20261222" aria-label="View Bellman Defect Correction slides">
        <img src="/assets/images/bellman_defect_correction_cover.webp?v=20261204" alt="Title slide: Bellman Defect Correction, by Yiping Lu at Peking University" width="1200" height="675" decoding="async">
      </a>
    </article>
    <article class="lecture-entry lecture-preview" id="neural-optimizer-dimension" aria-labelledby="optimizer-talk-title">
      <div class="lecture-label">Optimization<time datetime="2026">2026</time></div>
      <div class="lecture-copy">
        <h3 id="optimizer-talk-title">Dimension Dependence of Neural Optimizers</h3>
        <p>I use matrix operator norms to explain how to transfer learning rates for Adam, Lion and Muon as networks grow wider.</p>
        <div class="lecture-links">
          <a aria-describedby="optimizer-talk-title" href="/files/row_norm_pku.pdf">View slides</a>
          <a aria-describedby="optimizer-talk-title" href="/files/row_norm_pku.pdf" download="Dimension_Dependence_of_Neural_Optimizers.pdf">Download PDF</a>
        </div>
        <small>PDF · 51 slides · English</small>
      </div>
      <a class="lecture-cover" href="/files/row_norm_pku.pdf" aria-label="View Dimension Dependence of Neural Optimizers slides">
        <img src="/assets/images/neural_optimizer_dimension_cover.webp" alt="Title slide: On the Scaling of Neural Optimizers, by Yiping Lu at Peking University" width="1200" height="675" loading="lazy" decoding="async">
      </a>
    </article>
    <article class="lecture-entry">
      <div class="lecture-label">Research overview<time datetime="2026">2026</time></div>
      <div class="lecture-copy">
        <h3 id="infinite-gpus">Machine Learning Theory and Mathematics in the Era of Infinite GPUs</h3>
        <p>When does more computation make a model more reliable, and how can we prove it?</p>
      </div>
      <div class="lecture-links"><a aria-describedby="infinite-gpus" href="/files/infGPU.pdf">Slides</a></div>
    </article>
    <article class="lecture-entry">
      <div class="lecture-label">Scientific ML<time datetime="2026">2026</time></div>
      <div class="lecture-copy">
        <h3 id="scale-sciml">How to Scale Scientific Machine Learning at Training and Inference Time</h3>
        <p>How can scaling laws help us split a budget between training and defect correction at inference time?</p>
      </div>
      <div class="lecture-links"><a aria-describedby="scale-sciml" href="/files/howtoscaleSCiML.pdf">Slides</a></div>
    </article>
  </div>
</section>

<section class="section lecture-group" id="scientific-ml" aria-labelledby="scientific-heading">
  <div class="shell">
    <h2 id="scientific-heading">Scientific machine learning</h2>
    <article class="lecture-entry">
      <div class="lecture-label">Inference time scaling</div>
      <div class="lecture-copy">
        <h3 id="hybrid-sciml">Physics Informed Inference Time Scaling via Hybrid Scientific Computing and Machine Learning</h3>
        <p>How can simulations correct a prediction without retraining the model?</p>
      </div>
      <div class="lecture-links">
        <a aria-describedby="hybrid-sciml" href="/files/debiasandprecondition.pdf">Slides</a>
        <a aria-describedby="hybrid-sciml" href="https://www.youtube.com/watch?v=orbGuqVLAp4">Video</a>
      </div>
    </article>
    <article class="lecture-entry">
      <div class="lecture-label">AAAI 2024 tutorial</div>
      <div class="lecture-copy">
        <h3 id="aaai-tutorial">Recent Advances in Physics Informed Machine Learning</h3>
        <p>A tutorial on models, algorithms, and theory for scientific learning.</p>
      </div>
      <div class="lecture-links"><a aria-describedby="aaai-tutorial" href="/files/SML/piml_aaai.pdf">Slides</a></div>
    </article>
    <article class="lecture-entry">
      <div class="lecture-label">Operator learning</div>
      <div class="lecture-copy">
        <h3 id="operator-learning">Statistically Optimal Operator Learning</h3>
        <p>Multilevel training achieves minimax rates for learning operators on infinite dimensional spaces.</p>
      </div>
      <div class="lecture-links"><a aria-describedby="operator-learning" href="/files/oplearning.pdf">Slides</a></div>
    </article>
    <article class="lecture-entry">
      <div class="lecture-label">PDE learning</div>
      <div class="lecture-copy">
        <h3 id="statistical-pdes">Statistical Analysis of Machine Learning for PDEs</h3>
        <p>Generalization, scaling laws, and minimax optimality for elliptic equations.</p>
      </div>
      <div class="lecture-links"><a aria-describedby="statistical-pdes" href="/files/mlpde.pdf">Slides</a></div>
    </article>
    <article class="lecture-entry">
      <div class="lecture-label">CBMS</div>
      <div class="lecture-copy">
        <h3 id="cbms">Deep Learning for Numerical PDEs</h3>
        <p>How do neural networks represent PDE solutions, and which numerical methods help us learn them?</p>
      </div>
      <div class="lecture-links"><a aria-describedby="cbms" href="/files/CBMS_dlpde.pdf">Slides</a></div>
    </article>
    <article class="lecture-entry">
      <div class="lecture-label">Architecture and dynamics</div>
      <div class="lecture-copy">
        <h3 id="neural-ode">Neural ODE and PDE Net</h3>
        <p>We use differential equations to design networks and neural networks to discover equations from data.</p>
      </div>
      <div class="lecture-links">
        <a aria-describedby="neural-ode" href="/files/ODETalk%20(1).pdf">Slides</a>
        <a aria-describedby="neural-ode" href="https://www.youtube.com/watch?v=URZG4ksH06g">Video</a>
      </div>
    </article>
  </div>
</section>

<section class="section lecture-group" id="algorithms" aria-labelledby="algorithms-heading">
  <div class="shell">
    <h2 id="algorithms-heading">Algorithms and robustness</h2>
    <article class="lecture-entry">
      <div class="lecture-label">Randomized linear algebra</div>
      <div class="lecture-copy">
        <h3 id="sketch-precondition">Sketch and Precondition for Low Rank Approximation</h3>
        <p>I use inverse power analysis to study errors in randomized eigensolvers.</p>
      </div>
      <div class="lecture-links"><a aria-describedby="sketch-precondition" href="/files/sketchandprecondition.pdf">Slides</a></div>
    </article>
    <article class="lecture-entry">
      <div class="lecture-label">Experiment design</div>
      <div class="lecture-copy">
        <h3 id="synthetic-design">Synthetic Design via Spectral Methods</h3>
        <p>We use phase retrieval and spectral geometry to balance covariates across groups.</p>
      </div>
      <div class="lecture-links"><a aria-describedby="synthetic-design" href="/files/SD.pdf">Slides</a></div>
    </article>
    <article class="lecture-entry">
      <div class="lecture-label">Robust learning</div>
      <div class="lecture-copy">
        <h3 id="regularization">Implicit Regularization for Algorithm Design</h3>
        <p>How does optimization shape neural collapse and generalization in the group with the largest error?</p>
      </div>
      <div class="lecture-links"><a aria-describedby="regularization" href="https://www.youtube.com/watch?v=bM6jdI-T8CM">Video</a></div>
    </article>
  </div>
</section>
