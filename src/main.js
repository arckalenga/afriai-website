import './style.css'

const copy = {
  fr: {
    navAbout: 'À propos', navMission: 'Notre mission', navPast: 'Nos activités', navEvent: 'Conférence 2027', navContact: 'Contact',
    eyebrow: 'L’intelligence artificielle au service de l’Afrique',
    heroTitle: 'Donnons aux entreprises africaines les moyens d’agir grâce à l’IA.',
    heroText: 'AfriAI accompagne les organisations dans l’adoption de l’intelligence artificielle : des modèles adaptés aux besoins réels, des formations pratiques et des projets qui produisent un impact.',
    explore: 'Découvrir AfriAI', nextEvent: 'Voir la prochaine conférence',
    stat1: 'Conférence inaugurale', stat2: 'Prochaine rencontre', stat3: 'Domaines d’action',
    aboutLabel: 'QUI NOUS SOMMES', aboutTitle: 'Une initiative congolaise tournée vers les solutions.',
    aboutText: 'AfriAI est une initiative basée en République démocratique du Congo qui rapproche l’intelligence artificielle des entreprises, des professionnels, des institutions et des talents locaux. Nous voulons passer de la curiosité autour de l’IA à son utilisation concrète.',
    aboutNote: 'Notre approche : comprendre les défis locaux, construire des solutions pertinentes et développer les compétences nécessaires pour les faire vivre.',
    missionLabel: 'NOTRE MISSION', missionTitle: 'Trois leviers pour faire avancer l’adoption de l’IA.',
    missionIntro: 'Nous transformons les opportunités offertes par l’intelligence artificielle en capacités concrètes pour les entreprises et les communautés.',
    pillar1Title: 'Équiper les entreprises avec des modèles IA', pillar1Text: 'Aider les entreprises à intégrer et à exploiter des modèles d’intelligence artificielle pour automatiser certaines tâches, analyser leurs données et améliorer leurs décisions.',
    pillar2Title: 'Former aux métiers et aux usages de l’IA', pillar2Text: 'Proposer des formations pratiques aux professionnels, étudiants, entrepreneurs et organisations afin de renforcer les compétences locales en intelligence artificielle.',
    pillar3Title: 'Concevoir et réaliser des projets IA', pillar3Text: 'Développer des projets adaptés aux réalités du terrain, notamment dans les mines, l’agriculture, l’éducation, la santé, l’énergie et l’industrie.',
    activitiesLabel: 'NOS ACTIVITÉS', activitiesTitle: 'Faire circuler les idées. Créer des connexions. Déclencher l’action.',
    activitiesText: 'Rencontres, échanges avec les entreprises, formation et réalisation de projets : AfriAI construit un espace où les acteurs locaux peuvent découvrir l’IA et avancer ensemble.',
    pastLabel: 'RÉTROSPECTIVE · 2026', pastTitle: 'Retour sur notre première conférence.',
    pastText: 'La première édition a posé les bases de la communauté AfriAI et ouvert le dialogue sur les possibilités offertes par l’intelligence artificielle dans notre environnement local.',
    galleryTitle: 'Les moments de la première édition', galleryHint: 'La galerie officielle sera publiée avec les photographies de l’événement.',
    galleryEmpty: 'Vos photos trouveront leur place ici', galleryEmptyText: 'Ajoutez les photographies originales de la conférence 2026 au dossier public/images/ pour remplacer ces emplacements.',
    eventLabel: 'PROCHAIN RENDEZ-VOUS', eventTitle: 'Conférence AfriAI · Deuxième édition',
    eventThemeLabel: 'THÈME DE LA RENCONTRE', eventTheme: 'L’intelligence artificielle dans les entreprises locales : opportunités, applications et transformation.',
    eventText: 'Une rencontre consacrée aux usages concrets de l’IA dans les organisations locales, aux défis d’adoption et aux pistes de collaboration.',
    dateLabel: 'DATE', timeLabel: 'HORAIRE', venueLabel: 'LIEU', dateValue: 'Samedi 30 janvier 2027', timeValue: '13 h 00 – 15 h 30', venueValue: 'Auditoire de la HEMI · confirmé',
    programmeTitle: 'Déroulement de la conférence', programmeText: 'Le programme détaillé, les intervenants et les modalités de participation seront annoncés prochainement.',
    programme1: 'Accueil et ouverture', programme2: 'Présentations et échanges autour de l’IA en entreprise', programme3: 'Questions, réseautage et clôture',
    programmeStatus: 'Séquences indicatives — horaires détaillés à confirmer',
    contactLabel: 'ENTRER EN CONTACT', contactTitle: 'Construisons ensemble des solutions IA utiles.',
    contactText: 'Vous représentez une entreprise, une institution, une université ou vous souhaitez contribuer à un projet ? Échangeons sur les possibilités de collaboration.',
    contactButton: 'Nous contacter', footerLine: 'L’intelligence artificielle, au service des ambitions africaines.', rights: 'Tous droits réservés.',
    location: 'République démocratique du Congo', switchLang: 'EN'
  },
  en: {
    navAbout: 'About', navMission: 'Our mission', navPast: 'Our activities', navEvent: '2027 conference', navContact: 'Contact',
    eyebrow: 'Artificial intelligence for Africa',
    heroTitle: 'Empowering African businesses through AI.',
    heroText: 'AfriAI helps organisations adopt artificial intelligence through models tailored to real needs, practical training and projects designed to make an impact.',
    explore: 'Discover AfriAI', nextEvent: 'Explore the next conference',
    stat1: 'Inaugural conference', stat2: 'Next gathering', stat3: 'Areas of action',
    aboutLabel: 'WHO WE ARE', aboutTitle: 'A Congolese initiative focused on practical solutions.',
    aboutText: 'AfriAI is an initiative based in the Democratic Republic of the Congo, bringing artificial intelligence closer to businesses, professionals, institutions and local talent. We want to move beyond curiosity about AI towards meaningful, practical adoption.',
    aboutNote: 'Our approach: understand local challenges, build relevant solutions and develop the skills needed to sustain them.',
    missionLabel: 'OUR MISSION', missionTitle: 'Three ways to accelerate AI adoption.',
    missionIntro: 'We turn the opportunities offered by artificial intelligence into practical capabilities for businesses and communities.',
    pillar1Title: 'Empowering companies with AI models', pillar1Text: 'Helping companies integrate and use artificial intelligence models to automate selected tasks, analyse their data and improve decision-making.',
    pillar2Title: 'AI training and capacity building', pillar2Text: 'Delivering practical training for professionals, students, entrepreneurs and organisations to strengthen local AI capabilities.',
    pillar3Title: 'Building AI-powered projects', pillar3Text: 'Developing projects adapted to local realities, including mining, agriculture, education, healthcare, energy and industry.',
    activitiesLabel: 'WHAT WE DO', activitiesTitle: 'Share ideas. Build connections. Make things happen.',
    activitiesText: 'Conferences, business engagement, training and project delivery: AfriAI is building a space where local stakeholders can explore AI and move forward together.',
    pastLabel: 'LOOKING BACK · 2026', pastTitle: 'Highlights from our first conference.',
    pastText: 'The inaugural edition laid the foundations for the AfriAI community and opened conversations about the opportunities artificial intelligence can bring to our local environment.',
    galleryTitle: 'Moments from the first edition', galleryHint: 'The official gallery will be published with photographs from the event.',
    galleryEmpty: 'Your event photographs will appear here', galleryEmptyText: 'Add the original 2026 conference photographs to public/images/ to replace these placeholders.',
    eventLabel: 'UPCOMING EVENT', eventTitle: 'AfriAI Conference · Second Edition',
    eventThemeLabel: 'CONFERENCE THEME', eventTheme: 'Artificial intelligence in local businesses: opportunities, applications and transformation.',
    eventText: 'A gathering focused on practical AI use in local organisations, adoption challenges and opportunities for collaboration.',
    dateLabel: 'DATE', timeLabel: 'TIME', venueLabel: 'VENUE', dateValue: 'Saturday, 30 January 2027', timeValue: '1:00 PM – 3:30 PM', venueValue: 'HEMI Auditorium · confirmed',
    programmeTitle: 'Conference outline', programmeText: 'The detailed programme, speakers and participation information will be announced soon.',
    programme1: 'Welcome and opening', programme2: 'Presentations and discussion on AI in business', programme3: 'Questions, networking and closing',
    programmeStatus: 'Indicative sessions — detailed timings to be confirmed',
    contactLabel: 'GET IN TOUCH', contactTitle: 'Let’s build useful AI solutions together.',
    contactText: 'Are you a business, institution or university, or would you like to contribute to an AI project? Let’s explore opportunities to collaborate.',
    contactButton: 'Contact us', footerLine: 'Artificial intelligence powering African ambitions.', rights: 'All rights reserved.',
    location: 'Democratic Republic of the Congo', switchLang: 'FR'
  }
}

