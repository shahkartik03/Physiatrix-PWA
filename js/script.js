// Mobile Menu Toggle
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// Appointment Modal
const appointmentModal = document.getElementById('appointmentModal');
const modalClose = document.getElementById('modalClose');
const modalOverlay = document.querySelector('.modal-overlay');
const btnWhatsApp = document.getElementById('btnWhatsApp');
const btnCall = document.getElementById('btnCall');
const appointmentForm = document.getElementById('appointmentForm');

// Open modal - using event delegation to handle dynamically generated buttons
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('btn-appointment')) {
        appointmentModal.classList.add('active');
        document.body.style.overflow = 'hidden';
        
        // Set minimum date to today
        const today = new Date().toISOString().split('T')[0];
        document.getElementById('preferredDate').setAttribute('min', today);
    }
});

// Close modal
const closeModal = () => {
    appointmentModal.classList.remove('active');
    document.body.style.overflow = 'auto';
    appointmentForm.reset();
};

modalClose.addEventListener('click', closeModal);
modalOverlay.addEventListener('click', closeModal);

// Close modal on Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && appointmentModal.classList.contains('active')) {
        closeModal();
    }
});

// WhatsApp Button
btnWhatsApp.addEventListener('click', () => {
    // Validate required fields
    const name = document.getElementById('patientName').value.trim();
    const phone = document.getElementById('patientPhone').value.trim();
    const condition = document.getElementById('patientCondition').value;

    if (!name || !phone || !condition) {
        alert('Please fill in all required fields (Name, Phone, and Condition)');
        return;
    }

    // Get form values
    const date = document.getElementById('preferredDate').value;
    const time = document.getElementById('preferredTime').value;
    const notes = document.getElementById('additionalNotes').value.trim();

    // Format WhatsApp message
    let message = `Hello, I would like to book an appointment.%0A%0A`;
    message += `*Name:* ${name}%0A`;
    message += `*Phone:* ${phone}%0A`;
    message += `*Condition:* ${condition}%0A`;
    
    if (date) {
        const formattedDate = new Date(date).toLocaleDateString('en-IN', { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
        });
        message += `*Preferred Date:* ${formattedDate}%0A`;
    }
    
    if (time) {
        message += `*Preferred Time:* ${time}%0A`;
    }
    
    if (notes) {
        message += `*Additional Notes:* ${notes}%0A`;
    }

    message += `%0AThank you!`;

    // Open WhatsApp with pre-filled message
    const clinicPhone = siteContent.site.whatsapp.replace('+', '');
    const whatsappURL = `https://wa.me/${clinicPhone}?text=${message}`;
    window.open(whatsappURL, '_blank');

    // Close modal after a short delay
    setTimeout(() => {
        closeModal();
    }, 500);
});

// Call Button
btnCall.addEventListener('click', () => {
    const clinicPhoneCall = siteContent.site.phoneFormatted;
    window.location.href = `tel:${clinicPhoneCall}`;
});

// Testimonial Carousel
const carousel = {
    track: document.querySelector('.carousel-track'),
    cards: document.querySelectorAll('.testimonial-card'),
    dots: document.querySelectorAll('.dot'),
    prevBtn: document.querySelector('.carousel-prev'),
    nextBtn: document.querySelector('.carousel-next'),
    currentIndex: 0,
    autoRotateInterval: null,
    isHovered: false,

    init() {
        if (!this.track || !this.cards.length) return;

        // Arrow navigation
        this.prevBtn.addEventListener('click', () => this.prev());
        this.nextBtn.addEventListener('click', () => this.next());

        // Dot navigation
        this.dots.forEach(dot => {
            dot.addEventListener('click', () => {
                const index = parseInt(dot.dataset.index);
                this.goToSlide(index);
            });
        });

        // Pause on hover
        const carouselContainer = document.querySelector('.testimonial-carousel');
        carouselContainer.addEventListener('mouseenter', () => {
            this.isHovered = true;
            this.stopAutoRotate();
        });

        carouselContainer.addEventListener('mouseleave', () => {
            this.isHovered = false;
            this.startAutoRotate();
        });

        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowLeft') this.prev();
            if (e.key === 'ArrowRight') this.next();
        });

        // Start auto-rotation
        this.startAutoRotate();
    },

    goToSlide(index) {
        this.currentIndex = index;
        const offset = -index * 100;
        this.track.style.transform = `translateX(${offset}%)`;

        // Update dots
        this.dots.forEach(dot => dot.classList.remove('active'));
        this.dots[index].classList.add('active');
    },

    next() {
        this.currentIndex = (this.currentIndex + 1) % this.cards.length;
        this.goToSlide(this.currentIndex);
    },

    prev() {
        this.currentIndex = (this.currentIndex - 1 + this.cards.length) % this.cards.length;
        this.goToSlide(this.currentIndex);
    },

    startAutoRotate() {
        this.stopAutoRotate();
        this.autoRotateInterval = setInterval(() => {
            if (!this.isHovered) {
                this.next();
            }
        }, 6000); // 6 seconds
    },

    stopAutoRotate() {
        if (this.autoRotateInterval) {
            clearInterval(this.autoRotateInterval);
            this.autoRotateInterval = null;
        }
    }
};

