---
layout: modern
permalink: /students/
nav_key: students
title: "Students and Mentoring"
description: "Current students, supervised undergraduate researchers, thesis committee service, and opportunities in Yiping Lu's research group."
---

<header class="page-intro">
  <div class="shell">
    <h1>Students</h1>
    <nav class="people-links people-nav" aria-label="Students page sections">
      <a href="#join">Join the group</a>
      <a href="#doctoral">PhD students</a>
      <a href="#undergraduates">Undergraduate researchers</a>
      <a href="#committees">Thesis committees</a>
    </nav>
  </div>
</header>

<section class="section" id="join" aria-labelledby="join-heading">
  <div class="shell people-section people-invite">
    <div class="invite-copy">
      <h2 id="join-heading">Join the group</h2>
      <p>I’m recruiting undergraduates, graduate students and postdocs.</p>
      <p>Send me a short email about your background, your research interests and one question you would like to explore.</p>
    </div>
    <div class="invite-contact">
      <a class="invite-button" href="mailto:yipinglu@bicmr.pku.edu.cn">Email about joining <span aria-hidden="true">↗</span></a>
      <span class="invite-address" translate="no">yipinglu@bicmr.pku.edu.cn</span>
    </div>
  </div>
</section>

<section class="section" id="doctoral">
  <div class="shell people-section">
    <h2>PhD students</h2>
    <div class="doctoral-directory">
      {% for student in site.data.doctoral_students %}
      <article class="doctoral-card" id="{{ student.id | escape }}" aria-labelledby="name-{{ student.id | escape }}">
        <header class="doctoral-profile">
          <div class="doctoral-mark" aria-hidden="true" translate="no">
            {% if student.photo %}
            <img src="{{ student.photo | relative_url | escape }}" width="112" height="112" alt="">
            {% else %}
            <span>{{ student.initials | escape }}</span>
            <svg viewBox="0 0 112 48" fill="none" stroke="currentColor" stroke-linecap="round" focusable="false">
              <path opacity=".44" d="M0 10C22 4 33 48 63 27S86 6 112 13M0 4C29 2 42 55 72 28S101 13 112 15M0 22C24 9 52 55 83 28S105 24 112 19"/>
              <path stroke-width="1.6" d="M0 19C18 10 42 38 60 22S84 1 112 7"/>
              <circle cx="60" cy="22" r="2.7" fill="currentColor"/>
            </svg>
            {% endif %}
          </div>
          <div class="doctoral-identity">
            <h3 id="name-{{ student.id | escape }}" translate="no">{{ student.name | escape }}</h3>
            <p class="doctoral-affiliation">
              <span>{{ student.institution | escape }} <span translate="no">{{ student.department | escape }}</span></span>
              <span>{{ student.since | escape }}</span>
            </p>
          </div>
          <p class="doctoral-interests">{{ student.interests | escape }}</p>
          <div class="people-links">
            {% if student.homepage %}<a href="{{ student.homepage | escape }}" target="_blank" rel="noopener noreferrer">Personal homepage <span aria-hidden="true">↗</span></a>{% endif %}
            {% if student.scholar %}<a href="{{ student.scholar | escape }}" target="_blank" rel="noopener noreferrer">Google Scholar <span aria-hidden="true">↗</span></a>{% endif %}
          </div>
        </header>
        {% if student.papers.size > 0 %}
        <details class="doctoral-papers">
          <summary>
            <span class="show-papers">View papers</span><span class="hide-papers">Hide papers</span>
            <span class="paper-count">({{ student.papers.size }})</span>
            <span class="sr-only" translate="no">{{ student.name | escape }}</span>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" focusable="false">
              <path d="m3 6 5 5 5-5" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
            </svg>
          </summary>
          <ul class="people-list" aria-label="Research papers">
            {% for paper in student.papers %}
            <li class="people-row">
              <span class="people-date" translate="no">{{ paper.venue | escape }}</span>
              <div>
                <h4 lang="en" translate="no"><a class="people-title" href="{{ paper.url | escape }}">{{ paper.title | escape }}</a></h4>
                <p class="people-detail" translate="no">{{ paper.authors | escape }}</p>
                <p>{{ paper.summary | escape }}</p>
              </div>
            </li>
            {% endfor %}
          </ul>
        </details>
        {% endif %}
      </article>
      {% endfor %}
    </div>
  </div>
