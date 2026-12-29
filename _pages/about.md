---
layout: faculty
permalink: /
title: "Yiping Lu"
nav_key: home
description: "Yiping Lu, tenure-track Assistant Professor at BICMR, Peking University. Generative AI, reasoning, physical AI and machine learning theory."
redirect_from:
  - /about/
  - /about.html

# The first paper in each topic is selected by its chart label.
topics:
  - name: "GenAI Scaling Laws"
    section: optimization
    papers:
      - title: "On the Width Scaling of Neural Optimizers Under Matrix Operator Norms I"
        url: "https://arxiv.org/abs/2603.09952"
        figure: optimizer-width
        summary: "MOGA normalizes rows or columns so a learning rate tuned on a narrow network can transfer to a wider one."
        venue: "2026"
      - title: "On the Depth Transfer of Neural Optimizers via L-Smoothness"
        url: "https://arxiv.org/abs/2610.14344"
        figure: optimizer-depth
        summary: "With K residual blocks, scaling each residual branch by 1/K can keep the smoothness bound independent of depth at fixed width."
        venue: "2026"
  - name: "Reasoning"
    section: reasoning
    papers:
      - title: "On the Power of Approximate Reward Models for Inference Time Scaling"
        url: "https://arxiv.org/abs/2602.01381"
        figure: reward-model
        summary: "With bounded ratios between successive reward estimates and a uniform relative Bellman error of order 1/T, sequential Monte Carlo can sample a reasoning path of length T at polynomial cost."
        venue: "ICML 2026"
      - title: "Stein Guidance without Gradients"
        url: "https://arxiv.org/abs/2611.28654"
        focus_before: diffusion
        figure: stein-guidance
        summary: "Stein Guidance steers diffusion with as few as two value queries per step and corrects bias over the full path."
        venue: "2026"
      - title: "URGE"
        url: "https://arxiv.org/abs/2605.17850"
        figure: urge
        summary: "URGE assigns weights to entire diffusion paths and resamples them without computing gradients."
        venue: "ICML 2026"
        subtitle: "Sequential Monte Carlo for Diffusion Models"
      - title: "SURGE"
        url: "https://arxiv.org/abs/2605.18745"
        figure: surge
        summary: "SURGE uses noisy observations to guide a diffusion model, then reweights trajectories to correct the resulting bias."
        venue: "ICML 2026"
        subtitle: "Unbiased Data Assimilation for Diffusion Models via Particle Filtering"
      - title: "An AI Assisted Solution to the Signed BAR Conjecture"
        url: "https://arxiv.org/abs/2607.03639"
        figure: signed-bar
        summary: "We prove uniqueness for signed BAR solutions under the conditions of Harrison and Reiman and construct counterexamples beyond them."
        venue: "2026"
  - name: "Physical AI"
    section: sciml
    papers:
      - title: "Simulation Calibrated Scientific Machine Learning"
        url: "https://arxiv.org/abs/2504.16172"
        figure: scasml
        summary: "SCaSML simulates a second PDE for the error of a trained solver and corrects its predictions without retraining."
        venue: "ICLR 2026"
      - title: "PDE-Net: Learning PDEs from Data"
        url: "https://proceedings.mlr.press/v80/long18a.html"
        figure: pde-net
        summary: "Constrained convolution filters learn spatial derivatives from data and help identify the equation governing the observed dynamics."
        venue: "ICML 2018"
      - title: "PDE-Net 2.0"
        url: "https://arxiv.org/abs/1812.04426"
        figure: symbolic-pde
        summary: "A symbolic network combines learned differential operators into an explicit equation that predicts how a system evolves."
        venue: "JCP 2019"
      - title: "Machine Learning for Elliptic PDEs"
        url: "https://arxiv.org/abs/2110.06897"
        figure: elliptic-pde
        summary: "For a model Schrödinger equation, both PINNs and a modified Deep Ritz method attain the minimax error rate."
        venue: "ICLR 2022"
      - title: "Minimax Optimal Kernel Operator Learning via Multilevel Training"
        url: "https://arxiv.org/abs/2209.14430"
        figure: multilevel-kernel
        summary: "Learning different spectral components at different resolutions achieves the optimal rate for estimating linear operators between function spaces."
        venue: "ICLR 2023 Spotlight"
  - name: "ML Theory"
    section: ml-theory
    papers:
      - title: "An Unconstrained Layer Peeled Perspective on Neural Collapse"
        url: "https://arxiv.org/abs/2110.02796"
        figure: neural-collapse
        summary: "In a simplified model, minimizing the norm needed to separate the classes makes each class converge to one point and places all class centers at equal distances."
        venue: "ICLR 2022"
      - title: "Importance Tempering: Group Robustness for Overparameterized Models"
        url: "https://arxiv.org/abs/2209.08745"
        figure: importance-tempering
        summary: "Choosing a separate temperature for each group can prevent minority classes from collapsing during training."
        venue: "2022"
      - title: "Generalization of Scaled Deep ResNets in the Mean-Field Regime"
        url: "https://openreview.net/forum?id=tMzPZTvz2H"
        focus_before: generalization
        figure: resnet-generalization
        summary: "We bound the generalization error of deep ResNets by tracking how their Gram matrix changes during training."
        venue: "ICLR 2024 Spotlight"
      - title: "High Dimensional Interpolators Can Be Fragile"
        url: "https://arxiv.org/abs/2607.09547"
        figure: heavy-tails
        summary: "Ridgeless regression can predict well on average yet make extreme errors far more often than ridge regression."
        venue: "2026"
  - name: "Differential Equations for Deep Learning"
    section: differential-equations
    papers_only: true
    papers:
      - title: "Beyond Finite Layer Neural Networks"
        url: "https://proceedings.mlr.press/v80/lu18d.html"
        figure: network-ode
        summary: "Viewing residual layers as time steps leads to new network architectures based on linear multistep methods."
        venue: "ICML 2018"
      - title: "You Only Propagate Once (YOPO)"
        url: "https://arxiv.org/abs/1905.00877"
        figure: yopo
        summary: "YOPO reuses one backward pass through the full network to update an adversarial perturbation several times at the first layer."
        venue: "NeurIPS 2019"
      - title: "A Mean Field Analysis of Deep ResNet and Beyond"
        url: "https://proceedings.mlr.press/v119/lu20b.html"
        figure: mean-field-resnet
        summary: "In our continuum model of deep residual networks, every local minimum is also a global minimum."
        venue: "ICML 2020"

courses:
  - name: "Seminar on Machine Learning Theory and Algorithms"
    label: "PKU · Fall 2026"
    url: "/teaching/2026-ML-Theory-Seminar"
  - name: "Uncertainty Quantification"
    label: "Northwestern · IEMS 407"
    url: "/teaching/2026-UQ"
  - name: "Statistical Learning for Data Analysis"
    label: "Northwestern · IEMS 304"
    url: "/teaching/2024-SL-Da"
  - name: "Statistical Learning"
    label: "Northwestern · IEMS 402"
    url: "/teaching/2025-Statistical-Learning"
  - name: "Linear Algebra"
    label: "NYU Courant · MATH-UA 140"
    url: "/teaching/2024-linear-algebra"
---

I use applied probability and numerical analysis to study how neural networks learn, how generative models scale, and how AI can reason and solve physical problems.
