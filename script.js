// ========================================
// Liberty Heritage Private School - Scripts
// ========================================

// Configuration - Update these numbers as needed
const SCHOOL_WHATSAPP = '26465231330'; // School WhatsApp number
const SCHOOL_EMAIL = 'info@libertyheritageschool.edu.na'; // School email

// ========================================
// Mobile Navigation
// ========================================
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// ========================================
// Navbar Scroll Effect
// ========================================
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// ========================================
// Back to Top Button
// ========================================
const backToTopBtn = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
        backToTopBtn.classList.add('visible');
    } else {
        backToTopBtn.classList.remove('visible');
    }
});

backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ========================================
// Gallery Carousel
// ========================================
let currentSlide = 0;
let slidesPerView = 3;
let totalSlides = 0;
let autoPlayInterval;

function initCarousel() {
    const track = document.getElementById('carouselTrack');
    const slides = track ? track.querySelectorAll('.carousel-slide') : [];
    totalSlides = slides.length;

    // Determine slides per view based on screen width
    updateSlidesPerView();

    // Create dots
    createDots();

    // Start auto-play
    startAutoPlay();

    // Update on resize
    window.addEventListener('resize', () => {
        updateSlidesPerView();
        updateCarousel();
        createDots();
    });
}

function updateSlidesPerView() {
    if (window.innerWidth <= 480) {
        slidesPerView = 1;
    } else if (window.innerWidth <= 768) {
        slidesPerView = 2;
    } else if (window.innerWidth <= 1024) {
        slidesPerView = 3;
    } else {
        slidesPerView = 4;
    }
}

function createDots() {
    const dotsContainer = document.getElementById('carouselDots');
    if (!dotsContainer) return;

    dotsContainer.innerHTML = '';
    const numDots = Math.ceil(totalSlides / slidesPerView);

    for (let i = 0; i < numDots; i++) {
        const dot = document.createElement('button');
        dot.className = 'carousel-dot' + (i === Math.floor(currentSlide / slidesPerView) ? ' active' : '');
        dot.onclick = () => goToSlide(i * slidesPerView);
        dotsContainer.appendChild(dot);
    }
}

function updateCarousel() {
    const track = document.getElementById('carouselTrack');
    if (!track) return;

    const slideWidth = track.querySelector('.carousel-slide').offsetWidth + 20; // 20 is the gap
    const maxSlide = Math.max(0, totalSlides - slidesPerView);

    if (currentSlide > maxSlide) currentSlide = maxSlide;

    track.style.transform = `translateX(-${currentSlide * slideWidth}px)`;

    // Update dots
    const dots = document.querySelectorAll('.carousel-dot');
    dots.forEach((dot, index) => {
        dot.classList.toggle('active', index === Math.floor(currentSlide / slidesPerView));
    });
}

function moveCarousel(direction) {
    const maxSlide = Math.max(0, totalSlides - slidesPerView);

    currentSlide += direction;

    if (currentSlide < 0) currentSlide = maxSlide;
    if (currentSlide > maxSlide) currentSlide = 0;

    updateCarousel();
    resetAutoPlay();
}

function goToSlide(index) {
    currentSlide = index;
    updateCarousel();
    resetAutoPlay();
}

function startAutoPlay() {
    autoPlayInterval = setInterval(() => {
        moveCarousel(1);
    }, 4000);
}

function resetAutoPlay() {
    clearInterval(autoPlayInterval);
    startAutoPlay();
}

// Initialize carousel when DOM is loaded
document.addEventListener('DOMContentLoaded', initCarousel);

