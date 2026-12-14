// --- 1. PORTFOLIO DATA ---
const portfolioData = {
  film: {
    filters: ['ALL', 'PRODUCING', 'DIRECTING', 'ART'],
    projects: [
      {
        name: 'I Don’t Deserve It',
        role: 'Line Producer',
        year: 'Nov - Des 2026',
        sub: 'Short Film • Fiction • 13 Mins • Mujawa Production',
        overview: 'As Line Producer for I Don’t Deserve It, I managed the day-to-day production logistics, scheduling, and resource allocation to keep the shoot running smoothly. I worked closely with the director and crew to solve on-set challenges, maintain timeline discipline, and ensure production stayed practical and on schedule.',
        tag: 'PRODUCING',
        media: 'assets/film/poster-idontdeserveit.jpeg',
        link: ''
      },
      {
        name: 'Melet',
        role: 'Assistant Producer',
        year: 'Jul – Sep 2026',
        sub: 'Short Film • Fiction • 3 Mins • Sakses Production',
        overview: 'As Assistant Producer for Melet, I supported the production process by managing logistics, coordinating with crew members, and ensuring that the shoot stayed on schedule and within budget.',
        tag: 'PRODUCING',
        media: 'assets/film/credits-melet.png',
        link: 'https://youtu.be/wSAWBz6uOyc?si=oUy6kwGhkeFzajD4'
      },
      {
        name: 'Kanaya',
        role: 'Art Director',
        year: 'Apr – May 2026',
        sub: 'Short Film • Fiction • 1 Min • Worm House Production',
        overview: 'As Art Director for Kanaya, I was responsible for the overall visual style and creative direction of the film, including costume design, set decoration, and prop selection.',
        tag: 'ART',
        media: 'assets/film/credits-kanaya.png',
        link: 'https://youtu.be/XT836_h2SCM?si=jmotmbAzcTGR8EtP'
      },
      {
        name: 'Langit',
        role: 'Director',
        year: 'Nov – Dec 2025',
        sub: 'Short Film • Fiction • 5 Mins • Queen Production',
        overview: 'As Director of Langit, I shaped the films vision, visual tone, and storytelling pacing from concept to execution. I guided performances and collaborated closely with the crew to bring the narratives emotional core to screen.',
        tag: 'DIRECTING',
        media: 'assets/film/langit.png',
        link: ''
      },
      {
        name: 'Masih Bingung',
        role: 'Assistant Director',
        year: 'Oct – Nov 2025',
        sub: 'Short Film • Fiction • 15 Mins • Iya Lagi Production',
        overview: 'As Assistant Director on Masih Bingung, I supported the director in translating the script into an actionable shooting schedule and keeping the set moving efficiently. I coordinated talent, crew cues, and scene flow during production so creative beats stayed on track.',
        tag: 'DIRECTING',
        media: 'assets/film/poster-masih-bingung.jpg',
        link: 'https://www.instagram.com/reel/DQgYZ1qEnEA/?utm_source=ig_web_copy_link&gwpx=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA=='
      },
      {
        name: 'Trailer & Teaser Prorientation 2026',
        role: 'Producer',
        year: '2026',
        sub: 'Trailer & Teaser • 1 Min • Prorientation UI 2026',
        overview: 'As Producer for the Prorientation UI 2026 trailer and teaser, I oversaw the project from initial concept and pre-production planning through execution and final delivery.',
        tag: 'PRODUCING',
        media: 'assets/film/trailer-prori.png',
        link: 'https://www.instagram.com/reel/DcZzNzZIPVM/?utm_source=ig_web_copy_link&jplx=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA=='
      }
    ]
  },
  photo: {
    filters: ['ALL', 'MUSIC CAMPAIGN', 'EDITORIAL', 'COMMERCIAL'],
    projects: [
      {
        name: 'Campaign Photoshoot "hear u smile" by Adrieldriel',
        role: 'Photography • Music Campaign',
        year: '2026',
        sub: 'Slide reel — open full campaign slide page.',
        overview: 'Music campaign photoshoot series.',
        tag: 'MUSIC CAMPAIGN',
        media: 'assets/photography/best-hearusmile.jpeg',
        galleryUrl: 'photography.html?set=hear-u-smile',
        link: ''
      },
      {
        name: 'Red String of Fate',
        role: 'Photography • Editorial',
        year: '2026',
        sub: 'Slide reel — open full editorial slide page.',
        overview: 'Editorial photography series.',
        tag: 'EDITORIAL',
        media: 'assets/photography/best-redstringoffate.JPG',
        galleryUrl: 'photography.html?set=red-string-of-fate',
        link: ''
      },
      {
        name: 'Teh Botol Commercial Photoshoot',
        role: 'Photography • Commercial',
        year: '2026',
        sub: 'Slide reel — open full commercial slide page.',
        overview: 'Commercial photography series.',
        tag: 'COMMERCIAL',
        media: 'assets/photography/best-tehbotol.JPG',
        galleryUrl: 'photography.html?set=teh-botol',
        link: ''
      }
    ]
  },
  experimental: {
    projects: [
      {
        name: 'Landfill Treasures',
        role: 'Game Design, Game Development',
        year: 'Mar – May 2026',
        sub: 'Board Game • 2–4 Players • Resource Management Mechanic',
        overview: 'Experimental tabletop/board game project.',
        tag: 'BOARD GAME',
        media: '',
        link: ''
      },
      {
        name: 'Editorial & Visual Design Archive',
        role: 'Visual & Editorial Design',
        year: '2026',
        sub: 'Experimental Design • Layout, Typography & Campaign Visuals',
        overview: 'Design works grouped inside the experimental archive.',
        tag: 'DESIGN',
        media: '',
        link: ''
      }
    ]
  },
  profile: {
    name: 'Fatimah Nurul Latifah',
    role: 'Film & Photography • Directing, Producing, Production & Visual Storytelling',
    bio: 'Media Production student focusing on directing, film & video production, editorial/campaign photography, visual storytelling, and design.',
    email: 'fatimanurullatifah@gmail.com',
    instagram: '@fatimanurull',
    links: [
      { label: 'CREATIVE CV →', url: '' },
      { label: 'ATS CV →', url: 'https://drive.google.com/file/d/1-Blo41dJFDmDebApXRjH-dr3_3_3Z-p7/view?usp=drive_link' },
      { label: 'LINKEDIN →', url: 'https://www.linkedin.com/in/fatimahnurullatifah/' },
      { label: 'LETTERBOXD →', url: 'https://letterboxd.com/fazylar/' }
    ]
  },
  guide: [
    {
      title: '01. INTERACTIVE DESK OBJECTS',
      desc: 'Click desk items to jump to sections, open Photography Slides, check About/CV, or spin the vinyl to play background music.'
    },
    {
      title: '02. CLICK & KEYBOARD NAVIGATION',
      desc: 'Click directly on posters, tabs, or previews—or press ← / → arrow keys—to bounce between items effortlessly.'
    },
    {
      title: '03. EXPERIMENTAL & DESIGN ARCHIVE',
      desc: 'Switch between board game and design works inside Experimental & Design, or open Photography Slides for full contact sheets.'
    }
  ]
};

