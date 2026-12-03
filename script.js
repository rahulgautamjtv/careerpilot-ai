
const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];

/* =========================================
   CAREER DATABASE
========================================= */

const CAREERS = {
  "Data Analyst": {
    skills: ["Python", "SQL", "Excel", "Statistics", "Power BI", "Data Visualization"],
    courses: ["Python for Data Analysis", "SQL Fundamentals", "Excel & Power BI Essentials"],
    roadmap: ["Learn Python basics", "Practice SQL queries", "Study statistics and Excel", "Build a Power BI dashboard", "Complete 2 data analysis projects"]
  },

  "AI / ML Engineer": {
    skills: ["Python", "Machine Learning", "Statistics", "NumPy", "Pandas", "TensorFlow"],
    courses: ["Python for Machine Learning", "Statistics for Data Science", "Introduction to TensorFlow"],
    roadmap: ["Strengthen Python", "Learn NumPy and Pandas", "Study statistics", "Learn machine learning algorithms", "Build and deploy an ML project"]
  },

  "Frontend Developer": {
    skills: ["HTML", "CSS", "JavaScript", "React", "Git", "Responsive Design"],
    courses: ["Modern HTML & CSS", "JavaScript Fundamentals", "React for Beginners"],
    roadmap: ["Master HTML structure", "Build responsive layouts with CSS", "Practice JavaScript", "Learn React", "Deploy a portfolio website"]
  },

  "Backend Developer": {
    skills: ["Java", "Python", "REST API", "SQL", "Git", "Data Structures"],
    courses: ["Java Programming", "REST API Development", "Database Design with SQL"],
    roadmap: ["Learn Java or Python deeply", "Practice data structures", "Learn SQL and database design", "Build REST APIs", "Create a backend project"]
  },

  "Cloud Engineer": {
    skills: ["AWS", "Linux", "Docker", "Networking", "Git", "CI/CD"],
    courses: ["Linux Command Line", "AWS Cloud Practitioner", "Docker & CI/CD Essentials"],
    roadmap: ["Learn Linux fundamentals", "Understand networking", "Learn Git", "Explore AWS core services", "Containerize and deploy an application"]
  },

  "Cybersecurity Analyst": {
    skills: ["Linux", "Networking", "Security Tools", "Python", "SIEM", "Cybersecurity"],
    courses: ["Networking Fundamentals", "Linux for Security", "Cybersecurity Foundations"],
    roadmap: ["Learn networking basics", "Practice Linux commands", "Study security fundamentals", "Explore ethical lab tools", "Complete a security analysis project"]
  },

  "Full-Stack Developer": {
    skills: ["HTML", "CSS", "JavaScript", "React", "Node.js", "SQL", "Git"],
    courses: ["Frontend Web Development", "Node.js & Express", "Full-Stack Project Workshop"],
    roadmap: ["Learn HTML and CSS", "Build JavaScript projects", "Learn React", "Learn Node.js and APIs", "Connect a database and deploy a full-stack app"]
  },

  "Software Engineer": {
    skills: ["Java", "Python", "Data Structures", "Algorithms", "Git", "SQL"],
    courses: ["Programming with Java", "Data Structures & Algorithms", "Git and GitHub"],
    roadmap: ["Choose a core programming language", "Practice DSA regularly", "Learn OOP concepts", "Use Git and SQL", "Build and document software projects"]
  },

  "DevOps Engineer": {
    skills: ["Linux", "Docker", "Kubernetes", "Git", "CI/CD", "AWS"],
    courses: ["Linux Essentials", "Docker and Kubernetes", "CI/CD Pipelines"],
    roadmap: ["Learn Linux and shell basics", "Master Git", "Learn Docker", "Understand CI/CD", "Explore Kubernetes and cloud deployment"]
  },

  "Data Scientist": {
    skills: ["Python", "SQL", "Statistics", "Machine Learning", "Pandas", "Data Visualization"],
    courses: ["Python Data Science", "Statistics and Probability", "Machine Learning Foundations"],
    roadmap: ["Learn Python and SQL", "Study statistics", "Practice data cleaning", "Learn machine learning", "Build an end-to-end data science project"]
  }
};

/* =========================================
   SKILL ALIASES
========================================= */

