/* ==========================================================================
   MITHRAA PLATE DECORATION - INTERACTIVE LOGIC
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // --- Initialize Features ---
    initFallingPetals();
    initHeroShowcase();
    initStickyHeader();
    initScrollSpy();
    initMobileMenu();
    initScrollReveal();
    initStatsCounter();
    initTestimonialSlider();
    initGalleryLightbox();
    initContactForm();
});

/* ==========================================================================
   1. FALLING PETALS GENERATOR
   ========================================================================== */
function initFallingPetals() {
    const container = document.getElementById('petals-container');
    if (!container) return;

    // Detect user reduced motion preference
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return;
    }

    const petalCount = 30;
    const petalTypes = ['rose-petal', 'marigold-petal', 'green-leaf'];

    for (let i = 0; i < petalCount; i++) {
        const petal = document.createElement('div');
        const type = petalTypes[Math.floor(Math.random() * petalTypes.length)];
        
        petal.classList.add('petal', type);
        
        // Randomize positioning, size and animation properties
        const size = Math.random() * 12 + 10; // 10px to 22px
        petal.style.width = `${size}px`;
        
        // Keep proportional aspect ratios based on type
        if (type === 'marigold-petal') {
            petal.style.height = `${size}px`;
        } else {
            petal.style.height = `${size * 1.5}px`; // longer for rose petal/leaf
        }

        petal.style.left = `${Math.random() * 100}%`;
        
        const delay = Math.random() * 15; // stagger entry up to 15s
        const duration = Math.random() * 10 + 8; // fall speed 8s to 18s
        
        petal.style.animationDelay = `-${delay}s`; // negative delay so particles start mid-air
        petal.style.animationDuration = `${duration}s`;
        petal.style.animationName = 'fall-and-sway';
        petal.style.animationTimingFunction = 'linear';
        petal.style.animationIterationCount = 'infinite';
        
        container.appendChild(petal);
    }
}

/* ==========================================================================
   1.a HERO SHOWCASE ROTATOR
   ========================================================================== */
function initHeroShowcase() {
    const stack = document.getElementById('hero-image-stack');
    if (!stack) return;

    const cards = Array.from(stack.querySelectorAll('.showcase-card'));
    if (cards.length <= 1) return;

    let current = 0;
    cards.forEach((c, i) => {
        if (i === 0) c.classList.add('showcase-card-active');
    });

    setInterval(() => {
        cards[current].classList.remove('showcase-card-active');
        current = (current + 1) % cards.length;
        cards[current].classList.add('showcase-card-active');
    }, 4500);
}

/* ==========================================================================
   1.b SCROLLSPY / ACTIVE NAV HIGHLIGHT
   ========================================================================== */
function initScrollSpy() {
    const navLinks = document.querySelectorAll('.nav-item-link');
    if (!navLinks || navLinks.length === 0) return;

    // Map href -> element
    const sections = [];
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href && href.startsWith('#')) {
            const target = document.querySelector(href);
            if (target) sections.push({ id: href, link, target });
        }
    });

    if (sections.length === 0) return;

    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -40% 0px', // trigger when section crosses 40% from bottom
        threshold: 0
    };

    const onIntersect = (entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = `#${entry.target.id}`;
                navLinks.forEach(l => l.classList.remove('active'));
                const matched = sections.find(s => s.id === id);
                if (matched) matched.link.classList.add('active');
            }
        });
    };

    const observer = new IntersectionObserver(onIntersect, observerOptions);
    sections.forEach(s => observer.observe(s.target));

    // Also update active state on click immediately for snappy feedback
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            // remove active from all then add to clicked link
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
        });
    });
}

/* ==========================================================================
   2. STICKY HEADER SCROLL EFFECT
   ========================================================================== */
function initStickyHeader() {
    const header = document.getElementById('main-header');
    if (!header) return;

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
}

/* ==========================================================================
   3. MOBILE NAVIGATION HAMBURGER MENU
   ========================================================================== */
function initMobileMenu() {
    const toggleBtn = document.getElementById('menu-toggle-btn');
    const navbar = document.getElementById('main-navbar');
    const navLinks = document.querySelectorAll('.nav-item-link');

    if (!toggleBtn || !navbar) return;

    // Toggle menu
    toggleBtn.addEventListener('click', () => {
        toggleBtn.classList.toggle('active');
        navbar.classList.toggle('active');
    });

    // Close menu when clicking nav links
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            toggleBtn.classList.remove('active');
            navbar.classList.remove('active');
        });
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!navbar.contains(e.target) && !toggleBtn.contains(e.target) && navbar.classList.contains('active')) {
            toggleBtn.classList.remove('active');
            navbar.classList.remove('active');
        }
    });
}

