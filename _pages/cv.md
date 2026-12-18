---
layout: modern
permalink: /bio/
title: "Biography"
nav_key: bio
description: "Biography, academic appointments, education, honors, service, and recruiting information for Yiping Lu."
redirect_from:
  - /cv/
  - /resume/
---

<header class="page-intro">
  <div class="shell">
    <div class="people-lead">
      <h1>Biography</h1>
      <div class="people-links">
        <a href="https://www.overleaf.com/read/swtsssgpcwnz#b5c621">Current CV</a>
        <a href="/files/rs.pdf">Research statement</a>
      </div>
    </div>
    <nav class="people-links people-nav" aria-label="Biography sections">
      <a href="#academic-path">Appointments and education</a>
      <a href="#recognition">Honors and service</a>
      <a href="#selected-talks">Selected talks and tutorials</a>
      <a href="#join">Join the group</a>
    </nav>
  </div>
</header>

<section class="section" id="academic-path">
  <div class="shell people-section">
    <h2>Appointments and education</h2>
    <ol class="people-list">
      <li class="people-row">
        <span class="people-date">2026 to present</span>
        <div>
          <h3>Peking University</h3>
          <p>Assistant Professor · Beijing International Center for Mathematical Research</p>
        </div>
      </li>
      <li class="people-row">
        <span class="people-date">2024 to 2026</span>
        <div>
          <h3>Northwestern University</h3>
          <p>Assistant Professor · Industrial Engineering and Management Sciences</p>
          <p class="people-detail">Courtesy appointment in Engineering Sciences and Applied Mathematics</p>
        </div>
      </li>
      <li class="people-row">
        <span class="people-date">2023 to 2024</span>
        <div>
          <h3>New York University</h3>
          <p>Courant Instructor · Courant Institute of Mathematical Sciences</p>
        </div>
      </li>
      <li class="people-row">
        <span class="people-date">2019 to 2023</span>
        <div>
          <h3>Stanford University</h3>
          <p>PhD in Computational and Mathematical Engineering</p>
          <p class="people-detail"><span>Advisors</span> <a href="https://web.stanford.edu/~lexing/" target="_blank" rel="noopener noreferrer" translate="no">Lexing Ying</a>, <a href="https://joseblanchet.com/" target="_blank" rel="noopener noreferrer" translate="no">Jose Blanchet</a></p>
        </div>
      </li>
      <li class="people-row">
        <span class="people-date">2015 to 2019</span>
        <div>
          <h3>Peking University</h3>
          <p>BS in Applied Mathematics · School of Mathematical Sciences</p>
          <p class="people-detail"><span>Advisors</span> <a href="https://faculty.bicmr.pku.edu.cn/~dongbin/" target="_blank" rel="noopener noreferrer" translate="no">Bin Dong</a>, <a href="http://www.liweiwang-pku.com/" target="_blank" rel="noopener noreferrer" translate="no">Liwei Wang</a></p>
        </div>
      </li>
    </ol>
  </div>
</section>

<section class="section" id="recognition">
  <div class="shell people-section">
    <h2>Honors and service</h2>
    <ul class="people-list">
      <li class="people-row">
        <span class="people-date">2024</span>
        <div><h3>CPAL Rising Star Award</h3><p>Conference on Parsimony and Learning</p></div>
      </li>
      <li class="people-row">
        <span class="people-date">2022</span>
        <div><h3>Rising Star in Data Science</h3><p>University of Chicago</p></div>
      </li>
      <li class="people-row">
        <span class="people-date">2021 to 2024</span>
        <div><h3>Stanford Interdisciplinary Graduate Fellowship</h3><p>Funding for interdisciplinary doctoral research</p></div>
      </li>
      <li class="people-row">
        <span class="people-date">Editorial service</span>
        <div><h3>Associate Editor</h3><p translate="no" lang="en">Mathematics of Operations Research</p></div>
      </li>
      <li class="people-row">
        <span class="people-date">Conference service</span>
        <div><h3>Area Chair</h3><p>ICML, NeurIPS, ICLR and AISTATS, among others</p></div>
      </li>
    </ul>
  </div>
</section>

<section class="section" id="selected-talks">
  <div class="shell people-section">
    <div class="people-lead">
      <h2>Selected talks and tutorials</h2>
      <a href="/talks/">Slides and recordings</a>
    </div>
    <ol class="people-list">
      {% for talk in site.data.bio_talks %}
      <li class="people-row">
        <time class="people-date" datetime="{{ talk.date | escape }}">{{ talk.date_label | escape }}</time>
        <div>
          <h3><a class="people-title" href="{{ talk.url | escape }}" target="_blank" rel="noopener noreferrer">{{ talk.title | escape }}</a></h3>
          <p>{{ talk.host | escape }}</p>
          <p class="people-detail"><span>{{ talk.series | escape }}</span> · <span>{{ talk.location | escape }}</span></p>
        </div>
      </li>
      {% endfor %}
    </ol>
  </div>
</section>

<section class="section" id="join">
  <div class="shell people-section people-invite">
    <h2>Join the group</h2>
    <p>I’m recruiting undergraduates, graduate students and postdocs.</p>
    <p>Tell me about your background, a question you want to work on and which of my research directions interests you.</p>
    <div class="people-links">
      <a href="mailto:yipinglu@bicmr.pku.edu.cn">yipinglu@bicmr.pku.edu.cn</a>
      <a href="/students/#join">Students and opportunities</a>
    </div>
  </div>
</section>
