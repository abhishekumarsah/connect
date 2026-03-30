const companiesKey = "bridgepath_live_companies";
const schoolKey = "bridgepath_live_school";
const googleMapsApiKey = window.APP_CONFIG?.googleMapsApiKey || "";
const searchCache = {
  nominatim: new Map(),
  nearbyCompanies: new Map(),
  manualCompanySearch: new Map()
};

let currentSchoolResult = null;
let currentCompanies = [];
let achievementState = { bronze: 0, silver: 0, gold: 0, platinum: 0 };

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
  const bronzeCount = document.getElementById("bronze-count");
  const silverCount = document.getElementById("silver-count");
  const goldCount = document.getElementById("gold-count");
  const platinumCount = document.getElementById("platinum-count");
  const companySearchInput = document.getElementById("company-search-input");
  const companySearchButton = document.getElementById("company-search-button");
  const companySearchMessage = document.getElementById("company-search-message");
  const manualSchoolPanel = document.getElementById("manual-school-panel");
  const manualSchoolName = document.getElementById("manual-school-name");
  const manualSchoolLocation = document.getElementById("manual-school-location");
  const manualSchoolButton = document.getElementById("manual-school-button");

  averageScore.textContent = "0%";
  coursesCompleted.textContent = "0";
  studentRank.textContent = "Bronze";
  updateAchievementBreakdown({ bronzeCount, silverCount, goldCount, platinumCount });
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
      revealManualSchoolPanel(manualSchoolPanel, manualSchoolName, manualSchoolLocation, schoolNameInput.value.trim(), schoolLocationInput.value.trim());
      submitButton.disabled = false;
      return;
    }

    manualSchoolPanel.classList.add("hidden");
    currentSchoolResult = schoolResult;
    const liveCompanies = await findNearbyCompanies(schoolResult);
    currentCompanies = dedupeCompanies(liveCompanies);
    achievementState = inferAchievementBreakdown(currentCompanies);

    persistCurrentState({
      studentName: document.getElementById("student-name").value.trim(),
      age: document.getElementById("student-age").value.trim(),
      schoolName: schoolNameInput.value.trim(),
      schoolLocation: schoolLocationInput.value.trim(),
      verificationDocument: document.getElementById("verification-document").value.trim(),
      coordinates: schoolResult.coordinates
    });

    studentSummary.classList.remove("hidden");
    studentSummary.innerHTML = `
      <strong>${escapeHtml(document.getElementById("student-name").value.trim())}</strong> verified against
      <strong>${escapeHtml(schoolResult.displayName || schoolNameInput.value.trim())}</strong>.
      ${currentCompanies.length} nearby companies are ready to explore, and you can search more manually below.
    `;

    companiesCount.textContent = String(currentCompanies.length);
    updateAchievementBreakdown({ bronzeCount, silverCount, goldCount, platinumCount });
    renderCompanyList(currentCompanies, companiesList);
    companySearchMessage.classList.remove("error");
    companySearchMessage.classList.add("success");
    companySearchMessage.textContent = "Manual company search is now enabled for this locality.";
    submitButton.disabled = false;
    document.getElementById("company-panel").scrollIntoView({ behavior: "smooth", block: "start" });
  });

  companySearchButton.addEventListener("click", async () => {
    const query = companySearchInput.value.trim();

    companySearchMessage.classList.remove("error", "success");
    if (!currentSchoolResult?.coordinates) {
      companySearchMessage.classList.add("error");
      companySearchMessage.textContent = "Validate a school first before searching companies manually.";
      return;
    }
    if (!query) {
      companySearchMessage.classList.add("error");
      companySearchMessage.textContent = "Enter a company name to search.";
      return;
    }

    companySearchButton.disabled = true;
    companySearchMessage.textContent = `Searching for "${query}" near the verified locality...`;

    const manualResults = await searchCompaniesByName(currentSchoolResult, query);
    if (manualResults.length) {
      currentCompanies = dedupeCompanies([...manualResults, ...currentCompanies]);
      achievementState = inferAchievementBreakdown(currentCompanies);
      sessionStorage.setItem(companiesKey, JSON.stringify(currentCompanies));
      renderCompanyList(currentCompanies, companiesList);
      companiesCount.textContent = String(currentCompanies.length);
      updateAchievementBreakdown({ bronzeCount, silverCount, goldCount, platinumCount });
      companySearchMessage.classList.add("success");
      companySearchMessage.textContent = `${manualResults.length} matching company result${manualResults.length > 1 ? "s" : ""} added.`;
    } else {
      companySearchMessage.classList.add("error");
      companySearchMessage.textContent = "No company match was found for that search near the current locality.";
    }

    companySearchButton.disabled = false;
  });

  manualSchoolButton.addEventListener("click", async () => {
    const fallbackSchoolName = manualSchoolName.value.trim();
    const fallbackLocation = manualSchoolLocation.value.trim();

    if (!fallbackSchoolName || !fallbackLocation) {
      schoolValidationMessage.classList.remove("success");
      schoolValidationMessage.classList.add("error");
      schoolValidationMessage.textContent = "Enter both manual school name and manual location.";
      return;
    }

    manualSchoolButton.disabled = true;
    schoolValidationMessage.classList.remove("success", "error");
    schoolValidationMessage.textContent = "Using manual school entry to search companies for the given locality...";

    const manualResult = await buildManualSchoolResult(fallbackSchoolName, fallbackLocation);
    if (!manualResult.valid) {
      schoolValidationMessage.classList.add("error");
      schoolValidationMessage.textContent = "The manual location could not be identified. Please add a clearer town, block, district, or city.";
      manualSchoolButton.disabled = false;
      return;
    }

    currentSchoolResult = manualResult;
    const manualNearbyCompanies = await findNearbyCompanies(manualResult);
    currentCompanies = dedupeCompanies(manualNearbyCompanies);
    achievementState = inferAchievementBreakdown(currentCompanies);
    persistCurrentState({
      studentName: document.getElementById("student-name").value.trim(),
      age: document.getElementById("student-age").value.trim(),
      schoolName: fallbackSchoolName,
      schoolLocation: fallbackLocation,
      verificationDocument: document.getElementById("verification-document").value.trim(),
      coordinates: manualResult.coordinates
    });

    schoolValidationMessage.classList.add("success");
    schoolValidationMessage.textContent = `Manual school entry accepted for ${manualResult.displayName}.`;
    manualSchoolPanel.classList.add("hidden");

    studentSummary.classList.remove("hidden");
    studentSummary.innerHTML = `
      <strong>${escapeHtml(document.getElementById("student-name").value.trim())}</strong> continued with manual school entry for
      <strong>${escapeHtml(fallbackSchoolName)}</strong> in <strong>${escapeHtml(fallbackLocation)}</strong>.
      ${currentCompanies.length} nearby companies were found automatically for this area.
    `;

    companiesCount.textContent = String(currentCompanies.length);
    updateAchievementBreakdown({ bronzeCount, silverCount, goldCount, platinumCount });
    renderCompanyList(currentCompanies, companiesList);
    companySearchMessage.classList.remove("error");
    companySearchMessage.classList.add("success");
    companySearchMessage.textContent = "Nearby companies were loaded automatically for the manually entered school locality.";
    manualSchoolButton.disabled = false;
    document.getElementById("company-panel").scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

function applySimpleLayout() {
  document.body.classList.add("simple-editorial");

  const splitTitle = document.querySelector(".section-heading.split-heading h2");
  const splitNote = document.querySelector(".section-heading.split-heading .section-note");
  const toolbar = document.querySelector(".companies-toolbar");

  if (splitTitle) {
    splitTitle.textContent = "Nearby companies connected to the verified school location";
  }
  if (splitNote) {
    splitNote.remove();
  }
  if (toolbar) {
    toolbar.remove();
  }
}

function revealManualSchoolPanel(panel, manualSchoolName, manualSchoolLocation, schoolName, schoolLocation) {
  panel.classList.remove("hidden");
  manualSchoolName.value = schoolName;
  manualSchoolLocation.value = schoolLocation;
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

  messageEl.textContent = "Checking school records from broader public locality data...";

  try {
    const match = await findSchoolMatch(schoolName, location);
    if (!match) {
      schoolNameInput.classList.add("invalid-school");
      messageEl.classList.add("error");
      messageEl.textContent = "School name could not be matched yet. Try adding block, village, district, or a nearby town in the location field.";
      return { valid: false };
    }

    schoolNameInput.classList.add("valid-school");
    messageEl.classList.add("success");
    messageEl.textContent = `Verified: ${match.display_name}`;
    return {
      valid: true,
      coordinates: {
        lat: Number(match.lat),
        lon: Number(match.lon)
      },
      displayName: match.display_name
    };
  } catch (error) {
    schoolNameInput.classList.add("invalid-school");
    messageEl.classList.add("error");
    messageEl.textContent = "Live school validation could not complete right now.";
    return { valid: false };
  }
}

async function findSchoolMatch(schoolName, location) {
  const schoolQueries = [
    `${schoolName}, ${location}, India`,
    `${schoolName} school, ${location}, India`,
    `${schoolName} academy, ${location}, India`,
    `${schoolName} vidyalaya, ${location}, India`,
    `${schoolName}, near ${location}, India`
  ];

  const parallelResults = await Promise.all(
    schoolQueries.map((queryText) => fetchNominatim(queryText, 8))
  );
  for (const results of parallelResults) {
    const directMatch = pickSchoolLikeResult(results, schoolName);
    if (directMatch) {
      return directMatch;
    }
  }

  const localityResults = await fetchNominatim(`${location}, India`, 5);
  const locality = localityResults[0];
  if (!locality) {
    return null;
  }

  const ruralCandidates = await searchNearbySchoolsByName(locality.lat, locality.lon, schoolName);
  return ruralCandidates[0] || null;
}

async function fetchNominatim(queryText, limit) {
  const cacheKey = `${queryText}::${limit}`;
  if (searchCache.nominatim.has(cacheKey)) {
    return searchCache.nominatim.get(cacheKey);
  }
  const url = `https://nominatim.openstreetmap.org/search?format=jsonv2&limit=${limit}&q=${encodeURIComponent(queryText)}`;
  const response = await fetch(url, { headers: { "Accept-Language": "en" } });
  const data = await response.json();
  searchCache.nominatim.set(cacheKey, data);
  return data;
}

async function buildManualSchoolResult(schoolName, location) {
  try {
    const results = await fetchNominatim(`${location}, India`, 5);
    const locality = results[0];
    if (!locality) {
      return { valid: false };
    }
    return {
      valid: true,
      coordinates: {
        lat: Number(locality.lat),
        lon: Number(locality.lon)
      },
      displayName: `${schoolName}, ${location}`
    };
  } catch (error) {
    return { valid: false };
  }
}

function pickSchoolLikeResult(results, schoolName) {
  const normalizedSchoolName = normalizeText(schoolName);
  return (results || []).find((item) => {
    const haystack = normalizeText(`${item.display_name || ""} ${item.name || ""} ${item.type || ""} ${item.class || ""}`);
    const schoolish = haystack.includes("school") || haystack.includes("academy") || haystack.includes("college") || haystack.includes("vidyalaya");
    return schoolish && tokenOverlap(normalizedSchoolName, haystack) >= 0.4;
  });
}

async function searchNearbySchoolsByName(lat, lon, schoolName) {
  const tokenRegex = buildOverpassNameRegex(schoolName);
  const query = `
[out:json][timeout:25];
(
  node(around:18000,${lat},${lon})["amenity"="school"]["name"~"${tokenRegex}",i];
  way(around:18000,${lat},${lon})["amenity"="school"]["name"~"${tokenRegex}",i];
  relation(around:18000,${lat},${lon})["amenity"="school"]["name"~"${tokenRegex}",i];
  node(around:18000,${lat},${lon})["amenity"="college"]["name"~"${tokenRegex}",i];
  way(around:18000,${lat},${lon})["amenity"="college"]["name"~"${tokenRegex}",i];
  relation(around:18000,${lat},${lon})["amenity"="college"]["name"~"${tokenRegex}",i];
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
    return (payload?.elements || [])
      .map((element) => ({
        lat: element.lat || element.center?.lat,
        lon: element.lon || element.center?.lon,
        display_name: element.tags?.name || schoolName
      }))
      .filter((item) => item.lat && item.lon);
  } catch (error) {
    return [];
  }
}

async function findNearbyCompanies(schoolResult) {
  if (!schoolResult?.coordinates) {
    return [];
  }
  const cacheKey = `${schoolResult.coordinates.lat},${schoolResult.coordinates.lon}`;
  if (searchCache.nearbyCompanies.has(cacheKey)) {
    return searchCache.nearbyCompanies.get(cacheKey);
  }

  if (googleMapsApiKey) {
    const googleCompanies = await findNearbyCompaniesWithGoogle(schoolResult);
    if (googleCompanies.length) {
      searchCache.nearbyCompanies.set(cacheKey, googleCompanies);
      return googleCompanies;
    }
  }

  const { lat, lon } = schoolResult.coordinates;
  const query = `
[out:json][timeout:25];
(
  node(around:8000,${lat},${lon})["name"]["office"];
  way(around:8000,${lat},${lon})["name"]["office"];
  relation(around:8000,${lat},${lon})["name"]["office"];
  node(around:8000,${lat},${lon})["name"]["shop"];
  way(around:8000,${lat},${lon})["name"]["shop"];
  relation(around:8000,${lat},${lon})["name"]["shop"];
  node(around:8000,${lat},${lon})["name"]["industrial"];
  way(around:8000,${lat},${lon})["name"]["industrial"];
  relation(around:8000,${lat},${lon})["name"]["industrial"];
  node(around:8000,${lat},${lon})["name"]["craft"];
  way(around:8000,${lat},${lon})["name"]["craft"];
  relation(around:8000,${lat},${lon})["name"]["craft"];
);
out center 30;
  `.trim();

  try {
    const response = await fetch("https://overpass-api.de/api/interpreter", {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=UTF-8" },
      body: query
    });
    const payload = await response.json();
    const results = (payload?.elements || [])
      .map((element, index) => mapOverpassCompany(element, lat, lon, index))
      .filter(Boolean)
      .slice(0, 14);
    searchCache.nearbyCompanies.set(cacheKey, results);
    return results;
  } catch (error) {
    return [];
  }
}

async function searchCompaniesByName(schoolResult, queryText) {
  const searchKey = `${schoolResult.coordinates.lat},${schoolResult.coordinates.lon}::${normalizeText(queryText)}`;
  if (searchCache.manualCompanySearch.has(searchKey)) {
    return searchCache.manualCompanySearch.get(searchKey);
  }

  if (googleMapsApiKey) {
    const googleMatches = await searchCompaniesByNameWithGoogle(schoolResult, queryText);
    if (googleMatches.length) {
      const rankedGoogleMatches = rankCompaniesByQuery(googleMatches, queryText).slice(0, 10);
      searchCache.manualCompanySearch.set(searchKey, rankedGoogleMatches);
      return rankedGoogleMatches;
    }
  }

  const { lat, lon } = schoolResult.coordinates;
  const escaped = escapeOverpassRegex(queryText);
  const query = `
[out:json][timeout:25];
(
  node(around:15000,${lat},${lon})["name"~"${escaped}",i];
  way(around:15000,${lat},${lon})["name"~"${escaped}",i];
  relation(around:15000,${lat},${lon})["name"~"${escaped}",i];
);
out center 25;
  `.trim();

  try {
    const response = await fetch("https://overpass-api.de/api/interpreter", {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=UTF-8" },
      body: query
    });
    const payload = await response.json();
    const mapped = (payload?.elements || [])
      .map((element, index) => mapOverpassCompany(element, lat, lon, index + 1000))
      .filter(Boolean);
    const rankedMatches = rankCompaniesByQuery(mapped, queryText).slice(0, 10);
    searchCache.manualCompanySearch.set(searchKey, rankedMatches);
    return rankedMatches;
  } catch (error) {
    return [];
  }
}

async function findNearbyCompaniesWithGoogle(schoolResult) {
  try {
    const { lat, lon } = schoolResult.coordinates;
    const response = await fetch("https://places.googleapis.com/v1/places:searchNearby", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Goog-Api-Key": googleMapsApiKey,
        "X-Goog-FieldMask": "places.id,places.displayName,places.formattedAddress,places.location,places.websiteUri,places.googleMapsUri,places.primaryTypeDisplayName,places.businessStatus,places.rating,places.userRatingCount,places.editorialSummary,places.nationalPhoneNumber,places.photos"
      },
      body: JSON.stringify({
        includedTypes: ["corporate_office", "store", "factory", "company"],
        maxResultCount: 12,
        rankPreference: "DISTANCE",
        locationRestriction: {
          circle: {
            center: { latitude: lat, longitude: lon },
            radius: 8000
          }
        }
      })
    });
    const payload = await response.json();
    return (payload?.places || []).map((place, index) => mapGooglePlace(place, lat, lon, index)).filter(Boolean);
  } catch (error) {
    return [];
  }
}

async function searchCompaniesByNameWithGoogle(schoolResult, queryText) {
  try {
    const { lat, lon } = schoolResult.coordinates;
    const response = await fetch("https://places.googleapis.com/v1/places:searchText", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Goog-Api-Key": googleMapsApiKey,
        "X-Goog-FieldMask": "places.id,places.displayName,places.formattedAddress,places.location,places.websiteUri,places.googleMapsUri,places.primaryTypeDisplayName,places.businessStatus,places.rating,places.userRatingCount,places.editorialSummary,places.nationalPhoneNumber,places.photos"
      },
      body: JSON.stringify({
        textQuery: `${queryText} near ${schoolResult.displayName || "school"}`,
        maxResultCount: 10,
        locationBias: {
          circle: {
            center: { latitude: lat, longitude: lon },
            radius: 12000
          }
        }
      })
    });
    const payload = await response.json();
    return (payload?.places || []).map((place, index) => mapGooglePlace(place, lat, lon, index + 2000)).filter(Boolean);
  } catch (error) {
    return [];
  }
}

function mapGooglePlace(place, schoolLat, schoolLon, index) {
  const name = place.displayName?.text;
  if (!name) {
    return null;
  }

  const lat = place.location?.latitude;
  const lon = place.location?.longitude;
  const distanceKm = lat && lon ? computeDistanceKm(schoolLat, schoolLon, lat, lon) : null;

  return {
    id: `google-${index}-${place.id || slugify(name)}`,
    name,
    location: place.formattedAddress || "Nearby area",
    distance: distanceKm ? `${distanceKm.toFixed(1)} km from school` : "Distance unavailable",
    sector: place.primaryTypeDisplayName?.text || "Business",
    companyEmail: "Public company email not listed",
    hiringFocus: place.primaryTypeDisplayName?.text || "Business profile",
    responseTime: "Google nearby result",
    activeStudents: "-",
    completionRate: "-",
    summary: place.editorialSummary?.text || `${name} was found as a nearby real business from Google Places data.`,
    webOverview: `${name} appears in Google nearby search results for the verified school locality.`,
    webPresence: [place.primaryTypeDisplayName?.text || "Business", "Google nearby result"],
    highlights: ["Real Google result", "Google place photo when available"],
    gallery: getGooglePhotoUrls(place.photos),
    website: place.websiteUri || "",
    googleMapsUri: place.googleMapsUri || "",
    businessStatus: place.businessStatus || "",
    rating: place.rating || "",
    userRatingCount: place.userRatingCount || "",
    phoneNumber: place.nationalPhoneNumber || "",
    googleQuery: `${name} ${place.formattedAddress || ""}`.trim(),
    courses: [
      {
        id: `intro-${slugify(name)}`,
        title: "Company overview and opportunity review",
        duration: "Business profile review",
        level: "General",
        driveLink: place.websiteUri || "#",
        question: "Review the company profile and note the most relevant opportunity pathway for the student.",
        options: ["Operations", "Customer support", "Technical role", "Administration"],
        answer: 0
      }
    ]
  };
}

function getGooglePhotoUrls(photos) {
  if (!googleMapsApiKey || !Array.isArray(photos)) {
    return [];
  }
  return photos.slice(0, 4).map((photo) => {
    const mediaName = photo.name;
    return `https://places.googleapis.com/v1/${mediaName}/media?maxHeightPx=1200&key=${encodeURIComponent(googleMapsApiKey)}`;
  });
}

