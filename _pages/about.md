---
layout: profile
permalink: /
title: about
---

<h1 class="post-title"><strong>Yuancheng</strong> Wang</h1>
<div class="clearfix bio">
  <div class="profile float-right">
    <img class="img-fluid rounded" src="{{ '/assets/img/wyc.png' | relative_url }}" width="1042" height="844" alt="Yuancheng Wang at ICML 2024">
  </div>
  <p>I’m Yuancheng Wang (王远程), a research scientist at <a href="{{ site.data.resume.work.first.url }}">ByteDance Seed</a>. I work on multimodal pre-training, with a focus on visual token compression, high-frame-rate video and video-to-code generation.</p>
  <p>I received my Ph.D. from <a href="https://sds.cuhk.edu.cn/en">The Chinese University of Hong Kong, Shenzhen</a>, advised by Prof. <a href="https://www.drwuz.com/">Zhizheng Wu</a>. I previously interned at Meta Superintelligence Labs, ByteDance and Microsoft Research Asia.</p>
  <p>My earlier work on speech includes <a href="https://maskgct.github.io/">MaskGCT</a>, <a href="https://metis-demo.github.io/">Metis</a>, <a href="https://sitok-demo.github.io/">SiTok</a> and <a href="https://speechresearch.github.io/naturalspeech3/">NaturalSpeech 3</a>. I also co-founded <a href="https://github.com/open-mmlab/Amphion">Amphion</a>, an open-source toolkit for audio, music and speech generation.</p>
</div>

{% include contacts.liquid %}

<section>
  <h2><a href="{{ '/news/' | relative_url }}">news</a></h2>
  {% include updates.liquid limit=3 %}
</section>

<section>
  <h2><a href="{{ '/publications/' | relative_url }}">selected publications</a></h2>
  {% bibliography --group_by none --query @*[selected=true]* %}
  <p><a href="{{ '/publications/' | relative_url }}">All publications</a> · <a href="{{ site.data.resume.basics.profiles.first.url }}">Google Scholar</a></p>
</section>
