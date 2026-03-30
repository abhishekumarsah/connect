const companies = [
  {
    id: "techspark",
    name: "TechSpark Systems",
    shortLabel: "TS",
    sector: "Software and Data Services",
    location: "Kolkata",
    distance: "3.2 km from school",
    companyEmail: "talent@techspark.example",
    hiringFocus: "QA Associate, Data Support Intern",
    responseTime: "Avg. response in 48 hours",
    activeStudents: 128,
    completionRate: 84,
    summary: "Offers structured entry-level technology pathways for students interested in software testing, support operations, and data handling.",
    highlights: ["Verified company", "Entry-level friendly", "Industry mentors"],
    courses: [
      {
        id: "qa-bootcamp",
        title: "QA Testing Foundations",
        duration: "42 mins",
        level: "Foundation",
        driveLink: "https://drive.google.com/file/d/1exampleTechSparkQA/view",
        question: "Which step is most important before reporting a software bug?",
        options: [
          "Ignore the issue if it happens once",
          "Verify the issue and note reproduction steps",
          "Report only the application name",
          "Wait for another student to report it"
        ],
        answer: 1
      },
      {
        id: "data-ops",
        title: "Introduction to Data Operations",
        duration: "35 mins",
        level: "Foundation",
        driveLink: "https://drive.google.com/file/d/1exampleTechSparkData/view",
        question: "Why is accurate data entry important in business operations?",
        options: [
          "It reduces the need for internet access",
          "It helps companies make reliable decisions",
          "It removes the need for verification",
          "It guarantees platinum ranking immediately"
        ],
        answer: 1
      }
    ]
  },
  {
    id: "greenforge",
    name: "GreenForge Manufacturing",
    shortLabel: "GF",
    sector: "Manufacturing and Production",
    location: "Kolkata",
    distance: "5.1 km from school",
    companyEmail: "careers@greenforge.example",
    hiringFocus: "Production Trainee, Safety Operations Assistant",
    responseTime: "Avg. response in 72 hours",
    activeStudents: 94,
    completionRate: 79,
    summary: "Introduces students to production safety, process discipline, and sustainable factory operations with practical onboarding tracks.",
    highlights: ["Safety-first learning", "Factory exposure", "Structured assessments"],
    courses: [
      {
        id: "shop-floor-safety",
        title: "Shop Floor Safety Basics",
        duration: "28 mins",
        level: "Core",
        driveLink: "https://drive.google.com/file/d/1exampleGreenSafety/view",
        question: "What should a student do first before entering a factory training zone?",
        options: [
          "Take a photo for attendance",
          "Check required safety instructions and gear",
          "Run to the nearest machine",
          "Skip the orientation video"
        ],
        answer: 1
      }
    ]
  },
  {
    id: "medilink",
    name: "MediLink Services",
    shortLabel: "ML",
    sector: "Healthcare Support",
    location: "Delhi",
    distance: "4.4 km from school",
    companyEmail: "learning@medilink.example",
    hiringFocus: "Records Assistant, Front Desk Support",
    responseTime: "Avg. response in 36 hours",
    activeStudents: 102,
    completionRate: 88,
    summary: "Focuses on service discipline, records handling, and patient-facing support roles for school-to-career readiness.",
    highlights: ["Healthcare workflows", "Confidentiality training", "Service readiness"],
    courses: [
      {
        id: "records-care",
        title: "Healthcare Records Care",
        duration: "31 mins",
        level: "Foundation",
        driveLink: "https://drive.google.com/file/d/1exampleMediRecords/view",
        question: "What is essential when handling healthcare records?",
        options: [
          "Sharing them freely",
          "Protecting accuracy and confidentiality",
          "Deleting old records immediately",
          "Skipping identity checks"
        ],
        answer: 1
      }
    ]
  },
  {
    id: "urbanaxis",
    name: "UrbanAxis Retail",
    shortLabel: "UA",
    sector: "Retail and Customer Experience",
    location: "Mumbai",
    distance: "2.6 km from school",
    companyEmail: "academy@urbanaxis.example",
    hiringFocus: "Store Operations Intern, Customer Experience Associate",
    responseTime: "Avg. response in 24 hours",
    activeStudents: 141,
    completionRate: 82,
    summary: "Supports early career learning in merchandising, customer support, and store operations with high-volume learning tracks.",
    highlights: ["Retail-ready skills", "Fast feedback", "Customer-first modules"],
    courses: [
      {
        id: "retail-service",
        title: "Retail Service Essentials",
        duration: "25 mins",
        level: "Core",
        driveLink: "https://drive.google.com/file/d/1exampleUrbanRetail/view",
        question: "What improves customer trust in a retail environment?",
        options: [
          "Giving unclear information",
          "Polite communication and product knowledge",
          "Avoiding customers",
          "Ignoring complaints"
        ],
        answer: 1
      }
    ]
  },
  {
    id: "cloudharbor",
    name: "CloudHarbor Solutions",
    shortLabel: "CH",
    sector: "Cloud Support and IT Services",
    location: "Bengaluru",
    distance: "3.8 km from school",
    companyEmail: "students@cloudharbor.example",
    hiringFocus: "IT Support Trainee, Service Desk Analyst",
    responseTime: "Avg. response in 30 hours",
    activeStudents: 117,
    completionRate: 86,
    summary: "Provides guided pathways into support operations, ticketing systems, and cloud service basics for technical career entry.",
    highlights: ["Cloud basics", "Support systems", "Digital operations"],
    courses: [
      {
        id: "it-support",
        title: "IT Support Ticket Handling",
        duration: "38 mins",
        level: "Foundation",
        driveLink: "https://drive.google.com/file/d/1exampleCloudTicket/view",
        question: "What is the best first step when a support ticket is raised?",
        options: [
          "Close it immediately",
          "Read the issue carefully and classify it",
          "Delete duplicate details",
          "Forward it without review"
        ],
        answer: 1
      }
    ]
  },
  {
    id: "steelgrid",
    name: "SteelGrid Industrial Learning",
    shortLabel: "SG",
    sector: "Industrial Operations and Maintenance",
    location: "Jamshedpur",
    distance: "2.9 km from school",
    companyEmail: "academy@steelgrid.example",
    hiringFocus: "Maintenance Trainee, Plant Operations Assistant",
    responseTime: "Avg. response in 48 hours",
    activeStudents: 153,
    completionRate: 90,
    summary: "Delivers polished industrial readiness programs for students interested in maintenance, operations discipline, and plant floor practices.",
    highlights: ["Industrial readiness", "Strong completion rates", "Applied learning"],
    courses: [
      {
        id: "maintenance-basics",
        title: "Plant Maintenance Basics",
        duration: "33 mins",
        level: "Core",
        driveLink: "https://drive.google.com/file/d/1exampleSteelMaintenance/view",
        question: "What should a trainee do before inspecting industrial equipment?",
        options: [
          "Begin touching controls immediately",
          "Review safety procedures and assigned checklist",
          "Skip the supervisor briefing",
          "Only ask after the inspection is complete"
        ],
        answer: 1
      }
    ]
  },
  {
    id: "careerforge",
    name: "CareerForge Mobility",
    shortLabel: "CF",
    sector: "Automotive Support and Logistics",
    location: "Jamshedpur",
    distance: "6.3 km from school",
    companyEmail: "studentprograms@careerforge.example",
    hiringFocus: "Logistics Support Intern, Workshop Coordinator",
    responseTime: "Avg. response in 60 hours",
    activeStudents: 87,
    completionRate: 77,
    summary: "Provides school-linked pre-employment exposure to workshop coordination, inventory discipline, and logistics support functions.",
    highlights: ["Automotive ecosystem", "Operations exposure", "Career pathways"],
    courses: [
      {
        id: "logistics-readiness",
        title: "Logistics Readiness for Students",
        duration: "29 mins",
        level: "Foundation",
        driveLink: "https://drive.google.com/file/d/1exampleCareerForgeLogistics/view",
        question: "Which habit is most valuable in logistics support work?",
        options: [
          "Ignoring inventory mismatches",
          "Maintaining organized records and timely updates",
          "Delaying communication until the end of the day",
          "Avoiding checklists"
        ],
        answer: 1
      }
    ]
  }
];

