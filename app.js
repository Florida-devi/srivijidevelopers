/* ==========================================================================
   Sri Viji Developers - Client-Side Functionality Script
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================
    // 1. STICKY NAVBAR ON SCROLL & ACTIVE LINK STATE
    // ==========================================
    const navbar = document.querySelector('.navbar-custom');
    const navLinks = document.querySelectorAll('.navbar-custom .nav-link');
    const sections = document.querySelectorAll('section, header');

    function checkNavbarScroll() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }

    function checkActiveSection() {
        let scrollPos = window.scrollY + 120; // offset navbar height

        sections.forEach(section => {
            if (section.id) {
                const top = section.offsetTop;
                const height = section.offsetHeight;

                if (scrollPos >= top && scrollPos < top + height) {
                    navLinks.forEach(link => {
                        link.classList.remove('active');
                        if (link.getAttribute('href') === `#${section.id}`) {
                            link.classList.add('active');
                        }
                    });
                }
            }
        });
    }

    let lastScrollTop = 0;

    window.addEventListener('scroll', () => {
        checkNavbarScroll();
        checkActiveSection();
        
        let scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        const isNavbarExpanded = document.getElementById('navbarContent').classList.contains('show');
        
        if (scrollTop > lastScrollTop && scrollTop > 150) {
            // Scrolling down - hide navbar if mobile menu is not expanded
            if (!isNavbarExpanded) {
                navbar.style.transform = 'translateY(-100%)';
            }
        } else {
            // Scrolling up - show navbar
            navbar.style.transform = 'translateY(0)';
        }
        
        lastScrollTop = scrollTop <= 0 ? 0 : scrollTop; // prevent negative scroll positions
    });

    // Run on initial load
    checkNavbarScroll();
    checkActiveSection();

    // Collapse mobile menu after link click
    const navCollapse = document.getElementById('navbarContent');
    const bsCollapse = new bootstrap.Collapse(navCollapse, { toggle: false });
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (window.innerWidth < 992) { // Only collapse on mobile viewports
                bsCollapse.hide();
            }
        });
    });


    // ==========================================
    // 2. REVEAL SECTIONS ON SCROLL (Intersection Observer)
    // ==========================================
    const revealElements = document.querySelectorAll('.reveal-hidden');

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal-visible');
                observer.unobserve(entry.target); // Stop observing once revealed
            }
        });
    }, {
        threshold: 0.15, // trigger when 15% of section is visible
        rootMargin: "0px 0px -50px 0px"
    });

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });


    // ==========================================
    // 3. PROJECT DETAIL MODAL CAROUSEL / SLIDER
    // ==========================================
    
    // Slide state tracking
    const slideStates = {
        p1: { current: 0, total: 6, trackId: 'p1-track', dotsId: 'p1-dots', interval: null },
        p2: { current: 0, total: 6, trackId: 'p2-track', dotsId: 'p2-dots', interval: null },
        p3: { current: 0, total: 5, trackId: 'p3-track', dotsId: 'p3-dots', interval: null }
    };

    // Initialize dynamic dots
    function initDots() {
        Object.keys(slideStates).forEach(key => {
            const state = slideStates[key];
            const dotsContainer = document.getElementById(state.dotsId);
            if (dotsContainer) {
                dotsContainer.innerHTML = '';
                for (let i = 0; i < state.total; i++) {
                    const dot = document.createElement('div');
                    dot.className = `slider-dot ${i === 0 ? 'active' : ''}`;
                    dot.addEventListener('click', () => {
                        goToSlide(key, i);
                        resetAutoplay(key);
                    });
                    dotsContainer.appendChild(dot);
                }
            }
        });
    }

    function updateSliderPosition(key) {
        const state = slideStates[key];
        const track = document.getElementById(state.trackId);
        if (track) {
            const translatePercent = -(state.current * 100);
            track.style.transform = `translateX(${translatePercent}%)`;
        }

        // Update active dot styling
        const dotsContainer = document.getElementById(state.dotsId);
        if (dotsContainer) {
            const dots = dotsContainer.querySelectorAll('.slider-dot');
            dots.forEach((dot, index) => {
                if (index === state.current) {
                    dot.classList.add('active');
                } else {
                    dot.classList.remove('active');
                }
            });
        }
    }

    function goToSlide(key, index) {
        const state = slideStates[key];
        if (index < 0) {
            state.current = state.total - 1;
        } else if (index >= state.total) {
            state.current = 0;
        } else {
            state.current = index;
        }
        updateSliderPosition(key);
    }

    // Expose moveSlide globally for inline onclick handlers in HTML
    window.moveSlide = function(key, direction) {
        const state = slideStates[key];
        goToSlide(key, state.current + direction);
        resetAutoplay(key);
    };

    // Start auto advance for a project slider
    function startAutoplay(key) {
        if (slideStates[key].interval) clearInterval(slideStates[key].interval);
        slideStates[key].interval = setInterval(() => {
            goToSlide(key, slideStates[key].current + 1);
        }, 4000); // Change image every 4 seconds
    }

    // Stop auto advance
    function stopAutoplay(key) {
        if (slideStates[key].interval) {
            clearInterval(slideStates[key].interval);
            slideStates[key].interval = null;
        }
    }

    function resetAutoplay(key) {
        stopAutoplay(key);
        startAutoplay(key);
    }

    // Listen for Modal open/close events to manage autoplay resource usage
    const modals = ['project1Modal', 'project2Modal', 'project3Modal'];
    modals.forEach((modalId, idx) => {
        const key = `p${idx + 1}`;
        const modalEl = document.getElementById(modalId);
        if (modalEl) {
            modalEl.addEventListener('shown.bs.modal', () => {
                updateSliderPosition(key); // Refit size alignments
                startAutoplay(key);
            });
            modalEl.addEventListener('hidden.bs.modal', () => {
                stopAutoplay(key);
            });
        }
    });

    // Run dot building on load
    initDots();


    // ==========================================
    // 4. IMAGE LIGHTBOX GALLERY
    // ==========================================
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxClose = document.getElementById('lightboxClose');
    const galleryImages = document.querySelectorAll('.slider-slide img, .about-image-container img');

    galleryImages.forEach(img => {
        img.addEventListener('click', () => {
            lightbox.style.display = 'block';
            lightboxImg.src = img.src;
            lightboxImg.alt = img.alt;
        });
    });

    function closeLightbox() {
        lightbox.style.display = 'none';
    }

    lightboxClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => {
        if (e.target !== lightboxImg && e.target !== lightboxClose) {
            closeLightbox();
        }
    });

    // Close lightbox with Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && lightbox.style.display === 'block') {
            closeLightbox();
        }
    });


    // ==========================================
    // 5. CONTACT FORM VALIDATION & INTERACTIVE SIMULATION
    // ==========================================
    const contactForm = document.getElementById('contactForm');
    const statusMsg = document.getElementById('formStatusMsg');
    const submitBtn = document.getElementById('btn-submit-form');

    if (contactForm) {
        contactForm.addEventListener('submit', (event) => {
            event.preventDefault();
            
            // Hide previous message
            statusMsg.className = 'alert d-none';
            
            const name = document.getElementById('formName').value.trim();
            const phone = document.getElementById('formPhone').value.trim();
            const email = document.getElementById('formEmail').value.trim();
            const project = document.getElementById('formProject').value;
            const message = document.getElementById('formMessage').value.trim();
            
            // Basic validation check
            if (!name || !phone || !email || !project || !message) {
                showStatus('Please fill in all the required fields correctly.', 'alert-danger');
                return;
            }
            
            // Phone pattern check (10 digits)
            const phonePattern = /^[0-9]{10}$/;
            if (!phonePattern.test(phone)) {
                showStatus('Please enter a valid 10-digit mobile number.', 'alert-danger');
                return;
            }

            // Email check
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailPattern.test(email)) {
                showStatus('Please enter a valid email address.', 'alert-danger');
                return;
            }

            // Validation passed - Simulate submission
            submitBtn.disabled = true;
            submitBtn.innerHTML = 'Sending Request... <span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>';
            
            setTimeout(() => {
                // Success message
                statusMsg.className = 'alert alert-success';
                statusMsg.innerHTML = `
                    <h5 class="alert-heading fw-bold mb-2"><i class="bi bi-patch-check-fill me-2"></i>Request Sent Successfully!</h5>
                    <p class="mb-2">Thank you, <strong>${name}</strong>. Your callback request for <strong>${project}</strong> has been logged.</p>
                    <p class="mb-0 fs-8"><i class="bi bi-clock-history"></i> Our CRM Executive (Prithika) will reach out to you within 2 hours. Have a great day!</p>
                `;
                statusMsg.classList.remove('d-none');
                
                // Clear the form fields
                contactForm.reset();
                
                // Reset submit button
                submitBtn.disabled = false;
                submitBtn.innerHTML = 'Submit Request <i class="bi bi-send-fill"></i>';

                // Optional: Scroll to status message smoothly
                statusMsg.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

                // Construct and trigger WhatsApp redirect after 3 seconds for instant reach
                setTimeout(() => {
                    const waText = `Hello Sri Viji Developers, my name is ${name}. I am interested in ${project}. Phone: ${phone}. Msg: ${message}`;
                    const encodedText = encodeURIComponent(waText);
                    const waUrl = `https://wa.me/919363735292?text=${encodedText}`;
                    
                    // Ask if they want to chat directly on WhatsApp
                    const confirmWa = confirm("Would you also like to open WhatsApp to chat with us immediately?");
                    if (confirmWa) {
                        window.open(waUrl, '_blank');
                    }
                }, 1500);

            }, 1800);
        });
    }

    function showStatus(text, bootstrapClass) {
        statusMsg.className = `alert ${bootstrapClass}`;
        statusMsg.innerHTML = `<i class="bi bi-exclamation-triangle-fill me-2"></i> ${text}`;
        statusMsg.classList.remove('d-none');
        statusMsg.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
});
