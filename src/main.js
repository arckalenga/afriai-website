import './style.css'

const translations = {
  fr: {
    nav: ['Accueil','À propos','Domaines','Événements','Équipe','Actualités','Contact'],
    eyebrow:'INITIATIVE CONGOLAISE · INTELLIGENCE ARTIFICIELLE',
    heroTitle:'Faire de l’intelligence artificielle un moteur de progrès pour l’Afrique.',
    heroText:'AfriAI relie la recherche, les talents et les entreprises pour transformer les défis africains en solutions concrètes grâce à l’intelligence artificielle.',
    primary:'Découvrir AfriAI', secondary:'Conférence · 30 janvier 2027',
    aboutKicker:'À PROPOS D’AFRIAI', aboutTitle:'Une initiative scientifique et technologique tournée vers l’impact.',
    aboutText:'Basée en République démocratique du Congo, AfriAI promeut l’intelligence artificielle, la recherche scientifique, l’innovation technologique et la transformation numérique. Nous créons des passerelles entre chercheurs, universitaires, étudiants, ingénieurs, entrepreneurs, entreprises et institutions.',
    visionLabel:'NOTRE VISION', vision:'Contribuer à l’émergence d’un écosystème africain de l’intelligence artificielle, capable de produire des connaissances, des compétences et des technologies adaptées aux réalités du continent.',
    missionLabel:'NOTRE MISSION', missionTitle:'Faire passer l’IA de la connaissance à l’action.',
    missionText:'Nous accompagnons les organisations et les talents dans l’appropriation de l’intelligence artificielle, de la formation à la conception de solutions.',
    m1:'Modèles d’IA pour les entreprises', m1t:'Identifier, adapter et intégrer des modèles d’intelligence artificielle répondant aux besoins opérationnels des organisations.',
    m2:'Formation et développement des compétences', m2t:'Renforcer les capacités des étudiants, professionnels, chercheurs et décideurs par des formations pratiques et accessibles.',
    m3:'Projets et solutions fondés sur l’IA', m3t:'Concevoir et expérimenter des solutions adaptées aux enjeux industriels, économiques et sociétaux locaux.',
    valuesTitle:'Nos valeurs', values:['Exigence scientifique','Collaboration','Innovation utile','Développement des talents','Impact local'],
    domainsKicker:'DOMAINES D’INTERVENTION', domainsTitle:'L’IA au croisement des sciences, de l’industrie et de la société.',
    domainsIntro:'AfriAI encourage les applications de l’intelligence artificielle dans des secteurs stratégiques pour le développement du continent.',
    domains:['Intelligence artificielle et Machine Learning','Recherche scientifique et innovation','Industrie, mines et maintenance intelligente','Agriculture et systèmes agroalimentaires','Robotique et automatisation','Transformation numérique des entreprises','Formation et vulgarisation scientifique'],
    domainsDesc:['Modélisation, apprentissage automatique, analyse de données et systèmes intelligents.','Recherche appliquée, prototypage, expérimentation et transfert de connaissances.','Optimisation des procédés, surveillance des équipements, sécurité et aide à la décision.','Agriculture de précision, suivi des cultures et optimisation des ressources.','Systèmes autonomes, contrôle, instrumentation et automatisation industrielle.','Modernisation des processus, valorisation des données et adoption responsable de l’IA.','Ateliers, conférences, mentorat et diffusion des connaissances scientifiques.'],
    eventsKicker:'CONFÉRENCES ET ÉVÉNEMENTS', eventsTitle:'Créer un espace de dialogue et de collaboration.',
    eventsIntro:'Les rencontres AfriAI rapprochent les connaissances scientifiques des réalités des entreprises et des communautés.',
    firstEdition:'Première édition · 2026', firstTitle:'Conférence de Machine Learning appliqué',
    firstText:'La première édition s’est tenue à l’Université de Kolwezi. Elle a réuni des participants autour de l’apprentissage automatique et de ses applications. Les photographies ci-dessous constituent les archives visuelles partagées de cette rencontre.',
    galleryTitle:'Galerie de la première édition', galleryNote:'Photographies communiquées par l’organisation AfriAI.',
    secondEdition:'DEUXIÈME ÉDITION · 2027', secondTitle:'Conférence AfriAI — Deuxième édition',
    themeLabel:'THÈME SCIENTIFIQUE', theme:'L’intelligence artificielle dans les sciences de l’ingénieur : applications, innovations et perspectives pour l’industrie.',
    eventIntro:'Une rencontre dédiée aux applications de l’intelligence artificielle dans les sciences de l’ingénieur et à leur potentiel de transformation de l’industrie.',
    dateLabel:'DATE', date:'Samedi 30 janvier 2027', timeLabel:'HORAIRE', time:'13h00 – 15h30', venueLabel:'LIEU', venue:'Auditoire de la HEMI · lieu confirmé',
    programmeTitle:'Programme scientifique', programmeIntro:'Le programme détaillé et les horaires des communications seront publiés après confirmation par le comité d’organisation.',
    p1:'Accueil et ouverture officielle', p2:'Communications scientifiques et applications industrielles', p3:'Échanges avec les participants et clôture',
    pending:'Intervenants, titres des communications et horaires détaillés : annonce à venir.',
    participation:'Participation', participationText:'Les modalités d’inscription et les informations pratiques seront communiquées par AfriAI dès leur validation.',
    teamKicker:'ÉQUIPE', teamTitle:'Une communauté de compétences et d’engagement.',
    teamText:'AfriAI rassemble des personnes issues de la recherche, de l’enseignement, de l’ingénierie et du monde professionnel. Les profils officiels seront publiés après validation des noms et fonctions.',
    teamPending:'Présentation officielle des responsables et membres prochainement.',
    newsKicker:'ACTUALITÉS', newsTitle:'Les activités et initiatives d’AfriAI.',
    newsText:'Retrouvez les conférences, activités scientifiques, projets technologiques, partenariats et publications de l’initiative.',
    news1:'Retour sur la première conférence AfriAI', news1t:'Archives photographiques · 2026',
    news2:'Deuxième conférence AfriAI', news2t:'Rendez-vous scientifique · 30 janvier 2027',
    news3:'Formation, recherche et projets IA', news3t:'Programmes et collaborations en préparation',
    contactKicker:'CONTACT', contactTitle:'Construisons des solutions utiles ensemble.',
    contactText:'Entreprises, institutions, universités, chercheurs, étudiants et partenaires : AfriAI est ouvert aux échanges et aux collaborations.',
    contactPending:'Les coordonnées officielles et le formulaire de contact seront ajoutés dès validation par l’organisation.',
    footer:'Intelligence artificielle · Recherche · Innovation · Afrique',
    country:'République démocratique du Congo', language:'EN', more:'En savoir plus', upcoming:'À VENIR', archive:'ARCHIVES',
    alt1:'Intervenant présentant à la conférence AfriAI',alt2:'Photo de groupe des participants à la conférence AfriAI',alt3:'Remise de certificats de participation',alt4:'Participants tenant leurs certificats',alt5:'Intervention d’un invité',alt6:'Communication scientifique à la conférence',alt7:'Moment de la première conférence AfriAI'
  },
  en: {
    nav:['Home','About','Focus areas','Events','Team','News','Contact'],
    eyebrow:'CONGOLESE INITIATIVE · ARTIFICIAL INTELLIGENCE',
    heroTitle:'Making artificial intelligence a driver of progress for Africa.',
    heroText:'AfriAI connects research, talent and business to turn African challenges into practical solutions powered by artificial intelligence.',
    primary:'Discover AfriAI',secondary:'Conference · 30 January 2027',
    aboutKicker:'ABOUT AFRIAI',aboutTitle:'A scientific and technology initiative focused on impact.',
    aboutText:'Based in the Democratic Republic of the Congo, AfriAI promotes artificial intelligence, scientific research, technological innovation and digital transformation. We build bridges between researchers, academics, students, engineers, entrepreneurs, companies and institutions.',
    visionLabel:'OUR VISION',vision:'To contribute to an African artificial intelligence ecosystem that produces knowledge, skills and technologies adapted to the realities of the continent.',
    missionLabel:'OUR MISSION',missionTitle:'Moving AI from knowledge to action.',
    missionText:'We support organisations and talent in adopting artificial intelligence, from training to the design and delivery of solutions.',
    m1:'AI models for businesses',m1t:'Identify, adapt and integrate artificial intelligence models that address organisations’ operational needs.',
    m2:'AI training and skills development',m2t:'Strengthen the capabilities of students, professionals, researchers and decision-makers through practical, accessible training.',
    m3:'AI-powered projects and solutions',m3t:'Design and pilot solutions tailored to local industrial, economic and societal challenges.',
    valuesTitle:'Our values',values:['Scientific rigour','Collaboration','Useful innovation','Talent development','Local impact'],
    domainsKicker:'FOCUS AREAS',domainsTitle:'AI at the intersection of science, industry and society.',
    domainsIntro:'AfriAI encourages artificial intelligence applications in sectors that are strategic to the continent’s development.',
    domains:['Artificial intelligence and machine learning','Scientific research and innovation','Industry, mining and intelligent maintenance','Agriculture and food systems','Robotics and automation','Business digital transformation','Training and scientific outreach'],
    domainsDesc:['Modelling, machine learning, data analytics and intelligent systems.','Applied research, prototyping, experimentation and knowledge transfer.','Process optimisation, equipment monitoring, safety and decision support.','Precision agriculture, crop monitoring and resource optimisation.','Autonomous systems, control, instrumentation and industrial automation.','Process modernisation, data value creation and responsible AI adoption.','Workshops, conferences, mentoring and scientific knowledge sharing.'],
    eventsKicker:'CONFERENCES AND EVENTS',eventsTitle:'Creating space for dialogue and collaboration.',
    eventsIntro:'AfriAI gatherings connect scientific knowledge with the realities of businesses and communities.',
    firstEdition:'First edition · 2026',firstTitle:'Applied Machine Learning Conference',
    firstText:'The first edition was held at the University of Kolwezi. It brought participants together around machine learning and its applications. The photographs below form the visual archive shared from this event.',
    galleryTitle:'First edition photo gallery',galleryNote:'Photographs provided by the AfriAI organisation.',
    secondEdition:'SECOND EDITION · 2027',secondTitle:'AfriAI Conference — Second Edition',
    themeLabel:'SCIENTIFIC THEME',theme:'Artificial intelligence in engineering sciences: applications, innovations and perspectives for industry.',
    eventIntro:'A gathering dedicated to artificial intelligence applications in engineering sciences and their potential to transform industry.',
    dateLabel:'DATE',date:'Saturday, 30 January 2027',timeLabel:'TIME',time:'1:00 PM – 3:30 PM',venueLabel:'VENUE',venue:'HEMI Auditorium · venue confirmed',
    programmeTitle:'Scientific programme',programmeIntro:'The detailed programme and presentation times will be published after confirmation by the organising committee.',
    p1:'Welcome and official opening',p2:'Scientific presentations and industrial applications',p3:'Discussion with participants and closing',
    pending:'Speakers, presentation titles and detailed timings: to be announced.',
    participation:'Participation',participationText:'Registration arrangements and practical information will be shared by AfriAI once confirmed.',
    teamKicker:'TEAM',teamTitle:'A community of expertise and commitment.',
    teamText:'AfriAI brings together people from research, education, engineering and professional practice. Official profiles will be published once names and roles have been confirmed.',
    teamPending:'Official presentation of leadership and members coming soon.',
    newsKicker:'NEWS',newsTitle:'AfriAI activities and initiatives.',
    newsText:'Follow conferences, scientific activities, technology projects, partnerships and publications from the initiative.',
    news1:'Looking back at the first AfriAI conference',news1t:'Photo archive · 2026',
    news2:'Second AfriAI Conference',news2t:'Scientific gathering · 30 January 2027',
    news3:'AI training, research and projects',news3t:'Programmes and collaborations in preparation',
    contactKicker:'CONTACT',contactTitle:'Let’s build useful solutions together.',
    contactText:'Businesses, institutions, universities, researchers, students and partners: AfriAI welcomes conversations and collaboration.',
    contactPending:'Official contact details and the contact form will be added once approved by the organisation.',
    footer:'Artificial intelligence · Research · Innovation · Africa',
    country:'Democratic Republic of the Congo',language:'FR',more:'Learn more',upcoming:'UPCOMING',archive:'ARCHIVE',
    alt1:'Speaker presenting at the AfriAI conference',alt2:'Group photograph of AfriAI conference participants',alt3:'Presentation of participation certificates',alt4:'Participants holding their certificates',alt5:'Guest intervention',alt6:'Scientific presentation at the conference',alt7:'Moment from the first AfriAI conference'
  }
}