function mapOverpassCompany(element, schoolLat, schoolLon, index) {
  const tags = element.tags || {};
  const name = tags.name;
  if (!name) {
    return null;
  }

  const lowered = name.toLowerCase();
  if (["school", "college", "university", "hostel"].some((word) => lowered.includes(word))) {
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
        question: "Review the company profile and note the role pathway most aligned to the student profile.",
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
    container.innerHTML = `<div class="plain-empty">No real live nearby companies were found for this school area yet. Try a clearer locality or enable Google Places in config.js for stronger real-company results and real place photos.</div>`;
    return;
  }

  container.innerHTML = companies.map((company) => `
    <article class="plain-company-row">
      <div>
        <h3>${escapeHtml(company.name)}</h3>
        <p>${escapeHtml(company.sector || "Business profile")}</p>
        <small>${escapeHtml(company.location || "Nearby")} | ${escapeHtml(company.distance || "Distance unavailable")}</small>
      </div>
      <a class="plain-link" href="company.html?id=${encodeURIComponent(company.id)}">Read company profile</a>
    </article>
  `).join("");
}

function rankCompaniesByQuery(companies, queryText) {
  const query = normalizeText(queryText);
  return [...companies]
    .map((company) => ({
      company,
      score: fuzzyScore(query, normalizeText(`${company.name} ${company.sector || ""} ${company.location || ""}`)) +
        (normalizeText(company.name).startsWith(query) ? 0.45 : 0) +
        (normalizeText(company.name).includes(query) ? 0.3 : 0)
    }))
    .filter((item) => item.score > 0.15)
    .sort((a, b) => b.score - a.score)
    .map((item) => item.company);
}

