// ======================================
// NAVIGATION & SCROLL EFFECTS
// ======================================

document.addEventListener('DOMContentLoaded', function() {
    // Active nav link on scroll
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
    const sections = document.querySelectorAll('section[id]');

    function updateActiveLink() {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').slice(1) === current) {
                link.classList.add('active');
            }
        });
    }

    window.addEventListener('scroll', updateActiveLink);

    // Smooth scroll for anchor links
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href.startsWith('#')) {
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth' });
                }
            }
        });
    });

    // Navbar background on scroll
    const navbar = document.querySelector('.navbar-custom');
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 50) {
            navbar.style.background = 'rgba(3, 8, 18, 0.98)';
            navbar.style.boxShadow = '0 10px 40px rgba(0, 0, 0, 0.5)';
        } else {
            navbar.style.background = 'rgba(3, 8, 18, 0.95)';
            navbar.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.3)';
        }
    });
});

// ======================================
// SKILL PROGRESS ANIMATION
// ======================================

const observerOptions = {
    threshold: 0.5,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const skillBars = entry.target.querySelectorAll('.skill-progress');
            skillBars.forEach(bar => {
                const width = bar.style.width;
                bar.style.width = '0';
                setTimeout(() => {
                    bar.style.width = width;
                }, 100);
            });
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

const skillSection = document.querySelector('.skills-section');
if (skillSection) {
    observer.observe(skillSection);
}

// ======================================
// ANIMATED COUNTERS
// ======================================

function animateCounter(element, target, duration = 2000) {
    let current = 0;
    const increment = target / (duration / 16);
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current);
        }
    }, 16);
}

const statsObserver = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const statNumbers = entry.target.querySelectorAll('.stat-number');
            statNumbers.forEach(stat => {
                const target = parseInt(stat.textContent);
                animateCounter(stat, target);
            });
            statsObserver.unobserve(entry.target);
        }
    });
}, observerOptions);

const aboutSection = document.querySelector('.about-section');
if (aboutSection) {
    statsObserver.observe(aboutSection);
}

// ======================================
// CONTACT FORM HANDLING
// ======================================

const contactForm = document.getElementById('contactForm');
if (contactForm) {
    const submitBtn = document.getElementById('submitBtn');
    const originalBtnText = submitBtn.textContent;
    
    contactForm.addEventListener('submit', function(e) {
        // Get form values for client-side validation
        const name = this.querySelector('input[name="name"]').value;
        const email = this.querySelector('input[name="email"]').value;
        const subject = this.querySelector('input[name="subject"]').value;
        const message = this.querySelector('textarea[name="message"]').value;
        
        // Validate
        if (!name || !email || !subject || !message) {
            e.preventDefault();
            showMessage('Please fill in all fields', 'error');
            return;
        }
        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            e.preventDefault();
            showMessage('Please enter a valid email', 'error');
            return;
        }
        
        // Show loading state
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>Sending...';
    });
    
    // Handle form submission completion (Formspree will redirect or show message)
    window.addEventListener('message', function(e) {
        if (e.origin !== 'https://formspree.io') return;
        if (e.data.submitting === false) {
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalBtnText;
            if (e.data.success) {
                showMessage('Message sent successfully! I will get back to you soon.', 'success');
                contactForm.reset();
            } else {
                showMessage('There was an error sending your message. Please try again.', 'error');
            }
        }
    });
}

// ======================================
// SCROLL REVEAL ANIMATIONS
// ======================================

const revealObserverOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const revealObserver = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.8s ease-out forwards';
            revealObserver.unobserve(entry.target);
        }
    });
}, revealObserverOptions);

// Observe cards and elements
const cardsToReveal = document.querySelectorAll(
    '.skill-card, .project-card, .service-card, .highlight-card, .freelance-platform-card'
);
cardsToReveal.forEach(card => {
    card.style.opacity = '0';
    revealObserver.observe(card);
});

// ======================================
// MODAL/LIGHTBOX FOR IMAGES (OPTIONAL)
// ======================================