let lang = 'fr'
const app = document.querySelector('#app')
const gallery = [
  ['01-speaker-presentation.jpg','alt1'],['02-conference-team.jpg','alt2'],
  ['03-participant-certificates.jpg','alt3'],['04-participant-certificates-group.jpg','alt4'],
  ['05-guest-intervention.jpg','alt5'],['06-conference-presentation.jpg','alt6'],
  ['07-conference-moment.jpg','alt7']
]

function render() {
  const t = translations[lang]
  document.documentElement.lang = lang
  const navIds = ['home','about','domains','events','team','news','contact']
  app.innerHTML = `
    <header class="site-header">
      <a class="brand" href="#home" aria-label="AfriAI home"><span class="brand-mark">A<span>i</span></span><span class="brand-name">Afri<span>AI</span><small>AFRICAN AI INITIATIVE</small></span></a>
      <button class="menu-toggle" aria-label="Open navigation" aria-expanded="false">☰</button>
      <nav class="nav-links" aria-label="Main navigation">
        ${t.nav.map((label,i)=>`<a href="#${navIds[i]}">${label}</a>`).join('')}
        <button class="language-toggle" aria-label="Switch language">${t.language}</button>
      </nav>
    </header>
    <main>
      <section class="hero" id="home">
        <div class="hero-grid"></div><div class="hero-content">
          <div class="eyebrow light"><span class="pulse"></span>${t.eyebrow}</div>
          <h1>${t.heroTitle}</h1><p class="hero-copy">${t.heroText}</p>
          <div class="hero-actions"><a class="button button-primary" href="#about">${t.primary}<span>↗</span></a><a class="button button-ghost" href="#events">${t.secondary}<span>→</span></a></div>
          <div class="hero-location"><span class="location-dot"></span>${t.country}</div>
        </div>
        <div class="hero-art" aria-hidden="true"><div class="orbit orbit-a"></div><div class="orbit orbit-b"></div><div class="core"><span>AI</span><small>AFRICA</small></div><span class="node node-a">ML</span><span class="node node-b">DATA</span><span class="node node-c">IDEAS</span><span class="node node-d">IMPACT</span></div>
        <div class="hero-bottom"><span>AFRIAI / ${t.country.toUpperCase()}</span><span>ARTIFICIAL INTELLIGENCE · RESEARCH · INNOVATION</span></div>
      </section>
      <section class="intro section-wrap" id="about">
        <div class="section-kicker">${t.aboutKicker}</div><div class="intro-layout"><h2>${t.aboutTitle}</h2><div class="intro-copy"><p>${t.aboutText}</p><div class="note-line"><span>✳</span><strong>${t.visionLabel}</strong><br/>${t.vision}</div></div></div>
      </section>
      <section class="mission-section" id="mission"><div class="section-wrap">
        <div class="section-kicker light-kicker">${t.missionLabel}</div><div class="section-heading light-heading"><h2>${t.missionTitle}</h2><p>${t.missionText}</p></div>
        <div class="pillar-grid"><article class="pillar-card"><div class="pillar-number">01 / MODELS</div><div class="pillar-icon">⌘</div><h3>${t.m1}</h3><p>${t.m1t}</p></article><article class="pillar-card"><div class="pillar-number">02 / PEOPLE</div><div class="pillar-icon">◎</div><h3>${t.m2}</h3><p>${t.m2t}</p></article><article class="pillar-card"><div class="pillar-number">03 / PROJECTS</div><div class="pillar-icon">⌁</div><h3>${t.m3}</h3><p>${t.m3t}</p></article></div>
        <div class="values-row"><h3>${t.valuesTitle}</h3><div>${t.values.map(v=>`<span>${v}</span>`).join('')}</div></div>
      </div></section>
      <section class="domains-section section-wrap" id="domains"><div class="section-kicker">${t.domainsKicker}</div><div class="activities-head"><h2>${t.domainsTitle}</h2><p>${t.domainsIntro}</p></div><div class="domains-grid">${t.domains.map((d,i)=>`<article class="domain-card"><span>0${i+1}</span><h3>${d}</h3><p>${t.domainsDesc[i]}</p></article>`).join('')}</div></section>
      <section class="activities section-wrap" id="events"><div class="section-kicker">${t.eventsKicker}</div><div class="activities-head"><h2>${t.eventsTitle}</h2><p>${t.eventsIntro}</p></div>
        <div class="past-feature"><div class="past-visual"><div class="visual-grid"></div><div class="visual-symbol">AI<span>×</span>DRC</div><div class="visual-bottom">AFRIAI / FIRST EDITION / 2026</div></div><div class="past-copy"><div class="tag">${t.firstEdition}</div><h3>${t.firstTitle}</h3><p>${t.firstText}</p></div></div>
        <div class="gallery-heading"><div><h3>${t.galleryTitle}</h3><p>${t.galleryNote}</p></div><span class="gallery-count">2026 / ${t.archive}</span></div>
        <div class="gallery-grid photo-gallery">${gallery.map(([file,key],i)=>`<figure class="gallery-photo ${i===0?'gallery-large':''}"><img src="./images/conference-2026/${file}" alt="${t[key]}" loading="lazy"><figcaption>${t[key]}</figcaption></figure>`).join('')}</div>
        <p class="gallery-footnote">${t.galleryNote}</p>
      </section>
      <section class="conference-section" id="conference"><div class="section-wrap conference-wrap">
        <div class="section-kicker light-kicker">${t.secondEdition}</div><div class="conference-top"><div><div class="edition-label">AFRIAI / 2027 — EDITION 02</div><h2>${t.secondTitle}</h2><p>${t.eventIntro}</p></div><div class="date-stamp"><strong>30</strong><span>JAN<br/>2027</span></div></div>
        <div class="theme-panel"><span>${t.themeLabel}</span><h3>${t.theme}</h3></div>
        <div class="event-details"><div><span class="detail-label">${t.dateLabel}</span><strong>${t.date}</strong></div><div><span class="detail-label">${t.timeLabel}</span><strong>${t.time}</strong></div><div><span class="detail-label">${t.venueLabel}</span><strong>${t.venue}</strong></div></div>
        <div class="programme"><div><h3>${t.programmeTitle}</h3><p>${t.programmeIntro}</p><small>${t.pending}</small></div><ol><li><span>01</span>${t.p1}</li><li><span>02</span>${t.p2}</li><li><span>03</span>${t.p3}</li></ol></div>
        <div class="participation-panel"><h3>${t.participation}</h3><p>${t.participationText}</p></div>
      </div></section>
      <section class="team-section section-wrap" id="team"><div class="section-kicker">${t.teamKicker}</div><div class="activities-head"><h2>${t.teamTitle}</h2><p>${t.teamText}</p></div><div class="team-pending">${t.teamPending}</div></section>
      <section class="news-section section-wrap" id="news"><div class="section-kicker">${t.newsKicker}</div><div class="activities-head"><h2>${t.newsTitle}</h2><p>${t.newsText}</p></div><div class="news-grid"><article><span>2026</span><h3>${t.news1}</h3><p>${t.news1t}</p><a href="#events">↗</a></article><article><span>2027</span><h3>${t.news2}</h3><p>${t.news2t}</p><a href="#conference">↗</a></article><article><span>AFRIAI</span><h3>${t.news3}</h3><p>${t.news3t}</p><a href="#mission">↗</a></article></div></section>
      <section class="contact-section section-wrap" id="contact"><div class="section-kicker">${t.contactKicker}</div><div class="contact-layout"><h2>${t.contactTitle}</h2><div><p>${t.contactText}</p><div class="contact-pending">${t.contactPending}</div></div></div></section>
    </main>
    <footer><a class="brand footer-brand" href="#home"><span class="brand-mark">A<span>i</span></span><span class="brand-name">Afri<span>AI</span><small>AFRICAN AI INITIATIVE</small></span></a><p>${t.footer}</p><span>© ${new Date().getFullYear()} AfriAI. ${lang==='fr'?'Tous droits réservés.':'All rights reserved.'}</span></footer>
  `
  document.querySelector('.language-toggle').addEventListener('click',()=>{lang=lang==='fr'?'en':'fr';render()})
  const menu=document.querySelector('.menu-toggle')
  menu.addEventListener('click',()=>{const open=document.querySelector('.nav-links').classList.toggle('nav-open');menu.setAttribute('aria-expanded',String(open))})
  document.querySelectorAll('.nav-links a').forEach(a=>a.addEventListener('click',()=>{document.querySelector('.nav-links').classList.remove('nav-open');menu.setAttribute('aria-expanded','false')}))
}
render()