// ========================================
// Form Data Collection
// ========================================
function getFormData() {
    const form = document.getElementById('registrationForm');

    // Validate required fields
    const fullName = document.getElementById('fullName').value.trim();
    const idNumber = document.getElementById('idNumber').value.trim();
    const dobDay = document.getElementById('dobDay').value;
    const dobMonth = document.getElementById('dobMonth').value;
    const dobYear = document.getElementById('dobYear').value;
    const phone = document.getElementById('phone').value.trim();
    const email = document.getElementById('email').value.trim();
    const previousSchool = document.getElementById('previousSchool').value.trim();
    const additionalInfo = document.getElementById('additionalInfo').value.trim();

    // Get session preference
    const sessionRadio = document.querySelector('input[name="session"]:checked');
    const session = sessionRadio ? sessionRadio.value : '';

    // Get selected subjects
    const subjectCheckboxes = document.querySelectorAll('input[name="subjects"]:checked');
    const subjects = Array.from(subjectCheckboxes).map(cb => cb.value);

    // Get hostel preference
    const hostelCheckbox = document.querySelector('input[name="hostel"]:checked');
    const hostel = hostelCheckbox ? 'Yes' : 'No';

    // Validate required fields
    if (!fullName || !idNumber || !dobDay || !dobMonth || !dobYear || !phone) {
        alert('Please fill in all required fields (Full Name, ID Number, Date of Birth, and Phone Number)');
        return null;
    }

    if (!session) {
        alert('Please select a session preference (Full-time or Part-time)');
        return null;
    }

    if (subjects.length === 0) {
        alert('Please select at least one subject');
        return null;
    }

    // Format date of birth
    const formattedDob = `${dobDay} ${dobMonth} ${dobYear}`;

    return {
        fullName,
        idNumber,
        dob: formattedDob,
        phone,
        email,
        previousSchool,
        session,
        subjects,
        hostel,
        additionalInfo
    };
}

