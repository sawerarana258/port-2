// Custom Cursor
const cursorDot = document.querySelector('.cursor-dot');
const cursorOutline = document.querySelector('.cursor-outline');

if (cursorDot && cursorOutline) {
    window.addEventListener('mousemove', (e) => {
        cursorDot.style.transform = `translate(${e.clientX - 4}px, ${e.clientY - 4}px)`;
        cursorOutline.style.transform = `translate(${e.clientX - 20}px, ${e.clientY - 20}px)`;
    });
}

// Theme Toggle - Dark/Light Mode FIXED
const themeToggle = document.getElementById('themeToggle');
let storedTheme = localStorage.getItem('theme');

// Default theme dark rakhte hain
if (!storedTheme) {
    storedTheme = 'dark';
    localStorage.setItem('theme', 'dark');
}

// Apply theme on load
if (storedTheme === 'light') {
    document.documentElement.setAttribute('data-theme', 'light');
    if (themeToggle) themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
} else {
    document.documentElement.setAttribute('data-theme', 'dark');
    if (themeToggle) themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
}

// Theme toggle click handler
if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        const current = document.documentElement.getAttribute('data-theme');
        if (current === 'light') {
            document.documentElement.setAttribute('data-theme', 'dark');
            themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
            localStorage.setItem('theme', 'dark');
        } else {
            document.documentElement.setAttribute('data-theme', 'light');
            themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
            localStorage.setItem('theme', 'light');
        }
    });
}

// RESUME DOWNLOAD - FIXED (Directly opens your professional resume.html file)
const downloadBtn = document.getElementById('downloadResume');
if (downloadBtn) {
    downloadBtn.addEventListener('click', (e) => {
        e.preventDefault();
        
        // Directly open the existing resume.html file in new tab
        window.open('resume.html', '_blank');
        
        // Show success message
        const msgDiv = document.getElementById('formMessage');
        if (msgDiv) {
            msgDiv.innerHTML = '<i class="fas fa-check-circle"></i> Resume opened in new tab! Click "Save as PDF" button there.';
            msgDiv.style.color = '#22c55e';
            setTimeout(() => msgDiv.innerHTML = '', 4000);
        }
    });
}

// Mobile Menu Toggle
const menuToggle = document.getElementById('mobile-menu');
const navLinks = document.getElementById('nav-links');

if (menuToggle) {
    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('show');
    });
}

// Close menu on link click
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('show');
    });
});

// Active link on scroll
const sections = document.querySelectorAll('section');
const navItems = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        if (scrollY >= sectionTop) {
            current = section.getAttribute('id');
        }
    });
    navItems.forEach(item => {
        item.classList.remove('active');
        if (item.getAttribute('href') === `#${current}`) {
            item.classList.add('active');
        }
    });
});

// Statistics Counter Animation
const stats = document.querySelectorAll('.stat-number');
let statsAnimated = false;
const animateStats = () => {
    if (statsAnimated) return;
    statsAnimated = true;
    stats.forEach(stat => {
        const target = parseInt(stat.getAttribute('data-count'));
        let current = 0;
        const increment = target / 50;
        const updateCounter = () => {
            current += increment;
            if (current < target) {
                stat.innerText = Math.floor(current);
                requestAnimationFrame(updateCounter);
            } else {
                stat.innerText = target;
            }
        };
        updateCounter();
    });
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateStats();
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

const statsContainer = document.querySelector('.hero-stats');
if (statsContainer) observer.observe(statsContainer);

// Progress Bar Animation
const skillItems = document.querySelectorAll('.skill-item');
let skillsAnimated = false;
const animateSkills = () => {
    if (skillsAnimated) return;
    skillsAnimated = true;
    skillItems.forEach(item => {
        const fill = item.querySelector('.progress-fill');
        if (fill) {
            const width = fill.getAttribute('data-width');
            fill.style.width = `${width}%`;
        }
    });
};

const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateSkills();
            skillObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.3 });

const skillsSection = document.querySelector('.skills');
if (skillsSection) skillObserver.observe(skillsSection);