const ALIASES = {
  "JavaScript": ["javascript", "js"],
  "Node.js": ["node.js", "nodejs"],
  "Machine Learning": ["machine learning", "ml"],
  "Data Structures": ["data structures", "dsa"],
  "REST API": ["rest api", "restful api", "api development"],
  "Power BI": ["power bi", "powerbi"],
  "Data Visualization": ["data visualization", "data visualisation"],
  "Security Tools": ["security tools", "wireshark", "nmap"],
  "CI/CD": ["ci/cd", "continuous integration", "continuous deployment"],
  "Responsive Design": ["responsive design", "mobile-first"],
  "AWS": ["aws", "amazon web services"],
  "SQL": ["sql", "mysql", "postgresql"],
  "HTML": ["html", "html5"],
  "CSS": ["css", "css3"],
  "Git": ["git", "github"],
  "Python": ["python"],
  "Java": ["java"],
  "React": ["react", "react.js"],
  "Docker": ["docker"],
  "Kubernetes": ["kubernetes", "k8s"],
  "Linux": ["linux"],
  "Statistics": ["statistics", "probability"],
  "Excel": ["excel", "spreadsheet"],
  "NumPy": ["numpy"],
  "Pandas": ["pandas"],
  "TensorFlow": ["tensorflow"],
  "Networking": ["networking", "tcp/ip", "network security"],
  "Cybersecurity": ["cybersecurity", "cyber security", "information security"],
  "Algorithms": ["algorithms", "algorithm"],
  "SIEM": ["siem"]
};

/* =========================================
   GENERAL FUNCTIONS
========================================= */

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[char]);
}