// --- OPTIONAL UPLOADED SFX HOOK ---
// Upload optional sound files to assets/sfx-click.mp3 and assets/sfx-slide.mp3 if desired.
const sfxFiles = {
  click: 'assets/sfx-click.mp3',
  slide: 'assets/sfx-slide.mp3'
};

function playSfx(type = 'slide') {
  const src = sfxFiles[type];
  if (!src) return;
  try {
    const audio = new Audio(src);
    audio.volume = 0.28;
    audio.play().catch(() => {});
  } catch {
    // Ignore if optional audio file is not uploaded yet
  }
}

// --- 2. STYLE RANK METER ---
let stylePoints = 0;
const rankValueEl = document.getElementById('rank-value');
const rankXpEl = document.getElementById('rank-xp');

function addStylePoints(pts = 15) {
  stylePoints += pts;
  let rank = 'TAKE 01';
  if (stylePoints >= 120) rank = 'SS SHOWREEL';
  else if (stylePoints >= 80) rank = 'A RANK';
  else if (stylePoints >= 45) rank = 'B RANK';
  else if (stylePoints >= 15) rank = 'C RANK';

  if (rankValueEl) rankValueEl.textContent = rank;
  if (rankXpEl) rankXpEl.textContent = `${String(stylePoints).padStart(2, '0')} PTS`;
}

