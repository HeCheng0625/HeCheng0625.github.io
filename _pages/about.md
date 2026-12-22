---
layout: profile
permalink: /
title: about
---

<div class="home">
  <div class="clearfix bio">
    <h1 class="post-title"><strong>Yuancheng</strong> Wang <span lang="zh-Hans">王远程</span></h1>
    <div class="profile float-right">
      <img class="img-fluid rounded" src="{{ '/assets/img/wyc.png' | relative_url }}" width="1042" height="844" alt="Yuancheng Wang at ICML 2024">
    </div>
    <p>I’m a research scientist at <a href="{{ site.data.resume.work.first.url }}">ByteDance Seed</a>, working on <strong>LLM pre-training</strong>.</p>
    <p>My research focuses on visual token compression for high-frame-rate video and on generating executable code from video demonstrations (<strong>Video2Code</strong>).</p>
    <p>I received my Ph.D. in Computer Science from <a href="https://sds.cuhk.edu.cn/en">The Chinese University of Hong Kong, Shenzhen</a>, where I was advised by Prof. <a href="https://www.drwuz.com/">Zhizheng Wu</a>.</p>
    <p>My earlier work in speech generation includes <a href="https://maskgct.github.io/">MaskGCT</a>, <a href="https://metis-demo.github.io/">Metis</a> and <a href="https://speechresearch.github.io/naturalspeech3/">NaturalSpeech 3</a> (ICML 2024 Oral). I also co-founded <a href="https://github.com/open-mmlab/Amphion">Amphion</a>, an open-source audio toolkit with <strong>10,000+ GitHub stars</strong>.</p>
  </div>
  {% include contacts.liquid %}

  <section class="milestones" aria-labelledby="news">
    <div class="section-head">
      <h2 id="news">news</h2>
      <a class="more" href="{{ '/news/' | relative_url }}">All news →</a>
    </div>
    {% include updates.liquid featured=true limit=6 %}
  </section>

  <section class="placements" aria-labelledby="internships">
    <div class="section-head">
      <h2 id="internships">research internships</h2>
      <a class="more" href="{{ '/internship/' | relative_url }}">Details →</a>
    </div>
    {% include jobs.liquid offset=1 brief=true %}
  </section>

  <section class="selected" aria-labelledby="publications">
    <div class="section-head">
      <h2 id="publications">selected publications</h2>
      <a class="more" href="{{ '/publications/' | relative_url }}">All publications →</a>
    </div>
    <p class="small">* Equal contribution</p>
    {% bibliography --template selected-paper --group_by none --query @*[selected=true]* %}
    <p class="publication-index"><a href="{{ '/publications/' | relative_url }}">Full publication list</a> · <a href="{{ site.data.resume.basics.profiles.first.url }}">Google Scholar</a></p>
  </section>

  <section class="talks" aria-labelledby="talks">
    <div class="section-head">
      <h2 id="talks">invited talks</h2>
      <a class="more" href="{{ '/invited_talks/' | relative_url }}">All talks →</a>
    </div>
    {% include talk-list.liquid limit=3 %}
  </section>
</div>
