---
layout: modern
permalink: /talks/
title: "Talks"
nav_key: talks
description: "Selected research talks, tutorials, and lecture slides by Yiping Lu."
---

<header class="talk-overview" id="recent" aria-labelledby="overview-title">
  <div class="shell talk-overview-spread">
    <div class="talk-overview-copy">
      <p class="talk-overview-kicker" data-blog-en="Recent Research" data-blog-zh="近期研究总览">Recent Research</p>
      <h1 id="overview-title"><span data-blog-en="Numerical Analysis" data-blog-zh="生成式人工智能的">Numerical Analysis</span><em data-blog-en=" for GenAI" data-blog-zh="数值分析"> for GenAI</em></h1>
      <p class="talk-overview-summary" data-blog-en="How neural optimizers scale during training, and how to correct diffusion samples at inference time." data-blog-zh="从训练时神经网络优化器的尺度规律，到推理时扩散采样的误差校正。">How neural optimizers scale during training, and how to correct diffusion samples at inference time.</p>
      <div class="button-row">
        <a class="button" href="/files/numerical_analysis_for_genai.pdf?v=14" data-blog-en="View slides" data-blog-zh="查看讲稿">View slides</a>
        <a class="talk-overview-download" href="/files/numerical_analysis_for_genai.pdf?v=14" download data-blog-en="Download PDF" data-blog-zh="下载 PDF">Download PDF</a>
      </div>
    </div>
    <img class="talk-overview-plate" src="/assets/images/genai_density_surface.webp" width="1400" height="651" alt="">
  </div>
</header>

<section class="section" id="bellman-defect-correction" aria-labelledby="bellman-talk-title">
  <div class="shell">
    <article class="featured-talk">
      <div class="featured-talk-copy">
        <div class="eyebrow" data-blog-en="Inference Algorithms · October 2026" data-blog-zh="推理算法 · 2026 年 10 月">Inference Algorithms · October 2026</div>
        <h2 id="bellman-talk-title">Bellman Defect Correction</h2>
        <p class="featured-talk-subtitle">Inference Time Algorithms for SciML and GenAI</p>
        <p class="featured-talk-description" data-blog-en="Bellman defect correction provides a “predict first, then correct” framework for designing principled algorithms for scientific computing, diffusion sampling, scientific discovery, and LLM reasoning." data-blog-zh="基于 Bellman 缺陷修正的“先预测、后修正”框架，为科学计算、扩散采样、科学发现与 LLM 推理设计具有理论依据的算法。">Bellman defect correction provides a “predict first, then correct” framework for designing principled algorithms for scientific computing, diffusion sampling, scientific discovery, and LLM reasoning.</p>
        <p class="featured-talk-meta" data-blog-en="PDF · English" data-blog-zh="PDF · 英文">PDF · English</p>
        <div class="button-row">
          <a class="button featured-talk-primary" href="/files/bellman_defect_correction.pdf?v=20261204" data-blog-en="60 min · 57 pages" data-blog-zh="60 分钟 · 57 页">60 min · 57 pages</a>
          <a class="text-link" href="/files/diffusion_models_30min.pdf?v=20261204" data-blog-en="30 min · 40 pages" data-blog-zh="30 分钟 · 40 页">30 min · 40 pages</a>
          <a class="text-link" href="/files/bellman_defect_correction.pdf?v=20261204" download="Bellman_Defect_Correction_60min.pdf" data-blog-en="Download 60 min PDF" data-blog-zh="下载 60 分钟版">Download 60 min PDF</a>
        </div>
      </div>
      <a class="featured-talk-cover" href="/files/bellman_defect_correction.pdf?v=20261204" aria-label="View Bellman Defect Correction slides">
        <img src="/assets/images/bellman_defect_correction_cover.webp?v=20261204" alt="Title slide: Bellman Defect Correction, by Yiping Lu at Peking University" width="1200" height="675" decoding="async">
      </a>
    </article>
  </div>
</section>

<section class="section" id="neural-optimizer-dimension" aria-labelledby="optimizer-talk-title">
  <div class="shell">
    <article class="featured-talk">
      <div class="featured-talk-copy">
        <div class="eyebrow">Optimization · 2026</div>
        <h2 id="optimizer-talk-title">Dimension Dependence of Neural Optimizers</h2>
        <p class="featured-talk-subtitle">Operator norm geometry, width scaling, and learning rate transfer.</p>
        <p class="featured-talk-description" data-blog-en="A matrix operator norm perspective on neural network optimization, connecting Adam, Lion, and Muon to learning rate scaling as networks grow in width." data-blog-zh="从矩阵算子范数的视角理解神经网络优化，将 Adam、Lion 和 Muon 与网络宽度增长时的学习率缩放联系起来。">A matrix operator norm perspective on neural network optimization, connecting Adam, Lion, and Muon to learning rate scaling as networks grow in width.</p>
        <p class="featured-talk-meta">PDF · 51 slides · English</p>
        <div class="button-row">
          <a class="button featured-talk-primary" href="/files/row_norm_pku.pdf">View slides</a>
          <a class="text-link" href="/files/row_norm_pku.pdf" download="Dimension_Dependence_of_Neural_Optimizers.pdf">Download PDF</a>
        </div>
      </div>
      <a class="featured-talk-cover" href="/files/row_norm_pku.pdf" aria-label="View Dimension Dependence of Neural Optimizers slides">
        <img src="/assets/images/neural_optimizer_dimension_cover.webp" alt="Title slide: On the Scaling of Neural Optimizers, by Yiping Lu at Peking University" width="1200" height="675" loading="lazy" decoding="async">
      </a>
    </article>
  </div>