</section>

<section class="section" id="undergraduates">
  <div class="shell people-section">
    <h2>Undergraduate researchers</h2>
    <p class="people-intro">Undergraduates I supervised and their next positions.</p>
    <ul class="people-list">
      <li class="people-row people-mentee">
        <span class="people-date">2025 · PKU</span>
        <h3 translate="no">Chenyang Wang</h3>
        <div>
          <p>Northwestern IEMS PhD</p>
          <p class="people-detail">First author paper published at ICML 2026</p>
        </div>
      </li>
      <li class="people-row people-mentee">
        <span class="people-date">2025 · NYU</span>
        <h3 translate="no">Yifang Chen</h3>
        <div>
          <p>University of Chicago Data Science PhD</p>
        </div>
      </li>
      <li class="people-row people-mentee">
        <span class="people-date">2025 · Fudan</span>
        <h3 translate="no">Weizhong Wang</h3>
        <div>
          <p>Columbia IEOR PhD</p>
        </div>
      </li>
      <li class="people-row people-mentee">
        <span class="people-date">2024 · PKU</span>
        <h3 translate="no">Zexi Fan</h3>
        <div>
          <p>Columbia Applied Mathematics PhD</p>
          <p class="people-detail">First author paper published at ICLR 2026</p>
        </div>
      </li>
      <li class="people-row people-mentee">
        <span class="people-date">2024 · SJTU</span>
        <h3 translate="no">Ruihan Xu</h3>
        <div>
          <p>University of Chicago Data Science PhD</p>
          <p class="people-detail">First author paper published at AISTATS 2025, with another paper submitted</p>
        </div>
      </li>
      <li class="people-row people-mentee">
        <span class="people-date">2023 · HKUST</span>
        <h3 translate="no">Honam Wong</h3>
        <div>
          <p>University of Pennsylvania Computer Science PhD</p>
          <p class="people-detail">First author paper submitted</p>
        </div>
      </li>
      <li class="people-row people-mentee">
        <span class="people-date">2023 · PKU</span>
        <h3 translate="no">Kaizhao Liu</h3>
        <div>
          <p>MIT Mathematics PhD</p>
          <p class="people-detail">First author paper published at ICML 2024</p>
        </div>
      </li>
      <li class="people-row people-mentee">
        <span class="people-date">2022 · PKU</span>
        <h3 translate="no">Jikai Jin</h3>
        <div>
          <p>Stanford ICME PhD</p>
          <p class="people-detail">First author paper published at ICLR 2023</p>
        </div>
      </li>
      <li class="people-row people-mentee">
        <span class="people-date">2021 · Caltech</span>
        <h3 translate="no">Haoxuan Chen</h3>
        <div>
          <p>Stanford ICME PhD</p>
          <p class="people-detail">First author paper published at ICLR 2022</p>
        </div>
      </li>
      <li class="people-row people-mentee">
        <span class="people-date">2021 · PKU</span>
        <h3 translate="no">Wenlong Ji</h3>
        <div>
          <p>Stanford Statistics PhD</p>
          <p class="people-detail">First author paper published at ICLR 2022</p>
        </div>
      </li>
    </ul>
  </div>
</section>

<section class="section" id="committees">
  <div class="shell people-section">
    <h2>Thesis defense committees</h2>
    <p class="people-intro">I have served on doctoral committees in applied mathematics, statistics and machine learning.</p>
    <dl class="people-list">
      <div class="people-row people-committee">
        <dt>Northwestern University</dt>
        <dd translate="no">Suraj Yerramilli, Ziwei Su, Wei Liu</dd>
      </div>
      <div class="people-row people-committee">
        <dt>Georgia Tech</dt>
        <dd translate="no">Yan Sun</dd>
      </div>
      <div class="people-row people-committee">
        <dt>Columbia University</dt>
        <dd translate="no">Daozhe Lin</dd>
      </div>
    </dl>
  </div>
</section>
