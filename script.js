const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.main-nav');

menuButton?.addEventListener('click', () => {
  const isOpen = navigation.classList.toggle('is-open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
});

document.querySelectorAll('.main-nav a').forEach((link) => {
  link.addEventListener('click', () => {
    navigation.classList.remove('is-open');
    menuButton?.setAttribute('aria-expanded', 'false');
  });
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach((element) => observer.observe(element));

const showroom = document.querySelector('[data-showroom]');

if (showroom) {
  const looks = [...showroom.querySelectorAll('[data-look]')];
  const selectors = [...showroom.querySelectorAll('[data-selector]')];
  const title = showroom.querySelector('[data-current-title]');
  const description = showroom.querySelector('[data-current-description]');
  const number = showroom.querySelector('[data-current-number]');
  const panelTitle = showroom.querySelector('[data-panel-title]');
  const panelDescription = showroom.querySelector('[data-panel-description]');
  const detailToggle = showroom.querySelector('[data-detail-toggle]');
  const detailClose = showroom.querySelector('[data-detail-close]');
  let activeIndex = looks.findIndex((look) => look.classList.contains('is-stage-selected'));

  const roles = ['is-stage-selected', 'is-stage-right', 'is-stage-far-right', 'is-stage-far-left', 'is-stage-left'];

  const setActiveLook = (nextIndex) => {
    activeIndex = (nextIndex + looks.length) % looks.length;
    const activeLook = looks[activeIndex];
    const activeNumber = activeLook.dataset.look;

    looks.forEach((look, index) => {
      roles.forEach((role) => look.classList.remove(role));
      const relativeIndex = (index - activeIndex + looks.length) % looks.length;
      look.classList.add(roles[relativeIndex]);
      look.setAttribute('aria-pressed', String(index === activeIndex));
    });

    selectors.forEach((selector) => {
      selector.classList.toggle('is-active', selector.dataset.selector === activeNumber);
    });

    showroom.style.setProperty('--showroom-color', activeLook.dataset.color);
    document.documentElement.style.backgroundColor = activeLook.dataset.color;
    document.body.style.backgroundColor = activeLook.dataset.color;
    title.textContent = activeLook.dataset[document.documentElement.lang === 'en' ? 'titleEn' : 'title'];
    description.textContent = activeLook.dataset[document.documentElement.lang === 'en' ? 'descriptionEn' : 'description'];
    number.textContent = activeNumber.padStart(2, '0');
    panelTitle.textContent = activeLook.dataset[document.documentElement.lang === 'en' ? 'titleEn' : 'title'];
    panelDescription.textContent = activeLook.dataset[document.documentElement.lang === 'en' ? 'descriptionEn' : 'description'];
  };

  looks.forEach((look, index) => look.addEventListener('click', () => setActiveLook(index)));
  selectors.forEach((selector) => selector.addEventListener('click', () => {
    const nextIndex = looks.findIndex((look) => look.dataset.look === selector.dataset.selector);
    setActiveLook(nextIndex);
  }));

  showroom.querySelector('[data-previous]')?.addEventListener('click', () => setActiveLook(activeIndex - 1));
  showroom.querySelector('[data-next]')?.addEventListener('click', () => setActiveLook(activeIndex + 1));

  const togglePanel = (isOpen) => {
    showroom.classList.toggle('is-panel-open', isOpen);
    detailToggle?.setAttribute('aria-expanded', String(isOpen));
    showroom.querySelector('[data-look-panel]').setAttribute('aria-hidden', String(!isOpen));
  };

  detailToggle?.addEventListener('click', () => togglePanel(true));
  detailClose?.addEventListener('click', () => togglePanel(false));

  setActiveLook(activeIndex);
}

const translations = {
  fr: {
    'meta.home': 'Portfolio éditorial de Chloé Gandzion — mannequin, créatrice et entrepreneure.',
    'meta.about': 'À propos de Chloé Gandzion — mannequin, créatrice et entrepreneure.',
    'meta.universe': "Mon univers — les silhouettes, les images et les histoires qui composent l'univers créatif de Chloé Gandzion.",
    'meta.contact': 'Contacter Chloé Gandzion pour un projet créatif, mode, beauté ou lifestyle.',
    'nav.home': 'Accueil',
    'nav.about': 'À propos',
    'nav.universe': 'Mon univers',
    'nav.contact': 'Contact',
    'home.role': 'Entrepreneure · créatrice de contenu · stratège de marque',
    'home.titleOne': "L'audace",
    'home.titleTwo': "d'être soi.",
    'home.intro': "Entrepreneure, créatrice de contenu et stratège de marque, Chloé construit un univers où l'élégance rencontre l'audace.",
    'home.link': 'Découvrir son univers',
    'home.bandTitleOne': "L'élégance",
    'home.bandTitleTwo': 'de se réinventer.',
    'home.bandText': "À la croisée de la mode, de la beauté, du lifestyle et de l'entrepreneuriat, Chloé transforme sa créativité en une véritable force d'expression.",
    'about.eyebrow': 'À propos de Chloé',
    'about.titleOne': "L'audace",
    'about.titleTwo': "d'être soi.",
    'about.lead': 'Chloé Gandzion incarne une nouvelle génération de femmes qui transforment leur créativité en une véritable force d’expression.',
    'about.approach': 'Son approche',
    'about.identityOne': 'Une identité',
    'about.identityTwo': 'plurielle.',
    'about.paragraphOne': "Entrepreneure, créatrice de contenu et stratège de marque, Chloé évolue à la croisée de la mode, de la beauté, du lifestyle et de l'entrepreneuriat.",
    'about.paragraphTwo': "Pour elle, la mode ne se résume pas à l'apparence. Elle est un langage : un moyen de raconter une histoire, d'exprimer une émotion et de révéler une personnalité.",
    'about.paragraphThree': 'Chloé défend une femme libre, solaire, ambitieuse et consciente de sa singularité — une femme qui ne cherche pas à correspondre aux standards, mais qui ose créer les siens.',
    'about.link': 'Imaginer un projet',
    'about.discover': 'Découvrir mon univers',
    'contact.eyebrow': 'Contact & collaborations',
    'contact.titleOne': 'Une idée,',
    'contact.titleTwo': 'un projet ?',
    'contact.lead': 'Pour une campagne, un éditorial, une collaboration ou une idée à transformer en univers singulier.',
    'contact.personalProject': 'Un projet personnel',
    'contact.founder': 'Fondatrice de Chloeewear',
    'contact.brandTitleOne': 'Une mode',
    'contact.brandTitleTwo': 'qui a du sens.',
    'contact.brandText': 'À travers Chloeewear, Chloé explore la rencontre entre les richesses textiles africaines et la modernité. Les tissus Adire, les coupes contemporaines et la confection personnalisée donnent naissance à des créations qui invitent chaque femme à embrasser pleinement sa féminité.',
    'contact.discover': "Découvrir l'univers",
    'contact.talk': 'Parlons-en',
    'contact.createTitleOne': 'Créer quelque chose',
    'contact.createTitleTwo': 'qui a du sens.',
    'contact.description': "Son ambition ne se limite pas à créer de belles choses. Chloé imagine des projets où la créativité devient un moteur d'innovation, l'esthétique une forme de communication et l'entrepreneuriat un espace de liberté.",
    'contact.nameLabel': 'Votre nom',
    'contact.namePlaceholder': 'Nom et prénom',
    'contact.emailLabel': 'Votre email',
    'contact.messageLabel': 'Votre message',
    'contact.messagePlaceholder': 'Parlez-moi de votre projet',
    'contact.send': 'Envoyer le message',
    'footer.role': 'Entrepreneure · créatrice de contenu · stratège de marque',
    'footer.proposal': 'Portfolio — Proposition 01',
    'universe.selection': 'Sélection en mouvement',
    'universe.captionTitle': 'Des looks, un univers.',
    'universe.captionBody': 'Choisis une silhouette pour entrer dans son histoire.',
    'universe.panelTitle': 'Dans ce look',
    'universe.pieceOne': 'Pièce principale',
    'universe.pieceTwo': 'Matière & détail',
    'universe.pieceThree': 'Direction artistique',
    'universe.toAdd': 'Information à ajouter',
    'universe.talk': 'Parler de ce look'
  },
  en: {
    'meta.home': 'Editorial portfolio of Chloé Gandzion — model, creator and entrepreneur.',
    'meta.about': 'About Chloé Gandzion — model, creator and entrepreneur.',
    'meta.universe': "My world — silhouettes, images and stories shaping Chloé Gandzion's creative universe.",
    'meta.contact': 'Contact Chloé Gandzion for a creative, fashion, beauty or lifestyle project.',
    'nav.home': 'Home',
    'nav.about': 'About',
    'nav.universe': 'My world',
    'nav.contact': 'Contact',
    'home.role': 'Entrepreneur · content creator · brand strategist',
    'home.titleOne': 'The courage',
    'home.titleTwo': 'to be yourself.',
    'home.intro': 'Entrepreneur, content creator and brand strategist, Chloé builds a world where elegance meets boldness.',
    'home.link': 'Discover her world',
    'home.bandTitleOne': 'The elegance',
    'home.bandTitleTwo': 'of reinventing yourself.',
    'home.bandText': 'At the crossroads of fashion, beauty, lifestyle and entrepreneurship, Chloé turns her creativity into a true force of expression.',
    'about.eyebrow': 'About Chloé',
    'about.titleOne': 'The courage',
    'about.titleTwo': 'to be yourself.',
    'about.lead': 'Chloé Gandzion represents a new generation of women who turn their creativity into a true force of expression.',
    'about.approach': 'Her approach',
    'about.identityOne': 'A plural',
    'about.identityTwo': 'identity.',
    'about.paragraphOne': 'Entrepreneur, content creator and brand strategist, Chloé works at the intersection of fashion, beauty, lifestyle and entrepreneurship.',
    'about.paragraphTwo': 'For her, fashion is more than appearance. It is a language: a way to tell a story, express an emotion and reveal a personality.',
    'about.paragraphThree': 'Chloé stands for a free, radiant and ambitious woman who knows her uniqueness — a woman who does not try to fit standards, but dares to create her own.',
    'about.link': 'Imagine a project',
    'about.discover': 'Discover my world',
    'contact.eyebrow': 'Contact & collaborations',
    'contact.titleOne': 'An idea,',
    'contact.titleTwo': 'a project?',
    'contact.lead': 'For a campaign, an editorial, a collaboration or an idea to transform into a singular world.',
    'contact.personalProject': 'A personal project',
    'contact.founder': 'Founder of Chloeewear',
    'contact.brandTitleOne': 'Fashion',
    'contact.brandTitleTwo': 'with meaning.',
    'contact.brandText': 'Through Chloeewear, Chloé explores the meeting point between African textile heritage and modernity. Adire fabrics, contemporary cuts and custom-made pieces invite every woman to fully embrace her femininity.',
    'contact.discover': 'Discover the world',
    'contact.talk': "Let's talk",
    'contact.createTitleOne': 'Create something',
    'contact.createTitleTwo': 'that matters.',
    'contact.description': 'Her ambition goes beyond creating beautiful things. Chloé imagines projects where creativity drives innovation, aesthetics become communication and entrepreneurship becomes a space for freedom.',
    'contact.nameLabel': 'Your name',
    'contact.namePlaceholder': 'First and last name',
    'contact.emailLabel': 'Your email',
    'contact.messageLabel': 'Your message',
    'contact.messagePlaceholder': 'Tell me about your project',
    'contact.send': 'Send message',
    'footer.role': 'Entrepreneur · content creator · brand strategist',
    'footer.proposal': 'Portfolio — Proposal 01',
    'universe.selection': 'Selection in motion',
    'universe.captionTitle': 'Looks, one universe.',
    'universe.captionBody': 'Choose a silhouette to enter its story.',
    'universe.panelTitle': 'In this look',
    'universe.pieceOne': 'Main piece',
    'universe.pieceTwo': 'Material & detail',
    'universe.pieceThree': 'Art direction',
    'universe.toAdd': 'Information to add',
    'universe.talk': 'Talk about this look'
  }
};

const applyLanguage = (language) => {
  if (!translations[language]) language = 'fr';
  document.documentElement.lang = language;
  document.querySelectorAll('[data-i18n]').forEach((element) => {
    const translation = translations[language][element.dataset.i18n];
    if (translation) element.textContent = translation;
  });
  document.querySelectorAll('[data-i18n-meta]').forEach((element) => {
    const translation = translations[language][element.dataset.i18nMeta];
    if (translation) element.setAttribute('content', translation);
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach((element) => {
    const translation = translations[language][element.dataset.i18nPlaceholder];
    if (translation) element.setAttribute('placeholder', translation);
  });
  const pageName = window.location.pathname.split('/').pop() || 'index.html';
  const pageTitles = {
    fr: { 'index.html': 'Chloé Gandzion — Portfolio', 'a-propos.html': 'À propos — Chloé Gandzion', 'univers.html': 'Mon univers — Chloé Gandzion', 'contact.html': 'Contact — Chloé Gandzion' },
    en: { 'index.html': 'Chloé Gandzion — Portfolio', 'a-propos.html': 'About — Chloé Gandzion', 'univers.html': 'My world — Chloé Gandzion', 'contact.html': 'Contact — Chloé Gandzion' }
  };
  document.title = pageTitles[language][pageName] || pageTitles[language]['index.html'];
  document.querySelectorAll('[data-language-label]').forEach((label) => {
    label.textContent = language.toUpperCase();
  });
  document.querySelectorAll('[data-language-toggle]').forEach((button) => {
    const nextLanguage = language === 'fr' ? 'English' : 'français';
    button.setAttribute('aria-label', `Passer en ${nextLanguage}`);
    button.title = `Passer en ${nextLanguage}`;
  });

  if (showroom) {
    const activeLook = showroom.querySelector('.is-stage-selected');
    if (activeLook) {
      const activeTitle = activeLook.dataset[language === 'en' ? 'titleEn' : 'title'];
      const activeDescription = activeLook.dataset[language === 'en' ? 'descriptionEn' : 'description'];
      showroom.querySelector('[data-current-title]').textContent = activeTitle;
      showroom.querySelector('[data-current-description]').textContent = activeDescription;
      showroom.querySelector('[data-panel-title]').textContent = activeTitle;
      showroom.querySelector('[data-panel-description]').textContent = activeDescription;
    }
  }

  try { localStorage.setItem('chloe-language', language); } catch (error) { /* storage unavailable */ }
};

const applyTheme = (theme) => {
  if (theme !== 'dark' && theme !== 'light') theme = 'light';
  const isDark = theme === 'dark';
  document.body.classList.toggle('theme-dark', isDark);
  document.querySelectorAll('[data-theme-toggle]').forEach((button) => {
    button.textContent = isDark ? '☼' : '◐';
    button.setAttribute('aria-label', isDark ? 'Activer le thème clair' : 'Activer le thème sombre');
    button.title = isDark ? 'Thème clair' : 'Thème sombre';
  });
  try { localStorage.setItem('chloe-theme', theme); } catch (error) { /* storage unavailable */ }
};

document.querySelectorAll('[data-language-toggle]').forEach((button) => {
  button.addEventListener('click', () => {
    applyLanguage(document.documentElement.lang === 'fr' ? 'en' : 'fr');
  });
});

document.querySelectorAll('[data-theme-toggle]').forEach((button) => {
  button.addEventListener('click', () => {
    applyTheme(document.body.classList.contains('theme-dark') ? 'light' : 'dark');
  });
});

let savedLanguage = 'fr';
let savedTheme = 'light';
try {
  savedLanguage = localStorage.getItem('chloe-language') || 'fr';
  savedTheme = localStorage.getItem('chloe-theme') || 'light';
} catch (error) { /* storage unavailable */ }
applyLanguage(savedLanguage);
applyTheme(savedTheme);

// Butterfly scroll interactions. Isolated from the existing page behaviours.
(() => {
  const homeFrame = document.querySelector('.butterflies-frame');
  if (homeFrame) {
    let raf = 0;
    const send = () => {
      raf = 0;
      const r = homeFrame.getBoundingClientRect();
      const top = r.top + r.height * .12;
      const bottom = r.bottom - r.height * .12;
      const header = document.querySelector('.site-header')?.getBoundingClientRect().bottom || 0;
      const visible = Math.max(0, Math.min(bottom, innerHeight) - Math.max(top, header));
      homeFrame.contentWindow?.postMessage({type:'chloe:home-scroll', visible:visible >= Math.min((bottom-top)*.55, (innerHeight-header)*.65)}, '*');
    };
    window.addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(send); }, {passive:true});
    homeFrame.addEventListener('load',()=>{if(scrollY>0&&!raf)raf=requestAnimationFrame(send);});
    return;
  }

  const about = document.querySelector('[data-i18n="about.titleOne"]');
  const contact = document.querySelector('[data-i18n="contact.titleOne"]');
  if (!about && !contact) return;

  const frame = document.createElement('iframe');
  frame.src = 'Papillons-3D-devoilement%20%281%29.html?perch=' + (about ? 'about' : 'contact');
  frame.title = 'Papillon 3D';
  frame.setAttribute('aria-hidden','true');
  frame.tabIndex = -1;
  Object.assign(frame.style,{position:'fixed',inset:'0',width:'100%',height:'100%',border:'0',background:'transparent',pointerEvents:'none',zIndex:'9'});
  document.body.appendChild(frame);

  // Measure actual letter positions; no wrapping spans or changes to typography.
  const measure = document.createElement('canvas').getContext('2d');
  const range = document.createRange();
  const headings = [...document.querySelectorAll('main h1, main h2')];
  const fallback = [...document.querySelectorAll('main p, main a, main label > span, .site-footer p, .site-footer .brand-name')];
  function letters() {
    const points = [];
    const header = document.querySelector('.site-header')?.getBoundingClientRect().bottom || 0;
    const collect = (elements, offset=0) => elements.forEach((heading, index) => {
      const hi=index+offset;
      const hr = heading.getBoundingClientRect();
      if (hr.bottom < header || hr.top > innerHeight) return;
      const walker = document.createTreeWalker(heading, NodeFilter.SHOW_TEXT);
      let node, ni = 0;
      while ((node = walker.nextNode())) {
        const style = getComputedStyle(node.parentElement);
        measure.font = [style.fontStyle,style.fontWeight,style.fontSize,style.fontFamily].join(' ');
        const text = node.textContent;
        for(let i=0;i<text.length;i++){
          const c = text[i];
          if (!/\p{L}/u.test(c)) continue;
          range.setStart(node,i);range.setEnd(node,i+1);
          const r=range.getBoundingClientRect();
          const m=measure.measureText(style.textTransform==='uppercase'?c.toUpperCase():c);
          const baseline=r.top+(r.height+(m.fontBoundingBoxAscent||parseFloat(style.fontSize)*.8)-(m.fontBoundingBoxDescent||parseFloat(style.fontSize)*.2))/2;
          const y=baseline-(m.actualBoundingBoxAscent||parseFloat(style.fontSize)*.72);
          const x=r.left+r.width*.5;
          if (r.width>2&&x>35&&x<innerWidth-35&&y>header+48&&y<innerHeight-28) points.push({key:hi+':'+ni+':'+i,x,y,bottom:baseline, left:r.left,right:r.right});
        }
        ni++;
      }
    });
    collect(headings);
    if(!points.length)collect(fallback,headings.length);
    const clearance = Math.min(42, Math.max(24, innerWidth*.032));
    const clear = points.filter(p=>!points.some(q=>q.key!==p.key&&q.y<p.y-10&&q.bottom<=p.y+3&&q.bottom>p.y-clearance&&q.left<p.x+20&&q.right>p.x-20));
    return (clear.length?clear:points).map(({key,x,y})=>({key,x,y}));
  }
  let raf=0, scrolling=false;
  function send() {
    raf=0;
    frame.contentWindow?.postMessage({type:'chloe:perch', points:letters(), scrolling}, '*');
    scrolling=false;
  }
  function queue(scroll=false) {
    scrolling ||= scroll;
    if(!raf) raf=requestAnimationFrame(send);
  }
  window.addEventListener('scroll',()=>queue(true),{passive:true});
  window.addEventListener('resize',()=>queue());
  frame.addEventListener('load',()=>{queue();setTimeout(()=>queue(),1100);});
  document.fonts?.ready.then(()=>queue());
  new MutationObserver(()=>queue()).observe(document.querySelector('main'),{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['class']});
})();
