/**
 * HAYIR ELI - Modern Bağış Platformu
 * Advanced JavaScript with Stripe Integration
 */

// ==========================================
// CONFIGURATION
// ==========================================
const CONFIG = {
    // Stripe Public Key - Production'da gerçek key kullanılmalı
    stripePublicKey: 'pk_test_XXXXXXXXXXXXXXXXXXXX',
    currency: 'try',
    locale: 'tr',
    minimumDonation: 10,
    animationDuration: 300
};

// ==========================================
// DOM ELEMENTS
// ==========================================
const DOM = {
    // Header
    header: document.getElementById('header'),
    themeToggle: document.getElementById('themeToggle'),
    mobileMenuBtn: document.getElementById('mobileMenuBtn'),
    navMenu: document.getElementById('navMenu'),

    // Preloader
    preloader: document.getElementById('preloader'),

    // Slider
    sliderWrapper: document.querySelector('.slider-wrapper'),
    sliderPrev: document.getElementById('sliderPrev'),
    sliderNext: document.getElementById('sliderNext'),
    sliderDots: document.getElementById('sliderDots'),
    campaignSlides: document.querySelectorAll('.campaign-slide'),

    // Donation Form
    donationForm: document.getElementById('donationForm'),
    amountButtons: document.querySelectorAll('.amount-btn'),
    customAmountInput: document.getElementById('customAmount'),
    submitBtn: document.getElementById('submitBtn'),
    cardElement: document.getElementById('card-element'),
    cardErrors: document.getElementById('card-errors'),

    // Project Filter
    filterButtons: document.querySelectorAll('.filter-btn'),
    projectCards: document.querySelectorAll('.project-card'),

    // FAQ
    faqItems: document.querySelectorAll('.faq-item'),

    // Contact Form
    contactForm: document.getElementById('contactForm'),

    // Modals
    successModal: document.getElementById('successModal'),
    errorModal: document.getElementById('errorModal')
};

// ==========================================
// STATE MANAGEMENT
// ==========================================
const state = {
    currentSlide: 0,
    selectedAmount: 250,
    selectedCampaign: 'genel',
    donationType: 'once',
    isProcessing: false,
    theme: localStorage.getItem('theme') || 'light',
    stripe: null,
    cardElement: null
};

// ==========================================
// UTILITY FUNCTIONS
// ==========================================
const Utils = {
    // Format currency
    formatCurrency(amount) {
        return new Intl.NumberFormat('tr-TR', {
            style: 'currency',
            currency: 'TRY',
            minimumFractionDigits: 0
        }).format(amount);
    },

    // Format number with locale
    formatNumber(number) {
        return new Intl.NumberFormat('tr-TR').format(number);
    },

    // Validate email
    validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    },

    // Validate phone (Turkish format)
    validatePhone(phone) {
        const cleaned = phone.replace(/\D/g, '');
        return cleaned.length >= 10;
    },

    // Debounce function
    debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    },

    // Smooth scroll to element
    scrollTo(elementId) {
        const element = document.getElementById(elementId);
        if (element) {
            const headerHeight = DOM.header?.offsetHeight || 80;
            const elementPosition = element.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerHeight;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    },

    // Generate unique ID
    generateId() {
        return 'xxxx-xxxx-xxxx'.replace(/x/g, () =>
            Math.floor(Math.random() * 16).toString(16)
        );
    }
};

// ==========================================
// PRELOADER
// ==========================================
const Preloader = {
    init() {
        window.addEventListener('load', () => {
            setTimeout(() => {
                if (DOM.preloader) {
                    DOM.preloader.classList.add('loaded');
                    document.body.style.overflow = '';
                }
            }, 500);
        });
    }
};

// ==========================================
// THEME MANAGER
// ==========================================
const ThemeManager = {
    init() {
        // Set initial theme
        this.setTheme(state.theme);

        // Theme toggle button
        if (DOM.themeToggle) {
            DOM.themeToggle.addEventListener('click', () => {
                state.theme = state.theme === 'light' ? 'dark' : 'light';
                this.setTheme(state.theme);
                localStorage.setItem('theme', state.theme);
            });
        }

        // Listen for system preference changes
        window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
            if (!localStorage.getItem('theme')) {
                state.theme = e.matches ? 'dark' : 'light';
                this.setTheme(state.theme);
            }
        });
    },

    setTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        state.theme = theme;
    }
};