let language = 'fr'
const app = document.querySelector('#app')

function render() {
  const t = copy[language]
  document.documentElement.lang = language
  app.innerHTML = `
    <header class="site-header">
      <a class="brand" href="#home" aria-label="AfriAI home"><span class="brand-mark">A<span>i</span></span><span class="brand-name">Afri<span>AI</span><small>AFRICAN AI INITIATIVE</small></span></a>
      <button class="menu-toggle" aria-label="Open navigation" aria-expanded="false">☰</button>
      <nav class="nav-links" aria-label="Main navigation">
        <a href="#about">${t.navAbout}</a><a href="#mission">${t.navMission}</a><a href="#activities">${t.navPast}</a><a href="#conference">${t.navEvent}</a><a href="#contact" class="nav-contact">${t.navContact}</a>
        <button class="language-toggle" aria-label="Switch language">${t.switchLang}</button>
      </nav>
    </header>

    <main>
      <section class="hero" id="home">
        <div class="hero-grid"></div><div class="hero-orb orb-one"></div><div class="hero-orb orb-two"></div>
        <div class="hero-content">
          <div class="eyebrow light"><span class="pulse"></span>${t.eyebrow}</div>
          <h1>${t.heroTitle}</h1>
          <p class="hero-copy">${t.heroText}</p>
          <div class="hero-actions"><a class="button button-primary" href="#about">${t.explore}<span>↗</span></a><a class="button button-ghost" href="#conference">${t.nextEvent}<span>→</span></a></div>
          <div class="hero-location"><span class="location-dot"></span> ${t.location}</div>
        </div>
        <div class="hero-art" aria-hidden="true">
          <div class="orbit orbit-a"></div><div class="orbit orbit-b"></div>
          <div class="core"><span>AI</span><small>AFRICA</small></div>
          <span class="node node-a">ML</span><span class="node node-b">DATA</span><span class="node node-c">IDEAS</span><span class="node node-d">IMPACT</span>
          <div class="art-caption"><span class="caption-line"></span><span>LOCAL CHALLENGES<br/>GLOBAL POSSIBILITIES</span></div>
        </div>
        <div class="hero-bottom"><span>01 — ${t.navAbout}</span><span>ARTIFICIAL INTELLIGENCE · INNOVATION · IMPACT</span></div>
      </section>

      <section class="intro section-wrap" id="about">
        <div class="section-kicker">${t.aboutLabel}</div>
        <div class="intro-layout"><h2>${t.aboutTitle}</h2><div class="intro-copy"><p>${t.aboutText}</p><div class="note-line"><span>✳</span>${t.aboutNote}</div></div></div>
        <div class="stat-row"><div class="stat"><strong>01</strong><span>${t.stat1}</span></div><div class="stat"><strong>02</strong><span>${t.stat2}</span></div><div class="stat"><strong>03</strong><span>${t.stat3}</span></div></div>
      </section>

      <section class="mission-section" id="mission"><div class="section-wrap">
        <div class="section-kicker light-kicker">${t.missionLabel}</div><div class="section-heading light-heading"><h2>${t.missionTitle}</h2><p>${t.missionIntro}</p></div>
        <div class="pillar-grid">
          <article class="pillar-card"><div class="pillar-number">01 / MODELS</div><div class="pillar-icon">⌘</div><h3>${t.pillar1Title}</h3><p>${t.pillar1Text}</p><span class="card-arrow">↗</span></article>
          <article class="pillar-card"><div class="pillar-number">02 / PEOPLE</div><div class="pillar-icon">◎</div><h3>${t.pillar2Title}</h3><p>${t.pillar2Text}</p><span class="card-arrow">↗</span></article>
          <article class="pillar-card"><div class="pillar-number">03 / PROJECTS</div><div class="pillar-icon">⌁</div><h3>${t.pillar3Title}</h3><p>${t.pillar3Text}</p><span class="card-arrow">↗</span></article>
        </div>
      </div></section>

      <section class="activities section-wrap" id="activities">
        <div class="section-kicker">${t.activitiesLabel}</div><div class="activities-head"><h2>${t.activitiesTitle}</h2><p>${t.activitiesText}</p></div>
        <div class="past-feature"><div class="past-visual"><div class="visual-grid"></div><div class="visual-symbol">AI<span>×</span>DRC</div><div class="visual-bottom">AFRIAI / FIRST EDITION / 2026</div></div><div class="past-copy"><div class="tag">${t.pastLabel}</div><h3>${t.pastTitle}</h3><p>${t.pastText}</p><a href="#gallery" class="text-link">${t.galleryTitle} <span>↘</span></a></div></div>
        <div class="gallery-heading" id="gallery"><div><h3>${t.galleryTitle}</h3><p>${t.galleryHint}</p></div><span class="gallery-count">2026 / ARCHIVE</span></div>
        <div class="gallery-grid photo-gallery"><figure class="gallery-photo gallery-large"><img src="./images/conference-2026/01-speaker-presentation.jpg" alt="AfriAI conference presentation" loading="lazy"><figcaption>${language === "fr" ? "Présentation à la conférence" : "Conference presentation"}</figcaption></figure><figure class="gallery-photo"><img src="./images/conference-2026/02-conference-team.jpg" alt="AfriAI conference team" loading="lazy"><figcaption>${language === "fr" ? "Équipe de la conférence" : "Conference team"}</figcaption></figure><figure class="gallery-photo"><img src="./images/conference-2026/03-participant-certificates.jpg" alt="Participants receiving certificates" loading="lazy"><figcaption>${language === "fr" ? "Remise des certificats" : "Certificate presentation"}</figcaption></figure><figure class="gallery-photo"><img src="./images/conference-2026/04-participant-certificates-group.jpg" alt="Group photograph with certificate recipients" loading="lazy"><figcaption>${language === "fr" ? "Participants et lauréats" : "Participants and awardees"}</figcaption></figure><figure class="gallery-photo"><img src="./images/conference-2026/05-guest-intervention.jpg" alt="Guest speaker addressing the conference" loading="lazy"><figcaption>${language === "fr" ? "Intervention d’un invité" : "Guest intervention"}</figcaption></figure><figure class="gallery-photo"><img src="./images/conference-2026/06-conference-presentation.jpg" alt="Speaker presenting at the conference" loading="lazy"><figcaption>${language === "fr" ? "Communication" : "Conference talk"}</figcaption></figure><figure class="gallery-photo"><img src="./images/conference-2026/07-conference-moment.jpg" alt="Moment from the first AfriAI conference" loading="lazy"><figcaption>${language === "fr" ? "Temps fort de la première édition" : "A moment from the first edition"}</figcaption></figure></div>
        <p class="gallery-footnote">${language === "fr" ? "Photographies de la première conférence AfriAI · 2026." : "Photographs from the first AfriAI conference · 2026."}</p>
      </section>

      <section class="conference-section" id="conference"><div class="section-wrap conference-wrap">
        <div class="section-kicker light-kicker">${t.eventLabel}</div><div class="conference-top"><div><div class="edition-label">AFRIAI / 2027 — EDITION 02</div><h2>${t.eventTitle}</h2><p>${t.eventText}</p></div><div class="date-stamp"><strong>30</strong><span>JAN<br/>2027</span></div></div>
        <div class="theme-panel"><span>${t.eventThemeLabel}</span><h3>${t.eventTheme}</h3></div>
        <div class="event-details"><div><span class="detail-label">${t.dateLabel}</span><strong>${t.dateValue}</strong></div><div><span class="detail-label">${t.timeLabel}</span><strong>${t.timeValue}</strong></div><div><span class="detail-label">${t.venueLabel}</span><strong>${t.venueValue}</strong></div></div>
        <div class="programme"><div><h3>${t.programmeTitle}</h3><p>${t.programmeText}</p><small>${t.programmeStatus}</small></div><ol><li><span>01</span>${t.programme1}</li><li><span>02</span>${t.programme2}</li><li><span>03</span>${t.programme3}</li></ol></div>
      </div></section>

      <section class="contact-section section-wrap" id="contact"><div class="section-kicker">${t.contactLabel}</div><div class="contact-layout"><h2>${t.contactTitle}</h2><div><p>${t.contactText}</p><span class="button button-dark contact-coming-soon">${t.contactButton}<span>↗</span></span><small class="contact-note">Les coordonnées officielles seront ajoutées prochainement. / Official contact details will be added soon.</small></div></div></section>
    </main>
    <footer><a class="brand footer-brand" href="#home"><span class="brand-mark">A<span>i</span></span><span class="brand-name">Afri<span>AI</span><small>AFRICAN AI INITIATIVE</small></span></a><p>${t.footerLine}</p><span>© <span id="year"></span> AfriAI. ${t.rights}</span></footer>
  `
  document.querySelector('#year').textContent = new Date().getFullYear()
  document.querySelector('.language-toggle').addEventListener('click', () => { language = language === 'fr' ? 'en' : 'fr'; render() })
  const menu = document.querySelector('.menu-toggle')
  menu.addEventListener('click', () => {
    const open = document.querySelector('.nav-links').classList.toggle('nav-open')
    menu.setAttribute('aria-expanded', String(open))
  })
  document.querySelectorAll('.nav-links a').forEach(link => link.addEventListener('click', () => {
    document.querySelector('.nav-links').classList.remove('nav-open')
    menu.setAttribute('aria-expanded', 'false')
  }))
}
render()
