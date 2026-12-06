const grid = document.getElementById('products-grid');
const filterTabs = document.querySelectorAll('.filter-tab');
const searchInput = document.getElementById('product-search');
const navbar = document.querySelector('.navbar');

let activeFilter = 'all';
let searchQuery = '';

function renderMediaPlaceholder(product) {
  if (product.image) {
    return `<img src="${product.image}" alt="${product.name} preview" loading="lazy" />`;
  }
  return `
    <div class="placeholder-art">
      <span class="placeholder-label">Project Image Placeholder</span>
    </div>
  `;
}

function getAvailabilityLabel(product) {
  if (product.type === 'web') return 'Live Website';
  const parts = [];
  if (product.downloads?.pc) parts.push('PC');
  if (product.downloads?.apk) parts.push('APK');
  return parts.length ? `Download: ${parts.join(' & ')}` : 'Downloadable';
}

function renderProducts() {
  const q = searchQuery.trim().toLowerCase();
  const filtered = PRODUCTS.filter((p) => {
    const matchesType = activeFilter === 'all' ? true : p.type === activeFilter;
    if (!matchesType) return false;
    if (!q) return true;
    const haystack = [p.name, p.tagline, p.platform, ...(p.tags || [])].join(' ').toLowerCase();
    return haystack.includes(q);
  });

  if (filtered.length === 0) {
    grid.innerHTML = `<div class="empty-state">No products match "<strong>${searchQuery}</strong>". Try clearing the search or switching filters.</div>`;
    return;
  }

  grid.innerHTML = filtered
    .map((product, index) => {
      const isWeb = product.type === 'web';
      const badgeClass = isWeb ? 'badge-web' : 'badge-download';
      const badgeText = isWeb ? 'Web App' : 'Downloadable';
      const iconSvg = PRODUCT_ICONS[product.id] || '';
      const tagsHtml = (product.tags || [])
        .slice(0, 3)
        .map((tag) => `<span class="card-tag">${tag}</span>`)
        .join('');

      return `
        <article class="product-card" data-id="${product.id}" tabindex="0" role="link" aria-label="Open ${product.name} page" style="animation-delay: ${index * 60}ms">
          <div class="card-media">
            ${renderMediaPlaceholder(product)}
            ${iconSvg ? `<span class="card-icon-badge" aria-hidden="true">${iconSvg}</span>` : ''}
          </div>
          <div class="card-body">
            <div class="card-top-meta">
              <span class="badge ${badgeClass}">${badgeText}</span>
              <span class="card-version">${getAvailabilityLabel(product)}</span>
            </div>
            <h3 class="card-title">${product.name}</h3>
            <p class="card-tagline">${product.tagline}</p>
            <div class="card-tags">${tagsHtml}</div>
            <div class="card-footer">
              <span class="card-action-hint">
                <span>Open Product Page</span>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
              </span>
              <a
                href="${product.githubUrl}"
                target="_blank"
                rel="noopener noreferrer"
                class="card-github-icon"
                aria-label="GitHub repository for ${product.name}"
                title="Open-source on GitHub"
                data-stop-propagation="true"
              >
                ${GITHUB_ICON}
                <span>GitHub</span>
              </a>
            </div>
          </div>
        </article>
      `;
    })
    .join('');
}

// Filter tab clicks
filterTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    filterTabs.forEach((t) => {
      t.classList.remove('active');
      t.setAttribute('aria-selected', 'false');
    });
    tab.classList.add('active');
    tab.setAttribute('aria-selected', 'true');
    activeFilter = tab.dataset.filter;
    renderProducts();
  });
});

// Live search
searchInput.addEventListener('input', (e) => {
  searchQuery = e.target.value;
  renderProducts();
});

const scrollProgress = document.getElementById('scroll-progress');
const cursorAura = document.getElementById('cursor-aura');

// Scroll progress bar + navbar scroll state
window.addEventListener(
  'scroll',
  () => {
    const scrollTop = window.scrollY;
    navbar.classList.toggle('scrolled', scrollTop > 24);
    if (scrollProgress) {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      scrollProgress.style.width = `${Math.min(100, Math.max(0, pct))}%`;
    }
  },
  { passive: true }
);

// Subtle global cursor aura
if (cursorAura) {
  window.addEventListener(
    'mousemove',
    (e) => {
      cursorAura.style.opacity = '1';
      cursorAura.style.left = `${e.clientX}px`;
      cursorAura.style.top = `${e.clientY}px`;
    },
    { passive: true }
  );
  document.addEventListener('mouseleave', () => {
    cursorAura.style.opacity = '0';
  });
}