const state = {
  student: null,
  filteredCompanies: [],
  selectedCompany: null,
  selectedCourse: null,
  completedCourses: [],
  scores: []
};

const form = document.getElementById("student-form");
const studentSummary = document.getElementById("student-summary");
const companiesList = document.getElementById("companies-list");
const schoolNameInput = document.getElementById("school-name");
const schoolLocationInput = document.getElementById("school-location");
const schoolValidationMessage = document.getElementById("school-validation-message");
const submitButton = document.getElementById("submit-button");
const companyName = document.getElementById("company-name");
const companyDetail = document.getElementById("company-detail");
const courseTitle = document.getElementById("course-title");
const courseArea = document.getElementById("course-area");
const averageScore = document.getElementById("average-score");
const coursesCompleted = document.getElementById("courses-completed");
const studentRank = document.getElementById("student-rank");
const companiesCount = document.getElementById("companies-count");
const scoreRing = document.querySelector(".score-ring");

if (document.querySelector(".section-heading.split-heading h2")) {
  document.querySelector(".section-heading.split-heading h2").textContent = "Professional company profiles matched to the student's school location";
}

if (document.querySelector(".section-heading.split-heading .section-note")) {
  document.querySelector(".section-heading.split-heading .section-note").textContent = "Each profile opens into a dedicated company page with overview, image gallery, and uploaded learning videos.";
}

