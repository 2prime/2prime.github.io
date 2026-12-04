---
layout: modern
permalink: /talks/
title: "Talks"
nav_key: talks
description: "Selected research talks, tutorials, and lecture slides by Yiping Lu."
---

<header class="page-intro">
  <div class="shell page-intro-grid">
    <div>
      <span class="page-number">03 · Talks</span>
      <h1>Ideas in public.</h1>
    </div>
  </div>
</header>

<section class="section" id="recent" aria-labelledby="overview-title">
  <div class="shell">
    <article class="featured-talk research-overview">
      <div class="featured-talk-copy">
        <h2 id="overview-title">
          <span class="eyebrow" data-blog-en="Recent Research" data-blog-zh="近期研究总览">Recent Research</span>
          <span data-blog-en="Numerical Analysis for GenAI" data-blog-zh="生成式人工智能的数值分析">Numerical Analysis for GenAI</span>
        </h2>
        <p class="featured-talk-description" data-blog-en="How should we spend more compute? This talk connects learning rate scaling for neural optimizers with error correction for diffusion sampling at inference time." data-blog-zh="增加计算预算时，怎样才能更有效地降低误差？报告从训练时优化器的学习率缩放，讲到推理时扩散采样的误差校正。">How should we spend more compute? This talk connects learning rate scaling for neural optimizers with error correction for diffusion sampling at inference time.</p>
        <div class="button-row">
          <a class="button featured-talk-primary" href="/files/numerical_analysis_for_genai.pdf" data-blog-en="View slides" data-blog-zh="查看讲稿">View slides</a>
          <a class="text-link" href="/files/numerical_analysis_for_genai.pdf" download data-blog-en="Download PDF" data-blog-zh="下载 PDF">Download PDF</a>
        </div>
      </div>
      <figure>
        <img src="/assets/images/genai_scaling_laws.webp" width="1140" height="596" alt="Error versus compute. Method B starts above A and crosses below it as the compute budget increases.">
        <figcaption data-blog-en="The method with higher error at small budgets can win at scale." data-blog-zh="小预算下误差更大的方法，在大预算下可能反超。">The method with higher error at small budgets can win at scale.</figcaption>
      </figure>
    </article>
  </div>
</section>

<section class="section" id="bellman-defect-correction" aria-labelledby="bellman-talk-title">
  <div class="shell">
    <article class="featured-talk">
      <div class="featured-talk-copy">
        <div class="eyebrow" data-blog-en="Inference Algorithms · October 2026" data-blog-zh="推理算法 · 2026 年 10 月">Inference Algorithms · October 2026</div>
        <h2 id="bellman-talk-title">Bellman Defect Correction</h2>
        <p class="featured-talk-subtitle">Inference Time Algorithms for SciML and GenAI</p>
        <p class="featured-talk-description" data-blog-en="Bellman defect correction provides a “predict first, then correct” framework for designing principled algorithms for scientific computing, diffusion sampling, scientific discovery, and LLM reasoning." data-blog-zh="基于 Bellman 缺陷修正的“先预测、后修正”框架，为科学计算、扩散采样、科学发现与 LLM 推理设计具有理论依据的算法。">Bellman defect correction provides a “predict first, then correct” framework for designing principled algorithms for scientific computing, diffusion sampling, scientific discovery, and LLM reasoning.</p>
        <p class="featured-talk-meta">PDF · 57 slides · English</p>
        <div class="button-row">
          <a class="button featured-talk-primary" href="/files/bellman_defect_correction.pdf?v=20261015llm">View slides</a>
          <a class="text-link" href="/files/bellman_defect_correction.pdf?v=20261015llm" download="Bellman_Defect_Correction.pdf">Download PDF</a>
          <a class="text-link" href="/files/diffusion_models_30min.pdf?v=20261017girsanov" data-blog-en="Short version · 30 min" data-blog-zh="Short version · 30 分钟" aria-label="View the 30 minute short version of Bellman Defect Correction">Short version · 30 min</a>
        </div>
      </div>
      <a class="featured-talk-cover" href="/files/bellman_defect_correction.pdf?v=20261015llm" aria-label="View Bellman Defect Correction slides">
        <img src="/assets/images/bellman_defect_correction_cover.webp" alt="Title slide: Bellman Defect Correction, by Yiping Lu at Peking University" width="1200" height="676" decoding="async">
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