// --- 3. CUT TO TRANSITION & NAVIGATION ---
const cutTransition = document.getElementById('cut-transition');
const cutLabel = document.getElementById('cut-label');

function triggerCutEffect(labelText, callback) {
  addStylePoints(15);
  playSfx('click');

  if (cutTransition && cutLabel) {
    cutLabel.textContent = `CUT TO: ${labelText.toUpperCase()}`;
    cutTransition.classList.remove('active');
    void cutTransition.offsetWidth;
    cutTransition.classList.add('active');
  }

  setTimeout(() => {
    if (typeof callback === 'function') callback();
  }, 150);

  setTimeout(() => {
    if (cutTransition) cutTransition.classList.remove('active');
  }, 380);
}

function triggerCutAndScroll(labelText, targetId) {
  triggerCutEffect(labelText, () => {
    const targetEl = targetId ? document.getElementById(targetId) : null;
    if (targetEl) targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
}

function triggerCutAndNavigate(labelText, url) {
  if (!url) return;
  triggerCutEffect(labelText, () => {
    window.location.href = url;
  });
}

// --- 4. POP-UP MODAL & WELCOME SCREEN ---
const infoModalOverlay = document.getElementById('info-modal-overlay');
const infoModalContent = document.getElementById('info-modal-content');
const infoCloseBtn = document.getElementById('info-close-btn');

function buildProfileLinksHtml(links) {
  return links
    .map((item) => {
      if (!item.url) {
        return `<span class="about-pill-link is-placeholder" title="Add URL in script.js">${item.label}</span>`;
      }
      return `<a class="about-pill-link" href="${item.url}" target="_blank" rel="noopener noreferrer">${item.label}</a>`;
    })
    .join('');
}

function openWelcomeModal() {
  if (!infoModalOverlay || !infoModalContent) return;
  infoModalContent.innerHTML = `
    <span class="modal-kicker">HI! I'M FATIMAH NURUL LATIFAH AND...</span>
    <h2 id="info-modal-title">WELCOME TO MY  PORTFOLIO </h2>
    <p class="modal-bio">
      Step into Fatimah Nurul Latifah’s journey. Click any desk object, tap reels directly, or use ← / → arrow keys to cue the next frame.
    </p>
    <div class="welcome-actions">
      <button type="button" class="filter-btn is-active" id="welcome-music-btn">LET'S GO ♪</button>
    </div>
  `;
  infoModalOverlay.classList.add('is-active');

  const enterBtn = document.getElementById('welcome-enter-btn');
  const musicEnterBtn = document.getElementById('welcome-music-btn');

  if (enterBtn) {
    enterBtn.addEventListener('click', () => {
      playSfx('click');
      closeInfoModal();
    });
  }

  if (musicEnterBtn) {
    musicEnterBtn.addEventListener('click', () => {
      if (!isPlayingMusic) toggleMusicState();
      closeInfoModal();
    });
  }
}

function openInfoModal(type) {
  if (!infoModalOverlay || !infoModalContent) return;

  if (type === 'about') {
    const p = portfolioData.profile;
    triggerCutEffect('ABOUT & DOSSIER', () => {
      infoModalContent.innerHTML = `
        <span class="modal-kicker">ID CARD // CREW DOSSIER</span>
        <h2 id="info-modal-title">About, CV &amp; Profiles</h2>
        <div class="modal-name">${p.name}</div>
        <div class="modal-role">${p.role}</div>
        <p class="modal-bio">${p.bio}</p>
        <span class="modal-section-label">DOCUMENTS &amp; SOCIAL PROFILES</span>
        <div class="modal-links">${buildProfileLinksHtml(p.links)}</div>
      `;
      infoModalOverlay.classList.add('is-active');
    });
  } else if (type === 'guide') {
    triggerCutEffect('WEB GUIDE', () => {
      const guideItemsHtml = portfolioData.guide
        .map((g) => `<div class="guide-item"><strong>${g.title}</strong><p>${g.desc}</p></div>`)
        .join('');

      infoModalContent.innerHTML = `
        <span class="modal-kicker">GUIDE // HOW TO EXPLORE</span>
        <h2 id="info-modal-title">How to Explore</h2>
        <div class="guide-list">${guideItemsHtml}</div>
      `;
      infoModalOverlay.classList.add('is-active');
    });
  }
}

function closeInfoModal() {
  if (infoModalOverlay) infoModalOverlay.classList.remove('is-active');
}

if (infoCloseBtn) infoCloseBtn.addEventListener('click', closeInfoModal);
if (infoModalOverlay) {
  infoModalOverlay.addEventListener('click', (e) => {
    if (e.target === infoModalOverlay) closeInfoModal();
  });
}

// --- 5. FILTERS & SECTION DATA ---
const activeFilters = {
  film: 'ALL'
};

function getSectionItems(sectionKey) {
  if (sectionKey === 'film') {
    const filter = activeFilters.film || 'ALL';
    return portfolioData.film.projects.filter((p) => filter === 'ALL' || p.tag === filter);
  }
  return (portfolioData[sectionKey] && portfolioData[sectionKey].projects) || [];
}

function buildActionCtaHtml(item, compact = false) {
  const targetUrl = item.galleryUrl || item.pageUrl || item.link || '';
  const isInternal = Boolean(item.galleryUrl || item.pageUrl);
  const label = item.galleryUrl
    ? (compact ? 'SLIDES →' : 'OPEN SLIDES →')
    : item.pageUrl
      ? (compact ? 'OPEN →' : 'OPEN PAGE →')
      : item.link
        ? (compact ? 'WATCH →' : 'OPEN PROJECT →')
        : '';

  if (!targetUrl) return '';
  if (isInternal) {
    return `<a class="pill-cta" href="${targetUrl}">${label}</a>`;
  }
  return `<a class="pill-cta" href="${targetUrl}" target="_blank" rel="noopener noreferrer">${label}</a>`;
}

// --- 6. INTERACTIVE SPOTLIGHT CAROUSEL (FILM) ---
const spotlightState = {
  film: 0
};

let lastFocusedSection = 'film';

function stepSpotlightCarousel(sectionKey, delta) {
  const stageId = sectionKey === 'film' ? 'film-spotlight' : '';
  const list = getSectionItems(sectionKey);
  if (!stageId || !list.length) return;

  const len = list.length;
  const cur = spotlightState[sectionKey] || 0;
  const nextIdx = (cur + delta + len) % len;
  const dir = delta < 0 ? 'prev' : 'next';

  spotlightState[sectionKey] = nextIdx;
  addStylePoints(5);
  playSfx('slide');
  renderSpotlightCarousel(sectionKey, stageId, 'FILM', dir);
}

function renderSpotlightCarousel(sectionKey, containerId, defaultBadge, slideDir = 'next') {
  const stage = document.getElementById(containerId);
  if (!stage) return;

  const list = getSectionItems(sectionKey);
  if (!list.length) {
    stage.innerHTML = `<p style="color:#b8a7a9;font-size:13px;">No items available.</p>`;
    return;
  }

  let cur = spotlightState[sectionKey] || 0;
  if (cur >= list.length) cur = 0;
  spotlightState[sectionKey] = cur;

  const len = list.length;
  const prevIdx = (cur - 1 + len) % len;
  const nextIdx = (cur + 1) % len;

  const slots = len >= 3
    ? [
        { item: list[prevIdx], idx: prevIdx, roleClass: 'is-side' },
        { item: list[cur], idx: cur, roleClass: 'is-center' },
        { item: list[nextIdx], idx: nextIdx, roleClass: 'is-side' }
      ]
    : list.map((item, idx) => ({
        item,
        idx,
        roleClass: idx === cur ? 'is-center' : 'is-side'
      }));

  const active = list[cur];
  const ctaHtml = buildActionCtaHtml(active, false);
  const slideClass = slideDir === 'prev' ? 'is-sliding-prev' : 'is-sliding-next';

  stage.innerHTML = `
    <div class="carousel-row ${slideClass}">
      ${slots
        .map(
          (s) => `
          <div class="poster-slot ${s.roleClass}" data-idx="${s.idx}">
            ${s.item.media ? `<img src="${s.item.media}" alt="${s.item.name}" loading="lazy">` : ''}
            <div class="poster-scrim">
              <div class="poster-slot-tag">${s.item.tag || defaultBadge} ${s.item.year ? `• ${s.item.year}` : ''}</div>
              <div class="poster-slot-title">${s.item.name}</div>
            </div>
          </div>
        `
        )
        .join('')}
    </div>
    <div class="quick-bar">
      <span class="quick-cue">${String(cur + 1).padStart(2, '0')} / ${String(len).padStart(2, '0')} • CLICK POSTER OR ← / →</span>
      <div class="quick-actions">${ctaHtml}</div>
    </div>
  `;

  stage.addEventListener('pointerdown', () => {
    lastFocusedSection = sectionKey;
  });

  stage.querySelectorAll('.poster-slot').forEach((slotEl) => {
    slotEl.addEventListener('click', () => {
      lastFocusedSection = sectionKey;
      const targetIdx = Number(slotEl.dataset.idx);
      if (slotEl.classList.contains('is-center')) {
        stepSpotlightCarousel(sectionKey, 1);
        return;
      }
      const dir = targetIdx === prevIdx ? 'prev' : 'next';
      spotlightState[sectionKey] = targetIdx;
      addStylePoints(5);
      playSfx('slide');
      renderSpotlightCarousel(sectionKey, containerId, defaultBadge, dir);
    });
  });
}

// --- 7. INTERACTIVE SELECTOR STAGE (PHOTOGRAPHY & EXPERIMENTAL/DESIGN) ---
const selectorState = {
  photo: 0,
  experimental: 0
};

function stepSelector(sectionKey, delta) {
  const containerId = sectionKey === 'photo' ? 'photo-selector' : 'experimental-selector';
  const badge = sectionKey === 'photo' ? 'PHOTO' : 'EXPERIMENTAL';
  const list = getSectionItems(sectionKey);
  if (!list.length) return;

  const cur = selectorState[sectionKey] || 0;
  selectorState[sectionKey] = (cur + delta + list.length) % list.length;
  addStylePoints(5);
  playSfx('slide');
  renderInteractiveSelector(sectionKey, containerId, badge);
}

function renderInteractiveSelector(sectionKey, containerId, defaultBadge) {
  const container = document.getElementById(containerId);
  if (!container) return;

  const list = getSectionItems(sectionKey);
  if (!list.length) {
    container.innerHTML = `<p style="color:#b8a7a9;font-size:13px;">No projects available.</p>`;
    return;
  }

  let cur = selectorState[sectionKey] || 0;
  if (cur >= list.length) cur = 0;
  selectorState[sectionKey] = cur;

  const active = list[cur];
  const ctaHtml = buildActionCtaHtml(active, false);

  const previewHtml = active.media
    ? `<div class="selector-preview-box is-bouncing" title="Click to next item"><img src="${active.media}" alt="${active.name}" loading="lazy"></div>`
    : `<div class="selector-preview-box selector-placeholder-box is-bouncing" title="Click to next item"><span>${active.tag || defaultBadge} // ${active.name}</span></div>`;

  container.innerHTML = `
    <div class="selector-pills">
      ${list
        .map(
          (item, idx) => `
          <button type="button" class="selector-tab ${idx === cur ? 'is-active' : ''}" data-idx="${idx}">
            <span class="selector-tab-title">${item.name}</span>
            <span class="selector-tab-meta">${item.tag || defaultBadge}${item.year ? ` • ${item.year}` : ''}</span>
          </button>
        `
        )
        .join('')}
    </div>

    ${previewHtml}

    <div class="quick-bar">
      <span class="quick-cue">${String(cur + 1).padStart(2, '0')} / ${String(list.length).padStart(2, '0')} • CLICK TAB / PREVIEW OR ← / →</span>
      <div class="quick-actions">${ctaHtml}</div>
    </div>
  `;

  container.addEventListener('pointerdown', () => {
    lastFocusedSection = sectionKey;
  });

  container.querySelectorAll('.selector-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      lastFocusedSection = sectionKey;
      selectorState[sectionKey] = Number(tab.dataset.idx);
      addStylePoints(5);
      playSfx('slide');
      renderInteractiveSelector(sectionKey, containerId, defaultBadge);
    });
  });

  const previewBox = container.querySelector('.selector-preview-box');
  if (previewBox) {
    previewBox.addEventListener('click', () => {
      lastFocusedSection = sectionKey;
      stepSelector(sectionKey, 1);
    });
  }
}

