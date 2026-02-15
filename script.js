// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking a link
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            window.scrollTo({
                top: target.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// Scroll animations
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

// Observe elements for scroll animations
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.subject-card, .tutor-card, .step, .testimonial, .pricing-card, .contact-form, .contact-info');
    animatedElements.forEach(el => {
        el.classList.add('scroll-animate');
        observer.observe(el);
    });
});

// Search functionality
const searchButton = document.querySelector('.btn-find-tutor');
const searchInput = document.querySelector('.search-input input');
const locationInput = document.querySelector('.location-input input');

if (searchButton) {
    searchButton.addEventListener('click', () => {
        const subject = searchInput.value.trim();
        const location = locationInput.value.trim();
        
        if (subject || location) {
            // In a real app, this would trigger a search
            alert(`Searching for tutors in "${subject}" near "${location}"`);
        } else {
            alert('Please enter a subject and location');
        }
    });
}

// Form submission
const contactForm = document.querySelector('.contact-form form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form values
        const name = contactForm.querySelector('input[type="text"]').value;
        const email = contactForm.querySelector('input[type="email"]').value;
        const phone = contactForm.querySelector('input[type="tel"]').value;
        const message = contactForm.querySelector('textarea').value;
        
        // Simple validation
        if (name && email && message) {
            // In a real app, this would submit to a server
            alert('Thank you for your message! We will get back to you soon.');
            contactForm.reset();
        } else {
            alert('Please fill in all required fields.');
        }
    });
}

// Pricing card selection
const pricingCards = document.querySelectorAll('.pricing-card');
pricingCards.forEach(card => {
    card.addEventListener('click', (e) => {
        // Don't trigger if clicking the button
        if (!e.target.classList.contains('btn-primary')) {
            pricingCards.forEach(c => c.classList.remove('selected'));
            card.classList.add('selected');
        }
    });
});

// Enhanced testimonial carousel
let currentTestimonialIndex = 0;
const testimonials = document.querySelectorAll('.testimonial');
const dots = document.querySelectorAll('.dot');
const prevBtn = document.querySelector('.prev-btn');
const nextBtn = document.querySelector('.next-btn');

function showTestimonial(index) {
    // Hide all testimonials
    testimonials.forEach(testimonial => {
        testimonial.classList.remove('active');
    });

    // Remove active class from all dots
    dots.forEach(dot => {
        dot.classList.remove('active');
    });

    // Show the selected testimonial
    testimonials[index].classList.add('active');
    dots[index].classList.add('active');
    currentTestimonialIndex = index;
}

// Auto-rotate testimonials
function rotateTestimonials() {
    let nextIndex = (currentTestimonialIndex + 1) % testimonials.length;
    showTestimonial(nextIndex);
}

// Set up auto-rotation
let rotationInterval = setInterval(rotateTestimonials, 5000);

// Pause rotation when hovering over the testimonial container
const testimonialContainer = document.querySelector('.testimonial-container');
testimonialContainer.addEventListener('mouseenter', () => {
    clearInterval(rotationInterval);
});

// Resume rotation when leaving the testimonial container
testimonialContainer.addEventListener('mouseleave', () => {
    rotationInterval = setInterval(rotateTestimonials, 5000);
});

// Event listeners for manual controls
dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
        showTestimonial(index);
        clearInterval(rotationInterval); // Pause rotation
        rotationInterval = setInterval(rotateTestimonials, 5000); // Restart rotation
    });
});

if (prevBtn) {
    prevBtn.addEventListener('click', () => {
        let prevIndex = (currentTestimonialIndex - 1 + testimonials.length) % testimonials.length;
        showTestimonial(prevIndex);
        clearInterval(rotationInterval); // Pause rotation
        rotationInterval = setInterval(rotateTestimonials, 5000); // Restart rotation
    });
}

if (nextBtn) {
    nextBtn.addEventListener('click', () => {
        let nextIndex = (currentTestimonialIndex + 1) % testimonials.length;
        showTestimonial(nextIndex);
        clearInterval(rotationInterval); // Pause rotation
        rotationInterval = setInterval(rotateTestimonials, 5000); // Restart rotation
    });
});

// Header scroll effect
window.addEventListener('scroll', () => {
    const header = document.querySelector('.header');
    if (window.scrollY > 100) {
        header.style.padding = '0.5rem 0';
        header.style.background = 'rgba(255, 255, 255, 0.98)';
    } else {
        header.style.padding = '1rem 0';
        header.style.background = 'rgba(255, 255, 255, 0.95)';
    }
});

// Animation for stats counters
const statElements = document.querySelectorAll('.stat-item h3');
const statsSection = document.getElementById('home');

if (statsSection) {
    const observerForStats = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateValue(statElements[0], 0, 50000, 2000);
                animateValue(statElements[1], 0, 10000, 2000);
                animateValue(statElements[2], 0, 98, 2000);
                
                observerForStats.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    observerForStats.observe(statsSection);
}

function animateValue(element, start, end, duration) {
    let startTimestamp = null;
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        const value = Math.floor(progress * (end - start) + start);
        element.textContent = value.toLocaleString() + (element.textContent.includes('+') ? '+' : (element.textContent.includes('%') ? '%' : ''));
        
        if (progress < 1) {
            window.requestAnimationFrame(step);
        }
    };
    window.requestAnimationFrame(step);
}

// Parallax effect for hero section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallax = document.querySelector('.hero');
    if (parallax) {
        const speed = scrolled * 0.5;
        parallax.style.transform = `translateY(${speed}px)`;
    }
});

// Add hover effects to cards
document.querySelectorAll('.subject-card, .tutor-card, .pricing-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-10px)';
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0)';
    });
});

// Initialize tooltips if needed
// This would be expanded in a production environment
document.addEventListener('DOMContentLoaded', () => {
    // Add any initialization code here
    console.log('TutorConnect website loaded successfully!');
});