const toolbarCards = document.querySelectorAll(".companies-toolbar .toolbar-card");
if (toolbarCards[0]) {
  toolbarCards[0].innerHTML = `<span>Validation layer</span><strong>Search-based school name check before company access</strong>`;
}
if (toolbarCards[1]) {
  toolbarCards[1].innerHTML = `<span>Company detail</span><strong>Dedicated profile page with web overview and gallery</strong>`;
}
if (toolbarCards[2]) {
  toolbarCards[2].innerHTML = `<span>Learning flow</span><strong>Scroll through uploaded videos and course assessments</strong>`;
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const schoolResult = await validateSchoolName();
  if (!schoolResult.valid) {
    renderCompanies();
    return;
  }

  const formData = new FormData(form);
  state.student = {
    name: formData.get("studentName").trim(),
    age: formData.get("studentAge").trim(),
    schoolName: formData.get("schoolName").trim(),
    schoolLocation: formData.get("schoolLocation"),
    verificationDocument: formData.get("verificationDocument").trim()
  };

  state.filteredCompanies = companies.filter((company) => company.location === state.student.schoolLocation);
  state.selectedCompany = state.filteredCompanies[0] || null;
  state.selectedCourse = null;

  renderStudentSummary();
  renderCompanies();
  renderCompanyDetails();
  renderCourseArea();
  renderProgress();

  document.getElementById("company-panel").scrollIntoView({ behavior: "smooth", block: "start" });
});

schoolNameInput.addEventListener("blur", () => {
  validateSchoolName();
});

schoolLocationInput.addEventListener("change", () => {
  if (schoolNameInput.value.trim()) {
    validateSchoolName();
  }
});

function renderStudentSummary() {
  const { name, age, schoolName, schoolLocation, verificationDocument } = state.student;
  studentSummary.classList.remove("hidden");
  studentSummary.innerHTML = `
    <strong>${escapeHtml(name)}</strong> is now logged in under <strong>${escapeHtml(schoolName)}</strong>.
    Age: <strong>${escapeHtml(age)}</strong> |
    Location match: <strong>${escapeHtml(schoolLocation)}</strong> |
    Verification document: <strong>${escapeHtml(verificationDocument)}</strong>.
    Nearby registered companies are now available below.
  `;
}

function renderCompanies() {
  if (!state.student) {
    companiesList.innerHTML = `<div class="empty-state">Complete student login to load nearby companies based on school location.</div>`;
    companiesCount.textContent = "0";
    return;
  }

  companiesCount.textContent = String(state.filteredCompanies.length);

  if (!state.filteredCompanies.length) {
    companiesList.innerHTML = `<div class="empty-state">No registered companies were found near this school location yet. Add more companies to the database for this area.</div>`;
    return;
  }

  companiesList.innerHTML = state.filteredCompanies.map((company) => `
    <article class="company-card">
      <div class="company-card-top">
        <div class="company-avatar">${escapeHtml(company.shortLabel)}</div>
        <div>
          <h3>${escapeHtml(company.name)}</h3>
          <p class="company-subtitle">${escapeHtml(company.sector)}</p>
        </div>
      </div>
      <div class="badge-row">
        <span class="badge">${escapeHtml(company.location)}</span>
        <span class="badge">${escapeHtml(company.distance)}</span>
        <span class="badge">${company.courses.length} learning track${company.courses.length > 1 ? "s" : ""}</span>
      </div>
      <p>${escapeHtml(company.summary)}</p>
      <div class="company-stats-grid">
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
      <div class="highlight-list">
        ${company.highlights.map((item) => `<span>${escapeHtml(item)}</span>`).join("")}
      </div>
      <button type="button" data-company-id="${company.id}">Open Company Profile</button>
    </article>
  `).join("");

  companiesList.querySelectorAll("button").forEach((button) => {
    button.addEventListener("click", () => {
      window.location.href = `company.html?id=${encodeURIComponent(button.dataset.companyId)}`;
    });
  });
}