// ========================================
// WhatsApp Submission
// ========================================
function submitToWhatsApp() {
    const data = getFormData();
    if (!data) return;

    // Build WhatsApp message
    let message = `*ONLINE REGISTRATION*
Liberty Heritage Private School
==============================

*PERSONAL DETAILS*
Full Name: ${data.fullName}
ID Number: ${data.idNumber}
Date of Birth: ${data.dob}
Phone: ${data.phone}`;

    if (data.email) {
        message += `\nEmail: ${data.email}`;
    }

    if (data.previousSchool) {
        message += `\n\n*PREVIOUS SCHOOL*\n${data.previousSchool}`;
    }

    message += `\n\n*SESSION PREFERENCE*\n${data.session}`;

    message += `\n\n*SUBJECTS REGISTERED FOR*`;
    data.subjects.forEach((subject, index) => {
        message += `\n${index + 1}. ${subject}`;
    });
    message += `\nTotal: ${data.subjects.length} subject(s)`;

    message += `\n\n*HOSTEL ACCOMMODATION*\n${data.hostel}`;

    if (data.additionalInfo) {
        message += `\n\n*ADDITIONAL INFORMATION*\n${data.additionalInfo}`;
    }

    message += `\n\n==============================\nSubmitted via Liberty Heritage Website`;

    // Encode and open WhatsApp
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${SCHOOL_WHATSAPP}?text=${encodedMessage}`;

    window.open(whatsappUrl, '_blank');

    // Show success message
    showSuccessMessage('WhatsApp');
}

// ========================================
// Email Submission
// ========================================
function submitToEmail() {
    const data = getFormData();
    if (!data) return;

    // Build email subject
    const subject = `Online Registration - ${data.fullName}`;

    // Build email body
    let body = `ONLINE REGISTRATION
Liberty Heritage Private School
==============================

PERSONAL DETAILS
----------------
Full Name: ${data.fullName}
ID Number: ${data.idNumber}
Date of Birth: ${data.dob}
Phone: ${data.phone}`;

    if (data.email) {
        body += `\nEmail: ${data.email}`;
    }

    if (data.previousSchool) {
        body += `\n\nPREVIOUS SCHOOL\n---------------\n${data.previousSchool}`;
    }

    body += `\n\nSESSION PREFERENCE\n------------------\n${data.session}`;

    body += `\n\nSUBJECTS REGISTERED FOR\n-----------------------`;
    data.subjects.forEach((subject, index) => {
        body += `\n${index + 1}. ${subject}`;
    });
    body += `\nTotal: ${data.subjects.length} subject(s)`;

    body += `\n\nHOSTEL ACCOMMODATION\n--------------------\n${data.hostel}`;

    if (data.additionalInfo) {
        body += `\n\nADDITIONAL INFORMATION\n----------------------\n${data.additionalInfo}`;
    }

    body += `\n\n==============================\nSubmitted via Liberty Heritage Website`;

    // Encode and open email
    const encodedSubject = encodeURIComponent(subject);
    const encodedBody = encodeURIComponent(body);
    const mailtoUrl = `mailto:${SCHOOL_EMAIL}?subject=${encodedSubject}&body=${encodedBody}`;

    window.location.href = mailtoUrl;

    // Show success message
    showSuccessMessage('Email');
}

// ========================================
// Success Message
// ========================================
function showSuccessMessage(method) {
    // Create modal overlay
    const overlay = document.createElement('div');
    overlay.className = 'success-overlay';
    overlay.innerHTML = `
        <div class="success-modal">
            <i class="fas fa-check-circle"></i>
            <h3>Registration Prepared!</h3>
            <p>Your registration form has been prepared for ${method}.</p>
            <p class="success-note">${method === 'WhatsApp' ? 'Please send the message in the WhatsApp window that opened.' : 'Please send the email from your email client.'}</p>
            <button onclick="closeSuccessModal()" class="btn btn-primary">Got it!</button>
        </div>
    `;

    document.body.appendChild(overlay);

    // Add styles for modal
    const style = document.createElement('style');
    style.textContent = `
        .success-overlay {
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(0, 0, 0, 0.7);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 10000;
            animation: fadeIn 0.3s ease;
        }

        .success-modal {
            background: white;
            padding: 40px;
            border-radius: 20px;
            text-align: center;
            max-width: 400px;
            margin: 20px;
            animation: slideUp 0.3s ease;
        }

        .success-modal i {
            font-size: 4rem;
            color: #25D366;
            margin-bottom: 20px;
        }

        .success-modal h3 {
            color: #1a5c38;
            margin-bottom: 15px;
        }

        .success-modal p {
            color: #666;
            margin-bottom: 10px;
        }

        .success-note {
            font-size: 0.9rem;
            color: #888;
            margin-bottom: 20px;
        }

        @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }

        @keyframes slideUp {
            from { transform: translateY(20px); opacity: 0; }
            to { transform: translateY(0); opacity: 1; }
        }
    `;
    document.head.appendChild(style);
}

function closeSuccessModal() {
    const overlay = document.querySelector('.success-overlay');
    if (overlay) {
        overlay.remove();
    }
}

// ========================================
// Smooth Scroll for Navigation Links
// ========================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const navHeight = document.querySelector('.navbar').offsetHeight;
            const demoBannerHeight = document.querySelector('.demo-banner').offsetHeight;
            const targetPosition = target.offsetTop - navHeight - demoBannerHeight;

            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ========================================
// Form Input Animations
// ========================================
const formInputs = document.querySelectorAll('.form-group input, .form-group textarea');

formInputs.forEach(input => {
    input.addEventListener('focus', function() {
        this.parentElement.classList.add('focused');
    });

    input.addEventListener('blur', function() {
        if (!this.value) {
            this.parentElement.classList.remove('focused');
        }
    });
});

// ========================================
// Intersection Observer for Animations
// ========================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
        }
    });
}, observerOptions);

// Observe sections for animation
document.querySelectorAll('.section, .stat-item, .gallery-item, .contact-card').forEach(el => {
    observer.observe(el);
});

// ========================================
// Initialize
// ========================================
document.addEventListener('DOMContentLoaded', () => {
    console.log('Liberty Heritage Private School website loaded successfully!');

    // Populate Day dropdown (1-31)
    const dobDaySelect = document.getElementById('dobDay');
    for (let i = 1; i <= 31; i++) {
        const option = document.createElement('option');
        option.value = i;
        option.textContent = i;
        dobDaySelect.appendChild(option);
    }

    // Populate Year dropdown (current year down to 1990)
    const dobYearSelect = document.getElementById('dobYear');
    const currentYear = new Date().getFullYear();
    for (let i = currentYear; i >= 1990; i--) {
        const option = document.createElement('option');
        option.value = i;
        option.textContent = i;
        dobYearSelect.appendChild(option);
    }
});