function normalize(text) {
  return " " + String(text).toLowerCase()
    .replace(/[^a-z0-9+#./ ]/g, " ") + " ";
}

function detectSkills(text) {
  const source = normalize(text);
  const found = [];

  for (const [skill, aliases] of Object.entries(ALIASES)) {
    for (const alias of aliases) {
      const normalizedAlias = normalize(alias).trim();

      if (source.includes(" " + normalizedAlias + " ")) {
        found.push(skill);
        break;
      }
    }
  }

  return [...new Set(found)].sort();
}

function showError(selector, message) {
  $(selector).textContent = message || "";
}

function tagList(items) {
  return items.length
    ? items.map(skill =>
        `<span class="skill-tag">${escapeHTML(skill)}</span>`
      ).join("")
    : '<span class="muted">No matching skills detected yet.</span>';
}

function courseList(items) {
  return `<ul class="course-list">${
    items.map(item => `<li>${escapeHTML(item)}</li>`).join("")
  }</ul>`;
}

function roadmapList(items) {
  return items.map((item, index) => `
    <div class="roadmap-step">
      <span class="step-num">${index + 1}</span>
      <span>${escapeHTML(item)}</span>
    </div>
  `).join("");
}

function getMatches(skills) {
  return Object.entries(CAREERS).map(([career, info]) => {
    const matched = info.skills.filter(skill =>
      skills.includes(skill)
    );

    const missing = info.skills.filter(skill =>
      !skills.includes(skill)
    );

    return {
      career,
      matched,
      missing,
      score: Math.round(
        matched.length / info.skills.length * 100
      )
    };
  }).sort((a, b) => b.score - a.score);
}

/* =========================================
   PAGE NAVIGATION
========================================= */

const pageTitles = {
  overview: "Your career, decoded.",
  "skills-career": "Discover your best-fit path.",
  "career-skills": "Explore your dream profession.",
  resume: "Make your resume work harder.",
  roadmap: "Turn skill gaps into progress."
};

function showSection(id) {
  if (!document.getElementById(id)) return;

  $$(".page-section").forEach(section => {
    section.classList.toggle("active", section.id === id);
  });

  $$(".nav-link").forEach(link => {
    link.classList.toggle("active", link.dataset.page === id);
  });

  $("#page-title").textContent = pageTitles[id];

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}

$$(".nav-link").forEach(button => {
  button.addEventListener("click", () => {
    showSection(button.dataset.page);
  });
});

$$("[data-go]").forEach(button => {
  button.addEventListener("click", () => {
    showSection(button.dataset.go);
  });
});

$$("[data-page]").forEach(button => {
  button.addEventListener("click", () => {
    showSection(button.dataset.page);
  });
});

/* =========================================
   POPULATE CAREER DROPDOWNS
========================================= */

const careerOptions = Object.keys(CAREERS);

["#career-select", "#gap-career"].forEach(selector => {
  const select = $(selector);

  careerOptions.forEach(career => {
    const option = document.createElement("option");
    option.value = career;
    option.textContent = career;
    select.appendChild(option);
  });
});

/* =========================================
   QUICK SKILL SUGGESTIONS
========================================= */

$$(".suggestion").forEach(button => {
  button.addEventListener("click", () => {
    $("#skill-input").value = button.dataset.skills;
    $("#recommend-error").textContent = "";
  });
});

/* =========================================
   FEATURE 01: SKILLS TO CAREER
========================================= */

$("#recommend-btn").addEventListener("click", () => {
  const input = $("#skill-input").value.trim();

  showError("#recommend-error", "");

  if (!input) {
    return showError(
      "#recommend-error",
      "Please enter at least one technical skill."
    );
  }

  const skills = detectSkills(input);

  if (!skills.length) {
    return showError(
      "#recommend-error",
      "No recognized skills found. Try Python, SQL, HTML, CSS or JavaScript."
    );
  }

  const matches = getMatches(skills);

  $("#career-result-list").innerHTML = matches.slice(0, 5).map(
    (item, index) => `
      <article class="match-card">
        <div>
          <h4>${index + 1}. ${escapeHTML(item.career)}</h4>
          <p>Matched: ${escapeHTML(item.matched.join(", ") || "No direct matches")}</p>

          <div class="progress-track">
            <div class="progress-fill" style="width:${item.score}%"></div>
          </div>

          <p>Skills to learn: ${escapeHTML(item.missing.slice(0, 4).join(", ") || "Keep building projects")}</p>
        </div>

        <div class="match-score">
          ${item.score}%
          <small>SKILL MATCH</small>
        </div>
      </article>
    `
  ).join("");

  $("#recommend-results").classList.remove("hidden");

  $("#recommend-results").scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
});

/* =========================================
   FEATURE 02: CAREER TO SKILLS
========================================= */

$("#career-details-btn").addEventListener("click", () => {
  const career = $("#career-select").value;
  const container = $("#career-details");

  showError("#career-error", "");

  if (!career || !CAREERS[career]) {
    return showError(
      "#career-error",
      "Please select a valid career first."
    );
  }

  const data = CAREERS[career];

  container.innerHTML = `
    <div class="detail-grid">
      <div class="panel">
        <span class="eyebrow">SKILL BLUEPRINT</span>
        <h4>${escapeHTML(career)}</h4>
        <p class="muted">Core technical skills to develop</p>
        <div>${tagList(data.skills)}</div>
      </div>

      <div class="panel">
        <span class="eyebrow">LEARNING RESOURCES</span>
        <h4>Suggested courses</h4>
        ${courseList(data.courses)}
      </div>
    </div>

    <div class="panel" style="margin-top:15px">
      <span class="eyebrow">YOUR DIRECTION</span>
      <h4>Suggested learning sequence</h4>
      ${roadmapList(data.roadmap)}
    </div>
  `;

  container.classList.remove("hidden");

  container.scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
});

/* =========================================
   FEATURE 03: RESUME FILE UPLOAD
========================================= */

$("#choose-file").addEventListener("click", () => {
  $("#resume-file").click();
});

$("#resume-file").addEventListener("change", () => {
  const file = $("#resume-file").files[0];

  showError("#resume-error", "");

  $("#file-name").textContent = file
    ? `${file.name} · ${(file.size / 1024).toFixed(0)} KB`
    : "No file selected";
});

/* =========================================
   RESUME TEXT EXTRACTION
========================================= */

async function extractResumeText(file) {
  const extension = file.name.split(".").pop().toLowerCase();

  if (extension === "txt") {
    return await file.text();
  }

  if (extension === "pdf") {
    if (!window.pdfjsLib) {
      throw new Error("PDF reader could not load. Check your internet connection.");
    }

    pdfjsLib.GlobalWorkerOptions.workerSrc =
      "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";

    const buffer = await file.arrayBuffer();
    const pdf = await pdfjsLib.getDocument({
      data: new Uint8Array(buffer)
    }).promise;

    let text = "";

    for (let i = 1; i <= pdf.numPages; i++) {
      const page = await pdf.getPage(i);
      const content = await page.getTextContent();

      text += content.items.map(item => item.str).join(" ") + "\n";
    }

    return text;
  }

  if (extension === "docx") {
    if (!window.mammoth) {
      throw new Error("DOCX reader could not load. Check your internet connection.");
    }

    const buffer = await file.arrayBuffer();
    const result = await mammoth.extractRawText({
      arrayBuffer: buffer
    });

    return result.value;
  }

  throw new Error("Only PDF, DOCX and TXT files are supported.");
}

/* =========================================
   RESUME SCORING ENGINE
========================================= */

function analyzeResumeText(text) {
  const lower = text.toLowerCase();
  const words = text.trim().split(/\s+/).filter(Boolean);

  const skills = detectSkills(text);

  const sections = {
    "Contact details": ["email", "phone", "@", "linkedin"]
      .some(x => lower.includes(x)),

    "Professional summary": ["summary", "objective", "profile"]
      .some(x => lower.includes(x)),

    "Education": ["education", "b.tech", "bachelor", "degree", "university"]
      .some(x => lower.includes(x)),

    "Projects": lower.includes("project"),

    "Experience": ["experience", "internship", "work history"]
      .some(x => lower.includes(x)),

    "Certifications": ["certification", "certified", "certificate"]
      .some(x => lower.includes(x))
  };

  const sectionScore = Math.round(
    Object.values(sections).filter(Boolean).length /
    Object.keys(sections).length * 100
  );

  const skillScore = Math.min(
    100,
    Math.round(skills.length / 8 * 100)
  );

  const lengthScore =
    words.length >= 250 && words.length <= 1000
      ? 100
      : words.length >= 100 ? 65 : 35;

  const resumeScore = Math.round(
    sectionScore * .45 +
    skillScore * .35 +
    lengthScore * .20
  );

  const atsChecks = {
    "Readable text": text.trim().length > 100,

    "Email/contact keyword": ["@", "email", "phone"]
      .some(x => lower.includes(x)),

    "Standard section headings": ["education", "experience", "skills"]
      .some(x => lower.includes(x)),

    "Relevant technical skills": skills.length >= 3,

    "Project or experience evidence": ["project", "experience", "internship"]
      .some(x => lower.includes(x))
  };

  const atsScore = Math.round(
    Object.values(atsChecks).filter(Boolean).length /
    Object.keys(atsChecks).length * 100
  );

  const matches = getMatches(skills);
  const best = matches[0];

  return {
    skills,
    scores: {
      resume_score: resumeScore,
      ats_score: atsScore,
      skill_match: skillScore,
      sections,
      ats_checks: atsChecks,
      word_count: words.length
    },
    best_career: skills.length ? best.career : "Explore your skills",
    missing_keywords: skills.length ? best.missing.slice(0, 6) : [],
    courses: skills.length ? CAREERS[best.career].courses : []
  };
}

/* =========================================
   RENDER RESUME REPORT
========================================= */

function renderResume(data, filename) {
  const s = data.scores;
  const result = $("#resume-results");

  result.innerHTML = `
    <div class="section-heading">
      <div>
        <span class="eyebrow">ANALYSIS COMPLETE</span>
        <h3>${escapeHTML(filename)}</h3>
      </div>
      <span class="muted">${s.word_count} words scanned</span>
    </div>

    <div class="score-grid">
      <div class="score-card">
        <span>RESUME SCORE</span>
        <strong>${s.resume_score}<small>/100</small></strong>
      </div>

      <div class="score-card">
        <span>ATS COMPATIBILITY</span>
        <strong>${s.ats_score}<small>/100</small></strong>
      </div>

      <div class="score-card">
        <span>SKILL COVERAGE</span>
        <strong>${s.skill_match}<small>/100</small></strong>
      </div>
    </div>

    <div class="detail-grid">
      <div class="panel">
        <span class="eyebrow">SKILLS DETECTED</span>
        <h4>Your technical snapshot</h4>
        <div>${tagList(data.skills)}</div>

        <hr style="border-color:var(--line);margin:18px 0">

        <span class="eyebrow">BEST-FIT CAREER</span>
        <h4>${escapeHTML(data.best_career)}</h4>
        <p class="muted">Based on detected technical skills.</p>
      </div>

      <div class="panel">
        <span class="eyebrow">ATS CHECKLIST</span>
        <h4>Resume health</h4>

        ${Object.entries(s.ats_checks).map(([key, value]) => `
          <div class="check-row">
            <span>${escapeHTML(key)}</span>
            <b class="${value ? "check-ok" : "check-no"}">
              ${value ? "✓ Found" : "! Review"}
            </b>
          </div>
        `).join("")}
      </div>
    </div>

    <div class="detail-grid">
      <div class="panel">
        <span class="eyebrow">KEYWORD OPPORTUNITIES</span>
        <h4>Consider adding (if relevant)</h4>
        ${tagList(data.missing_keywords)}
      </div>

      <div class="panel">
        <span class="eyebrow">LEARNING NEXT</span>
        <h4>Suggested courses</h4>
        ${courseList(data.courses)}
      </div>
    </div>

    <p class="muted" style="margin-top:15px;font-size:10px">
      Demo estimate only. Scores use transparent section, length
      and keyword checks. They are not generated by a commercial ATS.
    </p>
  `;

  result.classList.remove("hidden");

  result.scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
}

/* =========================================
   ANALYZE RESUME BUTTON
========================================= */

$("#analyze-btn").addEventListener("click", async () => {
  const file = $("#resume-file").files[0];

  showError("#resume-error", "");

  if (!file) {
    return showError("#resume-error", "Please choose a resume file first.");
  }

  if (file.size > 5 * 1024 * 1024) {
    return showError("#resume-error", "File size must be below 5 MB.");
  }

  const button = $("#analyze-btn");

  button.disabled = true;
  button.textContent = "Analyzing Resume...";

  try {
    const text = await extractResumeText(file);

    if (!text.trim()) {
      throw new Error("No readable text found. Please use a text-based resume.");
    }

    const data = analyzeResumeText(text);

    renderResume(data, file.name);

  } catch (error) {
    showError("#resume-error", error.message);
  } finally {
    button.disabled = false;
    button.textContent = "Analyze My Resume →";
  }
});

/* =========================================
   FEATURE 04: SKILL GAP ANALYSIS
========================================= */

$("#gap-btn").addEventListener("click", () => {
  const career = $("#gap-career").value;
  const input = $("#gap-skills").value.trim();

  showError("#gap-error", "");

  if (!career) {
    return showError("#gap-error", "Please select your target career.");
  }

  if (!input) {
    return showError("#gap-error", "Please enter your current skills.");
  }

  const currentSkills = detectSkills(input);
  const info = CAREERS[career];

  const matched = info.skills.filter(skill =>
    currentSkills.includes(skill)
  );

  const missing = info.skills.filter(skill =>
    !currentSkills.includes(skill)
  );

  const percent = Math.round(
    matched.length / info.skills.length * 100
  );

  const result = $("#gap-results");

  result.innerHTML = `
    <div class="section-heading">
      <div>
        <span class="eyebrow">YOUR PERSONAL GAP REPORT</span>
        <h3>${escapeHTML(career)} readiness</h3>
      </div>

      <div class="match-score">
        ${percent}%
        <small>SKILL MATCH</small>
      </div>
    </div>

    <div class="panel">
      <h4>Current skill coverage</h4>

      <p class="muted" style="margin-top:7px">
        ${matched.length} of ${info.skills.length} skills matched
      </p>

      <div class="progress-track" style="height:9px">
        <div class="progress-fill" style="width:${percent}%"></div>
      </div>

      <div class="detail-grid">
        <div>
          <label>YOU ALREADY HAVE</label>
          ${tagList(matched)}
        </div>

        <div>
          <label>SKILLS TO BUILD NEXT</label>
          ${tagList(missing)}
        </div>
      </div>
    </div>

    <div class="detail-grid">
      <div class="panel">
        <span class="eyebrow">LEARNING RESOURCES</span>
        <h4>Recommended courses</h4>
        ${courseList(info.courses)}
      </div>

      <div class="panel">
        <span class="eyebrow">STEP-BY-STEP PLAN</span>
        <h4>Your roadmap</h4>
        ${roadmapList(info.roadmap)}
      </div>
    </div>
  `;

  result.classList.remove("hidden");

  result.scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
});

/* =========================================
   APPLICATION INITIALIZATION
========================================= */

document.addEventListener("DOMContentLoaded", () => {
  console.log("CareerPilot AI initialized successfully.");
});
