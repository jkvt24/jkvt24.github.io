/*
  EDIT YOUR PORTFOLIO HERE
  1) Change the text below.
  2) Add, remove, or rename navigation tabs in the "tabs" list.
  3) Add or remove education, experience, and project entries.
  4) Save and upload/commit your changes to GitHub.
*/
const portfolio = {
  name: "Jechelle Kate V. Torres",
  tabs: [
    { label: "Home", id: "home" },
    { label: "Education", id: "education" },
    { label: "Experience", id: "experience" },
    { label: "Projects", id: "projects" },
    { label: "Contact", id: "contact" }
  ],
  education: [
    {
      period: "BATCH 2019",
      qualification: "Bachelor of Secondary Education, Major in English",
      institution: "University of Southeastern Philippines — Davao City",
      details: "Cum Laude · Dean’s Lister for four years",
      note: "Bachelor of Secondary Education, Major in English · Batch 2019"
    },
    {
      period: "HIGH SCHOOL",
      qualification: "High School Diploma",
      institution: "Rizal Memorial Institute of Dapitan City Inc.",
      details: "Add your school name, graduation year, and any honors or achievements.",
      note: "Add your graduation year and any honors or achievements if you would like them displayed."
    }
  ],
  experience: [
    {
      role: "Executive Assistant & Social Media Support",
      organization: "Purpose Discovery Coach | SHINE Coaching Program",
      period: "2026",
      type: "EXECUTIVE SUPPORT",
      summary: "Supported business and content workflows through research, planning, and administrative coordination.",
      bullets: [
        "Assisted with LinkedIn and Instagram content support and Canva-based materials.",
        "Conducted lead research and contributed to guidebook development.",
        "Helped organize calendar and email tasks and turn broad requests into actionable next steps."
      ]
    },
    {
      role: "Executive Assistant",
      organization: "Magic, Inc. | Executive support for Social Beat",
      period: "2025–2026",
      type: "EXECUTIVE SUPPORT",
      summary: "Provided remote administrative support to an executive and related business teams in a fast-moving digital-marketing environment.",
      bullets: [
        "Supported calendar and email coordination, meeting logistics, and travel research.",
        "Assisted with HR and finance coordination, document organization, and online research.",
        "Helped coordinate reservations, purchasing research, and operational follow-through."
      ]
    },
    {
      role: "Administrative Assistant",
      organization: "Don Segundo’s Pension House | Dapitan City, Philippines",
      period: "2024–2025",
      type: "ADMINISTRATION",
      summary: "Supported day-to-day business operations, administrative workflows, staff coordination, and HR documentation.",
      bullets: [
        "Prepared and organized contracts, handbook materials, inventory records, sales documentation, and remittance records.",
        "Coordinated operational needs and event logistics, including function-hall events for groups of up to 50 guests.",
        "Communicated with staff and service providers and tracked operational follow-ups."
      ]
    },
    {
      role: "English Teacher & Online English, Math and Debate Tutor",
      organization: "Department of Education Public High School and Private Online Tutoring",
      period: "2020–Present",
      type: "EDUCATION",
      summary: "Taught English in a public high-school setting and provided online tutoring for learners with varied proficiency levels and goals.",
      bullets: [
        "Supported students with different learning needs, including reading-intervention needs.",
        "Developed lesson plans, instructional materials, presentations, and structured learning activities.",
        "Managed recurring lesson schedules and communicated with international clients and families."
      ]
    }
  ],
  projects: [
    {
      symbol: "01",
      category: "CONTENT SUPPORT",
      title: "LinkedIn & Instagram Content",
      description: "Social media content support and coordination for a purpose discovery coaching program.",
      linkText: "Add a sample or link",
      url: ""
    },
    {
      symbol: "02",
      category: "CANVA DESIGN",
      title: "Canva-Based Materials",
      description: "Visual materials created to support business communication, content workflows, and learning resources.",
      linkText: "Add a sample or link",
      url: ""
    },
    {
      symbol: "03",
      category: "GUIDEBOOK DEVELOPMENT",
      title: "Guidebook & Learning Resources",
      description: "Contributed to guidebook development and the organization of information into useful resources.",
      linkText: "Add a sample or link",
      url: ""
    },
    {
      symbol: "04",
      category: "RESEARCH",
      title: "Lead Research & Information Synthesis",
      description: "Research support, lead research, and preparation of information to help with planning and decision-making.",
      linkText: "Add a sample or link",
      url: ""
    },
    {
      symbol: "05",
      category: "EDUCATION",
      title: "Lesson Plans & Instructional Materials",
      description: "Lesson plans, presentations, and structured learning activities tailored to student proficiency levels and learning goals.",
      linkText: "Add a sample or link",
      url: ""
    },
    {
      symbol: "06",
      category: "DEBATE & TUTORING",
      title: "English, Math & Debate Tutoring",
      description: "Online tutoring resources and student-centered activities that develop subject knowledge, communication, and critical thinking.",
      linkText: "Add a sample or link",
      url: ""
    }
  ],
  contact: [
    { label: "Email", value: "jechellekatetorres@gmail.com", href: "mailto:jechellekatetorres@gmail.com" },
    { label: "Phone", value: "+63 961 266 7553", href: "tel:+639612667553" },
    { label: "LinkedIn", value: "linkedin.com/in/jkvt", href: "https://www.linkedin.com/in/jkvt/" },
    { label: "Location", value: "Philippines", href: "" }
  ]
};

const nav = document.getElementById("mainNav");
portfolio.tabs.forEach(tab => {
  const a = document.createElement("a");
  a.href = `#${tab.id}`;
  a.textContent = tab.label;
  nav.appendChild(a);
});
document.querySelectorAll("[data-brand]").forEach(el => el.textContent = portfolio.name);
document.getElementById("year").textContent = new Date().getFullYear();

document.getElementById("educationList").innerHTML = portfolio.education.map(item => `
  <article class="timeline-item">
    <div class="timeline-date">${item.period}</div>
    <div><h3>${item.qualification}</h3><p><strong>${item.institution}</strong></p><p>${item.details}</p>${item.note ? `<p class="note">${item.note}</p>` : ""}</div>
  </article>`).join("");

document.getElementById("experienceList").innerHTML = portfolio.experience.map(item => `
  <article class="experience-card">
    <div class="card-top"><span class="tag">${item.type}</span><span class="timeline-date">${item.period}</span></div>
    <h3>${item.role}</h3><p><strong>${item.organization}</strong></p><p style="margin-top:12px">${item.summary}</p>
    <ul>${item.bullets.map(b => `<li>${b}</li>`).join("")}</ul>
  </article>`).join("");

document.getElementById("projectList").innerHTML = portfolio.projects.map(item => `
  <article class="project-card">
    <div class="project-art">${item.symbol}</div>
    <div class="project-info"><span class="tag">${item.category}</span><h3>${item.title}</h3><p>${item.description}</p>
    ${item.url ? `<a class="project-link" href="${item.url}" target="_blank" rel="noopener">${item.linkText} ↗</a>` : `<span class="project-link">${item.linkText} →</span>`}</div>
  </article>`).join("");

document.getElementById("contactCard").innerHTML = portfolio.contact.map(item => `
  <div class="contact-row"><span>${item.label}</span>${item.href ? `<a href="${item.href}" target="_blank" rel="noopener">${item.value} ↗</a>` : `<strong>${item.value}</strong>`}</div>`).join("");

const toggle = document.getElementById("menuToggle");
toggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(open));
});
nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => nav.classList.remove("open")));
