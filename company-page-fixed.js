const companiesKey = "bridgepath_live_companies";
const companyRoot = document.getElementById("company-page-root");
const params = new URLSearchParams(window.location.search);
const companyId = params.get("id");
const storedCompanies = safelyParse(sessionStorage.getItem(companiesKey)) || [];
const company = storedCompanies.find((item) => item.id === companyId);

document.body.classList.add("simple-editorial");

if (!company) {
  companyRoot.innerHTML = `<div class="plain-empty">Company profile not found. Go back and choose a valid company.</div>`;
} else {
  renderLoadingState(company);
  hydrateCompanyPage(company);
}

async function hydrateCompanyPage(companyRecord) {
  const wiki = await fetchWikipediaProfile(companyRecord);
  const images = await fetchWikimediaImages(companyRecord);
  const effectiveImages = images.length ? images : (companyRecord.gallery || []);
  const websiteLabel = getWebsiteLabel(companyRecord.website);

  companyRoot.innerHTML = `
    <article class="company-article">
      <header class="company-article-header">
        <p class="eyebrow">Company profile</p>
        <h1>${escapeHtml(companyRecord.name)}</h1>
        <p class="lede">${escapeHtml(wiki.summary || companyRecord.webOverview || companyRecord.summary || "Public information for this company is limited, but the profile is being shown from live or prepared data sources.")}</p>
        <p class="meta-line">${escapeHtml(companyRecord.location || "Nearby area")} | ${escapeHtml(companyRecord.distance || "Distance unavailable")} | ${escapeHtml(companyRecord.sector || "Business")}</p>
      </header>

      <section class="article-section">
        <h2>Company overview</h2>
        <p>${escapeHtml(companyRecord.summary || "No summary available.")}</p>
        <p>${escapeHtml(companyRecord.webOverview || "This company profile is derived from public web and map signals when available.")}</p>
        <p>${escapeHtml(wiki.extract || "No extended encyclopedic overview was found for this company name.")}</p>
      </section>

      <section class="article-section">
        <h2>Public details</h2>
        <p><strong>Sector:</strong> ${escapeHtml(companyRecord.sector || "Business")}</p>
        <p><strong>Company email:</strong> ${escapeHtml(companyRecord.companyEmail || "Public email not listed")}</p>
        <p><strong>Hiring focus:</strong> ${escapeHtml(companyRecord.hiringFocus || "Not listed")}</p>
      </section>

      <section class="article-section">
        <h2>Google details</h2>
        <p><strong>Google Maps:</strong> ${companyRecord.googleMapsUri ? `<a class="plain-link inline" href="${companyRecord.googleMapsUri}" target="_blank" rel="noreferrer">Open Google listing</a>` : "Google listing not available"}</p>
        <p><strong>Business status:</strong> ${escapeHtml(companyRecord.businessStatus || "Not available")}</p>
        <p><strong>Rating:</strong> ${companyRecord.rating ? `${escapeHtml(companyRecord.rating)} (${escapeHtml(companyRecord.userRatingCount || "0")} reviews)` : "Not available"}</p>
        <p><strong>Phone:</strong> ${escapeHtml(companyRecord.phoneNumber || "Public phone not listed")}</p>
      </section>

      <section class="article-section">
        <h2>Official website</h2>
        <p><strong>Website:</strong> ${companyRecord.website ? `<a class="plain-link inline" href="${companyRecord.website}" target="_blank" rel="noreferrer">${escapeHtml(websiteLabel)}</a>` : "Official website not listed"}</p>
        <p>${companyRecord.website ? "Open the official website for the company’s own public information, branding, and contact details." : "No official website link was found in the available public data."}</p>
      </section>

      <section class="article-section">
        <h2>Wikipedia</h2>
        <p><strong>Article:</strong> ${wiki.url ? `<a class="plain-link inline" href="${wiki.url}" target="_blank" rel="noreferrer">${escapeHtml(wiki.title)}</a>` : "Wikipedia article not available"}</p>
        <p>${escapeHtml(wiki.extract || "Wikipedia did not return a matching company summary for this name.")}</p>
      </section>

      <section class="article-section">
        <h2>Images</h2>
        ${effectiveImages.length
          ? `<div class="plain-gallery">${effectiveImages.map((image, index) => `<img src="${image}" alt="${escapeHtml(companyRecord.name)} image ${index + 1}">`).join("")}</div>`
          : `<p>No real public images were found automatically for this company.</p>`}
      </section>

      <section class="article-section">
        <h2>Uploaded videos and learning links</h2>
        <div class="plain-video-list">
          ${companyRecord.courses.map((course) => `
            <article class="plain-video-item">
              <h3>${escapeHtml(course.title)}</h3>
              <p>${escapeHtml(course.level || "General")} | ${escapeHtml(course.duration || "Duration unavailable")}</p>
              <p>${escapeHtml(course.question || "Assessment guidance not available.")}</p>
              <a class="plain-link inline" href="${course.driveLink}" target="_blank" rel="noreferrer">${course.driveLink && course.driveLink !== "#" ? "Open video or company link" : "No public video link available"}</a>
            </article>
          `).join("")}
        </div>
      </section>
    </article>
  `;
}

function renderLoadingState(companyRecord) {
  companyRoot.innerHTML = `
    <article class="company-article">
      <header class="company-article-header">
        <p class="eyebrow">Company profile</p>
        <h1>${escapeHtml(companyRecord.name)}</h1>
        <p class="lede">Loading public web details and image references...</p>
      </header>
    </article>
  `;
}

async function fetchWikipediaProfile(companyRecord) {
  try {
    const query = encodeURIComponent(companyRecord.googleQuery || companyRecord.name);
    const searchResponse = await fetch(`https://en.wikipedia.org/w/api.php?action=query&list=search&format=json&origin=*&srlimit=1&srsearch=${query}`);
    const searchData = await searchResponse.json();
    const first = searchData?.query?.search?.[0];
    if (!first?.title) {
      return {};
    }

    const summaryResponse = await fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(first.title)}`);
    const summaryData = await summaryResponse.json();
    return {
      title: summaryData.title || first.title,
      url: summaryData.content_urls?.desktop?.page || "",
      summary: summaryData.description || "",
      extract: summaryData.extract || ""
    };
  } catch (error) {
    return {};
  }
}

async function fetchWikimediaImages(companyRecord) {
  try {
    const query = encodeURIComponent(companyRecord.googleQuery || companyRecord.name);
    const response = await fetch(`https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrsearch=${query}&gsrnamespace=6&prop=imageinfo&iiprop=url&iiurlwidth=1200&format=json&origin=*&gsrlimit=6`);
    const data = await response.json();
    const pages = Object.values(data?.query?.pages || {});
    return pages
      .map((page) => page.imageinfo?.[0]?.thumburl || page.imageinfo?.[0]?.url)
      .filter(Boolean)
      .slice(0, 6);
  } catch (error) {
    return [];
  }
}

function safelyParse(value) {
  try {
    return JSON.parse(value);
  } catch (error) {
    return null;
  }
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function getWebsiteLabel(url) {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch (error) {
    return url || "";
  }
}