// ==========================================
// NAVIGATION
// ==========================================
const Navigation = {
    init() {
        // Mobile menu toggle
        if (DOM.mobileMenuBtn && DOM.navMenu) {
            DOM.mobileMenuBtn.addEventListener('click', () => {
                DOM.mobileMenuBtn.classList.toggle('active');
                DOM.navMenu.classList.toggle('active');
                document.body.style.overflow = DOM.navMenu.classList.contains('active') ? 'hidden' : '';
            });
        }

        // Close menu on link click
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                DOM.mobileMenuBtn?.classList.remove('active');
                DOM.navMenu?.classList.remove('active');
                document.body.style.overflow = '';
            });
        });

        // Header scroll effect
        window.addEventListener('scroll', Utils.debounce(() => {
            if (DOM.header) {
                DOM.header.classList.toggle('scrolled', window.scrollY > 50);
            }
        }, 10));

        // Smooth scroll for all anchor links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = anchor.getAttribute('href').slice(1);
                Utils.scrollTo(targetId);
            });
        });

        // Active nav link on scroll
        this.updateActiveNavLink();
        window.addEventListener('scroll', Utils.debounce(() => this.updateActiveNavLink(), 100));
    },

    updateActiveNavLink() {
        const sections = document.querySelectorAll('section[id]');
        const scrollPosition = window.scrollY + 100;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                document.querySelectorAll('.nav-link').forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }
};

// ==========================================
// CAMPAIGNS SLIDER
// ==========================================
const CampaignsSlider = {
    slidesPerView: 3,
    autoPlayInterval: null,

    init() {
        if (!DOM.sliderWrapper || !DOM.campaignSlides.length) return;

        this.updateSlidesPerView();
        this.createDots();
        this.bindEvents();
        this.startAutoPlay();

        window.addEventListener('resize', Utils.debounce(() => {
            this.updateSlidesPerView();
            this.goToSlide(0);
            this.createDots();
        }, 200));
    },

    updateSlidesPerView() {
        if (window.innerWidth < 768) {
            this.slidesPerView = 1;
        } else if (window.innerWidth < 1024) {
            this.slidesPerView = 2;
        } else {
            this.slidesPerView = 3;
        }
    },

    createDots() {
        if (!DOM.sliderDots) return;

        const totalDots = Math.ceil(DOM.campaignSlides.length / this.slidesPerView);
        DOM.sliderDots.innerHTML = '';

        for (let i = 0; i < totalDots; i++) {
            const dot = document.createElement('div');
            dot.classList.add('slider-dot');
            if (i === 0) dot.classList.add('active');
            dot.addEventListener('click', () => this.goToSlide(i));
            DOM.sliderDots.appendChild(dot);
        }
    },

    bindEvents() {
        if (DOM.sliderPrev) {
            DOM.sliderPrev.addEventListener('click', () => this.prev());
        }
        if (DOM.sliderNext) {
            DOM.sliderNext.addEventListener('click', () => this.next());
        }

        // Touch events for mobile
        let touchStartX = 0;
        let touchEndX = 0;

        DOM.sliderWrapper?.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
            this.stopAutoPlay();
        }, { passive: true });

        DOM.sliderWrapper?.addEventListener('touchend', (e) => {
            touchEndX = e.changedTouches[0].screenX;
            this.handleSwipe(touchStartX, touchEndX);
            this.startAutoPlay();
        }, { passive: true });

        // Pause on hover
        DOM.sliderWrapper?.addEventListener('mouseenter', () => this.stopAutoPlay());
        DOM.sliderWrapper?.addEventListener('mouseleave', () => this.startAutoPlay());
    },

    handleSwipe(startX, endX) {
        const diff = startX - endX;
        if (Math.abs(diff) > 50) {
            if (diff > 0) {
                this.next();
            } else {
                this.prev();
            }
        }
    },

    goToSlide(index) {
        const maxIndex = Math.ceil(DOM.campaignSlides.length / this.slidesPerView) - 1;
        state.currentSlide = Math.max(0, Math.min(index, maxIndex));

        const slideWidth = 100 / this.slidesPerView;
        const translateX = -(state.currentSlide * slideWidth * this.slidesPerView);

        DOM.sliderWrapper.style.transform = `translateX(${translateX}%)`;

        // Update dots
        document.querySelectorAll('.slider-dot').forEach((dot, i) => {
            dot.classList.toggle('active', i === state.currentSlide);
        });
    },

    next() {
        const maxIndex = Math.ceil(DOM.campaignSlides.length / this.slidesPerView) - 1;
        this.goToSlide(state.currentSlide >= maxIndex ? 0 : state.currentSlide + 1);
    },

    prev() {
        const maxIndex = Math.ceil(DOM.campaignSlides.length / this.slidesPerView) - 1;
        this.goToSlide(state.currentSlide <= 0 ? maxIndex : state.currentSlide - 1);
    },

    startAutoPlay() {
        this.stopAutoPlay();
        this.autoPlayInterval = setInterval(() => this.next(), 5000);
    },

    stopAutoPlay() {
        if (this.autoPlayInterval) {
            clearInterval(this.autoPlayInterval);
        }
    }
};

