const fallbackCompanies = window.BRIDGEPATH_COMPANIES || [];
const companiesKey = "bridgepath_live_companies";
const schoolKey = "bridgepath_live_school";

document.addEventListener("DOMContentLoaded", () => {
  applySimpleLayout();

  const form = document.getElementById("student-form");
  const schoolNameInput = document.getElementById("school-name");
  const schoolLocationInput = document.getElementById("school-location");
  const schoolValidationMessage = document.getElementById("school-validation-message");
  const submitButton = document.getElementById("submit-button");
  const studentSummary = document.getElementById("student-summary");
  const companiesList = document.getElementById("companies-list");
  const averageScore = document.getElementById("average-score");
  const coursesCompleted = document.getElementById("courses-completed");
  const studentRank = document.getElementById("student-rank");
  const companiesCount = document.getElementById("companies-count");

  averageScore.textContent = "0%";
  coursesCompleted.textContent = "0";
  studentRank.textContent = "Bronze";

  renderCompanyList([], companiesList);

  schoolNameInput.addEventListener("blur", () => validateSchool(schoolNameInput, schoolLocationInput, schoolValidationMessage));
  schoolLocationInput.addEventListener("change", () => {
    if (schoolNameInput.value.trim()) {
      validateSchool(schoolNameInput, schoolLocationInput, schoolValidationMessage);
    }
  });

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    submitButton.disabled = true;
    const schoolResult = await validateSchool(schoolNameInput, schoolLocationInput, schoolValidationMessage);
    if (!schoolResult.valid) {
      submitButton.disabled = false;
      return;
    }

    const liveCompanies = await findNearbyCompanies(schoolResult);
    const normalizedCompanies = liveCompanies.length ? liveCompanies : getFallbackCompaniesByLocation(schoolLocationInput.value.trim());

    sessionStorage.setItem(companiesKey, JSON.stringify(normalizedCompanies));
    sessionStorage.setItem(schoolKey, JSON.stringify({
      studentName: document.getElementById("student-name").value.trim(),
      age: document.getElementById("student-age").value.trim(),
      schoolName: schoolNameInput.value.trim(),
      schoolLocation: schoolLocationInput.value.trim(),
      verificationDocument: document.getElementById("verification-document").value.trim(),
      coordinates: schoolResult.coordinates
    }));

    studentSummary.classList.remove("hidden");
    studentSummary.innerHTML = `
      <strong>${escapeHtml(document.getElementById("student-name").value.trim())}</strong> verified against
      <strong>${escapeHtml(schoolNameInput.value.trim())}</strong> in <strong>${escapeHtml(schoolLocationInput.value.trim())}</strong>.
      ${normalizedCompanies.length} nearby companies are ready to explore.
    `;

    companiesCount.textContent = String(normalizedCompanies.length);
    renderCompanyList(normalizedCompanies, companiesList);
    submitButton.disabled = false;
    document.getElementById("company-panel").scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

function applySimpleLayout() {
  document.body.classList.add("simple-editorial");

  const splitTitle = document.querySelector(".section-heading.split-heading h2");
  const splitNote = document.querySelector(".section-heading.split-heading .section-note");
  const toolbar = document.querySelector(".companies-toolbar");

  if (splitTitle) {
    splitTitle.textContent = "Real nearby companies connected to the verified school location";
  }
  if (splitNote) {
    splitNote.textContent = "Company pages open in the same tab with public overview text, live internet lookups, photo gallery, and video links.";
  }
  if (toolbar) {
    toolbar.remove();
  }
}

async function validateSchool(schoolNameInput, schoolLocationInput, messageEl) {
  const schoolName = schoolNameInput.value.trim();
  const location = schoolLocationInput.value.trim();

  schoolNameInput.classList.remove("valid-school", "invalid-school");
  messageEl.classList.remove("success", "error");

  if (!schoolName || !location) {
    messageEl.textContent = "Enter both school name and school location to validate.";
    return { valid: false };
  }

  messageEl.textContent = "Checking public location data for this school...";

  try {
    const query = encodeURIComponent(`${schoolName}, ${location}, India`);
    const url = `https://nominatim.openstreetmap.org/search?format=jsonv2&limit=5&q=${query}`;
    const response = await fetch(url, { headers: { "Accept-Language": "en" } });
    const results = await response.json();
    const schoolMatch = (results || []).find((item) => {
      const text = `${item.display_name || ""} ${item.type || ""} ${item.class || ""}`.toLowerCase();
      return text.includes("school") || text.includes("college") || text.includes("academy");
    });

    if (!schoolMatch) {
      schoolNameInput.classList.add("invalid-school");
      messageEl.classList.add("error");
      messageEl.textContent = "School name could not be matched in public location results. Please check spelling or locality.";
      return { valid: false };
    }

    schoolNameInput.classList.add("valid-school");
    messageEl.classList.add("success");
    messageEl.textContent = `Verified: ${schoolMatch.display_name}`;
    return {
      valid: true,
      coordinates: {
        lat: Number(schoolMatch.lat),
        lon: Number(schoolMatch.lon)
      },
      displayName: schoolMatch.display_name
    };
  } catch (error) {
    schoolNameInput.classList.add("invalid-school");
    messageEl.classList.add("error");
    messageEl.textContent = "Live school validation could not complete right now.";
    return { valid: false };
  }
}

async function findNearbyCompanies(schoolResult) {
  if (!schoolResult?.coordinates) {
    return [];
  }

  const { lat, lon } = schoolResult.coordinates;
  const query = `
[out:json][timeout:25];
(
  node(around:5000,${lat},${lon})["name"]["office"];
  way(around:5000,${lat},${lon})["name"]["office"];
  node(around:5000,${lat},${lon})["name"]["shop"];
  way(around:5000,${lat},${lon})["name"]["shop"];
  node(around:5000,${lat},${lon})["name"]["industrial"];
  way(around:5000,${lat},${lon})["name"]["industrial"];
  node(around:5000,${lat},${lon})["name"]["craft"];
  way(around:5000,${lat},${lon})["name"]["craft"];
);
out center 20;
  `.trim();

  try {
    const response = await fetch("https://overpass-api.de/api/interpreter", {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=UTF-8" },
      body: query
    });
    const payload = await response.json();
    const elements = payload?.elements || [];

    return elements
      .map((element, index) => mapOverpassCompany(element, lat, lon, index))
      .filter(Boolean)
      .slice(0, 12);
  } catch (error) {
    return [];
  }
}

function mapOverpassCompany(element, schoolLat, schoolLon, index) {
  const tags = element.tags || {};
  const name = tags.name;
  if (!name) {
    return null;
  }

  const lowered = name.toLowerCase();
  if (["school", "college", "university", "hostel", "government"].some((word) => lowered.includes(word))) {
    return null;
  }

  const lat = element.lat || element.center?.lat;
  const lon = element.lon || element.center?.lon;
  const distanceKm = lat && lon ? computeDistanceKm(schoolLat, schoolLon, lat, lon) : null;

  return {
    id: `live-${index}-${slugify(name)}`,
    name,
    location: tags["addr:city"] || tags["addr:suburb"] || tags["addr:state"] || "Nearby area",
    distance: distanceKm ? `${distanceKm.toFixed(1)} km from school` : "Distance unavailable",
    sector: humanizeSector(tags),
    companyEmail: tags.email || "Public company email not listed",
    hiringFocus: tags.office || tags.shop || tags.industrial || tags.craft || "Business profile",
    responseTime: "Live public lookup",
    activeStudents: "-",
    completionRate: "-",
    summary: tags.description || `${name} is listed in public map data near the verified school location.`,
    webOverview: `${name} appears in public map data near the verified school and is being presented as a real nearby organization.`,
    webPresence: [humanizeSector(tags), tags.office || tags.shop || tags.industrial || tags.craft || "Local business"],
    highlights: ["Live nearby result", "Public map listing"],
    gallery: [],
    website: tags.website || tags["contact:website"] || "",
    googleQuery: `${name} ${tags["addr:city"] || ""}`.trim(),
    courses: [
      {
        id: `intro-${slugify(name)}`,
        title: "Company shared learning module",
        duration: "Video duration varies",
        level: "General",
        driveLink: tags.website || tags["contact:website"] || "#",
        question: "Review the company video and note the role pathway most aligned to the student profile.",
        options: [
          "Operations and coordination",
          "Support and service",
          "Technical workflow",
          "Administrative work"
        ],
        answer: 0
      }
    ]
  };
}

function renderCompanyList(companies, container) {
  if (!companies.length) {
    container.innerHTML = `<div class="plain-empty">Validate a real school to load nearby companies from public internet sources. If live lookup is unavailable, the app falls back to prepared examples.</div>`;
    return;
  }

  container.innerHTML = companies.map((company) => `
    <article class="plain-company-row">
      <div>
        <h3>${escapeHtml(company.name)}</h3>
        <p>${escapeHtml(company.sector || "Business profile")}</p>
        <small>${escapeHtml(company.location || "Nearby")} • ${escapeHtml(company.distance || "Distance unavailable")}</small>
      </div>
      <a class="plain-link" href="company.html?id=${encodeURIComponent(company.id)}">Read company profile</a>
    </article>
  `).join("");
}

function getFallbackCompaniesByLocation(location) {
  return fallbackCompanies.filter((company) => company.location === location);
}

function computeDistanceKm(lat1, lon1, lat2, lon2) {
  const toRad = (value) => value * (Math.PI / 180);
  const earthRadius = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  return earthRadius * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function humanizeSector(tags) {
  return [
    tags.office,
    tags.shop,
    tags.industrial,
    tags.craft,
    tags.amenity
  ].filter(Boolean).map(capitalize).join(" / ") || "Business";
}

function capitalize(value) {
  return String(value).replaceAll("_", " ").replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function slugify(value) {
  return String(value).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}