/* ==========================================================================
   4. SCROLL REVEAL (FADE-UP INTERSECTION OBSERVER)
   ========================================================================== */
function initScrollReveal() {
    const revealables = document.querySelectorAll('.reveal-fade-up');
    
    if (revealables.length === 0) return;

    const observerOptions = {
        root: null, // viewport
        threshold: 0.1, // trigger when 10% is visible
        rootMargin: '0px 0px -50px 0px' // offset bottom slightly
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                observer.unobserve(entry.target); // trigger animation once only
            }
        });
    }, observerOptions);

    revealables.forEach(el => {
        revealObserver.observe(el);
    });
}

/* ==========================================================================
   5. STATS COUNTER ANIMATION
   ========================================================================== */
function initStatsCounter() {
    const statsSection = document.getElementById('stats-counter-bar');
    if (!statsSection) return;

    const statNumbers = statsSection.querySelectorAll('.stat-number');
    let hasAnimated = false;

    const animateCounters = () => {
        statNumbers.forEach(stat => {
            const target = parseInt(stat.getAttribute('data-target'), 10);
            const duration = 2000; // 2 seconds animation
            const startTime = performance.now();

            const updateCount = (currentTime) => {
                const elapsed = currentTime - startTime;
                const progress = Math.min(elapsed / duration, 1);
                
                // Ease out quad formula
                const easeProgress = progress * (2 - progress);
                
                const currentValue = Math.floor(easeProgress * target);
                
                // Add positive suffix
                stat.textContent = `${currentValue}+`;

                if (progress < 1) {
                    requestAnimationFrame(updateCount);
                } else {
                    // Final value fallback
                    stat.textContent = `${target}+`;
                }
            };

            requestAnimationFrame(updateCount);
        });
    };

    // Observer to animate stats when visible
    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !hasAnimated) {
                animateCounters();
                hasAnimated = true;
                obs.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    observer.observe(statsSection);
}

/* ==========================================================================
   6. TESTIMONIALS SLIDER
   ========================================================================== */
function initTestimonialSlider() {
    const track = document.getElementById('testimonial-slider-track');
    const dotsContainer = document.getElementById('slider-dots-container');
    if (!track || !dotsContainer) return;

    const cards = track.querySelectorAll('.testimonial-card');
    const cardCount = cards.length;
    let currentIndex = 0;
    let autoSlideInterval;

    // Create navigation dots dynamically
    for (let i = 0; i < cardCount; i++) {
        const dot = document.createElement('button');
        dot.classList.add('dot');
        if (i === 0) dot.classList.add('active');
        dot.setAttribute('aria-label', `Go to testimonial slide ${i + 1}`);
        dotsContainer.appendChild(dot);
    }

    const dots = dotsContainer.querySelectorAll('.dot');

    const goToSlide = (index) => {
        track.style.transform = `translateX(-${index * 100}%)`;
        dots.forEach(d => d.classList.remove('active'));
        dots[index].classList.add('active');
        currentIndex = index;
    };

    const nextSlide = () => {
        let nextIdx = currentIndex + 1;
        if (nextIdx >= cardCount) nextIdx = 0;
        goToSlide(nextIdx);
    };

    // Start auto slide
    const startAutoSlide = () => {
        autoSlideInterval = setInterval(nextSlide, 5000); // slide every 5s
    };

    const stopAutoSlide = () => {
        clearInterval(autoSlideInterval);
    };

    // Event listeners for dots click
    dots.forEach((dot, idx) => {
        dot.addEventListener('click', () => {
            stopAutoSlide();
            goToSlide(idx);
            startAutoSlide(); // restart auto-scrolling
        });
    });

    // Pause/Resume auto-scroll on hover
    track.addEventListener('mouseenter', stopAutoSlide);
    track.addEventListener('mouseleave', startAutoSlide);

    startAutoSlide();
}

/* ==========================================================================
   7. GALLERY LIGHTBOX MODAL
   ========================================================================== */
