/* =============================================
   PropertyBhandar — Advanced JavaScript Engine
   ============================================= */

document.addEventListener('DOMContentLoaded', () => {

    // =========================================
    // 1. TRANSLATION ENGINE (Hindi / English)
    // =========================================
    let currentLang = localStorage.getItem('pb-lang') || 'en';

    const langToggle = document.getElementById('lang-toggle');
    const langLabel = document.getElementById('lang-label');

    function applyLanguage(lang) {
        currentLang = lang;
        localStorage.setItem('pb-lang', lang);

        // Update all elements with data-en / data-hi
        document.querySelectorAll('[data-en][data-hi]').forEach(el => {
            const text = el.getAttribute(`data-${lang}`);
            if (text !== null) {
                // For elements that might have child elements (like spans inside), 
                // only update if they have no element children or are leaf nodes
                if (el.children.length === 0 || el.tagName === 'BUTTON' || el.tagName === 'A' || el.tagName === 'H1' || el.tagName === 'H2' || el.tagName === 'H3' || el.tagName === 'H4') {
                    // Preserve inner HTML elements like icons
                    const icons = el.querySelectorAll('i, span.nav-badge, span.highlight');
                    if (icons.length > 0 && el.children.length > 0) {
                        // Check if this is a simple text element
                        const hasOnlyTextAndIcons = Array.from(el.childNodes).every(
                            node => node.nodeType === 3 || node.tagName === 'I' || 
                            (node.tagName === 'SPAN' && (node.classList.contains('nav-badge') || node.classList.contains('highlight') || node.classList.contains('lang-icon')))
                        );
                        if (!hasOnlyTextAndIcons) {
                            el.textContent = text;
                        }
                    } else {
                        el.textContent = text;
                    }
                } else {
                    el.textContent = text;
                }
            }
        });

        // Update placeholders
        document.querySelectorAll('[data-placeholder-en][data-placeholder-hi]').forEach(el => {
            el.placeholder = el.getAttribute(`data-placeholder-${lang}`);
        });

        // Update select options
        document.querySelectorAll('select option[data-en][data-hi]').forEach(opt => {
            opt.textContent = opt.getAttribute(`data-${lang}`);
        });

        // Update lang label
        if (langLabel) {
            langLabel.textContent = lang === 'en' ? 'हिंदी' : 'English';
        }

        // Update HTML lang attribute
        document.documentElement.lang = lang === 'en' ? 'en' : 'hi';
    }

    if (langToggle) {
        langToggle.addEventListener('click', () => {
            const newLang = currentLang === 'en' ? 'hi' : 'en';
            applyLanguage(newLang);
            showToast(newLang === 'hi' ? 'भाषा हिंदी में बदल दी गई!' : 'Language switched to English!');
        });
    }

    // Apply saved language on load
    applyLanguage(currentLang);


    // =========================================
    // 2. DARK MODE TOGGLE
    // =========================================
    const themeToggle = document.getElementById('theme-toggle');
    const savedTheme = localStorage.getItem('pb-theme');

    if (savedTheme === 'dark') {
        document.body.classList.add('dark-mode');
        if (themeToggle) themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    }

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            document.body.classList.toggle('dark-mode');
            const isDark = document.body.classList.contains('dark-mode');
            localStorage.setItem('pb-theme', isDark ? 'dark' : 'light');
            themeToggle.innerHTML = isDark ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
            showToast(isDark 
                ? (currentLang === 'hi' ? 'डार्क मोड चालू' : 'Dark mode enabled') 
                : (currentLang === 'hi' ? 'लाइट मोड चालू' : 'Light mode enabled'));
        });
    }


    // =========================================
    // 3. NAVBAR SCROLL EFFECT
    // =========================================
    const navbar = document.getElementById('navbar');

    window.addEventListener('scroll', () => {
        if (navbar) {
            navbar.classList.toggle('scrolled', window.scrollY > 50);
        }
    });


    // =========================================
    // 4. MOBILE HAMBURGER MENU
    // =========================================
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    const mobileOverlay = document.getElementById('mobile-overlay');

    function closeMenu() {
        hamburger?.classList.remove('active');
        navMenu?.classList.remove('open');
        mobileOverlay?.classList.remove('active');
        document.body.style.overflow = '';
    }

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            const isOpen = navMenu.classList.contains('open');
            if (isOpen) {
                closeMenu();
            } else {
                hamburger.classList.add('active');
                navMenu.classList.add('open');
                mobileOverlay.classList.add('active');
                document.body.style.overflow = 'hidden';
            }
        });
    }

    mobileOverlay?.addEventListener('click', closeMenu);

    // Close menu on nav link click
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', closeMenu);
    });


    // =========================================
    // 5. SEARCH WIDGET TABS
    // =========================================
    const widgetTabs = document.querySelectorAll('.widget-tabs .tab-btn');
    widgetTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            widgetTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
        });
    });

    // Toggle Buy/Rent
    const toggleBtns = document.querySelectorAll('.toggle-group .toggle-btn');
    toggleBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            toggleBtns.forEach(t => t.classList.remove('active'));
            btn.classList.add('active');
        });
    });


    // =========================================
    // 6. PROPERTY FILTER TABS
    // =========================================
    const filterTabs = document.querySelectorAll('.filter-tab');
    const propertyCards = document.querySelectorAll('.property-card');

    filterTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            filterTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            const filter = tab.getAttribute('data-filter');

            propertyCards.forEach(card => {
                const type = card.getAttribute('data-type');
                if (filter === 'all' || type === filter) {
                    card.style.display = '';
                    // Re-trigger reveal animation
                    setTimeout(() => card.classList.add('visible'), 50);
                } else {
                    card.style.display = 'none';
                    card.classList.remove('visible');
                }
            });
        });
    });


    // =========================================
    // 7. WISHLIST / LIKE BUTTON
    // =========================================
    document.querySelectorAll('.property-wishlist').forEach(btn => {
        btn.addEventListener('click', function (e) {
            e.stopPropagation();
            const icon = this.querySelector('i');
            const isLiked = this.classList.contains('liked');

            if (isLiked) {
                this.classList.remove('liked');
                icon.classList.replace('fas', 'far');
                showToast(currentLang === 'hi' ? 'विशलिस्ट से हटाया गया' : 'Removed from wishlist');
            } else {
                this.classList.add('liked');
                icon.classList.replace('far', 'fas');
                showToast(currentLang === 'hi' ? 'विशलिस्ट में जोड़ा गया ❤️' : 'Added to wishlist ❤️');
            }
        });
    });


    // =========================================
    // 8. PROPERTY COMPARISON TOOL
    // =========================================
    const compareBar = document.getElementById('compare-bar');
    const compareItemsContainer = document.getElementById('compare-items');
    const btnCompareNow = document.getElementById('btn-compare-now');
    const compareModalOverlay = document.getElementById('compare-modal-overlay');
    const closeCompareModal = document.getElementById('close-compare-modal');
    let comparedProperties = [];

    // Property data for comparison
    const propertyData = {
        'Godrej Evergreen Square': { price: '₹ 1.25 Cr', location: 'Hinjewadi, Pune', type: 'Apartment', area: '1450 sq.ft', bhk: '3 BHK', status: 'Under Construction' },
        'Skyline Premium Villas': { price: '₹ 2.8 Cr', location: 'Besa, Nagpur', type: 'Villa', area: '3200 sq.ft', bhk: '4 BHK', status: 'Ready to Move' },
        'Altura Heights Tower B': { price: '₹ 89 Lacs', location: 'Dharampeth, Nagpur', type: 'Apartment', area: '1100 sq.ft', bhk: '2 BHK', status: 'New Launch' },
        'Green Valley Plots': { price: '₹ 45 Lacs', location: 'Wardha Road, Nagpur', type: 'Plot', area: '2000 sq.ft', bhk: 'N/A', status: 'Ready' },
        'Stax Business Tower': { price: '₹ 1.5 Cr', location: 'Civil Lines, Nagpur', type: 'Commercial', area: '2500 sq.ft', bhk: 'Office', status: 'Ready to Move' },
        'Palace Grand Residences': { price: '₹ 3.5 Cr', location: 'Koregaon Park, Pune', type: 'Villa', area: '4500 sq.ft', bhk: '5 BHK', status: 'Under Construction' }
    };

    document.querySelectorAll('.btn-compare').forEach(btn => {
        btn.addEventListener('click', function () {
            const propName = this.getAttribute('data-property');

            if (this.classList.contains('active')) {
                // Remove from comparison
                comparedProperties = comparedProperties.filter(p => p !== propName);
                this.classList.remove('active');
                this.textContent = currentLang === 'hi' ? 'तुलना करें' : 'Compare';
            } else {
                if (comparedProperties.length >= 3) {
                    showToast(currentLang === 'hi' ? 'अधिकतम 3 प्रॉपर्टी तुलना कर सकते हैं' : 'Maximum 3 properties can be compared');
                    return;
                }
                comparedProperties.push(propName);
                this.classList.add('active');
                this.textContent = currentLang === 'hi' ? '✓ जोड़ा गया' : '✓ Added';
            }

            updateCompareBar();
        });
    });

    function updateCompareBar() {
        if (comparedProperties.length > 0) {
            compareBar.classList.add('visible');
        } else {
            compareBar.classList.remove('visible');
        }

        // Rebuild compare items
        const label = compareItemsContainer.querySelector('span');
        compareItemsContainer.innerHTML = '';
        compareItemsContainer.appendChild(label);

        comparedProperties.forEach(name => {
            const chip = document.createElement('div');
            chip.className = 'compare-item-chip';
            chip.innerHTML = `${name} <span class="remove-compare" data-property="${name}">&times;</span>`;
            compareItemsContainer.appendChild(chip);
        });

        // Remove from compare via chip
        document.querySelectorAll('.remove-compare').forEach(rm => {
            rm.addEventListener('click', () => {
                const propName = rm.getAttribute('data-property');
                comparedProperties = comparedProperties.filter(p => p !== propName);

                // Update compare button state
                document.querySelectorAll('.btn-compare').forEach(btn => {
                    if (btn.getAttribute('data-property') === propName) {
                        btn.classList.remove('active');
                        btn.textContent = currentLang === 'hi' ? 'तुलना करें' : 'Compare';
                    }
                });

                updateCompareBar();
            });
        });
    }

    // Open comparison modal
    btnCompareNow?.addEventListener('click', () => {
        if (comparedProperties.length < 2) {
            showToast(currentLang === 'hi' ? 'कम से कम 2 प्रॉपर्टी चुनें' : 'Select at least 2 properties');
            return;
        }
        buildCompareTable();
        compareModalOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    });

    closeCompareModal?.addEventListener('click', () => {
        compareModalOverlay.classList.remove('active');
        document.body.style.overflow = '';
    });

    compareModalOverlay?.addEventListener('click', (e) => {
        if (e.target === compareModalOverlay) {
            compareModalOverlay.classList.remove('active');
            document.body.style.overflow = '';
        }
    });

    function buildCompareTable() {
        const table = document.getElementById('compare-table');
        const thead = table.querySelector('thead tr');
        const tbody = table.querySelector('tbody');

        // Clear existing property columns
        while (thead.children.length > 1) thead.removeChild(thead.lastChild);

        // Add property name headers
        comparedProperties.forEach(name => {
            const th = document.createElement('th');
            th.textContent = name;
            th.style.color = 'var(--primary)';
            thead.appendChild(th);
        });

        // Rebuild tbody
        const features = ['price', 'location', 'type', 'area', 'bhk', 'status'];
        const featureLabels = {
            en: ['Price', 'Location', 'Type', 'Area', 'BHK', 'Status'],
            hi: ['मूल्य', 'स्थान', 'प्रकार', 'क्षेत्रफल', 'BHK', 'स्थिति']
        };

        tbody.innerHTML = '';
        features.forEach((feature, idx) => {
            const tr = document.createElement('tr');
            const labelTd = document.createElement('td');
            labelTd.style.fontWeight = '600';
            labelTd.textContent = featureLabels[currentLang][idx];
            tr.appendChild(labelTd);

            comparedProperties.forEach(name => {
                const td = document.createElement('td');
                td.textContent = propertyData[name]?.[feature] || 'N/A';
                tr.appendChild(td);
            });

            tbody.appendChild(tr);
        });
    }


    // =========================================
    // 9. EMI CALCULATOR
    // =========================================
    const loanAmountSlider = document.getElementById('loan-amount');
    const interestRateSlider = document.getElementById('interest-rate');
    const loanTenureSlider = document.getElementById('loan-tenure');
    const loanAmountDisplay = document.getElementById('loan-amount-display');
    const interestRateDisplay = document.getElementById('interest-rate-display');
    const loanTenureDisplay = document.getElementById('loan-tenure-display');
    const emiResult = document.getElementById('emi-result');
    const emiTotal = document.getElementById('emi-total');
    const emiChart = document.getElementById('emi-chart');

    function formatINR(num) {
        if (num >= 10000000) return '₹ ' + (num / 10000000).toFixed(2) + ' Cr';
        if (num >= 100000) return '₹ ' + (num / 100000).toFixed(2) + ' Lacs';
        return '₹ ' + num.toLocaleString('en-IN');
    }

    function calculateEMI() {
        if (!loanAmountSlider) return;

        const P = parseFloat(loanAmountSlider.value);
        const r = parseFloat(interestRateSlider.value) / 12 / 100;
        const n = parseInt(loanTenureSlider.value) * 12;

        // Display values
        loanAmountDisplay.textContent = formatINR(P);
        interestRateDisplay.textContent = parseFloat(interestRateSlider.value).toFixed(1) + '%';
        loanTenureDisplay.textContent = parseInt(loanTenureSlider.value) + (currentLang === 'hi' ? ' वर्ष' : ' Years');

        // EMI Formula: E = P * r * (1+r)^n / ((1+r)^n - 1)
        let emi;
        if (r === 0) {
            emi = P / n;
        } else {
            emi = P * r * Math.pow(1 + r, n) / (Math.pow(1 + r, n) - 1);
        }

        const totalPayment = emi * n;
        const totalInterest = totalPayment - P;
        const principalPct = (P / totalPayment * 100).toFixed(1);

        emiResult.textContent = formatINR(Math.round(emi));
        emiTotal.textContent = formatINR(Math.round(totalPayment));

        // Update pie chart
        if (emiChart) {
            emiChart.style.setProperty('--principal-pct', principalPct + '%');
        }

        // Update slider track colors
        updateSliderTrack(loanAmountSlider);
        updateSliderTrack(interestRateSlider);
        updateSliderTrack(loanTenureSlider);
    }

    function updateSliderTrack(slider) {
        const min = parseFloat(slider.min);
        const max = parseFloat(slider.max);
        const val = parseFloat(slider.value);
        const pct = ((val - min) / (max - min)) * 100;
        slider.style.background = `linear-gradient(to right, #1B5E20 0%, #8B1A1A ${pct}%, #e0e0e0 ${pct}%)`;
    }

    [loanAmountSlider, interestRateSlider, loanTenureSlider].forEach(slider => {
        if (slider) {
            slider.addEventListener('input', calculateEMI);
        }
    });

    // Initial calculation
    calculateEMI();


    // =========================================
    // 10. TESTIMONIAL CAROUSEL
    // =========================================
    const testimonialTrack = document.getElementById('testimonial-track');
    const carouselDots = document.querySelectorAll('.carousel-dot');
    let currentTestimonial = 0;
    let testimonialInterval;

    function goToTestimonial(index) {
        if (!testimonialTrack) return;
        const cards = testimonialTrack.querySelectorAll('.testimonial-card');
        if (index >= cards.length) index = 0;
        if (index < 0) index = cards.length - 1;

        currentTestimonial = index;
        testimonialTrack.style.transform = `translateX(-${index * 100}%)`;

        carouselDots.forEach((dot, i) => {
            dot.classList.toggle('active', i === index);
        });
    }

    function startTestimonialAutoplay() {
        testimonialInterval = setInterval(() => {
            goToTestimonial(currentTestimonial + 1);
        }, 5000);
    }

    carouselDots.forEach(dot => {
        dot.addEventListener('click', () => {
            clearInterval(testimonialInterval);
            goToTestimonial(parseInt(dot.getAttribute('data-index')));
            startTestimonialAutoplay();
        });
    });

    if (testimonialTrack) {
        startTestimonialAutoplay();
    }

    // Touch/swipe support for testimonial carousel
    let touchStartX = 0;
    let touchEndX = 0;

    testimonialTrack?.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    testimonialTrack?.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        const diff = touchStartX - touchEndX;
        if (Math.abs(diff) > 50) {
            clearInterval(testimonialInterval);
            if (diff > 0) {
                goToTestimonial(currentTestimonial + 1);
            } else {
                goToTestimonial(currentTestimonial - 1);
            }
            startTestimonialAutoplay();
        }
    }, { passive: true });


    // =========================================
    // 11. STATS COUNTER ANIMATION
    // =========================================
    const statNumbers = document.querySelectorAll('.stat-number');
    let statsAnimated = false;

    function animateCounters() {
        if (statsAnimated) return;

        statNumbers.forEach(num => {
            const target = parseInt(num.getAttribute('data-target'));
            const duration = 2000;
            const step = target / (duration / 16);
            let current = 0;

            const counter = setInterval(() => {
                current += step;
                if (current >= target) {
                    current = target;
                    clearInterval(counter);
                }
                num.textContent = Math.floor(current).toLocaleString('en-IN') + '+';
            }, 16);
        });

        statsAnimated = true;
    }


    // =========================================
    // 12. SCROLL REVEAL ANIMATION
    // =========================================
    const revealElements = document.querySelectorAll('.reveal');

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');

                // Trigger stat counter when stats section is visible
                if (entry.target.classList.contains('stats-bar') || 
                    entry.target.closest('.stats-section')) {
                    animateCounters();
                }

                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));


    // =========================================
    // 13. BUILDERS HORIZONTAL SCROLL
    // =========================================
    const buildersTrack = document.getElementById('builders-track');
    const buildersScrollLeft = document.getElementById('builders-scroll-left');
    const buildersScrollRight = document.getElementById('builders-scroll-right');

    buildersScrollLeft?.addEventListener('click', () => {
        buildersTrack?.scrollBy({ left: -280, behavior: 'smooth' });
    });

    buildersScrollRight?.addEventListener('click', () => {
        buildersTrack?.scrollBy({ left: 280, behavior: 'smooth' });
    });


    // =========================================
    // 14. BACK TO TOP BUTTON
    // =========================================
    const backToTop = document.getElementById('back-to-top');

    window.addEventListener('scroll', () => {
        if (backToTop) {
            backToTop.classList.toggle('visible', window.scrollY > 500);
        }
    });

    backToTop?.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });


    // =========================================
    // 15. SMOOTH ANCHOR SCROLLING
    // =========================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });


    // =========================================
    // 16. ACTIVE NAV LINK ON SCROLL
    // =========================================
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-menu a[href^="#"]');

    window.addEventListener('scroll', () => {
        let currentSection = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            if (window.scrollY >= sectionTop) {
                currentSection = '#' + section.id;
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === currentSection) {
                link.classList.add('active');
            }
        });
    });


    // =========================================
    // 17. NEWSLETTER FORM
    // =========================================
    const newsletterForm = document.getElementById('newsletter-form');
    newsletterForm?.addEventListener('submit', (e) => {
        e.preventDefault();
        const input = newsletterForm.querySelector('input[type="email"]');
        if (input && input.value) {
            showToast(currentLang === 'hi' 
                ? '🎉 सफलतापूर्वक सदस्यता ली गई!' 
                : '🎉 Successfully subscribed!');
            input.value = '';
        }
    });


    // =========================================
    // 18. SEARCH FUNCTIONALITY
    // =========================================
    const searchBtn = document.getElementById('search-btn');
    const locationInput = document.getElementById('location-input');

    searchBtn?.addEventListener('click', () => {
        const query = locationInput?.value?.trim();
        if (query) {
            showToast(currentLang === 'hi' 
                ? `"${query}" के लिए खोज रहे हैं...` 
                : `Searching for "${query}"...`);
        } else {
            showToast(currentLang === 'hi' 
                ? 'कृपया एक स्थान दर्ज करें' 
                : 'Please enter a location');
        }
    });

    // Search on Enter key
    locationInput?.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            searchBtn?.click();
        }
    });


    // =========================================
    // 19. TOAST NOTIFICATION SYSTEM
    // =========================================
    const toastEl = document.getElementById('toast');
    let toastTimeout;

    function showToast(message, duration = 3000) {
        if (!toastEl) return;
        clearTimeout(toastTimeout);
        toastEl.textContent = message;
        toastEl.classList.add('visible');
        toastTimeout = setTimeout(() => {
            toastEl.classList.remove('visible');
        }, duration);
    }


    // =========================================
    // 20. KEYBOARD SHORTCUTS
    // =========================================
    document.addEventListener('keydown', (e) => {
        // Alt + L: Toggle language
        if (e.altKey && e.key === 'l') {
            e.preventDefault();
            langToggle?.click();
        }
        // Alt + D: Toggle dark mode
        if (e.altKey && e.key === 'd') {
            e.preventDefault();
            themeToggle?.click();
        }
        // Escape: Close modals
        if (e.key === 'Escape') {
            compareModalOverlay?.classList.remove('active');
            document.body.style.overflow = '';
            closeMenu();
        }
    });



    // =========================================
    // 22. VIEW DETAILS BUTTON HANDLER
    // =========================================
    document.querySelectorAll('.btn-details').forEach(btn => {
        btn.addEventListener('click', function () {
            const card = this.closest('.property-card');
            const title = card?.querySelector('.property-title')?.textContent;
            showToast(currentLang === 'hi' 
                ? `${title} — विवरण पृष्ठ जल्द आ रहा है!` 
                : `${title} — Details page coming soon!`);
        });
    });


    // =========================================
    // 23. VIEW BUILDER BUTTON HANDLER
    // =========================================
    document.querySelectorAll('.btn-view-builder').forEach(btn => {
        btn.addEventListener('click', function () {
            const card = this.closest('.builder-card');
            const name = card?.querySelector('h3')?.textContent;
            showToast(currentLang === 'hi' 
                ? `${name} के प्रोजेक्ट जल्द आ रहे हैं!` 
                : `${name} projects coming soon!`);
        });
    });


    // =========================================
    // 24. CITY CARD CLICK HANDLER
    // =========================================
    document.querySelectorAll('.city-card').forEach(card => {
        card.addEventListener('click', () => {
            const cityName = card.querySelector('h3')?.textContent;
            showToast(currentLang === 'hi' 
                ? `${cityName} की प्रॉपर्टी जल्द दिखाई जाएंगी!` 
                : `${cityName} properties coming soon!`);
        });
    });


    // =========================================
    // 25. EXPLORE TOURS BUTTON
    // =========================================
    document.querySelector('.btn-explore-tours')?.addEventListener('click', () => {
        showToast(currentLang === 'hi' 
            ? '🏠 वर्चुअल टूर जल्द उपलब्ध होगा!' 
            : '🏠 Virtual tours coming soon!');
    });

    // Play button overlay
    document.querySelector('.play-btn-overlay')?.addEventListener('click', () => {
        showToast(currentLang === 'hi' 
            ? '▶️ वीडियो टूर जल्द उपलब्ध होगा!' 
            : '▶️ Video tour coming soon!');
    });


    // =========================================
    // 26. LOGIN BUTTON
    // =========================================
    document.querySelector('.nav-login-btn')?.addEventListener('click', (e) => {
        e.preventDefault();
        showToast(currentLang === 'hi' 
            ? '🔐 लॉगिन पेज जल्द आ रहा है!' 
            : '🔐 Login page coming soon!');
    });

    // =========================================
    // 27. PRICE TREND CHART
    // =========================================
    const ctx = document.getElementById('priceTrendChart');
    let priceChart;

    if (ctx) {
        const chartData = {
            Pune: {
                labels: ['2020', '2021', '2022', '2023', '2024'],
                data: [4500, 4800, 5200, 6100, 7500],
                borderColor: '#1B5E20'
            },
            Nagpur: {
                labels: ['2020', '2021', '2022', '2023', '2024'],
                data: [3200, 3400, 3900, 4500, 5200],
                borderColor: '#8B1A1A'
            },
            Mumbai: {
                labels: ['2020', '2021', '2022', '2023', '2024'],
                data: [15000, 15500, 16800, 18500, 22000],
                borderColor: '#C5961D'
            }
        };

        const initChart = (city) => {
            const data = chartData[city];
            
            if (priceChart) priceChart.destroy();
            
            const isDarkMode = document.body.classList.contains('dark-mode');
            const gridColor = isDarkMode ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)';
            const textColor = isDarkMode ? '#a0aec0' : '#555555';

            priceChart = new Chart(ctx, {
                type: 'line',
                data: {
                    labels: data.labels,
                    datasets: [{
                        label: currentLang === 'hi' ? `${city} (मूल्य/वर्ग फुट)` : `${city} (Price/sq.ft)`,
                        data: data.data,
                        borderColor: data.borderColor,
                        backgroundColor: data.borderColor + '33',
                        borderWidth: 3,
                        pointBackgroundColor: '#fff',
                        pointBorderColor: data.borderColor,
                        pointBorderWidth: 2,
                        pointRadius: 5,
                        fill: true,
                        tension: 0.4
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    scales: {
                        y: {
                            grid: { color: gridColor },
                            ticks: { color: textColor }
                        },
                        x: {
                            grid: { display: false },
                            ticks: { color: textColor }
                        }
                    },
                    plugins: {
                        legend: {
                            labels: { color: textColor, font: { family: "'Outfit', sans-serif" } }
                        },
                        tooltip: {
                            backgroundColor: isDarkMode ? '#161b22' : '#fff',
                            titleColor: isDarkMode ? '#fff' : '#000',
                            bodyColor: isDarkMode ? '#ccc' : '#555',
                            borderColor: data.borderColor,
                            borderWidth: 1,
                            padding: 10
                        }
                    }
                }
            });
        };

        // Init default
        initChart('Pune');

        // Tab click handlers
        document.querySelectorAll('.chart-tab').forEach(tab => {
            tab.addEventListener('click', () => {
                document.querySelectorAll('.chart-tab').forEach(t => t.classList.remove('active'));
                tab.classList.add('active');
                initChart(tab.getAttribute('data-city'));
            });
        });

        // Re-render chart on theme toggle to update colors
        themeToggle?.addEventListener('click', () => {
            setTimeout(() => {
                const activeCity = document.querySelector('.chart-tab.active')?.getAttribute('data-city') || 'Pune';
                initChart(activeCity);
            }, 100); // small delay to let body class update
        });
    }

    // =========================================
    // 28. COMMUTE TIME CALCULATOR
    // =========================================
    const btnCalcCommute = document.getElementById('btn-calc-commute');
    const commuteFrom = document.getElementById('commute-from');
    const commuteTo = document.getElementById('commute-to');
    const commuteResult = document.getElementById('commute-result');

    btnCalcCommute?.addEventListener('click', () => {
        const fromVal = commuteFrom.value.trim();
        const toVal = commuteTo.value.trim();

        if (!fromVal || !toVal) {
            showToast(currentLang === 'hi' 
                ? 'कृपया दोनों स्थान दर्ज करें' 
                : 'Please enter both locations');
            return;
        }

        // Simulate calculation
        btnCalcCommute.textContent = currentLang === 'hi' ? 'गणना कर रहा है...' : 'Calculating...';
        btnCalcCommute.style.opacity = '0.7';

        setTimeout(() => {
            // Generate random plausible numbers based on input length just for simulation
            const hash = (fromVal + toVal).length;
            const distance = (Math.max(5, hash % 35) + Math.random() * 5).toFixed(1);
            const carTime = Math.round(distance * 2.5); // avg 2.5 mins per km in city
            const transitTime = Math.round(distance * 3.8); 

            document.getElementById('commute-distance').textContent = `${distance} km`;
            document.getElementById('commute-car-time').textContent = `${carTime} min`;
            document.getElementById('commute-transit-time').textContent = `${transitTime} min`;

            commuteResult.style.display = 'block';
            
            btnCalcCommute.textContent = currentLang === 'hi' ? 'यात्रा का समय निकालें' : 'Calculate Travel Time';
            btnCalcCommute.style.opacity = '1';
        }, 1200);
    });

    // =========================================
    // 29. PROPERTY DETAILS: FLOOR PLAN TABS
    // =========================================
    const fpTabs = document.querySelectorAll('.fp-tab');
    if (fpTabs.length > 0) {
        fpTabs.forEach(tab => {
            tab.addEventListener('click', () => {
                fpTabs.forEach(t => t.classList.remove('active'));
                tab.classList.add('active');
                
                // Demo logic to change the text based on tab selected
                const fpInfoTitle = document.querySelector('.fp-info h3');
                const fpInfoPrice = document.querySelector('.fp-info p:last-child');
                const isHindi = document.documentElement.lang === 'hi';
                
                if (tab.textContent.includes('3 BHK')) {
                    if (fpInfoTitle) fpInfoTitle.textContent = isHindi ? '3 BHK लक्जरी अपार्टमेंट' : '3 BHK Luxury Apartment';
                    if (fpInfoPrice) fpInfoPrice.innerHTML = isHindi ? '<strong>मूल्य:</strong> ₹ 1.65 Cr' : '<strong>Price:</strong> ₹ 1.65 Cr';
                } else {
                    if (fpInfoTitle) fpInfoTitle.textContent = isHindi ? '2 BHK लक्जरी अपार्टमेंट' : '2 BHK Luxury Apartment';
                    if (fpInfoPrice) fpInfoPrice.innerHTML = isHindi ? '<strong>मूल्य:</strong> ₹ 1.25 Cr' : '<strong>Price:</strong> ₹ 1.25 Cr';
                }
            });
        });
    }

});
