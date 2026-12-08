---
layout: archive
title: "Publications"
permalink: /publication/
excerpt: "Publications by Lu Sun on model compression, efficient large language models, interpretable learning, and multi-task learning."
author_profile: true
publications_filter: true
last_modified_at: 2026-12-08
redirect_from:
  - /publication
---

{% assign publication_years = site.data.publications | group_by: "year" | sort: "name" | reverse %}
{% assign journal_papers = site.data.publications | where: "type", "journal" %}
{% assign conference_papers = site.data.publications | where: "type", "conference" %}
{% assign preprints = site.data.publications | where: "type", "preprint" %}

<p>Research on efficient and interpretable machine learning. Browse by publication year, or search by title, author, or venue.</p>
<p class="publication-summary">{{ journal_papers.size }} journal papers · {{ conference_papers.size }} conference papers (including accepted papers) · {{ preprints.size }} preprint</p>

<form id="publication-filters" class="publication-controls" role="search" aria-label="Filter publications" hidden>
  <div class="publication-control publication-control--search">
    <label for="publication-search">Search publications</label>
    <input id="publication-search" type="search" placeholder="Title, author, or venue" autocomplete="off" aria-controls="publication-results">
  </div>
  <div class="publication-control">
    <label for="publication-year">Year</label>
    <select id="publication-year" aria-controls="publication-results">
      <option value="">All years</option>
      {% for group in publication_years %}<option value="{{ group.name }}">{{ group.name }}</option>{% endfor %}
    </select>
  </div>
  <div class="publication-control">
    <label for="publication-type">Type</label>
    <select id="publication-type" aria-controls="publication-results">
      <option value="">All types</option>
      <option value="conference">Conference</option>
      <option value="journal">Journal</option>
      <option value="preprint">Preprint</option>
    </select>
  </div>
  <button type="button" id="publication-reset" class="publication-reset">Clear filters</button>
</form>

<p id="publication-count" class="publication-summary" role="status" aria-live="polite" aria-atomic="true" hidden></p>
<p id="publication-empty" class="publication-empty" hidden>No publications match these filters. Try another search or clear the filters.</p>

<div id="publication-results">
  {% for group in publication_years %}
  <section class="publication-year" data-publication-year="{{ group.name }}" aria-labelledby="year-{{ group.name }}">
    <h2 id="year-{{ group.name }}">{{ group.name }}</h2>
    <div class="publication-list">
      {% for paper in group.items %}
        {% include publication-entry.html paper=paper %}
      {% endfor %}
    </div>
  </section>
  {% endfor %}
</div>

<p class="publication-note">Years follow the bibliographic publication year. For example, the PRICAI 2023 proceedings volumes were published in 2024. Accepted papers are marked explicitly.</p>