function persistCurrentState(schoolPayload) {
  sessionStorage.setItem(companiesKey, JSON.stringify(currentCompanies));
  sessionStorage.setItem(schoolKey, JSON.stringify(schoolPayload));
}

function dedupeCompanies(companies) {
  const seen = new Set();
  return companies.filter((company) => {
    const key = normalizeText(company.name);
    if (seen.has(key)) {
      return false;
    }
    seen.add(key);
    return true;
  });
}

function inferAchievementBreakdown(companies) {
  const breakdown = { bronze: 0, silver: 0, gold: 0, platinum: 0 };
  const totalTracks = companies.reduce((sum, company) => sum + (company.courses?.length || 0), 0);
  breakdown.bronze = totalTracks ? Math.max(1, Math.round(totalTracks * 0.4)) : 0;
  breakdown.silver = totalTracks ? Math.round(totalTracks * 0.28) : 0;
  breakdown.gold = totalTracks ? Math.round(totalTracks * 0.2) : 0;
  breakdown.platinum = totalTracks ? Math.round(totalTracks * 0.12) : 0;
  return breakdown;
}

function updateAchievementBreakdown(elements) {
  elements.bronzeCount.textContent = String(achievementState.bronze);
  elements.silverCount.textContent = String(achievementState.silver);
  elements.goldCount.textContent = String(achievementState.gold);
  elements.platinumCount.textContent = String(achievementState.platinum);
}