// Press '/' to focus product search
document.addEventListener('keydown', (e) => {
  if (e.key === '/' && document.activeElement.tagName !== 'INPUT' && document.activeElement.tagName !== 'TEXTAREA') {
    e.preventDefault();
    searchInput?.focus();
  }
});

// Interactive Hero Constellation Canvas
(function initHeroCanvas() {
  const canvas = document.getElementById('hero-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let width = 0;
  let height = 0;
  const mouse = { x: -9999, y: -9999 };
  const particles = [];
  const COUNT = 46;

  function resize() {
    width = canvas.width = canvas.offsetWidth;
    height = canvas.height = canvas.offsetHeight;
  }

  resize();
  window.addEventListener('resize', resize, { passive: true });

  const heroSection = canvas.closest('.hero');
  heroSection?.addEventListener(
    'mousemove',
    (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    },
    { passive: true }
  );
  heroSection?.addEventListener('mouseleave', () => {
    mouse.x = -9999;
    mouse.y = -9999;
  });

  for (let i = 0; i < COUNT; i++) {
    particles.push({
      x: Math.random() * (width || 1200),
      y: Math.random() * (height || 700),
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45,
      r: Math.random() * 1.6 + 1,
    });
  }

  function tick() {
    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;

      if (p.x < 0 || p.x > width) p.vx *= -1;
      if (p.y < 0 || p.y > height) p.vy *= -1;

      const dxM = mouse.x - p.x;
      const dyM = mouse.y - p.y;
      const distM = Math.hypot(dxM, dyM);
      if (distM < 160 && distM > 0) {
        p.x += (dxM / distM) * 0.45;
        p.y += (dyM / distM) * 0.45;
      }

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(56, 189, 248, 0.55)';
      ctx.fill();

      for (let j = i + 1; j < particles.length; j++) {
        const q = particles[j];
        const dist = Math.hypot(p.x - q.x, p.y - q.y);
        if (dist < 130) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.strokeStyle = `rgba(52, 211, 153, ${(1 - dist / 130) * 0.22})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }

    requestAnimationFrame(tick);
  }

  tick();
})();

// Interactive Hero Spotlight Switcher
(function initHeroSpotlight() {
  const pillsWrap = document.getElementById('spotlight-pills');
  const titleEl = document.getElementById('spotlight-title');
  const descEl = document.getElementById('spotlight-desc');
  const imgEl = document.getElementById('spotlight-img');
  const linkEl = document.getElementById('spotlight-link');
  const typeEl = document.getElementById('spotlight-type');
  const cardEl = document.querySelector('.hero-spotlight-card');
  if (!pillsWrap || !PRODUCTS.length) return;

  let activeIdx = 0;
  let paused = false;

  pillsWrap.innerHTML = PRODUCTS.map(
    (p, idx) =>
      `<button type="button" class="spotlight-pill ${idx === 0 ? 'active' : ''}" data-idx="${idx}" role="tab" aria-selected="${idx === 0}">${p.name}</button>`
  ).join('');

  function showSpotlight(idx) {
    activeIdx = idx;
    const item = PRODUCTS[idx];
    const isWeb = item.type === 'web';
    titleEl.textContent = item.name;
    descEl.textContent = item.tagline;
    imgEl.src = item.image;
    imgEl.alt = `${item.name} preview`;
    linkEl.href = `product.html?id=${encodeURIComponent(item.id)}`;
    typeEl.className = `badge ${isWeb ? 'badge-web' : 'badge-download'}`;
    typeEl.textContent = isWeb ? 'Web App' : 'Downloadable';

    pillsWrap.querySelectorAll('.spotlight-pill').forEach((btn, bIdx) => {
      btn.classList.toggle('active', bIdx === idx);
      btn.setAttribute('aria-selected', String(bIdx === idx));
    });
  }

  pillsWrap.addEventListener('click', (e) => {
    const btn = e.target.closest('.spotlight-pill');
    if (!btn) return;
    showSpotlight(Number(btn.dataset.idx));
  });

  cardEl?.addEventListener('mouseenter', () => { paused = true; });
  cardEl?.addEventListener('mouseleave', () => { paused = false; });

  showSpotlight(0);
  setInterval(() => {
    if (!paused) {
      showSpotlight((activeIdx + 1) % PRODUCTS.length);
    }
  }, 4500);
})();

// Cursor spotlight + subtle 3D tilt effect on product cards
grid.addEventListener('mousemove', (e) => {
  const card = e.target.closest('.product-card');
  if (!card) return;
  const rect = card.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;
  card.style.setProperty('--mouse-x', `${x}px`);
  card.style.setProperty('--mouse-y', `${y}px`);

  const rotateY = ((x / rect.width) - 0.5) * 6;
  const rotateX = ((y / rect.height) - 0.5) * -6;
  card.style.transform = `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-5px)`;
});

grid.addEventListener('mouseout', (e) => {
  const card = e.target.closest('.product-card');
  if (!card || card.contains(e.relatedTarget)) return;
  card.style.transform = '';
});

// Navigate to dedicated product page on click or Enter/Space
grid.addEventListener('click', (e) => {
  if (e.target.closest('[data-stop-propagation="true"]')) return;
  const card = e.target.closest('.product-card');
  if (card) {
    window.location.href = `product.html?id=${encodeURIComponent(card.dataset.id)}`;
  }
});

grid.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' || e.key === ' ') {
    const card = e.target.closest('.product-card');
    if (card && !e.target.closest('[data-stop-propagation="true"]')) {
      e.preventDefault();
      window.location.href = `product.html?id=${encodeURIComponent(card.dataset.id)}`;
    }
  }
});

// Initial render
renderProducts();

// --- Interactive Bug Report & Contact Form ---
const reportForm = document.getElementById('bug-report-form');
const reportTypeInput = document.getElementById('report-type');
const reportSeverityInput = document.getElementById('report-severity');
const severityGroup = document.getElementById('severity-group');
const reportProductSelect = document.getElementById('report-product');
const reportPlatformSelect = document.getElementById('report-platform');
const reportNameInput = document.getElementById('report-name');
const reportEmailInput = document.getElementById('report-email');
const reportSubjectInput = document.getElementById('report-subject');
const reportDetailsInput = document.getElementById('report-details');
const charCountEl = document.getElementById('report-char-count');
const reportSubmitBtn = document.getElementById('report-submit-btn');
const reportResultEl = document.getElementById('report-result');
const REPORT_EMAIL_ENDPOINT = '/api/report';

// Pre-select product if navigated from a product page (?report=<id>)
const urlParams = new URLSearchParams(window.location.search);
const reportPreset = urlParams.get('report');
if (reportPreset && reportProductSelect) {
  const hasOption = [...reportProductSelect.options].some((o) => o.value === reportPreset);
  if (hasOption) reportProductSelect.value = reportPreset;
}

function wireSegmentedControl(groupId, hiddenInput, onChange) {
  const group = document.getElementById(groupId);
  if (!group) return;
  group.addEventListener('click', (e) => {
    const btn = e.target.closest('.seg-btn');
    if (!btn) return;
    group.querySelectorAll('.seg-btn').forEach((b) => {
      b.classList.remove('active');
      b.setAttribute('aria-checked', 'false');
    });
    btn.classList.add('active');
    btn.setAttribute('aria-checked', 'true');
    hiddenInput.value = btn.dataset.value;
    if (onChange) onChange(btn.dataset.value);
  });
}

wireSegmentedControl('report-type-group', reportTypeInput, (val) => {
  if (severityGroup) {
    severityGroup.hidden = val !== 'bug';
  }
});

wireSegmentedControl('report-severity-group', reportSeverityInput);

if (reportDetailsInput && charCountEl) {
  reportDetailsInput.addEventListener('input', () => {
    charCountEl.textContent = `${reportDetailsInput.value.length} / 1000`;
  });
}

function buildFormattedReport() {
  const type = reportTypeInput.value;
  const severity = reportSeverityInput.value;
  const productId = reportProductSelect.value;
  const productObj = PRODUCTS.find((p) => p.id === productId);
  const productName = productObj ? productObj.name : 'General / Website';
  const platform = reportPlatformSelect.value;
  const name = reportNameInput.value.trim() || 'Anonymous';
  const email = reportEmailInput.value.trim();
  const subject = reportSubjectInput.value.trim();
  const details = reportDetailsInput.value.trim();

  const typeLabel =
    type === 'bug' ? 'Bug Report' : type === 'feature' ? 'Feature Request' : 'General Contact';

  const lines = [
    `**Type:** ${typeLabel}`,
    `**Product:** ${productName}`,
    `**Platform:** ${platform}`,
    type === 'bug' ? `**Severity:** ${severity}` : null,
    `**From:** ${name}${email ? ` (${email})` : ''}`,
    '',
    '### Details',
    details || '(No details provided)',
  ].filter((l) => l !== null);

  const repoUrl = productObj ? productObj.githubUrl : 'https://github.com/ashwin81006';
  const titlePrefix = type === 'bug' ? '[Bug]' : type === 'feature' ? '[Feature]' : '[Contact]';
  const issueUrl = `${repoUrl}/issues/new?title=${encodeURIComponent(`${titlePrefix} ${subject}`)}&body=${encodeURIComponent(lines.join('\n'))}`;

  return {
    typeLabel,
    productName,
    platform,
    severity: type === 'bug' ? severity : 'N/A',
    name,
    email: email || 'Not provided',
    subject,
    details,
    issueUrl,
  };
}

function validateReportForm() {
  let ok = true;
  [reportNameInput, reportSubjectInput, reportDetailsInput].forEach((el) => {
    const empty = !el.value.trim();
    el.classList.toggle('invalid', empty);
    if (empty) ok = false;
  });
  return ok;
}

if (reportForm) {
  reportForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!validateReportForm()) return;

    const data = buildFormattedReport();
    const btnText = reportSubmitBtn.querySelector('span');
    reportSubmitBtn.disabled = true;
    btnText.textContent = 'Sending...';
    reportResultEl.hidden = true;

    try {
      const res = await fetch(REPORT_EMAIL_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          _subject: `[AshyLabs ${data.typeLabel}] ${data.productName}: ${data.subject}`,
          _template: 'table',
          Type: data.typeLabel,
          Product: data.productName,
          Platform: data.platform,
          Severity: data.severity,
          From: data.name,
          Email: data.email,
          Summary: data.subject,
          Details: data.details,
        }),
      });

      if (!res.ok) throw new Error(`HTTP ${res.status}`);

      reportResultEl.hidden = false;
      reportResultEl.innerHTML = `
        <strong>Report sent!</strong>
        <p style="color: var(--text-muted); margin-top: 4px;">
          Thanks, ${data.name}. Your ${data.typeLabel.toLowerCase()} for <strong>${data.productName}</strong> has been delivered.
        </p>
      `;
      reportForm.reset();
      if (charCountEl) charCountEl.textContent = '0 / 1000';
    } catch {
      reportResultEl.hidden = false;
      reportResultEl.innerHTML = `
        <strong>Could not send via form right now.</strong>
        <p style="color: var(--text-muted); margin-top: 4px;">
          You can still submit it directly as a pre-filled GitHub Issue on ${data.productName}.
        </p>
        <div class="report-result-actions">
          <a href="${data.issueUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
            ${GITHUB_ICON}
            <span>Open GitHub Issue</span>
          </a>
        </div>
      `;
    } finally {
      reportSubmitBtn.disabled = false;
      btnText.textContent = 'Send Report';
    }
  });
}

// --- Signature Intro Curtain + Staggered Hero & Scroll Reveals ---
(function initIntroAndReveals() {
  const intro = document.getElementById('intro-overlay');
  const seenKey = 'ashylabs_intro_seen';

  function revealHero() {
    document.body.classList.add('hero-ready');
  }

  if (intro) {
    const alreadySeen = sessionStorage.getItem(seenKey) === '1';
    if (alreadySeen) {
      intro.classList.add('is-hidden');
      revealHero();
    } else {
      sessionStorage.setItem(seenKey, '1');
      setTimeout(() => {
        intro.classList.add('is-leaving');
        revealHero();
        setTimeout(() => {
          intro.classList.add('is-hidden');
        }, 620);
      }, 950);
    }
  } else {
    revealHero();
  }

  const revealTargets = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window && revealTargets.length) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealTargets.forEach((el) => io.observe(el));
  } else {
    revealTargets.forEach((el) => el.classList.add('revealed'));
  }

  // Subtle magnetic pull on hero primary CTA
  const heroPrimaryBtn = document.querySelector('.hero-actions .btn-primary');
  if (heroPrimaryBtn) {
    heroPrimaryBtn.addEventListener('mousemove', (e) => {
      const rect = heroPrimaryBtn.getBoundingClientRect();
      const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.14;
      const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.18;
      heroPrimaryBtn.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
    });
    heroPrimaryBtn.addEventListener('mouseleave', () => {
      heroPrimaryBtn.style.transform = '';
    });
  }
})();