// --- 8. FILTER BAR, PROJECT GRID & CONTACT ---
function renderFilterBar(sectionKey) {
  const bar = document.querySelector(`.filter-bar[data-section="${sectionKey}"]`);
  const sectionData = portfolioData[sectionKey];
  if (!bar || !sectionData || !sectionData.filters) return;

  bar.innerHTML = sectionData.filters
    .map((filterName) => {
      const isActive = activeFilters[sectionKey] === filterName ? 'is-active' : '';
      return `<button type="button" class="filter-btn ${isActive}" data-section="${sectionKey}" data-filter="${filterName}">${filterName}</button>`;
    })
    .join('');

  bar.querySelectorAll('.filter-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeFilters[sectionKey] = btn.dataset.filter;
      spotlightState.film = 0;
      addStylePoints(10);
      playSfx('click');
      renderFilterBar(sectionKey);
      renderSpotlightCarousel('film', 'film-spotlight', 'FILM', 'next');
      renderSectionGrid(sectionKey);
    });
  });
}

function buildMediaHtml(project) {
  if (!project.media) return '';
  if (project.media.endsWith('.mp4') || project.media.endsWith('.webm')) {
    return `<div class="card-media"><video src="${project.media}" controls preload="metadata"></video></div>`;
  }
  return `<div class="card-media"><img src="${project.media}" alt="${project.name}" loading="lazy"></div>`;
}

