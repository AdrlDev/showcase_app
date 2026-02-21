const projects = [
    {
        title: "Cloud Dash",
        description: "A real-time monitoring tool for cloud infrastructure.",
        type: "app",
    },
    {
        title: "Astro Commerce",
        description: "High-performance e-commerce template with Next.js.",
        type: "web",
    },
    {
        title: "Pixel Editor",
        description: "Browser-based image manipulation tool.",
        type: "app",
    }
];

const grid = document.getElementById('projectGrid');
const buttons = document.querySelectorAll('.filter-btn');

function displayProjects(filter = 'all') {
    grid.innerHTML = "";

    projects.forEach(project => {
        if (filter === 'all' || project.type === filter) {
            const card = document.createElement('div');
            card.className = 'card';
            card.innerHTML = `
                <span class="tag">${project.type}</span>
                <h3>${project.title}</h3>
                <p>${project.description}</p>
                <a href="#" style="color: #6366f1; text-decoration: none; font-weight: bold;">View Project →</a>
            `;
            grid.appendChild(card);
        }
    });
}

buttons.forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelector('.active').classList.remove('active');
        btn.classList.add('active');
        displayProjects(btn.getAttribute('data-filter'));
    });
});

// Initial Load
displayProjects();

const themeToggle = document.getElementById('theme-toggle');
const body = document.body;
const logo = document.getElementById('theme-logo');

// Function to update logo based on theme
function updateLogo(isLight) {
    if (isLight) {
        logo.src = 'assets/__aedev_colored.png';
    } else {
        logo.src = 'assets/__aedev_white.png';
    }
}

// Check for saved user preference
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'light') {
    body.classList.add('light-mode');
    updateLogo(true);
}

themeToggle.addEventListener('click', () => {
    body.classList.toggle('light-mode');

    const isLight = body.classList.contains('light-mode');

    // Save preference
    localStorage.setItem('theme', isLight ? 'light' : 'dark');

    // Swap Logo
    updateLogo(isLight);
});