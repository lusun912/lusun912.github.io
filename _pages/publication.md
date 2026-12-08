---
layout: archive
title: "Publications"
permalink: /publication/
excerpt: "Publications by Lu Sun on model compression, efficient large language models, interpretable learning, and multi-task learning."
author_profile: true
last_modified_at: 2026-12-08
redirect_from:
  - /publication
---

{% assign publication_years = site.data.publications | group_by: "year" | sort: "name" | reverse %}

<div id="publication-results">
  {% for group in publication_years %}
  <section class="publication-year" aria-labelledby="year-{{ group.name }}">
    <h2 id="year-{{ group.name }}">{{ group.name }}</h2>
    <div class="publication-list">
      {% for paper in group.items %}
        {% include publication-entry.html paper=paper %}
      {% endfor %}
    </div>
  </section>
  {% endfor %}
</div>
