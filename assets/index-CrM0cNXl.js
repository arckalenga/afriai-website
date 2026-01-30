(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin===`use-credentials`?t.credentials=`include`:e.crossOrigin===`anonymous`?t.credentials=`omit`:t.credentials=`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})(),document.querySelector(`#app`).innerHTML=`
  <div class="bg"></div>
  <header class="top">
    <div class="brand">
      <div class="logo">AFRIAI</div>
      <div class="tag">Africa Artificielle Intelligence</div>
    </div>
    <nav class="nav">
      <a href="#mission">Mission</a>
      <a href="#events">Événements</a>
      <a href="#team">Équipe</a>
      <a href="#contact" class="btn">Contact</a>
    </nav>
  </header>

  <main class="wrap">
    <section class="hero">
      <div class="hero-left">
        <div class="badge">Communauté • IA • Innovation</div>
        <h1>AFRIAI — Africa Artificielle Intelligence</h1>
        <p>
          Une communauté dédiée à la vulgarisation, la formation et l’innovation en Intelligence Artificielle
          en Afrique, avec des cas pratiques et des démonstrations.
        </p>

        <div class="cta">
          <a class="primary" href="#events">Voir nos activités</a>
          <a class="secondary" href="#contact">Devenir membre</a>
        </div>

        <div class="stats">
          <div class="stat"><b>1</b><span>Première édition</span></div>
          <div class="stat"><b>2026</b><span>Année de lancement</span></div>
          <div class="stat"><b>IA</b><span>Cas pratiques</span></div>
        </div>
      </div>

      <div class="hero-right">
        <div class="card">
          <h2>Prochain événement</h2>
          <p class="small"><b>Conférence :</b> Machine Learning Appliqué</p>
          <p class="small"><b>Date :</b> 31 janvier 2026</p>
          <p class="small"><b>Lieu :</b> Université de Kolwezi</p>
          <div class="line"></div>
          <a class="primary w100" target="_blank"
             href="https://docs.google.com/forms/d/e/1FAIpQLScEbTw0ZBMn2X6rlv6QbAlSLn29onJTQGGRsA1DQjmznuut8w/viewform?usp=header">
            S’inscrire (Google Form)
          </a>
        </div>

        <div class="watermark">
          <div class="node n1"></div><div class="node n2"></div><div class="node n3"></div>
          <div class="node n4"></div><div class="node n5"></div><div class="node n6"></div>
        </div>
      </div>
    </section>

    <section id="mission" class="section">
      <h2>Notre mission</h2>
      <div class="grid">
        <div class="box">
          <h3>Former</h3>
          <p>Ateliers et conférences accessibles, du niveau zéro au niveau avancé.</p>
        </div>
        <div class="box">
          <h3>Innover</h3>
          <p>Projets IA appliqués : mines, santé, énergie, industrie, éducation.</p>
        </div>
        <div class="box">
          <h3>Connecter</h3>
          <p>Réseautage entre étudiants, chercheurs, ingénieurs et entreprises.</p>
        </div>
      </div>
    </section>

    <section id="events" class="section">
      <h2>Événements</h2>
      <div class="event">
        <div>
          <h3>Machine Learning Appliqué — Première édition (2026)</h3>
          <p class="small">Université de Kolwezi • Démonstrations + cas pratiques</p>
        </div>
        <a class="secondary" href="https://arckalenga.github.io/afriai-ml-conference-2026/" target="_blank">
          Page officielle
        </a>
      </div>
    </section>

    <section id="team" class="section">
      <h2>Équipe d’organisation</h2>
      <div class="grid">
        <div class="box">
          <h3>Doctorant Arcel Kalenga</h3>
          <p class="small">Université de Johannesburg (UJ)</p>
        </div>
        <div class="box">
          <h3>Ingénieur Moise Musunga</h3>
          <p class="small">Université de Kolwezi</p>
        </div>
      </div>
    </section>

    <section id="contact" class="section">
      <h2>Contact</h2>
      <div class="contact">
        <a class="secondary" href="mailto:arcelkaleng@gmail.com">arcelkaleng@gmail.com</a>
        <a class="primary" target="_blank" href="https://wa.me/27695922534">WhatsApp</a>
      </div>
      <p class="tiny">© 2026 AFRIAI — Africa Artificielle Intelligence</p>
    </section>
  </main>
`;