// Initialize carousel when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => carousel.init());
} else {
    carousel.init();
}

// Sticky Navigation
let lastScroll = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        navbar.style.boxShadow = '0 5px 20px rgba(0,0,0,0.1)';
    } else {
        navbar.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
    }
    
    lastScroll = currentScroll;
});

// Pricing Plans
const pricingData = [
    {
        title: 'Basic Plan',
        price: '₹800',
        description: 'Perfect for trying out physiotherapy',
        sessions: 1,
        consultation: false,
        features: [
            '1 Physiotherapy Session',
            'Basic Pain Assessment',
            'Exercise Recommendations',
            'Treatment Duration: 45-60 mins'
        ]
    },
    {
        title: 'Standard Plan',
        price: '₹7,200',
        description: 'Most popular for recovery',
        sessions: 10,
        consultation: true,
        features: [
            '10 Physiotherapy Sessions',
            'Initial Consultation Included',
            'Personalized Treatment Plan',
            'Progress Tracking',
            'Exercise Program',
            'WhatsApp Support'
        ],
        featured: true
    },
    {
        title: 'Premium Plan',
        price: '₹15,000',
        description: 'Comprehensive recovery program',
        sessions: 20,
        consultation: true,
        features: [
            '20 Physiotherapy Sessions',
            'Initial Consultation Included',
            'Comprehensive Treatment Plan',
            'Advanced Manual Therapy',
            'Customized Exercise Program',
            'Priority WhatsApp Support'
        ]
    }
];

function renderPricing() {
    const pricingGrid = document.getElementById('pricingGrid');
    
    pricingGrid.innerHTML = pricingData.map(plan => `
        <div class="pricing-card ${plan.featured ? 'featured' : ''}">
            ${plan.featured ? '<div class="popular-badge">Most Popular</div>' : ''}
            <div class="pricing-header">
                <h3>${plan.title}</h3>
                <p class="plan-description">${plan.description}</p>
            </div>
            <div class="pricing-price">
                <span class="price">${plan.price}</span>
                <span class="sessions-info">${plan.sessions} Session${plan.sessions > 1 ? 's' : ''}</span>
            </div>
            <div class="consultation-badge ${plan.consultation ? 'included' : 'not-included'}">
                <i class="fas ${plan.consultation ? 'fa-check-circle' : 'fa-times-circle'}"></i>
                Consultation ${plan.consultation ? 'Included' : 'Not Included'}
            </div>
            <ul class="pricing-features">
                ${plan.features.map(feature => `<li><i class="fas fa-check"></i> ${feature}</li>`).join('')}
            </ul>
            <button class="pricing-btn btn-appointment">Book Now</button>
        </div>
    `).join('');
}

// Initialize pricing
document.addEventListener('DOMContentLoaded', () => {
    renderPricing();
});

// Smooth Scroll for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Active Navigation Link on Scroll
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-menu a');

window.addEventListener('scroll', () => {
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
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Form Submissions
const newsletterForms = document.querySelectorAll('.newsletter-form form, .footer-subscribe');
newsletterForms.forEach(form => {
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = form.querySelector('input[type="email"]').value;
        alert(`Thank you for subscribing with ${email}! We'll keep you updated.`);
        form.reset();
    });
});

