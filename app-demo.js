const companiesKey = "bridgepath_live_companies";
const schoolKey = "bridgepath_live_school";
const testResultKey = "bridgepath_demo_test_result";
const companyGalleryAssets = [
  "assets/nastroj-1.jpeg",
  "assets/nastroj-2.jpeg",
  "assets/nastroj-3.jpeg"
];

function buildAssetUrl(path) {
  return new URL(path, window.location.href).href;
}

const demoCompany = {
  id: "nastroj-india-pvt-ltd",
  name: "Nastroj India Pvt. Ltd",
  location: "Krishnapur, Adityapur Industrial Area, Jamshedpur",
  distance: "Located in Krishnapur, Adityapur Industrial Area, Jamshedpur",
  sector: "Metal Component Dealers",
  companyEmail: "Company information available on request",
  hiringFocus: "Metal component dealing and related business operations",
  responseTime: "Demo company profile",
  activeStudents: "1",
  completionRate: "100",
  summary: "Nastroj India in Jamshedpur is one of the leading businesses in the Metal Component Dealers category.",
  webOverview: "Nastroj India in Krishnapur, Jamshedpur is a top player in the category Metal Component Dealers in Jamshedpur. This well-known establishment acts as a one-stop destination servicing customers both local and from other parts of Jamshedpur. Over the course of its journey, this business has established a firm foothold in its industry and continues to grow.",
  businessStatus: "Functional and established business presence in Krishnapur",
  productsAndServices: "Nastroj India in Krishnapur has a wide range of products and or services to cater to the varied requirements of customers. The staff at this establishment are courteous and prompt at providing assistance.",
  operatingHours: [
    "Monday: 9:00 AM - 5:00 PM",
    "Tuesday: 9:00 AM - 5:00 PM",
    "Wednesday: 9:00 AM - 5:00 PM",
    "Thursday: 9:00 AM - 5:00 PM",
    "Friday: 9:00 AM - 5:00 PM",
    "Saturday: 9:00 AM - 5:00 PM",
    "Sunday: Closed"
  ],
  gallery: companyGalleryAssets.map(buildAssetUrl),
  courses: [
    {
      id: "nastroj-youtube-video",
      title: "Company work video",
      duration: "YouTube work video",
      level: "General",
      driveLink: "https://www.youtube.com/watch?v=Um_g8sQ_p3Y",
      embedUrl: "https://www.youtube-nocookie.com/embed/Um_g8sQ_p3Y?rel=0",
      question: "Understand the company work process and business context of Nastroj India Pvt. Ltd.",
      mcqs: [
        {
          question: "Why is a laser cutter used in the factory when a drill can also be / is being used? -> जब ड्रिल मशीन का भी इस्तेमाल हो सकता है, तो फैक्ट्री में लेज़र कटर का उपयोग क्यों किया जाता है?",
          options: [
            "To Enhance Precision in Cutting (कटाई की सटीकता बढ़ाने के लिए)",
            "To Slow Workflow (काम की गति को धीमा करने के लिए)",
            "To Waste Electricity (बिजली बर्बाद करने के लिए)"
          ],
          answer: 0
        },
        {
          question: "Why are proper ventilation and good lighting important in a factory? -> फैक्ट्री में अच्छी हवा के आवागमन (वेंटिलेशन) और अच्छी रोशनी क्यों ज़रूरी होती है?",
          options: [
            "Just for decoration (सिर्फ सजावट के लिए)",
            "To increases visibility and enhance productivity (दिखाई बेहतर करने और काम के उत्पादन/कार्य क्षमता को बढ़ाने के लिए)",
            "To look Good (सुंदर दिखने के लिए)"
          ],
          answer: 1
        },
        {
          question: "What is the general workflow followed in this factory? -> इस फैक्ट्री में काम की सामान्य प्रक्रिया क्या है?",
          options: [
            "Raw Materials -> Processing -> Finished Goods (कच्चा माल -> निर्माण प्रक्रिया -> तैयार माल)",
            "Finished Goods -> Raw Materials -> Processing (तैयार माल -> कच्चा माल -> निर्माण प्रक्रिया)",
            "Processing -> Finished Goods -> Raw Materials (निर्माण प्रक्रिया -> तैयार माल -> कच्चा माल)"
          ],
          answer: 0
        },
        {
          question: "What is the purpose of these finished metal components produced in this factory? -> इस फैक्ट्री में बने इन तैयार धातु (मेटल) के हिस्सों का उपयोग किस उद्देश्य के लिए किया जाता है?",
          options: [
            "To make automobile engine (ऑटोमोबाइल इंजन बनाने के लिए)",
            "Only for home decoration (सिर्फ घर की सजावट के लिए)",
            "To discard as factory waste (फैक्ट्री के कचरे के रूप में फेंकने के लिए)"
          ],
          answer: 0
        }
      ]
    }
  ]
};

