---
layout: archive
title: "Research"
excerpt: "Lu Sun's research on model compression, interpretable and personalized learning, and generative modeling for materials discovery."
permalink: /research/
author_profile: true
last_modified_at: 2026-12-08
redirect_from:
  - /research
---

I study how to make machine learning models more efficient and their predictions easier to understand, with applications spanning large language models and materials science.

<nav class="section-links" aria-label="Research topics">
  <a href="#efficient-ml">Efficient ML</a>
  <a href="#interpretable-ml">Interpretable ML</a>
  <a href="#ai-for-science">AI for science</a>
</nav>

<h2 id="efficient-ml">Efficient machine learning</h2>

My work develops pruning, low-rank and tensor factorization, and adaptive computation methods that reduce model size and inference cost. A central question is how to preserve useful model capabilities under a computational budget. Recent projects address one-shot LLM compression, structured sparsity, depth routing, and evaluation beyond multiple-choice accuracy.

**Selected papers**

{% assign efficient_ids = "one-generator-any-budget,factor-prune,benchmark-illusion,gres,mixture-of-layers,hyperprune,low-rank-tensor-cores" | split: "," %}
<ul class="selected-papers">
{% for paper_id in efficient_ids %}
{% assign paper = site.data.publications | where: "id", paper_id | first %}
{% if paper %}<li><a href="/publication/#{{ paper.id }}">{{ paper.title }}</a> <span class="selected-paper-year">({{ paper.year }}{% if paper.status == "Accepted" %}; accepted{% endif %})</span></li>{% endif %}
{% endfor %}
</ul>

<h2 id="interpretable-ml">Interpretable machine learning</h2>

I develop methods for selecting features relevant to individual predictions and for learning shared and personalized structure across tasks, views, and labels. This work combines structured sparsity, tensor factorization, and information-theoretic objectives to make predictive models more compact and informative.

**Selected papers**

{% assign interpretable_ids = "local-feature-masks,generalized-exclusive-sparse-tensor,multi-level-network-lasso,exclusive-sparse-tensor" | split: "," %}
<ul class="selected-papers">
{% for paper_id in interpretable_ids %}
{% assign paper = site.data.publications | where: "id", paper_id | first %}
{% if paper %}<li><a href="/publication/#{{ paper.id }}">{{ paper.title }}</a> <span class="selected-paper-year">({{ paper.year }})</span></li>{% endif %}
{% endfor %}
</ul>

<h2 id="ai-for-science">AI for science and materials discovery</h2>

I explore generative and geometric learning for crystalline materials, including few-step generation, conditioning on experimental measurements, and modeling geometric and symmetry constraints. My goal is to connect efficient generative modeling with physically meaningful and synthesizable materials. This is an ongoing research direction.

[View all publications](/publication/) · [Current research group](https://shiga-lab.org/members.html)