// ==========================================
// STRIPE INTEGRATION
// ==========================================
const StripePayment = {
    init() {
        // Check if Stripe is loaded
        if (typeof Stripe === 'undefined') {
            console.warn('Stripe.js not loaded. Using demo mode.');
            this.initDemoMode();
            return;
        }

        try {
            // Initialize Stripe
            state.stripe = Stripe(CONFIG.stripePublicKey);

            // Create Elements
            const elements = state.stripe.elements({
                locale: CONFIG.locale
            });

            // Custom styling for card element
            const style = {
                base: {
                    color: getComputedStyle(document.documentElement).getPropertyValue('--text-primary').trim() || '#0f172a',
                    fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                    fontSmoothing: 'antialiased',
                    fontSize: '16px',
                    '::placeholder': {
                        color: getComputedStyle(document.documentElement).getPropertyValue('--text-tertiary').trim() || '#94a3b8'
                    }
                },
                invalid: {
                    color: '#ef4444',
                    iconColor: '#ef4444'
                }
            };

            // Create card element
            state.cardElement = elements.create('card', { style });

            // Mount card element
            if (DOM.cardElement) {
                state.cardElement.mount('#card-element');

                // Handle real-time validation errors
                state.cardElement.on('change', (event) => {
                    if (DOM.cardErrors) {
                        DOM.cardErrors.textContent = event.error ? event.error.message : '';
                    }
                });
            }
        } catch (error) {
            console.error('Stripe initialization error:', error);
            this.initDemoMode();
        }
    },

    initDemoMode() {
        // Demo mode - show placeholder card input
        if (DOM.cardElement) {
            DOM.cardElement.innerHTML = `
                <div style="display: grid; gap: 10px;">
                    <input type="text" placeholder="Kart Numarası (Demo: 4242 4242 4242 4242)"
                           style="padding: 12px; border: 1px solid var(--border-color); border-radius: 6px; font-size: 14px;">
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px;">
                        <input type="text" placeholder="MM/YY"
                               style="padding: 12px; border: 1px solid var(--border-color); border-radius: 6px; font-size: 14px;">
                        <input type="text" placeholder="CVC"
                               style="padding: 12px; border: 1px solid var(--border-color); border-radius: 6px; font-size: 14px;">
                    </div>
                </div>
            `;
        }
    },

    async processPayment(paymentData) {
        if (state.isProcessing) return;
        state.isProcessing = true;

        try {
            // Show loading state
            if (DOM.submitBtn) {
                DOM.submitBtn.classList.add('loading');
                DOM.submitBtn.disabled = true;
            }

            // Demo mode simulation
            if (!state.stripe || !state.cardElement) {
                await this.simulatePayment(paymentData);
                return { success: true, paymentId: Utils.generateId() };
            }

            // Real Stripe payment flow
            const { paymentMethod, error } = await state.stripe.createPaymentMethod({
                type: 'card',
                card: state.cardElement,
                billing_details: {
                    name: paymentData.fullName,
                    email: paymentData.email,
                    phone: paymentData.phone
                }
            });

            if (error) {
                throw new Error(error.message);
            }

            // In production, send paymentMethod.id to your server
            // Server would then use Stripe API to create PaymentIntent and confirm
            console.log('Payment Method created:', paymentMethod.id);

            // Simulate server confirmation
            await this.simulatePayment(paymentData);

            return { success: true, paymentId: paymentMethod.id };

        } catch (error) {
            console.error('Payment error:', error);
            throw error;
        } finally {
            state.isProcessing = false;
            if (DOM.submitBtn) {
                DOM.submitBtn.classList.remove('loading');
                DOM.submitBtn.disabled = false;
            }
        }
    },

    async simulatePayment(paymentData) {
        // Simulate network delay
        await new Promise(resolve => setTimeout(resolve, 2000));

        // Simulate occasional failure (10% chance)
        if (Math.random() < 0.1) {
            throw new Error('Ödeme işlemi sırasında bir hata oluştu. Lütfen tekrar deneyin.');
        }

        // Store donation in localStorage (demo)
        const donations = JSON.parse(localStorage.getItem('donations') || '[]');
        donations.push({
            ...paymentData,
            id: Utils.generateId(),
            timestamp: new Date().toISOString(),
            status: 'completed'
        });
        localStorage.setItem('donations', JSON.stringify(donations));

        return true;
    }
};

