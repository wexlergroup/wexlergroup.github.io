---
permalink: /about/
title: "About"
author_profile: false
layout: splash
about_page: true
excerpt: "Computational materials chemistry for energy and environmental applications at Washington University in St. Louis."
header:
  overlay_image: /assets/images/group-photo.jpg
  overlay_filter: "rgba(35, 22, 24, 0.72)"
feature_row:
  - image_path: /assets/images/catalyst-surfaces.png
    alt: "Phase diagram of particles on a flat model surface, coverage against temperature, with ordered, disordered, and gas regions"
    title: "Surface Phase Diagrams"
    excerpt: "First-principles calculations and nested sampling predict how catalyst surface structures change with conditions such as temperature, pressure, coverage, and chemical potential."
    url: "/research/#surface-phase-diagrams"
    btn_label: "Explore Surface Research"
    btn_class: "btn--primary"
  - image_path: /assets/images/hydrogen-production.png
    alt: "Two-step cycle: solar heat at 1350 °C removes oxygen from a perovskite, and steam at 850 °C restores it and releases hydrogen"
    title: "Solar Hydrogen Production"
    excerpt: "We design redox-active perovskites for solar thermochemical water splitting."
    url: "/research/#solar-thermochemical-hydrogen-production"
    btn_label: "Explore Hydrogen Research"
    btn_class: "btn--primary"
  - image_path: /assets/images/nanocrystals.png
    alt: "In one synthesis, manganese chloride gave wurtzite manganese sulfide, predicted to form rods, and manganese bromide gave rock salt manganese sulfide, predicted to form cubes"
    title: "Nanocrystal Synthesis"
    excerpt: "We study how precursors affect the crystal structure and phase of chalcogenide nanocrystals during synthesis."
    url: "/research/#nanocrystal-synthesis"
    btn_label: "Explore Nanocrystal Research"
    btn_class: "btn--primary"
---

<div class="about-content" markdown="1">

We develop computational methods to understand and design materials for hydrogen production,
CO<sub>2</sub> conversion, and solar energy conversion. Led by **Robert B. Wexler**, our group
is based in the Department of Chemistry at Washington University in St. Louis.
{: .about-intro}

## Research Areas

<div class="about-research">
{% for area in page.feature_row %}
  <article class="about-research-item">
    <img src="{{ area.image_path | relative_url }}" alt="{{ area.alt | escape }}" loading="lazy">
    <h3>{{ area.title }}</h3>
    <p>{{ area.excerpt }}</p>
    <a class="btn btn--primary" href="{{ area.url | relative_url }}">{{ area.btn_label }}</a>
  </article>
{% endfor %}
</div>

## Selected Papers and Preprints

<div class="about-publications">
{% for paper in site.data.selected_papers %}
  <div class="about-publication">
    <h3>{{ paper.title }}</h3>
    <p class="card-meta"><em>{{ paper.journal }}</em> · {{ paper.year }}{% if paper.status %} · {{ paper.status }}{% endif %}</p>
    <p>{{ paper.summary }}</p>
    <div class="about-links">
      <a href="{{ paper.url }}" aria-label="{{ paper.link_label }}: {{ paper.title | escape }}">{{ paper.link_label }}</a>
    </div>
  </div>
{% endfor %}
</div>

## Principal Investigator

<div class="about-pi">
  <img src="/assets/images/rob-photo-1.jpg" alt="Robert B. Wexler" class="about-portrait">
  <div class="about-pi-text">
  <h3>Robert B. Wexler</h3>
  <p class="card-meta">Assistant Professor of Chemistry, Washington University in St. Louis</p>
  <p>Rob develops first-principles, Monte Carlo, and machine-learning methods for materials and interfaces. Before joining WashU, he was a postdoctoral researcher at Princeton University (2019–2022). He received his Ph.D. from the University of Pennsylvania in 2019.</p>
  <div class="about-links">
    <a href="/people/">Group Members</a>
    <a href="https://scholar.google.com/citations?user=sCqcoMsAAAAJ&hl=en&oi=ao">Google Scholar</a>
    <a href="mailto:wexler@wustl.edu">Email</a>
  </div>
  </div>
</div>

## Join the Group

<div class="about-recruitment">
  <p>The Wexler Group is recruiting Ph.D. students for all ongoing research projects. WashU undergraduates may inquire by email, as may postdoctoral researchers who have or plan to seek a fellowship.</p>
  <div class="about-links">
    <a href="/join/">How to Join</a>
    <a href="mailto:wexler@wustl.edu">Email Prof. Wexler</a>
  </div>
</div>

## Explore Our Work

[Methods and Software](/software/){: .btn .btn--inverse}
[Research](/research/){: .btn .btn--inverse}
[Papers](/papers/){: .btn .btn--inverse}

</div>