function renderCompanyDetails() {
  if (!state.selectedCompany) {
    companyName.textContent = "Choose a company to view its profile";
    companyDetail.className = "company-detail empty-state";
    companyDetail.textContent = "Select a nearby company after student login to view company credentials, training tracks, learning metrics, and completed-course status.";
    return;
  }

  companyName.textContent = state.selectedCompany.name;
  const completedForCompany = state.completedCourses.filter((course) =>
    state.selectedCompany.courses.some((item) => item.id === course.courseId)
  ).length;

  companyDetail.className = "company-detail";
  companyDetail.innerHTML = `
    <div class="company-profile-hero">
      <div class="company-avatar large">${escapeHtml(state.selectedCompany.shortLabel)}</div>
      <div class="company-profile-copy">
        <div class="badge-row">
          <span class="badge">${escapeHtml(state.selectedCompany.location)}</span>
          <span class="badge">${escapeHtml(state.selectedCompany.distance)}</span>
          <span class="badge">${completedForCompany}/${state.selectedCompany.courses.length} completed</span>
        </div>
        <p>${escapeHtml(state.selectedCompany.summary)}</p>
      </div>
    </div>
    <div class="company-stats-grid detail">
      <div class="mini-stat">
        <span>Sector</span>
        <strong>${escapeHtml(state.selectedCompany.sector)}</strong>
      </div>
      <div class="mini-stat">
        <span>Company email</span>
        <strong>${escapeHtml(state.selectedCompany.companyEmail)}</strong>
      </div>
      <div class="mini-stat">
        <span>Hiring focus</span>
        <strong>${escapeHtml(state.selectedCompany.hiringFocus)}</strong>
      </div>
      <div class="mini-stat">
        <span>Student rank</span>
        <strong>${getRankLabel(getAverageScore())}</strong>
      </div>
      <div class="mini-stat">
        <span>Active learners</span>
        <strong>${state.selectedCompany.activeStudents}</strong>
      </div>
      <div class="mini-stat">
        <span>Completion rate</span>
        <strong>${state.selectedCompany.completionRate}%</strong>
      </div>
    </div>
    <div class="highlight-list">
      ${state.selectedCompany.highlights.map((item) => `<span>${escapeHtml(item)}</span>`).join("")}
    </div>
    <div class="detail-section">
      <h3>Available learning tracks</h3>
      <ul class="course-list refined">
        ${state.selectedCompany.courses.map((course) => {
          const done = state.completedCourses.some((entry) => entry.courseId === course.id);
          return `
            <li>
              <div>
                <strong>${escapeHtml(course.title)}</strong>
                <span>${escapeHtml(course.duration)} • ${escapeHtml(course.level)}</span>
              </div>
              <em>${done ? "Completed" : "Pending"}</em>
            </li>
          `;
        }).join("")}
      </ul>
    </div>
    <div class="hero-actions compact">
      ${state.selectedCompany.courses.map((course) => `
        <button type="button" class="secondary-button open-course" data-course-id="${course.id}">${escapeHtml(course.title)}</button>
      `).join("")}
    </div>
  `;

  companyDetail.querySelectorAll(".open-course").forEach((button) => {
    button.addEventListener("click", () => {
      state.selectedCourse = state.selectedCompany.courses.find((course) => course.id === button.dataset.courseId) || null;
      renderCourseArea();
    });
  });
}

function renderCourseArea() {
  if (!state.selectedCourse || !state.selectedCompany) {
    courseTitle.textContent = "Open a course to begin";
    courseArea.className = "course-area empty-state";
    courseArea.textContent = "The selected company's required video course and test will appear here.";
    return;
  }

  courseTitle.textContent = state.selectedCourse.title;
  courseArea.className = "course-area";
  courseArea.innerHTML = `
    <div class="course-stack">
      <article class="course-card">
        <div class="badge-row">
          <span class="badge">${escapeHtml(state.selectedCompany.name)}</span>
          <span class="badge">${escapeHtml(state.selectedCourse.duration)}</span>
        </div>
        <h3>${escapeHtml(state.selectedCourse.title)}</h3>
        <div class="course-meta">
          <span><strong>Video Host:</strong> Google Drive</span>
          <span><strong>Course Requirement:</strong> Watch the video and complete the test</span>
        </div>
        <p>Open the uploaded training video from Google Drive and then answer the assessment below.</p>
        <a class="course-link" href="${state.selectedCourse.driveLink}" target="_blank" rel="noreferrer">Open Google Drive Video</a>
      </article>

      <form id="test-form" class="question-card">
        <h4>Assessment</h4>
        <p>${escapeHtml(state.selectedCourse.question)}</p>
        <div class="options-group">
          ${state.selectedCourse.options.map((option, index) => `
            <label class="option-row">
              <input type="radio" name="answer" value="${index}" required>
              <span>${escapeHtml(option)}</span>
            </label>
          `).join("")}
        </div>
        <button class="test-button" type="submit">Submit Test</button>
      </form>
      <div id="test-result"></div>
    </div>
  `;

  document.getElementById("test-form").addEventListener("submit", handleTestSubmit);
}