// ==========================================
// DONATION FORM
// ==========================================
const DonationForm = {
    init() {
        if (!DOM.donationForm) return;

        this.bindAmountButtons();
        this.bindCampaignSelect();
        this.bindDonationType();
        this.bindFormSubmit();
        this.updateSubmitButton();
    },

    bindAmountButtons() {
        DOM.amountButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                DOM.amountButtons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                state.selectedAmount = parseInt(btn.dataset.amount);
                if (DOM.customAmountInput) {
                    DOM.customAmountInput.value = '';
                }
                this.updateSubmitButton();
            });
        });

        if (DOM.customAmountInput) {
            DOM.customAmountInput.addEventListener('input', (e) => {
                const value = parseInt(e.target.value);
                if (value >= CONFIG.minimumDonation) {
                    DOM.amountButtons.forEach(b => b.classList.remove('active'));
                    state.selectedAmount = value;
                    this.updateSubmitButton();
                }
            });

            DOM.customAmountInput.addEventListener('focus', () => {
                DOM.amountButtons.forEach(b => b.classList.remove('active'));
            });
        }
    },

    bindCampaignSelect() {
        document.querySelectorAll('input[name="campaign"]').forEach(input => {
            input.addEventListener('change', (e) => {
                state.selectedCampaign = e.target.value;
            });
        });

        // Handle campaign links from cards
        document.querySelectorAll('[data-campaign]').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const campaign = btn.dataset.campaign;
                if (campaign) {
                    const campaignInput = document.querySelector(`input[name="campaign"][value="${campaign}"]`);
                    if (campaignInput) {
                        campaignInput.checked = true;
                        state.selectedCampaign = campaign;
                    }
                }
            });
        });
    },

    bindDonationType() {
        document.querySelectorAll('input[name="donationType"]').forEach(input => {
            input.addEventListener('change', (e) => {
                state.donationType = e.target.value;
            });
        });
    },

    updateSubmitButton() {
        if (DOM.submitBtn) {
            const amountSpan = DOM.submitBtn.querySelector('.btn-amount');
            if (amountSpan) {
                amountSpan.textContent = Utils.formatCurrency(state.selectedAmount);
            }
        }
    },

    bindFormSubmit() {
        DOM.donationForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            // Validate form
            if (!this.validateForm()) {
                return;
            }

            // Collect form data
            const formData = {
                campaign: state.selectedCampaign,
                amount: state.selectedAmount,
                donationType: state.donationType,
                fullName: document.getElementById('fullName')?.value,
                email: document.getElementById('email')?.value,
                phone: document.getElementById('phone')?.value,
                anonymous: document.getElementById('anonymous')?.checked,
                newsletter: document.getElementById('newsletter')?.checked
            };

            try {
                // Process payment
                const result = await StripePayment.processPayment(formData);

                if (result.success) {
                    this.showSuccessModal(formData, result.paymentId);
                    DOM.donationForm.reset();
                    state.selectedAmount = 250;
                    DOM.amountButtons.forEach(b => b.classList.remove('active'));
                    document.querySelector('.amount-btn[data-amount="250"]')?.classList.add('active');
                    this.updateSubmitButton();
                }
            } catch (error) {
                this.showErrorModal(error.message);
            }
        });
    },

    validateForm() {
        const fullName = document.getElementById('fullName')?.value;
        const email = document.getElementById('email')?.value;
        const terms = document.getElementById('terms')?.checked;

        if (!fullName || fullName.length < 3) {
            this.showError('Lütfen geçerli bir ad soyad girin.');
            return false;
        }

        if (!email || !Utils.validateEmail(email)) {
            this.showError('Lütfen geçerli bir e-posta adresi girin.');
            return false;
        }

        if (!terms) {
            this.showError('Lütfen kullanım koşullarını kabul edin.');
            return false;
        }

        if (state.selectedAmount < CONFIG.minimumDonation) {
            this.showError(`Minimum bağış tutarı ${Utils.formatCurrency(CONFIG.minimumDonation)}'dir.`);
            return false;
        }

        return true;
    },

    showError(message) {
        if (DOM.cardErrors) {
            DOM.cardErrors.textContent = message;
            DOM.cardErrors.style.display = 'block';
            setTimeout(() => {
                DOM.cardErrors.textContent = '';
            }, 5000);
        } else {
            alert(message);
        }
    },

    showSuccessModal(formData, paymentId) {
        if (DOM.successModal) {
            const detailsEl = document.getElementById('modalDetails');
            if (detailsEl) {
                detailsEl.innerHTML = `
                    <p><strong>Bağış Miktarı:</strong> ${Utils.formatCurrency(formData.amount)}</p>
                    <p><strong>Kampanya:</strong> ${this.getCampaignName(formData.campaign)}</p>
                    <p><strong>İşlem No:</strong> ${paymentId}</p>
                    <p><strong>Tarih:</strong> ${new Date().toLocaleDateString('tr-TR')}</p>
                `;
            }
            DOM.successModal.classList.add('active');
        }
    },

    showErrorModal(message) {
        if (DOM.errorModal) {
            const errorMessage = document.getElementById('errorMessage');
            if (errorMessage) {
                errorMessage.textContent = message;
            }
            DOM.errorModal.classList.add('active');
        }
    },

    getCampaignName(campaign) {
        const names = {
            'genel': 'Genel Bağış',
            'egitim': 'Eğitim',
            'gida': 'Gıda',
            'saglik': 'Sağlık',
            'sukuyusu': 'Su Kuyusu',
            'kurban': 'Kurban'
        };
        return names[campaign] || campaign;
    }
};