function renderSectionGrid(sectionKey) {
  const grid = document.getElementById(`grid-${sectionKey}`);
  const sectionData = portfolioData[sectionKey];
  if (!grid || !sectionData) return;

  const filteredProjects = getSectionItems(sectionKey);

  grid.innerHTML = filteredProjects
    .map((proj, index) => {
      const num = String(index + 1).padStart(2, '0');
      const mediaHtml = buildMediaHtml(proj);
      const externalUrl = proj.galleryUrl || proj.pageUrl || proj.link || '';
      const isInternalPage = Boolean(proj.galleryUrl || proj.pageUrl);
      const linkLabel = proj.galleryUrl
        ? 'OPEN SLIDES →'
        : proj.pageUrl
          ? 'OPEN PAGE →'
          : 'VIEW LINK →';

      const linkHtml = externalUrl
        ? isInternalPage
          ? `<a class="card-link" href="${externalUrl}">${linkLabel}</a>`
          : `<a class="card-link" href="${externalUrl}" target="_blank" rel="noopener noreferrer">${linkLabel}</a>`
        : '';

      return `
        <article class="project-card">
          <div>
            <div class="card-top">
              <span class="card-num">SHOT ${num}${proj.tag ? ` // ${proj.tag}` : ''}</span>
              <span class="card-year">${proj.year || ''}</span>
            </div>
            ${mediaHtml}
            <h3 class="card-title">${proj.name}</h3>
            <div class="card-role">${proj.role || ''}</div>
            ${proj.sub ? `<div class="card-sub">${proj.sub}</div>` : ''}
            <div class="card-overview-panel" id="overview-${sectionKey}-${index}" hidden>
              <p class="card-overview-text">${proj.overview || 'Add notes in script.js.'}</p>
            </div>
          </div>
          <div class="card-actions">
            <button type="button" class="overview-toggle-btn" data-target="overview-${sectionKey}-${index}">OVERVIEW +</button>
            ${linkHtml}
          </div>
        </article>
      `;
    })
    .join('');

  grid.querySelectorAll('.overview-toggle-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const panel = document.getElementById(btn.dataset.target);
      if (!panel) return;
      const isHidden = panel.hasAttribute('hidden');
      playSfx('click');
      if (isHidden) {
        panel.removeAttribute('hidden');
        btn.textContent = 'OVERVIEW -';
        addStylePoints(10);
      } else {
        panel.setAttribute('hidden', '');
        btn.textContent = 'OVERVIEW +';
      }
    });
  });
}

function renderContactSection() {
  const directEl = document.getElementById('contact-direct');
  const linksEl = document.getElementById('contact-links');
  const p = portfolioData.profile;

  if (directEl) {
    directEl.innerHTML = `
      ${p.email ? `<span>EMAIL: <a class="card-link" href="mailto:${p.email}">${p.email}</a></span>` : ''}
      ${p.instagram ? `<span>IG: <strong>${p.instagram}</strong></span>` : ''}
    `;
  }
  if (linksEl) {
    linksEl.innerHTML = buildProfileLinksHtml(p.links);
  }
}

// --- 9. DESK, NAV, HUD, MUSIC & CLOCK ---
let isPlayingMusic = false;
const vinylBtn = document.getElementById('item-music');
const soundBtn = document.getElementById('sound-toggle-btn');
const bgMusic = document.getElementById('bg-music');

function syncMusicUI(playing) {
  if (vinylBtn) vinylBtn.classList.toggle('is-playing', playing);
  if (soundBtn) {
    soundBtn.textContent = playing ? 'SOUND: ON' : 'SOUND: OFF';
    soundBtn.classList.toggle('is-active', playing);
    soundBtn.setAttribute('aria-pressed', String(playing));
  }
}

function toggleMusicState() {
  isPlayingMusic = !isPlayingMusic;

  if (bgMusic) {
    if (isPlayingMusic) {
      bgMusic.volume = 0.5;
      bgMusic.play().catch(() => {
        isPlayingMusic = false;
        syncMusicUI(false);
      });
    } else {
      bgMusic.pause();
    }
  }

  syncMusicUI(isPlayingMusic);
  addStylePoints(15);
}

document.querySelectorAll('.desk-item').forEach((item) => {
  if (item.classList.contains('desk-prop')) return;
  item.addEventListener('click', () => {
    if (item.dataset.modal) openInfoModal(item.dataset.modal);
    else if (item.dataset.category === 'music') toggleMusicState();
    else if (item.dataset.page) triggerCutAndNavigate(item.dataset.cut || 'GALLERY', item.dataset.page);
    else if (item.dataset.target) triggerCutAndScroll(item.dataset.cut || 'SCENE', item.dataset.target);
  });
});

document.querySelectorAll('.hud-nav a').forEach((link) => {
  link.addEventListener('click', (e) => {
    const href = link.getAttribute('href') || '';
    if (link.id === 'nav-about-btn') {
      e.preventDefault();
      openInfoModal('about');
      return;
    }
    if (href.startsWith('#')) {
      e.preventDefault();
      triggerCutAndScroll(link.dataset.cut || link.textContent, href.slice(1));
    } else if (href.endsWith('.html')) {
      e.preventDefault();
      triggerCutAndNavigate(link.dataset.cut || link.textContent, href);
    }
  });
});

const recBtn = document.getElementById('rec-toggle-btn');
const vfOverlay = document.getElementById('viewfinder-overlay');
const timecodeEl = document.getElementById('timecode-display');
let recSeconds = 0;
let recInterval = null;

function formatTimecode(totalSec) {
  const hrs = String(Math.floor(totalSec / 3600)).padStart(2, '0');
  const mins = String(Math.floor((totalSec % 3600) / 60)).padStart(2, '0');
  const secs = String(totalSec % 60).padStart(2, '0');
  return `${hrs}:${mins}:${secs}:00`;
}

if (recBtn && vfOverlay) {
  recBtn.addEventListener('click', () => {
    const active = vfOverlay.classList.toggle('is-active');
    recBtn.classList.toggle('is-active', active);
    recBtn.setAttribute('aria-pressed', String(active));
    playSfx('click');
    addStylePoints(15);
    if (active) {
      recInterval = setInterval(() => {
        recSeconds += 1;
        if (timecodeEl) timecodeEl.textContent = formatTimecode(recSeconds);
      }, 1000);
    } else if (recInterval) {
      clearInterval(recInterval);
      recInterval = null;
    }
  });
}

const cineBtn = document.getElementById('cine-toggle-btn');
const cineBars = document.getElementById('cinema-bars');
if (cineBtn && cineBars) {
  cineBtn.addEventListener('click', () => {
    const active = cineBars.classList.toggle('is-active');
    cineBtn.classList.toggle('is-active', active);
    cineBtn.setAttribute('aria-pressed', String(active));
    playSfx('click');
    addStylePoints(15);
  });
}

if (soundBtn) soundBtn.addEventListener('click', toggleMusicState);

const rewindBtn = document.getElementById('rewind-top-btn');
if (rewindBtn) {
  rewindBtn.addEventListener('click', () => triggerCutAndScroll('REWIND // TOP', 'desk-hero'));
}

const scrollBar = document.getElementById('scroll-reel-bar');
window.addEventListener('scroll', () => {
  if (!scrollBar) return;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const pct = docHeight > 0 ? Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)) : 0;
  scrollBar.style.width = `${pct}%`;
});

const liveClockEl = document.getElementById('live-clock');
function updateJakartaClock() {
  if (!liveClockEl) return;
  try {
    const jkt = new Date().toLocaleTimeString('en-GB', {
      timeZone: 'Asia/Jakarta',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
    liveClockEl.textContent = `JKT / WIB ${jkt}`;
  } catch {
    liveClockEl.textContent = 'JKT / WIB';
  }
}
updateJakartaClock();
setInterval(updateJakartaClock, 1000);

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeInfoModal();
    return;
  }

  const tag = (document.activeElement && document.activeElement.tagName) || '';
  if (tag === 'INPUT' || tag === 'TEXTAREA') return;
  if (infoModalOverlay && infoModalOverlay.classList.contains('is-active')) return;

  if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
    const delta = e.key === 'ArrowRight' ? 1 : -1;
    if (lastFocusedSection === 'photo') {
      stepSelector('photo', delta);
    } else if (lastFocusedSection === 'experimental') {
      stepSelector('experimental', delta);
    } else {
      stepSpotlightCarousel('film', delta);
    }
  }
});

// --- INIT ---
renderFilterBar('film');
renderSpotlightCarousel('film', 'film-spotlight', 'FILM', 'next');
renderInteractiveSelector('photo', 'photo-selector', 'PHOTO');
renderInteractiveSelector('experimental', 'experimental-selector', 'EXPERIMENTAL');
renderSectionGrid('film');
renderSectionGrid('photo');
renderSectionGrid('experimental');
renderContactSection();
openWelcomeModal();