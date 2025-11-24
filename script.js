// Smooth scrolling for navigation links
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

// Amount button selection
const amountButtons = document.querySelectorAll('.amount-btn');
const customAmountInput = document.getElementById('customAmount');
let selectedAmount = null;

amountButtons.forEach(button => {
    button.addEventListener('click', function() {
        // Remove active class from all buttons
        amountButtons.forEach(btn => btn.classList.remove('active'));

        // Add active class to clicked button
        this.classList.add('active');

        // Set selected amount
        selectedAmount = parseInt(this.getAttribute('data-amount'));

        // Clear custom amount input
        customAmountInput.value = '';
    });
});

// Custom amount input handler
customAmountInput.addEventListener('input', function() {
    if (this.value) {
        // Remove active class from all buttons
        amountButtons.forEach(btn => btn.classList.remove('active'));

        // Set selected amount to custom value
        selectedAmount = parseInt(this.value);
    }
});

// Form submission
const donationForm = document.getElementById('donationForm');
const modal = document.getElementById('successModal');
const closeModal = document.querySelector('.close');

donationForm.addEventListener('submit', function(e) {
    e.preventDefault();

    // Get form values
    const fullName = document.getElementById('fullName').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const message = document.getElementById('message').value;
    const anonymous = document.getElementById('anonymous').checked;
    const terms = document.getElementById('terms').checked;
    const donationType = document.querySelector('input[name="donationType"]:checked').value;

    // Validate amount
    if (!selectedAmount || selectedAmount <= 0) {
        alert('Lütfen geçerli bir bağış miktarı seçin veya girin.');
        return;
    }

    // Validate terms
    if (!terms) {
        alert('Lütfen kullanım koşullarını kabul edin.');
        return;
    }

    // Create donation data object
    const donationData = {
        amount: selectedAmount,
        donationType: donationType,
        fullName: anonymous ? 'Anonim' : fullName,
        email: email,
        phone: phone,
        message: message,
        anonymous: anonymous,
        timestamp: new Date().toISOString()
    };

    // Log donation data (In production, this would be sent to a server)
    console.log('Bağış Bilgileri:', donationData);

    // Store donation in localStorage (for demo purposes)
    const donations = JSON.parse(localStorage.getItem('donations') || '[]');
    donations.push(donationData);
    localStorage.setItem('donations', JSON.stringify(donations));

    // Show success modal
    modal.style.display = 'block';

    // Reset form
    donationForm.reset();
    amountButtons.forEach(btn => btn.classList.remove('active'));
    selectedAmount = null;

    // Send confirmation email (simulated)
    console.log(`Onay e-postası gönderildi: ${email}`);
});

// Close modal
closeModal.addEventListener('click', function() {
    modal.style.display = 'none';
});

// Close modal when clicking outside
window.addEventListener('click', function(event) {
    if (event.target === modal) {
        modal.style.display = 'none';
    }
});

// Phone number formatting (Turkish format)
const phoneInput = document.getElementById('phone');
phoneInput.addEventListener('input', function(e) {
    let value = e.target.value.replace(/\D/g, '');

    if (value.length > 0) {
        if (value.length <= 1) {
            value = value;
        } else if (value.length <= 4) {
            value = value.slice(0, 1) + ' (' + value.slice(1);
        } else if (value.length <= 7) {
            value = value.slice(0, 1) + ' (' + value.slice(1, 4) + ') ' + value.slice(4);
        } else if (value.length <= 9) {
            value = value.slice(0, 1) + ' (' + value.slice(1, 4) + ') ' + value.slice(4, 7) + ' ' + value.slice(7);
        } else {
            value = value.slice(0, 1) + ' (' + value.slice(1, 4) + ') ' + value.slice(4, 7) + ' ' + value.slice(7, 9) + ' ' + value.slice(9, 11);
        }
    }

    e.target.value = value;
});

// Animate statistics on scroll
const animateStats = () => {
    const stats = document.querySelectorAll('.stat-item h3');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                const text = target.textContent;
                const number = parseInt(text.replace(/[^0-9]/g, ''));

                if (!isNaN(number)) {
                    let current = 0;
                    const increment = number / 50;
                    const suffix = text.replace(/[0-9]/g, '');

                    const timer = setInterval(() => {
                        current += increment;
                        if (current >= number) {
                            target.textContent = number.toLocaleString('tr-TR') + suffix;
                            clearInterval(timer);
                        } else {
                            target.textContent = Math.floor(current).toLocaleString('tr-TR') + suffix;
                        }
                    }, 30);
                }

                observer.unobserve(target);
            }
        });
    }, { threshold: 0.5 });

    stats.forEach(stat => observer.observe(stat));
};

// Animate progress bars on scroll
const animateProgressBars = () => {
    const progressBars = document.querySelectorAll('.progress');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const progress = entry.target;
                const width = progress.style.width;
                progress.style.width = '0%';

                setTimeout(() => {
                    progress.style.width = width;
                }, 100);

                observer.unobserve(progress);
            }
        });
    }, { threshold: 0.5 });

    progressBars.forEach(bar => observer.observe(bar));
};

// Initialize animations when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    animateStats();
    animateProgressBars();

    // Add fade-in animation to sections
    const sections = document.querySelectorAll('section');

    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });

    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        sectionObserver.observe(section);
    });
});

// Add navbar background on scroll
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    }
});

// Keyboard accessibility for amount buttons
amountButtons.forEach(button => {
    button.addEventListener('keypress', function(e) {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            this.click();
        }
    });
});

// Form validation helpers
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function validatePhone(phone) {
    const cleaned = phone.replace(/\D/g, '');
    return cleaned.length >= 10;
}

// Real-time email validation
document.getElementById('email').addEventListener('blur', function() {
    if (this.value && !validateEmail(this.value)) {
        this.style.borderColor = 'red';
        alert('Lütfen geçerli bir e-posta adresi girin.');
    } else {
        this.style.borderColor = '#ddd';
    }
});

// Log donation statistics (for admin panel - demo)
function getDonationStats() {
    const donations = JSON.parse(localStorage.getItem('donations') || '[]');

    const stats = {
        total: donations.length,
        totalAmount: donations.reduce((sum, d) => sum + d.amount, 0),
        averageAmount: donations.length > 0
            ? donations.reduce((sum, d) => sum + d.amount, 0) / donations.length
            : 0,
        monthlyDonors: donations.filter(d => d.donationType === 'monthly').length,
        oneTimeDonors: donations.filter(d => d.donationType === 'once').length
    };

    return stats;
}

// Console welcome message
console.log('%c🎉 Hayırsever Platform\'a Hoş Geldiniz! 🎉', 'font-size: 20px; color: #4CAF50; font-weight: bold;');
console.log('%cBağışlarınız ile hayatlara dokunuyorsunuz.', 'font-size: 14px; color: #666;');
console.log('Bağış istatistiklerini görmek için: getDonationStats()');
