(function () {
  const DATA = window.PW_UPSC_DATA;

  function detectAppUrl() {
    const ua = navigator.userAgent || '';
    const isIOS =
      /iPad|iPhone|iPod/i.test(ua) ||
      (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    return isIOS ? DATA.appUrls.ios : DATA.appUrls.android;
  }

  function sanitizeIndianPhone(raw) {
    let d = String(raw || '').replace(/\D/g, '');
    if (d.length > 10 && d.startsWith('91')) d = d.slice(2);
    if (d.length > 10 && d.startsWith('0')) d = d.slice(1);
    return d.slice(0, 10);
  }

  function getInitials(name) {
    return name
      .replace(/\(Mock\)|\(Sample\)/gi, '')
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((p) => p[0])
      .join('')
      .toUpperCase();
  }

  function initSharedShell(activePage) {
    const appHref = detectAppUrl();
    document.querySelectorAll('[data-pw-app-link]').forEach((el) => {
      el.setAttribute('href', appHref);
    });

    document.querySelectorAll('[data-nav-page]').forEach((el) => {
      if (el.getAttribute('data-nav-page') === activePage) {
        el.classList.add('active');
      }
    });

    const menuBtn = document.getElementById('mobile-menu-toggle');
    const drawer = document.getElementById('mobile-drawer');
    if (menuBtn && drawer) {
      menuBtn.addEventListener('click', () => {
        drawer.classList.toggle('open');
      });
    }

    const yearSpan = document.getElementById('footer-year');
    if (yearSpan) yearSpan.textContent = String(new Date().getFullYear());

    // 20-second Lead Popup
    const popup = document.getElementById('lead-popup-backdrop');
    if (popup) {
      const KEY = 'pw_onlyias_lead_popup_dismissed';
      const closeBtn = document.getElementById('lead-popup-close');
      const closePopup = () => {
        popup.classList.remove('open');
        try {
          sessionStorage.setItem(KEY, '1');
        } catch {}
      };
      if (closeBtn) closeBtn.addEventListener('click', closePopup);
      popup.addEventListener('click', (e) => {
        if (e.target === popup) closePopup();
      });
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && popup.classList.contains('open')) closePopup();
      });

      let dismissed = false;
      try {
        dismissed = sessionStorage.getItem(KEY) === '1';
      } catch {}

      if (!dismissed) {
        window.setTimeout(() => popup.classList.add('open'), 20000);
      }

      initCounselingForm('popup-counseling-form', closePopup);
    }
  }

  function initAutoSlidingRow(wrapEl, speed = 34, scrollStep = 280) {
    if (!wrapEl) return;
    const track = wrapEl.querySelector('.slider-track');
    const leftBtn = wrapEl.querySelector('[data-slide="left"]');
    const rightBtn = wrapEl.querySelector('[data-slide="right"]');
    if (!track) return;

    let paused = false;
    let inView = true;
    let maxScroll = 0;
    let dir = 1;
    let accum = 0;
    let last = performance.now();

    const updateBounds = () => {
      maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
    };
    updateBounds();

    if (typeof ResizeObserver !== 'undefined') {
      new ResizeObserver(updateBounds).observe(track);
    }

    if (typeof IntersectionObserver !== 'undefined') {
      new IntersectionObserver(
        ([entry]) => {
          inView = entry.isIntersecting;
        },
        { rootMargin: '80px' }
      ).observe(wrapEl);
    }

    wrapEl.addEventListener('mouseenter', () => (paused = true));
    wrapEl.addEventListener('mouseleave', () => (paused = false));
    wrapEl.addEventListener('touchstart', () => (paused = true), { passive: true });
    wrapEl.addEventListener('touchend', () => (paused = false), { passive: true });

    if (leftBtn) {
      leftBtn.addEventListener('click', () => {
        track.scrollBy({ left: -scrollStep, behavior: 'smooth' });
      });
    }
    if (rightBtn) {
      rightBtn.addEventListener('click', () => {
        track.scrollBy({ left: scrollStep, behavior: 'smooth' });
      });
    }

    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    function tick(now) {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;

      if (!paused && inView && !document.hidden && maxScroll > 2) {
        accum += speed * dt * dir;
        const step = Math.trunc(accum);
        if (step !== 0) {
          accum -= step;
          track.scrollLeft += step;
        }
        if (track.scrollLeft >= maxScroll - 1) dir = -1;
        else if (track.scrollLeft <= 1) dir = 1;
      }
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  function initCounselingForm(formId, onDone) {
    const form = document.getElementById(formId);
    if (!form) return;

    const nameInput = form.querySelector('[data-field="name"]');
    const phoneInput = form.querySelector('[data-field="phone"]');
    const phoneHint = form.querySelector('[data-field="phone-hint"]');
    const phoneCount = form.querySelector('[data-field="phone-count"]');
    const mediumSelect = form.querySelector('[data-field="medium"]');
    const yearSelect = form.querySelector('[data-field="year"]');
    const submitBtn = form.querySelector('[type="submit"]');
    const formBody = form.querySelector('[data-form-body]');
    const successBody = form.querySelector('[data-form-success]');
    const resetBtn = form.querySelector('[data-form-reset]');

    if (phoneInput) {
      phoneInput.addEventListener('input', () => {
        const cleaned = sanitizeIndianPhone(phoneInput.value);
        phoneInput.value = cleaned;
        if (phoneCount) phoneCount.textContent = `${cleaned.length}/10`;
        if (phoneHint && cleaned.length === 10) {
          phoneHint.textContent = 'Enter 10 digits only (no leading 0 or +91).';
          phoneHint.style.color = '#71717a';
        }
      });
    }

    if (yearSelect && submitBtn) {
      yearSelect.addEventListener('change', () => {
        submitBtn.textContent = `Get Free UPSC ${yearSelect.value} Roadmap →`;
        const heroYear = document.getElementById('counseling-hero-year');
        if (heroYear) heroYear.textContent = yearSelect.value;
      });
    }

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = (nameInput?.value || '').trim();
      const phone = phoneInput?.value || '';
      if (!name) return;
      if (phone.length !== 10) {
        if (phoneHint) {
          phoneHint.textContent = 'Please enter a valid 10-digit mobile number (without 0 or +91).';
          phoneHint.style.color = '#f87171';
        }
        return;
      }

      const nameOut = form.querySelector('[data-success-name]');
      const mediumOut = form.querySelector('[data-success-medium]');
      const phoneOut = form.querySelector('[data-success-phone]');
      if (nameOut) nameOut.textContent = name;
      if (mediumOut) mediumOut.textContent = mediumSelect?.value || 'Hinglish';
      if (phoneOut) phoneOut.textContent = phone;

      if (formBody) formBody.style.display = 'none';
      if (successBody) successBody.style.display = 'block';
    });

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        if (successBody) successBody.style.display = 'none';
        if (formBody) formBody.style.display = 'block';
        if (onDone) onDone();
      });
    }
  }

  function initHomePage() {
    let selectedCategory = 'ALL';
    let searchQuery = '';
    const expanded = {};

    const quickTrack = document.getElementById('subject-highlights-track');
    const pillsTrack = document.getElementById('category-pills-track');
    const playlistsGrid = document.getElementById('playlists-grid');
    const searchInput = document.getElementById('playlist-search');
    const searchClear = document.getElementById('playlist-search-clear');

    function renderQuickSelect() {
      if (!quickTrack) return;
      quickTrack.innerHTML = DATA.subjectHighlights
        .map(
          (item) => `
        <button type="button" class="subject-card ${selectedCategory === item.category ? 'active' : ''}" data-cat="${item.category}">
          <div class="subject-icon">
            <span class="font-mono-tech" style="font-size:10px;font-weight:700;">${item.code}</span>
          </div>
          <div>
            <div class="font-mono-tech" style="font-size:10px;color:#71717a;font-weight:700;">UPSC ${item.code}</div>
            <div style="font-size:13px;font-weight:600;white-space:nowrap;">${item.name}</div>
          </div>
        </button>`
        )
        .join('');

      quickTrack.querySelectorAll('[data-cat]').forEach((btn) => {
        btn.addEventListener('click', () => {
          selectedCategory = btn.getAttribute('data-cat');
          renderQuickSelect();
          renderPills();
          renderPlaylists();
          document.getElementById('playlists')?.scrollIntoView({ behavior: 'smooth' });
        });
      });
    }

    function renderPills() {
      if (!pillsTrack) return;
      pillsTrack.innerHTML = DATA.categories
        .map(
          (cat) => `
        <button type="button" class="filter-pill ${selectedCategory === cat.id ? 'active' : ''}" data-pill="${cat.id}">
          ${cat.label}
        </button>`
        )
        .join('');

      pillsTrack.querySelectorAll('[data-pill]').forEach((btn) => {
        btn.addEventListener('click', () => {
          selectedCategory = btn.getAttribute('data-pill');
          renderQuickSelect();
          renderPills();
          renderPlaylists();
        });
      });
    }

    function renderPlaylists() {
      if (!playlistsGrid) return;
      const q = searchQuery.trim().toLowerCase();
      const filtered = DATA.playlists.filter((pl) => {
        if (selectedCategory !== 'ALL' && pl.category !== selectedCategory) return false;
        if (!q) return true;
        return (
          pl.title.toLowerCase().includes(q) ||
          pl.subject.toLowerCase().includes(q) ||
          pl.instructor.toLowerCase().includes(q) ||
          pl.videos.some((v) => v.title.toLowerCase().includes(q))
        );
      });

      if (filtered.length === 0) {
        playlistsGrid.innerHTML = `
          <div style="grid-column:1/-1;border:1px solid #111111;background:#f8f9fa;border-radius:1rem;padding:2.5rem;text-align:center;">
            <p class="font-display" style="font-size:1.1rem;margin:0;">No matching playlists or chapters found.</p>
            <button type="button" id="reset-playlist-filters" class="btn btn-secondary btn-sm" style="margin-top:1rem;">Reset Filters</button>
          </div>`;
        document.getElementById('reset-playlist-filters')?.addEventListener('click', () => {
          selectedCategory = 'ALL';
          searchQuery = '';
          if (searchInput) searchInput.value = '';
          if (searchClear) searchClear.style.display = 'none';
          renderQuickSelect();
          renderPills();
          renderPlaylists();
        });
        return;
      }

      playlistsGrid.innerHTML = filtered
        .map((pl) => {
          const first = pl.videos[0];
          const isExp = Boolean(expanded[pl.id]) || q.length > 0;
          const totalChapters = pl.videos.reduce((acc, v) => acc + v.chapters.length, 0);

          const chaptersHtml = isExp
            ? `<div class="chapters-drawer">
                ${pl.videos
                  .map(
                    (v) => `
                  <div style="padding-bottom:0.75rem;margin-bottom:0.75rem;border-bottom:1px solid #111111;">
                    <a href="playlists.html?playlist=${pl.id}&video=${v.id}" style="display:flex;justify-content:space-between;gap:0.5rem;font-size:12px;font-weight:600;color:#111111;">
                      <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${v.title}</span>
                      <span class="font-mono-tech" style="color:#71717a;flex-shrink:0;">${v.duration}</span>
                    </a>
                    <div style="margin-top:0.5rem;display:flex;flex-wrap:wrap;gap:0.35rem;">
                      ${v.chapters
                        .map(
                          (ch) => `
                        <a href="playlists.html?playlist=${pl.id}&video=${v.id}&t=${ch.seconds}" class="chapter-chip">
                          <span style="color:#f16a24;">${ch.timeLabel}</span> ${ch.title}
                        </a>`
                        )
                        .join('')}
                    </div>
                  </div>`
                  )
                  .join('')}
              </div>`
            : '';

          return `
          <article class="playlist-card">
            <div>
              <a href="playlists.html?playlist=${pl.id}&video=${first.id}" class="playlist-thumb-link">
                <img src="https://i.ytimg.com/vi/${first.youtubeVideoId}/hqdefault.jpg" alt="${pl.title}" loading="lazy" decoding="async" class="playlist-thumb" />
                <div style="position:absolute;inset:0;background:linear-gradient(to top,rgba(0,0,0,0.85),rgba(0,0,0,0.15));"></div>
                <div style="position:absolute;top:10px;left:10px;display:flex;gap:6px;">
                  <span class="font-mono-tech" style="background:#f16a24;color:#ffffff;padding:2px 10px;border-radius:9999px;font-size:10px;font-weight:700;">${pl.category}</span>
                  <span class="font-mono-tech" style="background:rgba(0,0,0,0.75);color:#f16a24;border:1px solid rgba(255,255,255,0.25);padding:2px 10px;border-radius:9999px;font-size:10px;">${pl.level}</span>
                </div>
                <div style="position:absolute;bottom:10px;left:10px;background:rgba(17,17,17,0.85);padding:3px 9px;border-radius:6px;font-size:10px;color:#ffffff;" class="font-mono-tech">
                  ${pl.totalHours} · ${pl.videos.length} Lectures
                </div>
              </a>
              <div style="padding:1.125rem 1.125rem 0;">
                <h3 class="font-display playlist-title-clamp">${pl.title}</h3>
                <div class="font-mono-tech playlist-meta-line">
                  <span style="color:#111111;font-weight:600;">${pl.instructor}</span> · <span>${totalChapters} Chapters</span>
                </div>
                ${chaptersHtml}
              </div>
            </div>
            <div style="margin:1rem 1.125rem 1.125rem;padding-top:0.875rem;border-top:1px solid #e4e4e7;display:flex;justify-content:space-between;align-items:center;gap:0.5rem;">
              <a href="playlists.html?playlist=${pl.id}&video=${first.id}" class="btn btn-primary btn-sm">▶ Watch</a>
              <button type="button" data-toggle-ch="${pl.id}" class="btn btn-secondary btn-sm font-mono-tech">
                ${isExp ? 'Hide Chapters ▲' : `Chapters (${totalChapters}) ▼`}
              </button>
            </div>
          </article>`;
        })
        .join('');

      playlistsGrid.querySelectorAll('[data-toggle-ch]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.getAttribute('data-toggle-ch');
          expanded[id] = !expanded[id];
          renderPlaylists();
        });
      });
    }

    if (searchInput) {
      searchInput.addEventListener('input', () => {
        searchQuery = searchInput.value;
        if (searchClear) searchClear.style.display = searchQuery ? 'flex' : 'none';
        renderPlaylists();
      });
    }
    if (searchClear) {
      searchClear.addEventListener('click', () => {
        searchQuery = '';
        if (searchInput) searchInput.value = '';
        searchClear.style.display = 'none';
        renderPlaylists();
      });
    }

    renderQuickSelect();
    renderPills();
    renderPlaylists();
    initAutoSlidingRow(document.getElementById('subject-slider-wrap'), 38, 280);
    initAutoSlidingRow(document.getElementById('pills-slider-wrap'), 30, 240);
    initAutoSlidingRow(document.getElementById('playlists-slider-wrap'), 32, 315);

    // Why PW OnlyIAS interactive auto-switching tabs
    const whyTabs = document.getElementById('why-tabs');
    const whyDetail = document.getElementById('why-detail');
    const whySection = document.getElementById('why-pw-section');
    let whyIdx = 0;
    let whyPaused = false;

    function renderWhy() {
      const item = DATA.whyItems[whyIdx];
      if (whyTabs) {
        whyTabs.innerHTML = DATA.whyItems
          .map(
            (w, i) => `
          <button type="button" class="why-tab-btn ${i === whyIdx ? 'active' : ''}" data-why-idx="${i}">
            <span style="display:flex;align-items:center;gap:1rem;">
              <span class="font-mono-tech" style="font-size:12px;font-weight:600;color:${i === whyIdx ? '#f16a24' : '#71717a'};">${w.num}</span>
              <span class="font-display" style="font-size:15px;font-weight:600;">${w.title}</span>
            </span>
            ${i === whyIdx ? '<span style="color:#f16a24;font-size:12px;">▶</span>' : ''}
          </button>`
          )
          .join('');
        whyTabs.querySelectorAll('[data-why-idx]').forEach((btn) => {
          btn.addEventListener('click', () => {
            whyIdx = Number(btn.getAttribute('data-why-idx'));
            renderWhy();
          });
        });
      }
      if (whyDetail) {
        whyDetail.innerHTML = `
          <div class="why-detail-grid">
            <div>
              <div class="font-mono-tech" style="font-size:11px;font-weight:600;color:#f16a24;">${item.num} · ${item.tag}</div>
              <h3 class="font-display" style="margin:0.5rem 0 0;font-size:1.75rem;font-weight:700;">${item.title}</h3>
              <p style="margin-top:0.75rem;font-size:14px;line-height:1.6;color:#71717a;">${item.description}</p>
            </div>
            <div style="border:1px solid rgba(39,39,42,0.9);background:rgba(0,0,0,0.7);border-radius:1rem;padding:1rem;">
              <div style="display:flex;justify-content:space-between;align-items:center;padding-bottom:0.65rem;margin-bottom:0.75rem;border-bottom:1px solid #111111;">
                <span class="font-mono-tech" style="font-size:11px;font-weight:600;color:#f16a24;">${item.tag}</span>
                <span style="width:8px;height:8px;border-radius:9999px;background:#f16a24;"></span>
              </div>
              <div style="display:flex;flex-direction:column;gap:0.6rem;">
                ${item.nodes
                  .map(
                    (n, ni) => `
                  <div style="display:flex;align-items:center;justify-content:space-between;border:1px solid #111111;background:#ffffff;border-radius:0.75rem;padding:0.6rem 0.85rem;">
                    <span style="display:flex;align-items:center;gap:0.6rem;">
                      <span class="font-mono-tech" style="width:20px;height:20px;border-radius:9999px;background:rgba(241,106,36,0.12);color:#f16a24;font-size:10px;font-weight:700;display:inline-flex;align-items:center;justify-content:center;">${ni + 1}</span>
                      <span style="font-size:12px;font-weight:500;color:#111111;">${n}</span>
                    </span>
                    <span style="color:#f16a24;font-weight:700;font-size:12px;">✓</span>
                  </div>`
                  )
                  .join('')}
              </div>
            </div>
          </div>`;
      }
    }

    if (whySection) {
      let whyInView = false;
      if (typeof IntersectionObserver !== 'undefined') {
        new IntersectionObserver(([e]) => (whyInView = e.isIntersecting), { rootMargin: '80px' }).observe(whySection);
      } else {
        whyInView = true;
      }
      whySection.addEventListener('mouseenter', () => (whyPaused = true));
      whySection.addEventListener('mouseleave', () => (whyPaused = false));
      whySection.addEventListener('touchstart', () => (whyPaused = true), { passive: true });
      whySection.addEventListener('touchend', () => (whyPaused = false), { passive: true });

      window.setInterval(() => {
        if (!whyPaused && whyInView && !document.hidden) {
          whyIdx = (whyIdx + 1) % DATA.whyItems.length;
          renderWhy();
        }
      }, 3800);
    }
    renderWhy();

    // Faculty Mentors
    const facPills = document.getElementById('faculty-pills');
    const facCard = document.getElementById('faculty-card');
    let facIdx = 0;

    function renderFaculty() {
      const f = DATA.faculty[facIdx];
      if (facPills) {
        facPills.innerHTML = DATA.faculty
          .map(
            (m, i) => `
          <button type="button" class="filter-pill ${i === facIdx ? 'active' : ''}" data-fac="${i}">
            ${m.name}
          </button>`
          )
          .join('');
        facPills.querySelectorAll('[data-fac]').forEach((btn) => {
          btn.addEventListener('click', () => {
            facIdx = Number(btn.getAttribute('data-fac'));
            renderFaculty();
          });
        });
      }
      if (facCard) {
        facCard.innerHTML = `
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:0.75rem;padding-bottom:1rem;border-bottom:1px solid #111111;">
            <div>
              <span class="font-mono-tech" style="display:inline-block;background:#f16a24;color:#ffffff;padding:3px 12px;border-radius:9999px;font-size:10px;font-weight:700;">${f.badge}</span>
              <h3 class="font-display" style="margin:0.5rem 0 0;font-size:1.35rem;font-weight:700;">${f.name}</h3>
            </div>
            <span class="font-mono-tech" style="font-size:10px;color:#71717a;text-transform:uppercase;">PW OnlyIAS Faculty</span>
          </div>
          <ul style="margin:1rem 0 0;padding:0;list-style:none;display:grid;gap:0.75rem;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));">
            ${f.credentials
              .map(
                (c) => `
              <li style="display:flex;align-items:flex-start;gap:0.6rem;font-size:13px;color:#111111;line-height:1.5;">
                <span style="width:6px;height:6px;border-radius:9999px;background:#f16a24;margin-top:7px;flex-shrink:0;"></span>
                <span>${c}</span>
              </li>`
              )
              .join('')}
          </ul>`;
      }
    }
    renderFaculty();

    // Mock Toppers Mini Strip
    const toppersStrip = document.getElementById('home-toppers-strip');
    if (toppersStrip) {
      toppersStrip.innerHTML = DATA.rankers
        .slice(0, 6)
        .map(
          (r) => `
        <a href="results.html" style="border:1px solid #111111;background:#ffffff;border-radius:1rem;padding:0.6rem;text-align:center;display:block;">
          <div class="font-display" style="width:44px;height:44px;margin-inline:auto;border-radius:9999px;border:1px solid rgba(241,106,36,0.35);background:#f8f9fa;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:12px;">
            ${getInitials(r.name)}
          </div>
          <div class="font-mono-tech" style="margin-top:6px;font-size:10px;font-weight:700;color:#f16a24;">AIR ${r.rank}</div>
          <div class="font-mono-tech" style="font-size:9px;color:#71717a;">${r.medium}</div>
        </a>`
        )
        .join('');
    }

    // Community Channels
    const chList = document.getElementById('community-channels-list');
    if (chList) {
      chList.innerHTML = DATA.channels
        .map(
          (ch) => `
        <a href="${ch.url}" target="_blank" rel="noopener noreferrer" class="channel-row">
          <div style="display:flex;align-items:center;gap:0.75rem;min-width:0;">
            <img src="${ch.avatar}" alt="${ch.name}" referrerpolicy="no-referrer" loading="lazy" decoding="async" style="width:36px;height:36px;border-radius:9999px;border:1px solid #3f3f46;object-fit:cover;flex-shrink:0;" />
            <div style="min-width:0;">
              <div style="font-size:13px;font-weight:600;color:#111111;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${ch.name}</div>
              <div class="font-mono-tech" style="font-size:10px;color:#71717a;">${ch.handle}</div>
            </div>
          </div>
          <span class="font-mono-tech" style="border:1px solid #111111;background:#f8f9fa;padding:2px 10px;border-radius:9999px;font-size:11px;font-weight:600;color:#111111;flex-shrink:0;">${ch.subs} ↗</span>
        </a>`
        )
        .join('');
    }

    initCounselingForm('footer-counseling-form');
  }

  function initResultsPage() {
    let slideIdx = 0;
    const celTrack = document.getElementById('celebration-track');
    const celDots = document.getElementById('celebration-dots');

    function renderCarousel() {
      if (celTrack) {
        celTrack.style.transform = `translateX(-${slideIdx * 100}%)`;
      }
      if (celDots) {
        celDots.innerHTML = DATA.celebrations
          .map(
            (_, i) => `
          <button type="button" data-cel-dot="${i}" aria-label="Slide ${i + 1}" style="height:8px;width:${i === slideIdx ? '28px' : '8px'};border-radius:9999px;border:none;background:${i === slideIdx ? '#f16a24' : '#3f3f46'};transition:all 0.25s;"></button>`
          )
          .join('');
        celDots.querySelectorAll('[data-cel-dot]').forEach((btn) => {
          btn.addEventListener('click', () => {
            slideIdx = Number(btn.getAttribute('data-cel-dot'));
            renderCarousel();
          });
        });
      }
    }

    if (celTrack) {
      celTrack.innerHTML = DATA.celebrations
        .map(
          (s) => `
        <div style="width:100%;flex-shrink:0;padding:1.25rem 3rem;background:linear-gradient(135deg,rgba(241,106,36,0.12),#ffffff);min-height:210px;display:flex;flex-direction:column;justify-content:flex-end;">
          <span class="font-mono-tech" style="display:inline-block;width:fit-content;background:#f16a24;color:#ffffff;padding:3px 10px;border-radius:9999px;font-size:10px;font-weight:700;">${s.badge}</span>
          <h2 class="font-display" style="margin:0.65rem 0 0;font-size:clamp(1.2rem,3vw,1.75rem);font-weight:700;">${s.title}</h2>
          <p style="margin:0.45rem 0 0;color:#3f3f46;font-size:clamp(12px,2vw,14px);max-width:42rem;">${s.subtitle}</p>
        </div>`
        )
        .join('');
      document.getElementById('cel-prev')?.addEventListener('click', () => {
        slideIdx = (slideIdx - 1 + DATA.celebrations.length) % DATA.celebrations.length;
        renderCarousel();
      });
      document.getElementById('cel-next')?.addEventListener('click', () => {
        slideIdx = (slideIdx + 1) % DATA.celebrations.length;
        renderCarousel();
      });
      window.setInterval(() => {
        if (!document.hidden) {
          slideIdx = (slideIdx + 1) % DATA.celebrations.length;
          renderCarousel();
        }
      }, 4500);
      renderCarousel();
    }

    const rankersTrack = document.getElementById('rankers-slider-track');
    if (rankersTrack) {
      rankersTrack.innerHTML = DATA.rankers
        .map(
          (r) => `
        <div style="width:225px;flex-shrink:0;border:1px solid #111111;background:#ffffff;border-radius:1rem;overflow:hidden;">
          <div style="position:relative;aspect-ratio:4/4.2;background:linear-gradient(135deg,rgba(241,106,36,0.12),#f8f9fa);display:flex;flex-direction:column;align-items:center;justify-content:center;border-bottom:1px solid #111111;">
            <span class="font-display" style="font-size:2rem;font-weight:700;">${getInitials(r.name)}</span>
            <span class="font-mono-tech" style="font-size:10px;color:#71717a;margin-top:4px;">MOCK TOPPER</span>
            <span class="font-mono-tech" style="position:absolute;top:10px;left:10px;background:#f16a24;color:#ffffff;padding:2px 8px;border-radius:9999px;font-size:11px;font-weight:700;">AIR ${r.rank}</span>
            <span class="font-mono-tech" style="position:absolute;top:10px;right:10px;background:#111111;color:#ffffff;border:1px solid #111111;padding:2px 8px;border-radius:9999px;font-size:10px;">${r.medium}</span>
          </div>
          <div style="padding:1rem;">
            <h3 class="font-display" style="margin:0;font-size:15px;font-weight:700;">${r.name}</h3>
            <p class="font-mono-tech" style="margin:4px 0 0;font-size:11px;color:#71717a;">${r.batch}</p>
          </div>
        </div>`
        )
        .join('');
      initAutoSlidingRow(document.getElementById('rankers-slider-wrap'), 32, 260);
    }

    const storiesTrack = document.getElementById('stories-slider-track');
    if (storiesTrack) {
      storiesTrack.innerHTML = DATA.stories
        .map(
          (s) => `
        <div style="width:min(86vw,440px);flex-shrink:0;border:1px solid #111111;background:#ffffff;border-radius:1rem;padding:1.5rem;display:flex;flex-direction:column;justify-content:space-between;">
          <div>
            <span class="font-mono-tech" style="display:inline-block;border:1px solid rgba(241,106,36,0.35);background:#fff4ed;color:#f16a24;padding:2px 10px;border-radius:9999px;font-size:11px;">${s.highlight}</span>
            <h3 class="font-display" style="margin:0.75rem 0 0;font-size:1.1rem;font-weight:700;">${s.studentName}</h3>
            <p class="font-mono-tech" style="margin:2px 0 0;font-size:11px;color:#71717a;">${s.credential}</p>
            <p style="margin:1rem 0 0;font-size:14px;line-height:1.6;color:#3f3f46;">${s.message}</p>
          </div>
          <div class="font-mono-tech" style="margin-top:1.25rem;padding-top:0.75rem;border-top:1px solid #111111;font-size:11px;color:#71717a;">${s.batchUsed}</div>
        </div>`
        )
        .join('');
      initAutoSlidingRow(document.getElementById('stories-slider-wrap'), 34, 440);
    }

    let activeVid = DATA.officialVideos[0];
    const playerIframe = document.getElementById('results-video-iframe');
    const playerTitle = document.getElementById('results-video-title');
    const playerDesc = document.getElementById('results-video-desc');
    const playerMeta = document.getElementById('results-video-meta');
    const vidGrid = document.getElementById('results-videos-grid');

    function renderVideos() {
      if (playerIframe) {
        playerIframe.src = `https://www.youtube.com/embed/${activeVid.youtubeVideoId}?rel=0&modestbranding=1`;
      }
      if (playerTitle) playerTitle.textContent = activeVid.title;
      if (playerDesc) playerDesc.textContent = activeVid.description;
      if (playerMeta) playerMeta.textContent = `${activeVid.channelName} · ${activeVid.tag}`;

      if (vidGrid) {
        vidGrid.innerHTML = DATA.officialVideos
          .map(
            (v) => `
          <button type="button" data-res-vid="${v.id}" style="width:min(78vw,255px);flex-shrink:0;text-align:left;overflow:hidden;border-radius:1rem;border:1.5px solid ${v.id === activeVid.id ? '#f16a24' : '#e4e4e7'};background:#ffffff;padding:0;color:#111111;display:flex;flex-direction:column;justify-content:space-between;">
            <div style="position:relative;aspect-ratio:16/9;background:#111111;width:100%;">
              <img src="https://i.ytimg.com/vi/${v.youtubeVideoId}/hqdefault.jpg" alt="${v.title}" loading="lazy" decoding="async" style="width:100%;height:100%;object-fit:cover;" />
            </div>
            <div style="padding:0.875rem;flex:1;display:flex;flex-direction:column;justify-content:space-between;gap:0.4rem;">
              <div class="font-display playlist-title-clamp" style="font-size:13px;">${v.title}</div>
              <div class="font-mono-tech playlist-meta-line" style="margin-top:0;font-size:11px;">${v.channelName}</div>
            </div>
          </button>`
          )
          .join('');
        vidGrid.querySelectorAll('[data-res-vid]').forEach((btn) => {
          btn.addEventListener('click', () => {
            const id = btn.getAttribute('data-res-vid');
            activeVid = DATA.officialVideos.find((x) => x.id === id) || activeVid;
            renderVideos();
          });
        });
      }
    }
    renderVideos();
    initAutoSlidingRow(document.getElementById('results-videos-slider-wrap'), 32, 275);
  }

  function initPlaylistsPage() {
    const params = new URLSearchParams(window.location.search);
    let activePl =
      DATA.playlists.find((p) => p.id === params.get('playlist')) || DATA.playlists[0];
    let activeVid =
      activePl.videos.find((v) => v.id === params.get('video')) || activePl.videos[0];
    let startSec = Number(params.get('t') || 0);

    const switcher = document.getElementById('player-playlist-switcher');
    const iframe = document.getElementById('player-iframe');
    const vidTitle = document.getElementById('player-video-title');
    const vidMeta = document.getElementById('player-video-meta');
    const chaptersBox = document.getElementById('player-chapters');
    const listBox = document.getElementById('player-lecture-list');

    function renderPlayer() {
      if (switcher) {
        switcher.innerHTML = DATA.playlists
          .map(
            (pl) => `
          <button type="button" class="filter-pill ${pl.id === activePl.id ? 'active' : ''}" data-pl="${pl.id}">
            [${pl.category}] ${pl.subject}
          </button>`
          )
          .join('');
        switcher.querySelectorAll('[data-pl]').forEach((btn) => {
          btn.addEventListener('click', () => {
            activePl = DATA.playlists.find((p) => p.id === btn.getAttribute('data-pl')) || activePl;
            activeVid = activePl.videos[0];
            startSec = 0;
            renderPlayer();
          });
        });
      }

      if (iframe) {
        iframe.src = `https://www.youtube.com/embed/${activeVid.youtubeVideoId}?rel=0&modestbranding=1${
          startSec > 0 ? `&start=${startSec}&autoplay=1` : ''
        }`;
      }
      if (vidTitle) vidTitle.textContent = activeVid.title;
      if (vidMeta) vidMeta.textContent = `${activePl.channelName} · ${activeVid.instructor} · ${activeVid.duration}`;

      if (chaptersBox) {
        chaptersBox.innerHTML = activeVid.chapters
          .map(
            (ch) => `
          <button type="button" class="chapter-chip" data-seek="${ch.seconds}">
            <span style="color:#f16a24;">${ch.timeLabel}</span> ${ch.title}
          </button>`
          )
          .join('');
        chaptersBox.querySelectorAll('[data-seek]').forEach((btn) => {
          btn.addEventListener('click', () => {
            startSec = Number(btn.getAttribute('data-seek'));
            renderPlayer();
          });
        });
      }

      if (listBox) {
        listBox.innerHTML = activePl.videos
          .map(
            (v, idx) => `
          <button type="button" data-vid="${v.id}" style="width:100%;text-align:left;padding:0.75rem;border-radius:0.75rem;border:1px solid ${v.id === activeVid.id ? '#f16a24' : '#111111'};background:${v.id === activeVid.id ? '#fff4ed' : '#f8f9fa'};color:#111111;">
            <div class="font-mono-tech" style="font-size:10px;color:#71717a;">Lecture ${idx + 1} · ${v.duration}</div>
            <div style="font-size:13px;font-weight:600;margin-top:3px;">${v.title}</div>
          </button>`
          )
          .join('');
        listBox.querySelectorAll('[data-vid]').forEach((btn) => {
          btn.addEventListener('click', () => {
            activeVid = activePl.videos.find((v) => v.id === btn.getAttribute('data-vid')) || activeVid;
            startSec = 0;
            renderPlayer();
          });
        });
      }
    }

    renderPlayer();
  }

  function initFaqsPage() {
    const pills = document.getElementById('faq-category-pills');
    const list = document.getElementById('faq-accordion-list');
    const cats = ['All', ...new Set(DATA.faqs.map((f) => f.category))];
    let activeCat = 'All';
    let openId = DATA.faqs[0]?.id || null;

    function renderFaqs() {
      if (pills) {
        pills.innerHTML = cats
          .map(
            (c) => `
          <button type="button" class="filter-pill ${c === activeCat ? 'active' : ''}" data-faq-cat="${c}">
            ${c}
          </button>`
          )
          .join('');
        pills.querySelectorAll('[data-faq-cat]').forEach((btn) => {
          btn.addEventListener('click', () => {
            activeCat = btn.getAttribute('data-faq-cat');
            renderFaqs();
          });
        });
      }

      if (list) {
        const items = activeCat === 'All' ? DATA.faqs : DATA.faqs.filter((f) => f.category === activeCat);
        list.innerHTML = items
          .map((f) => {
            const isOpen = openId === f.id;
            return `
            <div style="border-radius:1rem;border:1px solid ${isOpen ? 'rgba(90,75,218,0.6)' : '#111111'};background:#ffffff;overflow:hidden;">
              <button type="button" data-faq-id="${f.id}" style="width:100%;display:flex;justify-content:space-between;align-items:flex-start;gap:1rem;padding:1.25rem;text-align:left;background:transparent;border:none;color:#111111;">
                <div>
                  <span style="display:inline-block;border:1px solid rgba(241,106,36,0.35);background:#fff4ed;color:#f16a24;padding:2px 10px;border-radius:9999px;font-size:11px;margin-bottom:6px;">${f.category}</span>
                  <h2 class="font-display" style="margin:0;font-size:1.05rem;font-weight:600;">${f.question}</h2>
                </div>
                <span style="color:#71717a;font-size:14px;">${isOpen ? '▲' : '▼'}</span>
              </button>
              ${isOpen ? `<div style="border-top:1px solid #111111;padding:1rem 1.25rem 1.25rem;font-size:14px;line-height:1.6;color:#3f3f46;">${f.answer}</div>` : ''}
            </div>`;
          })
          .join('');

        list.querySelectorAll('[data-faq-id]').forEach((btn) => {
          btn.addEventListener('click', () => {
            const id = btn.getAttribute('data-faq-id');
            openId = openId === id ? null : id;
            renderFaqs();
          });
        });
      }
    }
    renderFaqs();
  }

  document.addEventListener('DOMContentLoaded', () => {
    const page = document.body.getAttribute('data-page') || 'home';
    initSharedShell(page);
    if (page === 'home') initHomePage();
    else if (page === 'results') initResultsPage();
    else if (page === 'playlists') initPlaylistsPage();
    else if (page === 'faqs') initFaqsPage();
    else if (page === 'start') initCounselingForm('start-counseling-form');
  });
})();