function initGalleryLightbox() {
    const items = document.querySelectorAll('.gallery-item');
    const lightbox = document.getElementById('lightbox-modal');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCaption = document.getElementById('lightbox-caption');
    const closeBtn = document.getElementById('lightbox-close-btn');
    const prevBtn = document.getElementById('lightbox-prev-btn');
    const nextBtn = document.getElementById('lightbox-next-btn');

    if (!lightbox || items.length === 0) return;

    let currentIndex = 0;
    const imagesData = [];

    // Extract details of images
    items.forEach((item, index) => {
        const img = item.querySelector('.gallery-img');
        const category = item.querySelector('.gallery-category');
        
        imagesData.push({
            src: img.getAttribute('src'),
            alt: img.getAttribute('alt') || 'Plate Decoration',
            caption: category ? category.textContent : 'Mithraa Plate Decoration'
        });

        item.addEventListener('click', () => {
            openLightbox(index);
        });
    });

    const openLightbox = (index) => {
        currentIndex = index;
        updateLightboxContent();
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden'; // Lock background scroll
    };

    const closeLightbox = () => {
        lightbox.classList.remove('active');
        document.body.style.overflow = ''; // Release background scroll
    };

    const updateLightboxContent = () => {
        const currentData = imagesData[currentIndex];
        lightboxImg.setAttribute('src', currentData.src);
        lightboxImg.setAttribute('alt', currentData.alt);
        lightboxCaption.textContent = currentData.caption;
    };

    const showPrevImage = () => {
        currentIndex--;
        if (currentIndex < 0) currentIndex = imagesData.length - 1;
        updateLightboxContent();
    };

    const showNextImage = () => {
        currentIndex++;
        if (currentIndex >= imagesData.length) currentIndex = 0;
        updateLightboxContent();
    };

    // Event Listeners
    closeBtn.addEventListener('click', closeLightbox);
    prevBtn.addEventListener('click', showPrevImage);
    nextBtn.addEventListener('click', showNextImage);

    // Close on backdrop click
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('active')) return;
        
        if (e.key === 'Escape') {
            closeLightbox();
        } else if (e.key === 'ArrowLeft') {
            showPrevImage();
        } else if (e.key === 'ArrowRight') {
            showNextImage();
        }
    });
}

/* ==========================================================================
   8. CONTACT FORM SUBMISSION & FEEDBACK
   ========================================================================== */
function initContactForm() {
    const form = document.getElementById('booking-inquiry-form');
    const statusMsg = document.getElementById('form-submit-status');
    const submitBtn = document.getElementById('form-submit-btn');

    if (!form || !statusMsg) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        // Retrieve form fields
        const name = document.getElementById('contact-name').value.trim();
        const phone = document.getElementById('contact-phone').value.trim();
        const eventType = document.getElementById('contact-event-type').value;
        const date = document.getElementById('contact-date').value;
        const message = document.getElementById('contact-message').value.trim();

        // Basic validations
        if (!name || !phone || !eventType || !date) {
            showStatus('Please fill in all required fields.', 'error');
            return;
        }

        const phoneRegex = /^[0-9]{10}$/;
        if (!phoneRegex.test(phone.replace(/[\s-+]/g, ''))) {
            showStatus('Please enter a valid 10-digit mobile number.', 'error');
            return;
        }

        // Disable submit button during processing simulation
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending Inquiry...';

        // Simulate network request (1.5 seconds delay)
        setTimeout(() => {
            // Show success message
            showStatus(`Thank you, ${name}! Your inquiry for a ${eventType} decoration on ${date} has been sent successfully. We will call you soon!`, 'success');
            
            // Construct prefilled WhatsApp link to let the user send details on WhatsApp directly!
            const waText = `Hi Mithraa Plate Decoration, my name is ${name}. I would like to book a decoration for a ${eventType} on ${date}. ${message ? 'Additional Details: ' + message : ''}`;
            const waEncodedText = encodeURIComponent(waText);
            const waLink = `https://wa.me/919514130337?text=${waEncodedText}`;
            
            // Append a sub-message suggesting the user can also message on WhatsApp directly
            const waSuggestion = document.createElement('p');
            waSuggestion.style.marginTop = '0.75rem';
            waSuggestion.style.fontSize = '0.9rem';
            waSuggestion.innerHTML = `Or speed up booking by sending this info to our WhatsApp: <a href="${waLink}" target="_blank" rel="noopener" style="color: #25d366; font-weight: 800; text-decoration: underline;"><i class="fa-brands fa-whatsapp"></i> Chat directly</a>`;
            statusMsg.appendChild(waSuggestion);

            // Reset form fields
            form.reset();
            
            // Reset button state
            submitBtn.disabled = false;
            submitBtn.textContent = 'Send Inquiry';
        }, 1500);
    });

    const showStatus = (text, type) => {
        statusMsg.textContent = text;
        statusMsg.className = 'form-status'; // reset
        statusMsg.classList.add(type);
    };
}