// Intersection Observer for Fade In Animation
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll(
        '.service-card, .info-card, .detailed-service-card, .contact-card, .pricing-card'
    );
    
    animatedElements.forEach(el => {
        observer.observe(el);
    });
});

// Marquee Animation Enhancement
const marqueeContent = document.querySelector('.marquee-content');
if (marqueeContent) {
    // Clone the content to create seamless loop
    const marqueeHTML = marqueeContent.innerHTML;
    marqueeContent.innerHTML += marqueeHTML;
}

// Contact Cards Click Enhancement
document.querySelectorAll('.contact-card').forEach(card => {
    card.addEventListener('click', (e) => {
        if (!e.target.closest('a')) {
            const link = card.querySelector('a');
            if (link) {
                window.location.href = link.href;
            }
        }
    });
});

// Add loading animation to buttons
document.querySelectorAll('button').forEach(button => {
    button.addEventListener('click', function() {
        if (!this.classList.contains('loading')) {
            this.classList.add('loading');
            setTimeout(() => {
                this.classList.remove('loading');
            }, 1000);
        }
    });
});

// FAQ Accordion
document.querySelectorAll('.faq-question').forEach(question => {
    question.addEventListener('click', () => {
        const faqItem = question.parentElement;
        const isActive = faqItem.classList.contains('active');
        
        // Close all FAQ items
        document.querySelectorAll('.faq-item').forEach(item => {
            item.classList.remove('active');
        });
        
        // Open clicked item if it wasn't active
        if (!isActive) {
            faqItem.classList.add('active');
        }
    });
});

// Console welcome message
console.log('%cPhyseo Physiotherapy Website', 'color: #159895; font-size: 24px; font-weight: bold;');
console.log('%cWelcome to our physiotherapy center!', 'color: #666; font-size: 14px;');
console.log('%cTo enable Instagram feed, follow setup instructions in SETUP-GUIDE.html', 'color: #159895; font-size: 12px;');
// ========================================
// CONTENT RENDERING FUNCTIONS
// ========================================

// Render all content from content.js on page load
document.addEventListener('DOMContentLoaded', () => {
    if (typeof siteContent !== 'undefined') {
        renderAllContent();
    } else {
        console.error('Content configuration not loaded');
    }
});

function renderAllContent() {
    renderTopBar();
    renderNavigation();
    renderHeroSection();
    renderAboutSection();
    renderDoctorsSection();
    renderServicesSection();
    renderProcessSection();
    renderTestimonialsHeader();
    renderPricingHeader();
    renderFAQSection();
    renderContactSection();
    renderFooter();
    
    // Initialize existing functionality
    renderPricing();
    carousel.init();
    carousel.startAutoRotate();
    cloneMarqueeContent();
}

function renderTopBar() {
    const { phone, phoneFormatted, address, socialLinks } = siteContent.site;
    
    const topBarLeft = document.querySelector('.top-bar-left');
    if (topBarLeft) {
        topBarLeft.innerHTML = `
            <span><i class="fas fa-map-marker-alt"></i> ${address}</span>
            <span><i class="fas fa-phone"></i> ${phone}</span>
        `;
    }
    
    const topBarRight = document.querySelector('.top-bar-right');
    if (topBarRight) {
        topBarRight.innerHTML = `
            <a href="${socialLinks.whatsapp}" target="_blank"><i class="fab fa-whatsapp"></i></a>
            <a href="${socialLinks.instagram}" target="_blank"><i class="fab fa-instagram"></i></a>
            <a href="${socialLinks.googleMaps}" target="_blank"><i class="fas fa-map-marker-alt"></i></a>
        `;
    }
}

function renderNavigation() {
    const logo = document.querySelector('.logo h1');
    if (logo) {
        logo.textContent = siteContent.site.name;
    }
    
    // Update page title
    document.title = siteContent.site.title;
}