// Projects Data with Images and Live Links
const projectsData = [
    { 
        id: 1, 
        title: 'Admin Panel', 
        desc: 'Admin Panel of E-commerce UI. full-featured admin interface for managing products, orders, and users.',
        tech: ['React', 'API', 'Tailwind'], 
        category: 'react', 
        image: '/images/2.png' ,  // Apni image path
        demoLink: '/3/admin.html',  // Apna live demo link
        codeLink: 'https://github.com/sawerarana/weather-app'  // Apna GitHub link
    },
    { 
        id: 2, 
        title: 'Portfolio Website', 
        desc: 'Modern responsive portfolio built with HTML, CSS, and JavaScript with dark/light mode.',
        tech: ['HTML5', 'CSS3', 'JS'], 
        category: 'vanilla', 
        image: 'images/3.png',
        demoLink: 'index.html',  // Apni website ka link (current page)
        codeLink: 'https://github.com/sawerarana/portfolio'
    },
    { 
        id: 3, 
        title: 'E-commerce UI', 
        desc: 'Product listing page with cart functionality using React Context API and responsive design.',
        tech: ['React', 'Context API', 'CSS'], 
        category: 'react', 
        image: 'images/Screenshot 2026-05-09 045512.png',  
        demoLink: '/3/index.html',
        codeLink: 'https://github.com/sawerarana258/3'
    },
    { 
        id: 4, 
        title: 'Task Manager', 
        desc: 'Todo app with local storage, dark/light mode, and drag-drop task organization feature.',
        tech: ['JavaScript', 'LocalStorage', 'CSS'], 
        category: 'vanilla', 
        image: 'images/5.png',
        demoLink: 'https://your-taskmanager.netlify.app',
        codeLink: 'https://github.com/sawerarana/task-manager'
    },

    { 
        id: 5, 
        title: 'Social Media Dashboard', 
        desc: 'Dashboard design with charts, analytics and dark mode using modern UI/UX principles.',
        tech: ['Canva', 'UI/UX', 'Branding'], 
        category: 'design', 
        image: 'images/4.jpg',
        demoLink: 'https://your-dashboard.netlify.app',
        codeLink: 'https://github.com/sawerarana/social-dashboard'
    }
];

function renderProjects(filter = 'all') {
    const grid = document.getElementById('projectsGrid');
    if (!grid) return;
    const filtered = filter === 'all' ? projectsData : projectsData.filter(p => p.category === filter);
    grid.innerHTML = filtered.map(project => `
        <div class="project-card">
            <div class="project-img">
                <img src="${project.image}" alt="${project.title}" onerror="this.src='https://via.placeholder.com/350x200/1a1a24/6c63ff?text=No+Image'">

            </div>
            <div class="project-info">
                <h3>${project.title}</h3>
                <p>${project.desc}</p>
                <div class="project-tech">
                    ${project.tech.map(t => `<span>${t}</span>`).join('')}
                </div>
                <div class="project-links">
                    <a href="${project.codeLink}" target="_blank" class="code-link"><i class="fab fa-github"></i> Code</a>
                    <a href="${project.demoLink}" target="_blank" class="demo-link"><i class="fas fa-external-link-alt"></i> Live Demo</a>
                </div>
            </div>
        </div>
    `).join('');
}

const filterBtns = document.querySelectorAll('.filter-btn');
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const filter = btn.getAttribute('data-filter');
        renderProjects(filter);
    });
});
renderProjects('all');

// Contact Form Handling
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const message = document.getElementById('message').value.trim();
        const msgDiv = document.getElementById('formMessage');
        if (name && email && message) {
            msgDiv.innerHTML = '<i class="fas fa-check-circle"></i> Thanks! I\'ll get back to you soon.';
            msgDiv.style.color = '#22c55e';
            contactForm.reset();
            setTimeout(() => msgDiv.innerHTML = '', 3000);
        } else {
            msgDiv.innerHTML = '<i class="fas fa-exclamation-triangle"></i> Please fill all fields.';
            msgDiv.style.color = '#ef4444';
            setTimeout(() => msgDiv.innerHTML = '', 3000);
        }
    });
}

// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        const target = document.querySelector(targetId);
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