// ==========================================
// PROJECT FILTER
// ==========================================
const ProjectFilter = {
    init() {
        if (!DOM.filterButtons.length) return;

        DOM.filterButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                const filter = btn.dataset.filter;

                // Update active button
                DOM.filterButtons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                // Filter projects
                DOM.projectCards.forEach(card => {
                    const category = card.dataset.category;
                    if (filter === 'all' || category === filter) {
                        card.classList.remove('hidden');
                        card.style.animation = 'fadeInUp 0.5s ease forwards';
                    } else {
                        card.classList.add('hidden');
                    }
                });
            });
        });
    }
};

// ==========================================
// FAQ ACCORDION
// ==========================================
const FAQ = {
    init() {
        DOM.faqItems.forEach(item => {
            const question = item.querySelector('.faq-question');
            if (question) {
                question.addEventListener('click', () => {
                    // Close other items
                    DOM.faqItems.forEach(other => {
                        if (other !== item) {
                            other.classList.remove('active');
                        }
                    });

                    // Toggle current item
                    item.classList.toggle('active');
                });
            }
        });
    }
};

// ==========================================
// CONTACT FORM
// ==========================================
const ContactForm = {
    init() {
        if (!DOM.contactForm) return;

        DOM.contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            const formData = {
                name: document.getElementById('contactName')?.value,
                email: document.getElementById('contactEmail')?.value,
                subject: document.getElementById('contactSubject')?.value,
                message: document.getElementById('contactMessage')?.value
            };

            // Validate
            if (!formData.name || !formData.email || !formData.message) {
                alert('Lütfen tüm zorunlu alanları doldurun.');
                return;
            }

            if (!Utils.validateEmail(formData.email)) {
                alert('Lütfen geçerli bir e-posta adresi girin.');
                return;
            }

            // Simulate sending
            const submitBtn = DOM.contactForm.querySelector('button[type="submit"]');
            if (submitBtn) {
                submitBtn.disabled = true;
                submitBtn.innerHTML = '<span class="btn-loader"></span> Gönderiliyor...';
            }

            await new Promise(resolve => setTimeout(resolve, 1500));

            alert('Mesajınız başarıyla gönderildi! En kısa sürede size dönüş yapacağız.');
            DOM.contactForm.reset();

            if (submitBtn) {
                submitBtn.disabled = false;
                submitBtn.innerHTML = '<span>Mesaj Gönder</span><span class="btn-icon">→</span>';
            }
        });
    }
};