function renderHeroSection() {
    const { label, title, description } = siteContent.hero;
    const { phone, phoneFormatted, whatsapp } = siteContent.site;
    
    const heroSection = document.querySelector('.hero-text');
    if (heroSection) {
        heroSection.innerHTML = `
            <span class="label">${label}</span>
            <h1 class="hero-title">${title.main}<span class="highlight">${title.highlight}</span>${title.end}</h1>
            <p class="hero-description">${description}</p>
            <div class="hero-contact">
                <div class="contact-item">
                    <i class="fab fa-whatsapp"></i>
                    <a href="https://wa.me/${whatsapp}">WhatsApp: ${phone}</a>
                </div>
                <div class="contact-item">
                    <i class="fas fa-phone"></i>
                    <a href="tel:${phoneFormatted}">Call: ${phone}</a>
                </div>
            </div>
        `;
    }
}

function renderAboutSection() {
    const { label, title, paragraphs, mission, stats } = siteContent.about;
    
    const aboutText = document.querySelector('.about-text');
    if (aboutText) {
        const paragraphsHTML = paragraphs.map(p => `<p>${p}</p>`).join('');
        
        aboutText.innerHTML = `
            <span class="section-label">${label}</span>
            <h2 class="section-title">${title.main}<span class="stylized">${title.highlight}</span>${title.end}</h2>
            ${paragraphsHTML}
            <div class="about-mission">
                <h3>${mission.title}</h3>
                <p>${mission.text}</p>
            </div>
        `;
    }
    
    const statsContainer = document.querySelector('.about-stats');
    if (statsContainer) {
        statsContainer.innerHTML = stats.map(stat => `
            <div class="stat-item">
                <h3>${stat.value}</h3>
                <p>${stat.label}</p>
            </div>
        `).join('');
    }
}

function renderDoctorsSection() {
    const { label, title, description, team } = siteContent.doctors;
    
    const header = document.querySelector('.doctors-section .section-header');
    if (header) {
        header.innerHTML = `
            <span class="section-label">${label}</span>
            <h2 class="section-title">${title.main}<span class="stylized">${title.highlight}</span>${title.end}</h2>
            <p class="section-description">${description}</p>
        `;
    }
    
    const grid = document.querySelector('.doctors-grid');
    if (grid) {
        grid.innerHTML = team.map(doctor => `
            <div class="doctor-card">
                <div class="doctor-image">
                    <img src="${doctor.image}" alt="${doctor.name}">
                </div>
                <div class="doctor-info">
                    <h3>${doctor.name}</h3>
                    <span class="doctor-qualification">${doctor.qualification}</span>
                    <p class="doctor-specialty">${doctor.specialty}</p>
                    <p class="doctor-description">${doctor.description}</p>
                </div>
            </div>
        `).join('');
    }
}

function renderServicesSection() {
    const { label, title, list } = siteContent.services;
    
    const header = document.querySelector('.services-section .section-header');
    if (header) {
        header.innerHTML = `
            <span class="section-label">${label}</span>
            <h2 class="section-title">${title.main}<span class="stylized">${title.highlight}</span>${title.end}</h2>
        `;
    }
    
    const grid = document.querySelector('.services-grid');
    if (grid) {
        grid.innerHTML = list.map(service => `
            <div class="service-card">
                <div class="service-image">
                    <img src="${service.image}" alt="${service.title}">
                </div>
                <div class="service-content">
                    <h4>${service.title}</h4>
                    <p>${service.subtitle}</p>
                </div>
            </div>
        `).join('');
    }
}

function renderProcessSection() {
    const { label, title, steps } = siteContent.process;
    
    const header = document.querySelector('.process-section .section-header');
    if (header) {
        header.innerHTML = `
            <span class="section-label">${label}</span>
            <h2 class="section-title">${title.main}<span class="stylized">${title.highlight}</span>${title.end}</h2>
        `;
    }
    
    const stepsContainer = document.querySelector('.process-steps');
    if (stepsContainer) {
        stepsContainer.innerHTML = steps.map(step => `
            <div class="process-step">
                <div class="step-number">${step.number}</div>
                <div class="step-icon">
                    <i class="fas ${step.icon}"></i>
                </div>
                <h3>${step.title}</h3>
                <p>${step.description}</p>
            </div>
        `).join('');
    }
}