</section>

<section class="section">
  <div class="shell">
    <div class="section-head">
      <div>
        <div class="eyebrow">Featured</div>
        <h2>Current research program</h2>
      </div>
    </div>
    <div class="talk-grid">
      <article class="talk-card">
        <div class="talk-meta">Research overview · 2026</div>
        <h3>Machine Learning Theory and Mathematics in the Era of Infinite GPUs</h3>
        <p>A research agenda for turning scale into mathematical and computational reliability.</p>
        <a class="text-link" href="/files/infGPU.pdf">View slides</a>
      </article>
      <article class="talk-card">
        <div class="talk-meta">Scientific ML · 2026</div>
        <h3>How to Scale Scientific Machine Learning at Training and Inference Time</h3>
        <p>Scaling laws, defect correction, and resource aware scientific learning.</p>
        <a class="text-link" href="/files/howtoscaleSCiML.pdf">View slides</a>
      </article>
    </div>
  </div>
</section>

<section class="section section-soft">
  <div class="shell">
    <div class="section-head">
      <div>
        <div class="eyebrow">Scientific machine learning</div>
        <h2>Learning with physical structure</h2>
      </div>
      <p>From physics informed learning to operator approximation and inference time correction.</p>
    </div>
    <div class="talk-grid">
      <article class="talk-card">
        <div class="talk-meta">Inference time scaling</div>
        <h3>Physics Informed Inference Time Scaling via Hybrid Scientific Computing and Machine Learning</h3>
        <p>Simulation calibrated correction for learned scientific models.</p>
        <a class="text-link" href="/files/debiasandprecondition.pdf">Slides</a>
        <span aria-hidden="true"> · </span>
        <a class="text-link" href="https://www.youtube.com/watch?v=orbGuqVLAp4">Video</a>
      </article>
      <article class="talk-card">
        <div class="talk-meta">AAAI 2024 tutorial</div>
        <h3>Recent Advances in Physics Informed Machine Learning</h3>
        <p>A tutorial on models, algorithms, and theory for scientific learning.</p>
        <a class="text-link" href="/files/SML/piml_aaai.pdf">View slides</a>
      </article>
      <article class="talk-card">
        <div class="talk-meta">Operator learning</div>
        <h3>Statistically Optimal Operator Learning</h3>
        <p>Minimax rates and multilevel training for infinite dimensional operators.</p>
        <a class="text-link" href="/files/oplearning.pdf">View slides</a>
      </article>
      <article class="talk-card">
        <div class="talk-meta">PDE learning</div>
        <h3>Statistical Analysis of Machine Learning for PDEs</h3>
        <p>Generalization, scaling laws, and minimax optimality for elliptic equations.</p>
        <a class="text-link" href="/files/mlpde.pdf">View slides</a>
      </article>
      <article class="talk-card">
        <div class="talk-meta">CBMS</div>
        <h3>Deep Learning for Numerical PDEs</h3>
        <p>Representations and algorithms connecting neural networks with numerical analysis.</p>
        <a class="text-link" href="/files/CBMS_dlpde.pdf">View slides</a>
      </article>
      <article class="talk-card">
        <div class="talk-meta">Architecture and dynamics</div>
        <h3>Neural ODE and PDE Net</h3>
        <p>Differential equations as a language for deep architectures and scientific discovery.</p>
        <a class="text-link" href="/files/ODETalk%20(1).pdf">Slides</a>
        <span aria-hidden="true"> · </span>
        <a class="text-link" href="https://www.youtube.com/watch?v=URZG4ksH06g">Video</a>
      </article>
    </div>
  </div>
</section>

<section class="section">
  <div class="shell">
    <div class="section-head">
      <div>
        <div class="eyebrow">Algorithms and robustness</div>
        <h2>Computation beyond the model</h2>
      </div>
      <p>Randomized linear algebra, experiment design, and robust optimization.</p>
    </div>
    <div class="talk-grid">
      <article class="talk-card">
        <div class="talk-meta">Randomized linear algebra</div>
        <h3>Sketch and Precondition for Low Rank Approximation</h3>
        <p>What inverse power analysis really explains about randomized eigensolvers.</p>
        <a class="text-link" href="/files/sketchandprecondition.pdf">View slides</a>
      </article>
      <article class="talk-card">
        <div class="talk-meta">Experiment design</div>
        <h3>Synthetic Design via Spectral Methods</h3>
        <p>Covariate balancing through a connection with phase retrieval and spectral geometry.</p>
        <a class="text-link" href="/files/SD.pdf">View slides</a>
      </article>
      <article class="talk-card">
        <div class="talk-meta">Robust learning</div>
        <h3>Implicit Regularization for Algorithm Design</h3>
        <p>Neural collapse and worst group generalization through optimization geometry.</p>
        <a class="text-link" href="https://www.youtube.com/watch?v=bM6jdI-T8CM">Watch video</a>
      </article>
    </div>
  </div>
</section>

