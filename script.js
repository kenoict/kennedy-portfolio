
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


/* =====================================
   WEEK 3: GITHUB REPOSITORIES
===================================== */

const githubUsername = "kenoict";

const githubURL =
    `https://api.github.com/users/${githubUsername}/repos?sort=updated&per_page=100`;

const repoContainer =
    document.querySelector("#repo-container");

const repoStatus =
    document.querySelector("#repo-status");

/* =====================================
   LOAD REPOSITORIES
===================================== */

async function loadRepos() {

    repoStatus.textContent = "Loading...";

    repoContainer.innerHTML = "";

    try {

        // Fetch data from GitHub
        const response = await fetch(githubURL);

        // Check whether request succeeded
        if (!response.ok) {
            throw new Error(
                `GitHub request failed: ${response.status}`
            );
        }

        // Convert response into JSON
        const repos = await response.json();

        if (!Array.isArray(repos)) {
            throw new Error("Unexpected GitHub response.");
        }

        // Show at least five if available
        const publicRepos = repos
            .filter(repo => !repo.fork)
            .slice(0, 100);

        if (publicRepos.length === 0) {

            repoStatus.textContent =
                "No public repositories were found.";

            return;
        }

        // Remove loading message
        repoStatus.textContent =
            `${publicRepos.length} public repositories found.`;

        // Generate repository cards
        publicRepos.forEach(repo => {

            const card = document.createElement("article");

            card.className = "project-card";

            const title = document.createElement("h3");
            title.textContent = repo.name;

            const description = document.createElement("p");

            description.textContent =
                repo.description || "No description available.";

            const language = document.createElement("p");

            language.textContent =
                `Language: ${repo.language || "Not specified"}`;

            const stars = document.createElement("p");

            stars.textContent =
                `⭐ Stars: ${repo.stargazers_count}`;

            const link = document.createElement("a");

            link.href = repo.html_url;
            link.textContent = "View Repository →";
            link.target = "_blank";
            link.rel = "noopener noreferrer";

            card.appendChild(title);
            card.appendChild(description);
            card.appendChild(language);
            card.appendChild(stars);
            card.appendChild(link);

            repoContainer.appendChild(card);

        });

    } catch (error) {

        console.error("Error loading repositories:", error);

        repoStatus.textContent =
            "Sorry, we couldn't load your GitHub projects. Please try again later.";

    }

}

// Run when page loads
loadRepos();

/* =====================================
   WEEK 3: DARK MODE AND LOCAL STORAGE
===================================== */

const themeToggle =
    document.querySelector("#theme-toggle");

// Load previously saved theme
const savedTheme =
    localStorage.getItem("theme");

// Apply saved theme when page loads
if (savedTheme === "dark") {

    document.body.classList.add("dark");

} else {

    document.body.classList.remove("dark");

}

// Update button text
function updateThemeButton() {

    if (document.body.classList.contains("dark")) {

        themeToggle.textContent = "☀️ Light Mode";

    } else {

        themeToggle.textContent = "🌙 Dark Mode";

    }

}

// Set initial button appearance
updateThemeButton();

// Listen for button clicks
themeToggle.addEventListener("click", () => {

    // Switch theme
    document.body.classList.toggle("dark");

    // Determine selected theme
    const currentTheme =
        document.body.classList.contains("dark")
            ? "dark"
            : "light";

    // Save preference
    localStorage.setItem("theme", currentTheme);

    // Update button
    updateThemeButton();

});

console.log("Week 3 features loaded successfully!");