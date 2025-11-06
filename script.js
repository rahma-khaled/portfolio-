

// Mobile menu toggle
function toggleMenu() {
document.getElementById('sidebar').classList.toggle('active');
}

// Close menu when clicking outside
document.addEventListener('click', function(event) {
const sidebar = document.getElementById('sidebar');
const menuToggle = document.querySelector('.menu-toggle');

if (window.innerWidth <= 991 && !sidebar.contains(event.target) && !menuToggle.contains(event.target)) {
    sidebar.classList.remove('active');
}
});

// Smooth scroll and update active states
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.sidebar nav a, .page-nav a');

function updateActiveLink() {
let current = '';

sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
    if (window.pageYOffset >= (sectionTop - 200)) {
        current = section.getAttribute('id');
    }
});

navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
    }
});
}

window.addEventListener('scroll', updateActiveLink);

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
        target.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
        
        // Close mobile menu after clicking
        if (window.innerWidth <= 991) {
            document.getElementById('sidebar').classList.remove('active');
        }
    }
});
});

// Scroll animation
const observerOptions = {
threshold: 0.1,
rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
entries.forEach(entry => {
    if (entry.isIntersecting) {
        entry.target.classList.add('visible');
    }
});
}, observerOptions);

document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

// Download CV functionality
document.getElementById('downloadCvBtn').addEventListener('click', function(e) {
    e.preventDefault();
    
    const driveUrl = 'https://drive.google.com/file/d/1dW613RnHF3Gezg_AQO_BdlBpip61Y-XG/view?usp=sharing';
    
    const link = document.createElement('a');
    link.href = driveUrl;
    link.download = 'Rahma-Khaled-CV.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
});


