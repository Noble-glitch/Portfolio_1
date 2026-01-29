// ===== PROFESSIONAL PORTFOLIO JAVASCRIPT ===== 

// DOM Elements
const sideMenu = document.querySelector('#sideMenu');
const navBar = document.querySelector("nav");
const navLinks = document.querySelector("nav ul");
const menuBtn = document.querySelector('button[onclick="openmenu()"]');
const closeBtn = document.querySelector('.absolute.right-6');

// ===== MENU FUNCTIONALITY =====
function openmenu() {
    if (sideMenu) {
        sideMenu.classList.add('active');
        sideMenu.style.transform = 'translateX(-16rem)';
        document.body.style.overflow = 'hidden';
    }
}

function closemenu() {
    if (sideMenu) {
        sideMenu.classList.remove('active');
        sideMenu.style.transform = 'translateX(16rem)';
        document.body.style.overflow = 'auto';
    }
}

// Close menu on escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && sideMenu?.classList.contains('active')) {
        closemenu();
    }
});

// Close menu when clicking outside
document.addEventListener('click', (e) => {
    if (sideMenu?.classList.contains('active')) {
        if (!sideMenu.contains(e.target) && !menuBtn.contains(e.target)) {
            closemenu();
        }
    }
});

// ===== SCROLL EFFECTS =====
window.addEventListener('scroll', () => {
    if (navBar) {
        if (window.scrollY > 50) {
            navBar.classList.add('scrolled');
        } else {
            navBar.classList.remove('scrolled');
        }
    }
});

// ===== SMOOTH SCROLL FOR NAVIGATION =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            closemenu();
        }
    });
});

// ===== THEME MANAGEMENT =====
function initTheme() {
    if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
        document.documentElement.classList.add('dark');
        localStorage.theme = 'dark';
    } else {
        document.documentElement.classList.remove('dark');
        localStorage.theme = 'light';
    }
}

function toggleTheme() {
    document.documentElement.classList.toggle('dark');
    if (document.documentElement.classList.contains('dark')) {
        localStorage.theme = 'dark';
    } else {
        localStorage.theme = 'light';
    }
}

// Initialize theme on page load
document.addEventListener('DOMContentLoaded', initTheme);

// ===== INTERSECTION OBSERVER FOR ANIMATIONS =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-fade-in');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all cards and sections
document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.card, .service-card, .project-item').forEach(el => {
        observer.observe(el);
    });
});

// ===== FORM HANDLING =====
function handleFormSubmit(e) {
    const form = e.target;
    const submitBtn = form.querySelector('button[type="submit"]');
    
    if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending...';
    }
}

// ===== UTILITY FUNCTIONS =====
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Resize observer for responsive behavior
const resizeObserver = new ResizeObserver(debounce(() => {
    if (window.innerWidth > 768 && sideMenu?.classList.contains('active')) {
        closemenu();
    }
}, 250));

if (sideMenu) {
    resizeObserver.observe(sideMenu);
}

// ===== PERFORMANCE MONITORING =====
if (window.performance && window.performance.mark) {
    window.addEventListener('load', () => {
        window.performance.mark('portfolio-loaded');
        const measure = window.performance.measure('page-load', 'navigationStart', 'portfolio-loaded');
        console.log(`Portfolio loaded in ${measure.duration.toFixed(2)}ms`);
    });
}