function renderTestimonialsHeader() {
    const { label, title, description } = siteContent.testimonials;
    
    const header = document.querySelector('.testimonials-section .section-header');
    if (header) {
        header.innerHTML = `
            <span class="section-label">${label}</span>
            <h2 class="section-title">${title.main}<span class="stylized">${title.highlight}</span>${title.end}</h2>
            <p class="section-description">${description}</p>
        `;
    }
}

function renderPricingHeader() {
    const { label, title, description } = siteContent.pricing;
    
    const header = document.querySelector('.pricing-section .section-header');
    if (header) {
        header.innerHTML = `
            <span class="section-label">${label}</span>
            <h2 class="section-title">${title.main}<span class="stylized">${title.highlight}</span>${title.end}</h2>
            <p class="section-description">${description}</p>
        `;
    }
}

function renderFAQSection() {
    const { label, title, description, questions } = siteContent.faq;
    
    const header = document.querySelector('.faq-section .section-header');
    if (header) {
        header.innerHTML = `
            <span class="section-label">${label}</span>
            <h2 class="section-title">${title.main}<span class="stylized">${title.highlight}</span>${title.end}</h2>
            <p class="section-description">${description}</p>
        `;
    }
    
    const grid = document.querySelector('.faq-grid');
    if (grid) {
        grid.innerHTML = questions.map(faq => `
            <div class="faq-item">
                <div class="faq-question">
                    <h3>${faq.question}</h3>
                    <i class="fas fa-chevron-down"></i>
                </div>
                <div class="faq-answer">
                    <p>${faq.answer}</p>
                </div>
            </div>
        `).join('');
        
        // Re-attach FAQ click handlers
        document.querySelectorAll('.faq-question').forEach(question => {
            question.addEventListener('click', () => {
                const faqItem = question.parentElement;
                const isActive = faqItem.classList.contains('active');
                
                document.querySelectorAll('.faq-item').forEach(item => {
                    item.classList.remove('active');
                });
                
                if (!isActive) {
                    faqItem.classList.add('active');
                }
            });
        });
    }
}

function renderContactSection() {
    const { title, description, info } = siteContent.contact;
    
    const header = document.querySelector('.contact-section h2');
    if (header) {
        header.textContent = title;
    }
    
    const desc = document.querySelector('.contact-section > .container > p');
    if (desc) {
        desc.textContent = description;
    }
    
    const infoContainer = document.querySelector('.contact-info');
    if (infoContainer) {
        infoContainer.innerHTML = Object.values(info).map(item => `
            <div class="contact-card">
                <div class="contact-card-icon">
                    <i class="fas ${item.icon}"></i>
                </div>
                <h3>${item.title}</h3>
                <p>${item.value}</p>
                ${item.link ? `<a href="${item.link}" target="_blank">Get Directions <i class="fas fa-arrow-right"></i></a>` : ''}
            </div>
        `).join('');
    }
}

function renderFooter() {
    const { description, quickLinks, copyright } = siteContent.footer;
    const { name, phone, phoneFormatted, address, socialLinks } = siteContent.site;
    
    const footer = document.querySelector('.footer');
    if (footer) {
        const footerContent = footer.querySelector('.footer-content');
        if (footerContent) {
            footerContent.innerHTML = `
                <div class="footer-about">
                    <h3>${name}</h3>
                    <p>${description}</p>
                </div>
                <div class="footer-links">
                    <h4>Quick Links</h4>
                    <ul>
                        ${quickLinks.map(link => `<li><a href="${link.href}">${link.text}</a></li>`).join('')}
                    </ul>
                </div>
                <div class="footer-contact">
                    <h4>Contact Us</h4>
                    <p><i class="fas fa-phone"></i> ${phone}</p>
                    <p><i class="fas fa-map-marker-alt"></i> ${address}</p>
                    <div class="footer-social">
                        <a href="${socialLinks.whatsapp}" target="_blank"><i class="fab fa-whatsapp"></i></a>
                        <a href="${socialLinks.instagram}" target="_blank"><i class="fab fa-instagram"></i></a>
                        <a href="${socialLinks.googleMaps}" target="_blank"><i class="fas fa-map-marker-alt"></i></a>
                    </div>
                </div>
            `;
        }
        
        const footerBottom = footer.querySelector('.footer-bottom p');
        if (footerBottom) {
            footerBottom.textContent = copyright;
        }
    }
}