document.addEventListener("DOMContentLoaded", () => {
  document.body.classList.add("simple-editorial");

  const form = document.getElementById("student-form");
  const schoolNameInput = document.getElementById("school-name");
  const schoolLocationInput = document.getElementById("school-location");
  const schoolValidationMessage = document.getElementById("school-validation-message");
  const submitButton = document.getElementById("submit-button");
  const studentSummary = document.getElementById("student-summary");
  const companiesList = document.getElementById("companies-list");
  const averageScore = document.getElementById("average-score");
  const topSkillsList = document.getElementById("top-skills-list");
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
  const progressLine = document.getElementById("progress-line");
  const splitTitle = document.querySelector(".section-heading.split-heading h2");
  const splitNote = document.querySelector(".section-heading.split-heading .section-note");
  const toolbar = document.querySelector(".companies-toolbar");
  const dashboardElements = {
    averageScore,
    topSkillsList,
    bronzeCount,
    silverCount,
    goldCount,
    platinumCount
  };

  if (splitTitle) {
    splitTitle.textContent = "Company connected to or near the verified school";
  }
  if (splitNote) {
    splitNote.remove();
  }
  if (toolbar) {
    toolbar.remove();
  }

  companySearchInput.parentElement.classList.add("hidden");
  companySearchMessage.classList.add("hidden");
  progressLine.setAttribute("points", "10,130 60,124 110,116 160,102 210,94 260,82 310,70 350,62");
  applyDashboardResult(loadStoredTestResult(), dashboardElements);
  renderCompanyList([], companiesList);

  window.addEventListener("pageshow", () => {
    applyDashboardResult(loadStoredTestResult(), dashboardElements);
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    submitButton.disabled = true;

    const schoolName = schoolNameInput.value.trim();
    const schoolLocation = schoolLocationInput.value.trim();
    if (!schoolName || !schoolLocation) {
      schoolValidationMessage.classList.remove("success");
      schoolValidationMessage.classList.add("error");
      schoolValidationMessage.textContent = "Enter school name and school location.";
      submitButton.disabled = false;
      return;
    }

    schoolValidationMessage.classList.remove("error");
    schoolValidationMessage.classList.add("success");
    schoolValidationMessage.textContent = "School entry accepted.";
    manualSchoolPanel.classList.add("hidden");

    const companyList = [demoCompany];
    sessionStorage.removeItem(testResultKey);
    sessionStorage.setItem(companiesKey, JSON.stringify(companyList));
    sessionStorage.setItem(schoolKey, JSON.stringify({
      studentName: document.getElementById("student-name").value.trim(),
      age: document.getElementById("student-age").value.trim(),
      schoolName,
      schoolLocation,
      verificationDocument: document.getElementById("verification-document").value.trim()
    }));

    studentSummary.classList.remove("hidden");
    studentSummary.innerHTML = `
      <strong>${escapeHtml(document.getElementById("student-name").value.trim())}</strong> searched with
      <strong>${escapeHtml(schoolName)}</strong> in <strong>${escapeHtml(schoolLocation)}</strong>.
    `;

    progressLine.setAttribute("points", "10,128 60,118 110,102 160,88 210,72 260,58 310,44 350,30");
    applyDashboardResult(null, dashboardElements);
    renderCompanyList(companyList, companiesList);
    submitButton.disabled = false;
    document.getElementById("company-panel").scrollIntoView({ behavior: "smooth", block: "start" });
  });

  manualSchoolButton.addEventListener("click", () => {
    const schoolName = manualSchoolName.value.trim();
    const schoolLocation = manualSchoolLocation.value.trim();
    if (!schoolName || !schoolLocation) {
      schoolValidationMessage.classList.remove("success");
      schoolValidationMessage.classList.add("error");
      schoolValidationMessage.textContent = "Enter both manual school name and manual school location.";
      return;
    }
    schoolNameInput.value = schoolName;
    schoolLocationInput.value = schoolLocation;
    manualSchoolPanel.classList.add("hidden");
    schoolValidationMessage.classList.remove("error");
    schoolValidationMessage.classList.add("success");
    schoolValidationMessage.textContent = "Manual school entry accepted.";
  });
});

function renderCompanyList(companies, container) {
  if (!companies.length) {
    container.innerHTML = "";
    return;
  }

  container.innerHTML = companies.map((company) => `
    <article class="plain-company-row">
      <div>
        <h3>${escapeHtml(company.name)}</h3>
        <p>${escapeHtml(company.sector)}</p>
        <small>${escapeHtml(company.location)} | ${escapeHtml(company.distance)}</small>
      </div>
      <a class="plain-link" href="company.html?id=${encodeURIComponent(company.id)}">Read company profile</a>
    </article>
  `).join("");
}

function loadStoredTestResult() {
  const result = safelyParse(sessionStorage.getItem(testResultKey));
  if (!result || typeof result !== "object") {
    return null;
  }
  return result;
}

function applyDashboardResult(result, elements) {
  const {
    averageScore,
    topSkillsList,
    bronzeCount,
    silverCount,
    goldCount,
    platinumCount
  } = elements;

  const score = Number(result?.percentage ?? 0);
  const hasValidScore = Number.isFinite(score) && score > 0;

  averageScore.textContent = hasValidScore ? `${score}%` : "0%";
  bronzeCount.textContent = hasValidScore && result?.title === "Bronze" ? "1" : "0";
  silverCount.textContent = hasValidScore && result?.title === "Silver" ? "1" : "0";
  goldCount.textContent = hasValidScore && result?.title === "Gold" ? "1" : "0";
  platinumCount.textContent = hasValidScore && result?.title === "Platinum" ? "1" : "0";

  if (!hasValidScore) {
    topSkillsList.innerHTML = `<span class="skill-pill">No skills yet</span>`;
    return;
  }

  topSkillsList.innerHTML = getSkillsForResult(result)
    .map((skill) => `<span class="skill-pill">${escapeHtml(skill)}</span>`)
    .join("");
}

function getSkillsForResult(result) {
  const topicSkills = {
    0: "Laser cutting use",
    1: "Ventilation and lighting",
    2: "Factory workflow"
  };

  const rankSkills = {
    Bronze: ["Basic company understanding"],
    Silver: ["Good factory understanding"],
    Gold: ["Strong company work understanding"],
    Platinum: ["Excellent industrial understanding"]
  };

  const derivedSkills = (result.correctTopics || [])
    .map((topic) => topicSkills[topic])
    .filter(Boolean);

  const finalSkills = [...new Set([...(rankSkills[result.title] || []), ...derivedSkills])];
  return finalSkills.length ? finalSkills : ["No skills yet"];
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
