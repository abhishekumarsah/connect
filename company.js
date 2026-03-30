const companyRoot = document.getElementById("company-page-root");
const companyCatalog = window.BRIDGEPATH_COMPANIES || [];
const params = new URLSearchParams(window.location.search);
const companyId = params.get("id");
const company = companyCatalog.find((item) => item.id === companyId);

if (!company) {
  companyRoot.innerHTML = `<div class="empty-state">Company profile not found. Return to the homepage and select a valid company.</div>`;
} else {
  companyRoot.innerHTML = `
    <section class="company-hero">
      <article class="company-overview-card">
        <div class="company-card-top">
          <div class="company-avatar large">${escapeHtml(company.shortLabel)}</div>
          <div>
            <p class="eyebrow">Company profile</p>
            <h1 class="company-hero-title">${escapeHtml(company.name)}</h1>
            <div class="badge-row">
              <span class="badge">${escapeHtml(company.location)}</span>
              <span class="badge">${escapeHtml(company.distance)}</span>
              <span class="badge">${company.courses.length} uploaded learning video${company.courses.length > 1 ? "s" : ""}</span>
            </div>
          </div>
        </div>
        <p class="company-hero-text">${escapeHtml(company.summary)}</p>
        <p class="company-hero-text">${escapeHtml(company.webOverview)}</p>
        <div class="web-presence-list">
          ${company.webPresence.map((item) => `<span>${escapeHtml(item)}</span>`).join("")}
        </div>
        <div class="meta-grid">
          <div class="mini-stat">
            <span>Sector</span>
            <strong>${escapeHtml(company.sector)}</strong>
          </div>
          <div class="mini-stat">
            <span>Company email</span>
            <strong>${escapeHtml(company.companyEmail)}</strong>
          </div>
          <div class="mini-stat">
            <span>Hiring focus</span>
            <strong>${escapeHtml(company.hiringFocus)}</strong>
          </div>
          <div class="mini-stat">
            <span>Response time</span>
            <strong>${escapeHtml(company.responseTime)}</strong>
          </div>
          <div class="mini-stat">
            <span>Active learners</span>
            <strong>${company.activeStudents}</strong>
          </div>
          <div class="mini-stat">
            <span>Completion rate</span>
            <strong>${company.completionRate}%</strong>
          </div>
        </div>
      </article>

      <aside class="company-side-card">
        <p class="eyebrow">Profile highlights</p>
        <h2>What students will see on this company page</h2>
        <div class="highlight-list">
          ${company.highlights.map((item) => `<span>${escapeHtml(item)}</span>`).join("")}
        </div>
        <p>This page is designed as a professional company profile with a general web-style introduction, a visual gallery, and a dedicated section for all uploaded training videos.</p>
        <p>Students can scroll down to review each learning module, open the Google Drive video, and understand the level and duration before continuing their learning journey.</p>
      </aside>
    </section>

    <section class="gallery-panel">
      <div class="section-heading">
        <p class="eyebrow">Company gallery</p>
        <h2>Visual snapshots</h2>
      </div>
      <div class="gallery-grid">
        ${company.gallery.map((image, index) => `
          <img src="${image}" alt="${escapeHtml(company.name)} image ${index + 1}">
        `).join("")}
      </div>
    </section>

    <section class="video-panel">
      <div class="section-heading">
        <p class="eyebrow">Uploaded videos</p>
        <h2>Learning videos and assessments</h2>
      </div>
      <div class="video-list">
        ${company.courses.map((course) => `
          <article class="video-item">
            <div class="video-item-top">
              <div>
                <h3>${escapeHtml(course.title)}</h3>
                <p>${escapeHtml(course.level)} level learning module with a guided video lesson and assessment.</p>
              </div>
              <div class="badge-row">
                <span class="badge">${escapeHtml(course.duration)}</span>
                <span class="badge">${escapeHtml(course.level)}</span>
              </div>
            </div>
            <div class="question-card">
              <h4>Assessment prompt</h4>
              <p>${escapeHtml(course.question)}</p>
            </div>
            <div class="video-actions">
              <a class="primary-button" href="${course.driveLink}" target="_blank" rel="noreferrer">Open Google Drive Video</a>
            </div>
          </article>
        `).join("")}
      </div>
    </section>
  `;
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}