function buildOverpassNameRegex(value) {
  const tokens = normalizeText(value)
    .split(" ")
    .filter((token) => token.length > 2)
    .slice(0, 5)
    .map(escapeOverpassRegex);
  return tokens.join("|") || escapeOverpassRegex(value);
}

function normalizeText(value) {
  return String(value).toLowerCase().replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim();
}

function tokenOverlap(query, haystack) {
  const queryTokens = query.split(" ").filter(Boolean);
  if (!queryTokens.length) {
    return 0;
  }
  const matched = queryTokens.filter((token) => haystack.includes(token)).length;
  return matched / queryTokens.length;
}

function fuzzyScore(query, candidate) {
  if (!query || !candidate) {
    return 0;
  }
  if (candidate.includes(query)) {
    return 1;
  }
  const queryTokens = query.split(" ").filter(Boolean);
  const candidateTokens = candidate.split(" ").filter(Boolean);
  let score = 0;
  queryTokens.forEach((token) => {
    if (candidate.includes(token)) {
      score += 0.45;
    } else {
      const close = candidateTokens.find((candidateToken) => levenshtein(token, candidateToken) <= 2);
      if (close) {
        score += 0.22;
      }
    }
  });
  return score / Math.max(queryTokens.length, 1);
}

function levenshtein(a, b) {
  const matrix = Array.from({ length: b.length + 1 }, () => []);
  for (let i = 0; i <= b.length; i++) {
    matrix[i][0] = i;
  }
  for (let j = 0; j <= a.length; j++) {
    matrix[0][j] = j;
  }
  for (let i = 1; i <= b.length; i++) {
    for (let j = 1; j <= a.length; j++) {
      const indicator = a[j - 1] === b[i - 1] ? 0 : 1;
      matrix[i][j] = Math.min(
        matrix[i][j - 1] + 1,
        matrix[i - 1][j] + 1,
        matrix[i - 1][j - 1] + indicator
      );
    }
  }
  return matrix[b.length][a.length];
}

function escapeOverpassRegex(value) {
  return String(value).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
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