// ==========================================
// MODALS
// ==========================================
const Modals = {
    init() {
        // Close buttons
        document.querySelectorAll('.modal-close, .modal-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.modal').forEach(modal => {
                    modal.classList.remove('active');
                });
            });
        });

        // Close on overlay click
        document.querySelectorAll('.modal-overlay').forEach(overlay => {
            overlay.addEventListener('click', () => {
                overlay.closest('.modal')?.classList.remove('active');
            });
        });

        // Close on Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                document.querySelectorAll('.modal').forEach(modal => {
                    modal.classList.remove('active');
                });
            }
        });
    }
};

// ==========================================
// ANIMATIONS
// ==========================================
const Animations = {
    init() {
        this.animateOnScroll();
        this.animateCounters();
        this.animateProgressBars();
    },

    animateOnScroll() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animated');
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        document.querySelectorAll('.animate-fade-in, .animate-fade-in-up').forEach(el => {
            observer.observe(el);
        });
    },

    animateCounters() {
        const counters = document.querySelectorAll('[data-count]');

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const counter = entry.target;
                    const target = parseInt(counter.dataset.count);
                    const duration = 2000;
                    const step = target / (duration / 16);
                    let current = 0;

                    const updateCounter = () => {
                        current += step;
                        if (current < target) {
                            counter.textContent = Utils.formatNumber(Math.floor(current));
                            requestAnimationFrame(updateCounter);
                        } else {
                            counter.textContent = Utils.formatNumber(target);
                        }
                    };

                    updateCounter();
                    observer.unobserve(counter);
                }
            });
        }, { threshold: 0.5 });

        counters.forEach(counter => observer.observe(counter));
    },

    animateProgressBars() {
        const progressBars = document.querySelectorAll('.progress-fill');

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const bar = entry.target;
                    const width = bar.style.width;
                    bar.style.width = '0%';

                    setTimeout(() => {
                        bar.style.width = width;
                    }, 100);

                    observer.unobserve(bar);
                }
            });
        }, { threshold: 0.5 });

        progressBars.forEach(bar => observer.observe(bar));
    }
};

// ==========================================
// PHONE INPUT FORMATTING
// ==========================================
const PhoneInput = {
    init() {
        const phoneInput = document.getElementById('phone');
        if (!phoneInput) return;

        phoneInput.addEventListener('input', (e) => {
            let value = e.target.value.replace(/\D/g, '');

            if (value.length > 0) {
                if (value.length <= 1) {
                    value = '0' + value.slice(0, 1);
                } else if (value.length <= 4) {
                    value = '0 (' + value.slice(1, 4);
                } else if (value.length <= 7) {
                    value = '0 (' + value.slice(1, 4) + ') ' + value.slice(4, 7);
                } else if (value.length <= 9) {
                    value = '0 (' + value.slice(1, 4) + ') ' + value.slice(4, 7) + ' ' + value.slice(7, 9);
                } else {
                    value = '0 (' + value.slice(1, 4) + ') ' + value.slice(4, 7) + ' ' + value.slice(7, 9) + ' ' + value.slice(9, 11);
                }
            }

            e.target.value = value;
        });
    }
};

// ==========================================
// INITIALIZE APPLICATION
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
    // Initialize all modules
    Preloader.init();
    ThemeManager.init();
    Navigation.init();
    CampaignsSlider.init();
    StripePayment.init();
    DonationForm.init();
    ProjectFilter.init();
    FAQ.init();
    ContactForm.init();
    Modals.init();
    Animations.init();
    PhoneInput.init();

    // Console welcome message
    console.log('%c🤲 Hayır Eli Platformuna Hoş Geldiniz! 🤲',
        'font-size: 20px; color: #10b981; font-weight: bold;');
    console.log('%cBağışlarınız ile hayatlara dokunuyorsunuz.',
        'font-size: 14px; color: #64748b;');
    console.log('%cDemo modu aktif - Gerçek ödeme işlemi yapılmayacaktır.',
        'font-size: 12px; color: #f59e0b;');
});

// ==========================================
// EXPORT FOR DEBUGGING
// ==========================================
window.HayirEli = {
    state,
    Utils,
    getDonationStats() {
        const donations = JSON.parse(localStorage.getItem('donations') || '[]');
        return {
            total: donations.length,
            totalAmount: donations.reduce((sum, d) => sum + d.amount, 0),
            averageAmount: donations.length > 0
                ? Math.round(donations.reduce((sum, d) => sum + d.amount, 0) / donations.length)
                : 0,
            campaigns: donations.reduce((acc, d) => {
                acc[d.campaign] = (acc[d.campaign] || 0) + d.amount;
                return acc;
            }, {})
        };
    }
};
