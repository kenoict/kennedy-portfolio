
/* =================================
   1. PROJECT DATA
================================= */

const projects = [

    {
        title: "Calculator Application",

        description:
            "A functional calculator built to practise JavaScript and problem-solving.",

        tags: ["HTML/CSS", "JavaScript"],

        link: "https://calculator-lhwwg5d5i-kenoict.vercel.app/"
    },

    {
        title: "E-Commerce Website",

        description:
            "A Django-based e-commerce application developed as a practical software project.",

        tags: ["Python"],

        link: "https://github.com/kenoict/my_final_year-project-webstack"
    },

    {
        title: "Personal Portfolio",

        description:
            "A personal website showcasing my skills, projects and software development journey.",

        tags: ["HTML/CSS"],

        link: "https://github.com/kenoict/kennedy-portfolio"
    }

];


/* =================================
   2. SELECT PROJECT CONTAINER
================================= */

const projectContainer =
    document.querySelector("#project-container");


/* =================================
   3. RENDER PROJECTS
================================= */

function renderProjects(filter = "All") {

    // Filter projects by category
    const filteredProjects = filter === "All"
        ? projects
        : projects.filter(project =>
            project.tags.includes(filter)
        );

    // Generate project cards
    projectContainer.innerHTML = filteredProjects.map(project => {

        return `
            <article class="project-card">

                <h3>${project.title}</h3>

                <p>${project.description}</p>

                <div class="project-tags">
                    ${project.tags.map(tag =>
                        `<span>${tag}</span>`
                    ).join("")}
                </div>

                <a href="${project.link}"
                   target="_blank"
                   rel="noopener noreferrer">
                   View Project →
                </a>

            </article>
        `;

    }).join("");

}


/* =================================
   4. FILTER BUTTONS
================================= */

const filterButtons =
    document.querySelectorAll(".filter-btn");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        const selectedFilter =
            button.dataset.filter;

        // Render matching projects
        renderProjects(selectedFilter);

        // Highlight active filter
        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

    });

});


/* =================================
   5. MOBILE NAVIGATION
================================= */

const navbar = document.querySelector("#navbar");

const menuToggle =
    document.querySelector("#menu-toggle");

menuToggle.addEventListener("click", () => {

    const isOpen = navbar.classList.toggle("open");

    menuToggle.setAttribute(
        "aria-expanded",
        isOpen
    );

    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
    );

    menuToggle.textContent = isOpen ? "✕" : "☰";

});

// Close menu when a navigation link is clicked
const navLinks = document.querySelectorAll("#nav-links a");

navLinks.forEach(link => {

    link.addEventListener("click", () => {

        navbar.classList.remove("open");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.setAttribute(
            "aria-label",
            "Open navigation menu"
        );

        menuToggle.textContent = "☰";

    });

});


/* =================================
   6. INITIALIZE PAGE
================================= */

renderProjects();

console.log("Portfolio JavaScript loaded successfully!");
