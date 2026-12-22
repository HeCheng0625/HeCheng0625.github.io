---
layout: profile
title: cv
nav: true
nav_order: 5
permalink: /cv/
---

<div class="page-head">
  <h1>Yuancheng Wang</h1>
  <a class="download" href="{{ '/assets/pdf/Yuancheng_Wang_Resume.pdf' | relative_url }}" download>Download PDF</a>
</div>

<section class="cv">
  <h2>Professional Experience</h2>
  {% include jobs.liquid offset=0 limit=1 %}
</section>
<section class="cv">
  <h2>Education</h2>
  {% for ed in site.data.resume.education %}
    <article class="dated">
      <span class="date">{{ ed.startDate | slice: 0,4 }} – {{ ed.endDate | slice: 0,4 }}</span>
      <div>
        <h3>{{ ed.studyType }} in {{ ed.area }}</h3>
        <p>{{ ed.institution }}</p>
        {% if ed.advisor %}<p>Advised by <a href="https://www.drwuz.com/">{{ ed.advisor }}</a>.</p><p><i>{{ ed.thesis }}</i></p>{% endif %}
      </div>
    </article>
  {% endfor %}
</section>
<section class="cv">
  <h2>Research Internships</h2>
  {% include jobs.liquid offset=1 %}
</section>
<section class="cv">
  <h2>Research and Open Source</h2>
  {% include projects-list.liquid %}
</section>
<section class="cv">
  <div class="section-head"><h2>Selected Publications</h2><a class="more" href="{{ '/publications/' | relative_url }}">All publications →</a></div>
  <h3>First and co-first author publications</h3>
  <p class="small">* Equal contribution</p>
  {% bibliography --template cv-paper --group_by none --query @*[cv=lead]* %}
  <h3>Selected collaborations</h3>
  {% bibliography --template cv-paper --group_by none --query @*[cv=collaboration]* %}
</section>
<section class="cv">
  <h2>Honours</h2>
  {% for award in site.data.resume.awards %}
    <div class="dated"><span class="date">{{ award.date }}</span><div>{{ award.title }}{% if award.summary %} for <i>{{ award.summary }}</i>{% endif %} · {{ award.awarder }}</div></div>
  {% endfor %}
</section>
{% include contacts.liquid %}
