---
layout: profile
title: invited talks
nav: true
nav_order: 3
permalink: /invited_talks/
---

<h1>Invited talks</h1>
{% assign talks = site.invited_talks | sort: 'date_range' | reverse %}
{% for item in talks %}
  <article class="dated">
    <time>{{ item.date_range | replace: '.', '-' | append: '-01' | date: '%b %Y' }}</time>
    <div>
      <h2>{{ item.title }}</h2>
      <p>{{ item.venue }} · {{ item.location }}</p>
      {% if item.slides %}<a href="{{ item.slides }}">Slides</a>{% endif %}
      {% if item.video %}<a href="{{ item.video }}">Video</a>{% endif %}
    </div>
  </article>
{% endfor %}
