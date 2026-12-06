const PC_ICON = `
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
    <line x1="8" y1="21" x2="16" y2="21"></line>
    <line x1="12" y1="17" x2="12" y2="21"></line>
  </svg>
`;

const APK_ICON = `
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <rect x="5" y="2" width="14" height="20" rx="2" ry="2"></rect>
    <line x1="12" y1="18" x2="12.01" y2="18"></line>
  </svg>
`;

const EXTERNAL_ICON = `
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
    <polyline points="15 3 21 3 21 9"></polyline>
    <line x1="10" y1="14" x2="21" y2="3"></line>
  </svg>
`;

const params = new URLSearchParams(window.location.search);
const productId = params.get('id');
const product = PRODUCTS.find((p) => p.id === productId) || PRODUCTS[0];

document.title = `${product.name} — TechByAshy`;

const isWeb = product.type === 'web';
const iconSvg = PRODUCT_ICONS[product.id] || '';
const badgeClass = isWeb ? 'badge-web' : 'badge-download';
const badgeText = isWeb ? 'Web App' : 'Downloadable App';

function buildActionButtons(item) {
  const buttons = [];

  if (item.downloads?.pc) {
    buttons.push(`
      <a href="${item.downloads.pc.file}" download class="btn btn-primary detail-btn">
        ${PC_ICON}
        <span class="btn-stack">
          <span>${item.downloads.pc.label}</span>
          <small>${item.downloads.pc.meta}</small>
        </span>
      </a>
    `);
  }

  if (item.downloads?.apk) {
    buttons.push(`
      <a href="${item.downloads.apk.file}" download class="btn btn-emerald detail-btn">
        ${APK_ICON}
        <span class="btn-stack">
          <span>${item.downloads.apk.label}</span>
          <small>${item.downloads.apk.meta}</small>
        </span>
      </a>
    `);
  }

  if (item.webUrl) {
    buttons.push(`
      <a href="${item.webUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-emerald detail-btn">
        ${EXTERNAL_ICON}
        <span class="btn-stack">
          <span>Open Live Website</span>
          <small>${item.webUrl.replace(/^https?:\/\//, '')}</small>
        </span>
      </a>
    `);
  }

  buttons.push(`
    <a href="${item.githubUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost detail-github-btn" title="View open-source repository on GitHub">
      ${GITHUB_ICON}
      <span>GitHub Source</span>
    </a>
    <a href="index.html?report=${encodeURIComponent(item.id)}#bug-report" class="btn btn-ghost detail-github-btn" title="Report a bug or send feedback for ${item.name}">
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M12 20h9"></path>
        <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path>
      </svg>
      <span>Report Bug</span>
    </a>
  `);

  return buttons.join('');
}

const tagsHtml = (product.tags || [])
  .map((tag) => `<span class="card-tag">${tag}</span>`)
  .join('');

const featuresHtml = (product.features || [])
  .map(
    (feature) => `
      <div class="feature-card">
        <span class="feature-dot" aria-hidden="true"></span>
        <p>${feature}</p>
      </div>
    `
  )
  .join('');

const root = document.getElementById('product-detail-root');
root.innerHTML = `
  <section class="detail-hero">
    <div class="detail-media">
      <img src="${product.image}" alt="${product.name} preview" />
      ${iconSvg ? `<span class="detail-icon-badge" aria-hidden="true">${iconSvg}</span>` : ''}
    </div>

    <div class="detail-summary">
      <div class="modal-meta-row">
        <span class="badge ${badgeClass}">${badgeText}</span>
        <span class="meta-pill">${product.version}</span>
        <span class="meta-pill">MIT License</span>
      </div>

      <h1 class="detail-title">${product.name}</h1>
      <p class="detail-tagline">${product.tagline}</p>

      <div class="detail-tags">${tagsHtml}</div>

      <div class="detail-meta-box">
        <span class="spec-label">Target Platforms &amp; Stack</span>
        <span class="spec-value">${product.platform}</span>
      </div>

      <div class="detail-actions">
        ${buildActionButtons(product)}
      </div>
    </div>
  </section>

  <section class="detail-section">
    <h2 class="detail-section-title">About ${product.name}</h2>
    <p class="detail-description">${product.description}</p>
  </section>

  <section class="detail-section">
    <h2 class="detail-section-title">Key Highlights</h2>
    <div class="features-grid">
      ${featuresHtml}
    </div>
  </section>
`;

// Render More Products strip
const moreGrid = document.getElementById('more-products-grid');
const others = PRODUCTS.filter((p) => p.id !== product.id);
moreGrid.innerHTML = others
  .map((item) => {
    const itemIcon = PRODUCT_ICONS[item.id] || '';
    return `
      <a href="product.html?id=${encodeURIComponent(item.id)}" class="mini-product-card">
        <span class="mini-icon" aria-hidden="true">${itemIcon}</span>
        <div class="mini-text">
          <strong>${item.name}</strong>
          <span>${item.type === 'web' ? 'Web App' : 'Downloadable'}</span>
        </div>
      </a>
    `;
  })
  .join('');