const projectImages = document.querySelectorAll('.project-image');
projectImages.forEach(img => {
    img.style.cursor = 'pointer';
    img.addEventListener('click', function() {
        showImageModal(this.src, this.alt);
    });
});

function showImageModal(src, alt) {
    const modal = document.createElement('div');
    modal.className = 'modal fade';
    modal.style.display = 'block';
    modal.innerHTML = `
        <div class="modal-dialog modal-lg">
            <div class="modal-content" style="background: var(--bg-darker);">
                <div class="modal-header" style="border-color: var(--border-color);">
                    <h5 class="modal-title">${alt}</h5>
                    <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal"></button>
                </div>
                <div class="modal-body">
                    <img src="${src}" alt="${alt}" style="width: 100%; border-radius: 8px;">
                </div>
            </div>
        </div>
    `;
    document.body.appendChild(modal);
    
    const bsModal = new bootstrap.Modal(modal);
    bsModal.show();
    
    modal.addEventListener('hidden.bs.modal', function() {
        modal.remove();
    });
}

// ======================================
// SCROLL TO TOP BUTTON
// ======================================

window.addEventListener('scroll', function() {
    if (document.querySelector('.back-to-top')) {
        const backToTop = document.querySelector('.back-to-top');
        if (window.pageYOffset > 300) {
            backToTop.style.display = 'inline-flex';
        } else {
            backToTop.style.display = 'none';
        }
    }
});

// ======================================
// PARALLAX EFFECT (OPTIONAL)
// ======================================

function updateParallax() {
    const scrollY = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('[data-parallax]');
    
    parallaxElements.forEach(element => {
        const speed = element.getAttribute('data-parallax') || 0.5;
        element.style.transform = `translateY(${scrollY * speed}px)`;
    });
}

window.addEventListener('scroll', updateParallax);

// ======================================
// LAZY LOAD IMAGES
// ======================================

if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                }
                imageObserver.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => imageObserver.observe(img));
}

// ======================================
// PERFORMANCE OPTIMIZATION
// ======================================

// Debounce function for scroll events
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

// Throttle function for performance
function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// ======================================
// KEYBOARD NAVIGATION
// ======================================

document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        // Close any open modals
        const modals = document.querySelectorAll('.modal.show');
        modals.forEach(modal => {
            bootstrap.Modal.getInstance(modal)?.hide();
        });
    }
});

// ======================================
// MOBILE MENU CLOSE ON LINK CLICK
// ======================================

const navbarCollapse = document.querySelector('.navbar-collapse');
const navLinks2 = document.querySelectorAll('.navbar-nav .nav-link');

navLinks2.forEach(link => {
    link.addEventListener('click', function() {
        if (navbarCollapse.classList.contains('show')) {
            const bsCollapse = new bootstrap.Collapse(navbarCollapse, {
                toggle: false
            });
            bsCollapse.hide();
        }
    });
});

// ======================================
// LOADING ANIMATION
// ======================================

window.addEventListener('load', function() {
    document.body.style.opacity = '1';
});

document.body.style.opacity = '0';
document.body.style.transition = 'opacity 0.5s ease-in';

setTimeout(() => {
    document.body.style.opacity = '1';
}, 100);

// ======================================
// ACCESSIBILITY IMPROVEMENTS
// ======================================

// Skip to main content link
const skipLink = document.createElement('a');
skipLink.href = '#home';
skipLink.className = 'skip-to-main';
skipLink.textContent = 'Skip to main content';
skipLink.style.position = 'absolute';
skipLink.style.top = '-40px';
skipLink.style.left = '0';
skipLink.style.background = 'var(--primary-color)';
skipLink.style.color = 'var(--bg-darker)';
skipLink.style.padding = '8px 16px';
skipLink.style.textDecoration = 'none';
skipLink.style.zIndex = '999';

skipLink.addEventListener('focus', function() {
    this.style.top = '0';
});

skipLink.addEventListener('blur', function() {
    this.style.top = '-40px';
});

document.body.prepend(skipLink);

// ======================================
// INITIALIZATION
// ======================================

console.log('Portfolio initialized successfully');
