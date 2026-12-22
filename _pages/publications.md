---
layout: profile
title: publications
nav: true
nav_order: 1
permalink: /publications/
---

<div class="page-head">
  <h1>Publications</h1>
  <a class="more" href="{{ site.data.resume.basics.profiles.first.url }}">Google Scholar</a>
</div>
<div class="search-tools" hidden>
  <label class="search"><input aria-label="Search publications" type="search" placeholder="Title, author, venue or year" id="query"></label>
  <span id="result" role="status"></span>
</div>
<p class="small">* Equal contribution</p>
<div id="papers">
  {% bibliography %}
</div>
