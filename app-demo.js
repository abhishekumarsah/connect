const companiesKey = "bridgepath_live_companies";
const schoolKey = "bridgepath_live_school";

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
  gallery: [
    "https://picsum.photos/seed/nastroj-industrial-1/1200/800",
    "https://picsum.photos/seed/nastroj-industrial-2/1200/800",
    "https://picsum.photos/seed/nastroj-industrial-3/1200/800"
  ],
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
          question: "What type of business is Nastroj India Pvt. Ltd associated with?",
          options: ["Metal Component Dealers", "Hospital Services", "School Supplies", "Textile Retail"],
          answer: 0
        },
        {
          question: "Where is the company located?",
          options: ["Bistupur, Jamshedpur", "Krishnapur, Adityapur Industrial Area, Jamshedpur", "Ranchi Main Road", "Delhi NCR"],
          answer: 1
        },
        {
          question: "What is the main purpose of the company video?",
          options: ["To show company work", "To teach cooking", "To advertise tourism", "To explain a school exam"],
          answer: 0
        },
        {
          question: "The company is described as a one-stop destination for which customers?",
          options: ["Only international clients", "Only school students", "Local and other parts of Jamshedpur", "Only online buyers"],
          answer: 2
        },
        {
          question: "Which industry-related quality is highlighted in the company overview?",
          options: ["Customer satisfaction", "Space research", "Film production", "Banking audit"],
          answer: 0
        },
        {
          question: "What category is the company known for in the provided details?",
          options: ["Metal Component Dealers", "Medical Equipment", "Agriculture Training", "Food Delivery"],
          answer: 0
        },
        {
          question: "What does the company aim to expand in the future?",
          options: ["Its line of products and services", "Its school campus", "Its cinema halls", "Its hospital beds"],
          answer: 0
        },
        {
          question: "Which day is marked closed in the company hours?",
          options: ["Friday", "Saturday", "Sunday", "Monday"],
          answer: 2
        },
        {
          question: "What time does the business operate on weekdays?",
          options: ["9:00 AM - 5:00 PM", "7:00 AM - 2:00 PM", "10:00 AM - 8:00 PM", "24 hours"],
          answer: 0
        },
        {
          question: "What should a student mainly learn from this company profile?",
          options: ["Business location, work type, and operations", "Movie ticket booking", "Railway timetable", "Weather report"],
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
  const companiesCount = document.getElementById("companies-count");
  const studentRank = document.getElementById("student-rank");
  const coursesCompleted = document.getElementById("courses-completed");
  const averageScore = document.getElementById("average-score");
  const completionRate = document.getElementById("completion-rate");
  const completionFill = document.getElementById("completion-fill");
  const completionNote = document.getElementById("completion-note");
  const topCompanyList = document.getElementById("top-company-list");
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

  if (splitTitle) {
    splitTitle.textContent = "Company connected to the verified school";
  }
  if (splitNote) {
    splitNote.remove();
  }
  if (toolbar) {
    toolbar.remove();
  }

  companySearchInput.parentElement.classList.add("hidden");
  companySearchMessage.classList.add("hidden");
  averageScore.textContent = "100%";
  coursesCompleted.textContent = "1";
  studentRank.textContent = "Gold";
  progressLine.setAttribute("points", "10,130 60,124 110,116 160,102 210,94 260,82 310,70 350,62");
  completionRate.textContent = "0%";
  completionFill.style.width = "0%";
  completionNote.textContent = "Search a school to begin module progress tracking.";
  topCompanyList.innerHTML = `
    <div class="top-company-row">
      <strong>No company data yet</strong>
      <span>Search a school to load student company performance.</span>
    </div>
  `;
  topSkillsList.innerHTML = `<span class="skill-pill">No skills yet</span>`;
  bronzeCount.textContent = "0";
  silverCount.textContent = "0";
  goldCount.textContent = "1";
  platinumCount.textContent = "0";
  renderCompanyList([], companiesList);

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

    companiesCount.textContent = "1";
    progressLine.setAttribute("points", "10,128 60,118 110,102 160,88 210,72 260,58 310,44 350,30");
    completionRate.textContent = "100%";
    completionFill.style.width = "100%";
    completionNote.textContent = "1 of 1 current modules completed for the demo company profile.";
    topCompanyList.innerHTML = `
      <div class="top-company-row">
        <strong>Nastroj India Pvt. Ltd</strong>
        <span>Top company for this student with 1 module completed and strong performance.</span>
      </div>
    `;
    topSkillsList.innerHTML = `
      <span class="skill-pill">Manufacturing awareness</span>
      <span class="skill-pill">Industrial operations</span>
      <span class="skill-pill">Workplace discipline</span>
      <span class="skill-pill">Process understanding</span>
    `;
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
    container.innerHTML = `<div class="plain-empty">Search a school to load the demo company profile.</div>`;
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

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}
