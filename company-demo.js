const companiesKey = "bridgepath_live_companies";
const testResultKey = "bridgepath_demo_test_result";
const fallbackGallery = [
  new URL("assets/nastroj-1.jpeg", window.location.href).href,
  new URL("assets/nastroj-2.jpeg", window.location.href).href,
  new URL("assets/nastroj-3.jpeg", window.location.href).href
];
const companyRoot = document.getElementById("company-page-root");
const params = new URLSearchParams(window.location.search);
const companyId = params.get("id");
const storedCompanies = safelyParse(sessionStorage.getItem(companiesKey)) || [];
const company = storedCompanies.find((item) => item.id === companyId);

document.body.classList.add("simple-editorial");

if (!company) {
  companyRoot.innerHTML = `<div class="plain-empty">Company profile not found. Return to the homepage and search again.</div>`;
} else {
  const normalizedGallery = (company.gallery || []).map((image, index) => {
    if (!image || image.startsWith("file:")) {
      return fallbackGallery[index] || fallbackGallery[0];
    }
    return image;
  });

  companyRoot.innerHTML = `
    <article class="company-article">
      <header class="company-article-header">
        <p class="eyebrow">Company profile</p>
        <h1>${escapeHtml(company.name)}</h1>
        <p class="lede">${escapeHtml(company.summary)}</p>
        <p class="meta-line">${escapeHtml(company.location)} | ${escapeHtml(company.sector)} | ${escapeHtml(company.businessStatus)}</p>
      </header>

      <section class="article-section">
        <h2>Company overview</h2>
        <p>${escapeHtml(company.summary)}</p>
        <p>${escapeHtml(company.webOverview)}</p>
      </section>

      <section class="article-section">
        <h2>Public details</h2>
        <p><strong>Company Name:</strong> ${escapeHtml(company.name)}</p>
        <p><strong>Address:</strong> Krishnapur, Adityapur Industrial Area, Jamshedpur.</p>
        <p><strong>Location and overview:</strong> ${escapeHtml(company.webOverview)}</p>
        <p><strong>Products and services:</strong> ${escapeHtml(company.productsAndServices || "")}</p>
      </section>

      <section class="article-section">
        <h2>Operating hours</h2>
        <div class="hours-list">
          ${company.operatingHours.map((item) => `<p>${escapeHtml(item)}</p>`).join("")}
        </div>
      </section>

      <section class="article-section">
        <h2>Company images</h2>
        <div class="plain-gallery">
          ${normalizedGallery.map((image, index) => `<img src="${image}" alt="${escapeHtml(company.name)} image ${index + 1}">`).join("")}
        </div>
      </section>

      <section class="article-section">
        <div class="video-section-head">
          <h2>Company video</h2>
          <button id="take-test-button" class="plain-link-button" type="button">Take test</button>
        </div>
        <div class="plain-video-list">
          <article class="plain-video-item">
            <h3>${escapeHtml(company.courses[0].title)}</h3>
            <p>${escapeHtml(company.courses[0].question)}</p>
            <a class="video-link-card" href="${company.courses[0].driveLink}" target="_blank" rel="noreferrer">
              <img src="https://img.youtube.com/vi/Um_g8sQ_p3Y/maxresdefault.jpg" alt="Company work video thumbnail">
              <span>Open the company work video on YouTube</span>
            </a>
          </article>
        </div>
          <div id="mcq-test-panel" class="mcq-test-panel hidden">
            <h3>Test</h3>
          <form id="mcq-form" class="mcq-list">
            ${company.courses[0].mcqs.map((item, index) => `
              <article class="mcq-card">
                <strong>Question ${index + 1}</strong>
                <p>${escapeHtml(item.question)}</p>
                <div class="mcq-options">
                  ${item.options.map((option, optionIndex) => `<label><input type="radio" name="q${index}" value="${optionIndex}"> <span>${escapeHtml(option)}</span></label>`).join("")}
                </div>
              </article>
            `).join("")}
            <button class="plain-link-button" type="submit">Submit test</button>
          </form>
          <div id="mcq-result" class="mcq-result hidden"></div>
        </div>
      </section>
    </article>
  `;

  const takeTestButton = document.getElementById("take-test-button");
  const mcqTestPanel = document.getElementById("mcq-test-panel");
  const mcqForm = document.getElementById("mcq-form");
  const mcqResult = document.getElementById("mcq-result");
  const submitButton = mcqForm.querySelector("button[type='submit']");
  let hasSubmitted = false;
  takeTestButton.addEventListener("click", () => {
    mcqTestPanel.classList.toggle("hidden");
  });

  mcqForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (hasSubmitted) {
      return;
    }

    const formData = new FormData(mcqForm);
    let correct = 0;
    const total = company.courses[0].mcqs.length;
    const unanswered = [];
    const correctTopics = [];

    company.courses[0].mcqs.forEach((item, index) => {
      const rawSelected = formData.get(`q${index}`);
      if (rawSelected === null) {
        unanswered.push(index + 1);
        return;
      }
      const selected = Number(rawSelected);
      if (selected === item.answer) {
        correct += 1;
        correctTopics.push(index);
      }
    });

    if (unanswered.length) {
      mcqResult.classList.remove("hidden");
      mcqResult.classList.add("invalid");
      mcqResult.innerHTML = `
        <strong>Invalid Response</strong>
        <span>Select an option for Question ${unanswered.join(", Question ")}.</span>
      `;
      return;
    }

    const percentage = Math.round((correct / total) * 100);
    const title = getAchievementTitle(percentage);
    sessionStorage.setItem(testResultKey, JSON.stringify({
      percentage,
      title,
      companyId: company.id,
      correctTopics
    }));
    mcqForm.querySelectorAll("input[type='radio']").forEach((input) => {
      input.disabled = true;
    });
    hasSubmitted = true;
    submitButton.disabled = true;
    submitButton.textContent = "Submitted";
    mcqResult.classList.remove("hidden");
    mcqResult.classList.remove("invalid");
    mcqResult.innerHTML = `
      <strong>Your score: ${percentage}%</strong>
      <span>You achieved: ${title}</span>
    `;
  });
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

function getAchievementTitle(score) {
  if (score >= 90) return "Platinum";
  if (score >= 70) return "Gold";
  if (score >= 50) return "Silver";
  return "Bronze";
}
