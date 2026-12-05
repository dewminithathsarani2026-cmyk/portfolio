
// ==========================================
// 1. MY PROJECTS 
// ==========================================
const projects = [
  {
    title: "Personal Portfolio",
    description: "My personal portfolio website built with HTML, CSS, and JavaScript.",
    image: "./assert/protofilo.jpg.jpeg",
    tags: ["HTML", "CSS", "JavaScript"],
    liveLink: "https://example.com",
    githubLink: "https://github.com/"
  },
  {
    title: "Project Two Name",
    description: "Short description about what this project does and what you built.",
    image: "./assert/protofilo.jpg.jpeg",
    tags: ["HTML", "CSS"],
    liveLink: "https://example.com",
    githubLink: "https://github.com/"
  },
  {
    title: "Project Three Name",
    description: "Another project description. Replace the image path and links with your own.",
    image: "./assert/protofilo.jpg.jpeg",
    tags: ["JavaScript", "UI Design"],
    liveLink: "",
    githubLink: "https://github.com/"
  }
];

// ==========================================
// 2. RENDER PROJECTS TO PAGE
// ==========================================
const projectsList = document.getElementById("projectsList");

if (projectsList) {
  projectsList.innerHTML = projects
    .map((project) => {
      const tagsHTML = project.tags.map((tag) => `<span>${tag}</span>`).join("");

      const liveHTML = project.liveLink
        ? `<a href="${project.liveLink}" target="_blank" rel="noopener">
             <i class="fa-solid fa-arrow-up-right-from-square"></i> Live Demo
           </a>`
        : "";

      const githubHTML = project.githubLink
        ? `<a href="${project.githubLink}" target="_blank" rel="noopener">
             <i class="fa-brands fa-github"></i> GitHub
           </a>`
        : "";

      return `
        <div class="card project-card">
          <img src="${project.image}" alt="${project.title}" class="project-img" />
          <div class="project-body">
            <h3>${project.title}</h3>
            <p>${project.description}</p>
            <div class="tags">${tagsHTML}</div>
            <div class="project-links">
              ${liveHTML}
              ${githubHTML}
            </div>
          </div>
        </div>
      `;
    })
    .join("");
}

// ==========================================
// 3. MOBILE MENU & CONTACT FORM
// ==========================================
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("active");
    });
  });
}

const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

if (contactForm && formStatus) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const userName = document.getElementById("name").value.trim();
    formStatus.textContent = `Thank you, ${userName}! Your message has been sent.`;
    contactForm.reset();
  });
}