function handleTestSubmit(event) {
  event.preventDefault();

  const selectedValue = Number(new FormData(event.currentTarget).get("answer"));
  const isCorrect = selectedValue === state.selectedCourse.answer;
  const score = isCorrect ? 100 : 40;

  const existingCompletion = state.completedCourses.find((entry) => entry.courseId === state.selectedCourse.id);
  if (!existingCompletion) {
    state.completedCourses.push({
      companyId: state.selectedCompany.id,
      courseId: state.selectedCourse.id,
      title: state.selectedCourse.title
    });
  }

  const existingScoreIndex = state.scores.findIndex((entry) => entry.courseId === state.selectedCourse.id);
  if (existingScoreIndex >= 0) {
    state.scores[existingScoreIndex].score = score;
  } else {
    state.scores.push({
      courseId: state.selectedCourse.id,
      score
    });
  }

  document.getElementById("test-result").innerHTML = `
    <div class="test-result">
      <h4>${isCorrect ? "Course completed successfully" : "Course completed, but score can improve"}</h4>
      <p>
        Score: <strong>${score}%</strong>. Rank after this course:
        <strong>${getRankLabel(getAverageScore())}</strong>.
      </p>
      <p>
        ${isCorrect
          ? "The student has passed this test with a strong result."
          : "The student finished the course, but may need revision to move to a higher rank."}
      </p>
    </div>
  `;

  renderProgress();
  renderCompanyDetails();
}

function renderProgress() {
  const average = getAverageScore();
  averageScore.textContent = `${average}%`;
  coursesCompleted.textContent = String(state.completedCourses.length);
  studentRank.textContent = getRankLabel(average);
  scoreRing.style.background = `
    radial-gradient(circle, #fffaf4 0 54%, transparent 55% 100%),
    conic-gradient(var(--teal) 0deg, var(--teal) ${average * 3.6}deg, rgba(29, 124, 116, 0.12) ${average * 3.6}deg)
  `;
}

function getAverageScore() {
  if (!state.scores.length) {
    return 0;
  }

  const total = state.scores.reduce((sum, entry) => sum + entry.score, 0);
  return Math.round(total / state.scores.length);
}

function getRankLabel(score) {
  if (score >= 85) {
    return "Platinum";
  }
  if (score >= 70) {
    return "Gold";
  }
  if (score >= 50) {
    return "Silver";
  }
  return "Bronze";
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

renderCompanies();
renderProgress();

async function validateSchoolName() {
  const schoolName = schoolNameInput.value.trim();
  const location = schoolLocationInput.value.trim();

  if (!schoolName) {
    setSchoolValidationState("", "School search validation will run before access is granted.");
    return { valid: false };
  }

  submitButton.disabled = true;
  setSchoolValidationState("", "Checking whether this school appears in public search results...");

  try {
    const query = encodeURIComponent(`${schoolName} ${location} school`);
    const response = await fetch(`https://en.wikipedia.org/w/api.php?action=query&list=search&format=json&origin=*&srsearch=${query}`);
    const payload = await response.json();
    const results = payload?.query?.search || [];

    const valid = results.length > 0;
    if (valid) {
      setSchoolValidationState("valid", "School name found in public search results. Company access is enabled.");
      return { valid: true };
    }

    setSchoolValidationState("error", "School name could not be found in public search results. Please check spelling or enter a valid school.");
    return { valid: false };
  } catch (error) {
    setSchoolValidationState("error", "School validation service is unavailable right now. Please try again in a moment.");
    return { valid: false };
  } finally {
    submitButton.disabled = false;
  }
}

function setSchoolValidationState(stateClass, message) {
  schoolNameInput.classList.remove("valid-school", "invalid-school");
  schoolValidationMessage.classList.remove("success", "error");

  if (stateClass === "valid") {
    schoolNameInput.classList.add("valid-school");
    schoolValidationMessage.classList.add("success");
  }

  if (stateClass === "error") {
    schoolNameInput.classList.add("invalid-school");
    schoolValidationMessage.classList.add("error");
  }

  schoolValidationMessage.textContent = message;
}
