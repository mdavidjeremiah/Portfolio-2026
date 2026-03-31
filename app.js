// script.js - Portfolio Website DOM Manipulation & Responsive Features

document.addEventListener('DOMContentLoaded', function() {
    'use strict';

    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    const body = document.body;

    if (hamburger && navLinks) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navLinks.classList.toggle('active');
            body.classList.toggle('menu-open');
        });

        // Close menu when a nav link is clicked
        const navItems = navLinks.querySelectorAll('a');
        navItems.forEach(link => {
            link.addEventListener('click', function() {
                hamburger.classList.remove('active');
                navLinks.classList.remove('active');
                body.classList.remove('menu-open');
            });
        });
    }

    const sections = document.querySelectorAll('section');
    const navLinksItems = document.querySelectorAll('.nav-links a');

    function updateActiveNavLink() {
        let currentSection = '';
        const scrollPosition = window.scrollY + 100;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                currentSection = section.getAttribute('id');
            }
        });

        navLinksItems.forEach(link => {
            link.classList.remove('active');
            const href = link.getAttribute('href');
            if (href && href.substring(1) === currentSection) {
                link.classList.add('active');
            }
        });
    }

    window.addEventListener('scroll', updateActiveNavLink);
    updateActiveNavLink(); // Initial call

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                const headerOffset = 80;
                const elementPosition = targetElement.offsetTop;
                const offsetPosition = elementPosition - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    const revealElements = document.querySelectorAll('.service-card, .project-card, .about-content, .contact-container, .hero-content');

    function isElementInViewport(el) {
        const rect = el.getBoundingClientRect();
        const windowHeight = window.innerHeight || document.documentElement.clientHeight;
        return rect.top <= windowHeight - 100;
    }

    function handleScrollReveal() {
        revealElements.forEach(element => {
            if (isElementInViewport(element)) {
                element.classList.add('revealed');
            }
        });
    }

    const style = document.createElement('style');
    style.textContent = `
        .service-card, .project-card, .about-content, .contact-container, .hero-content {
            opacity: 0;
            transform: translateY(30px);
            transition: opacity 0.6s ease-out, transform 0.6s ease-out;
        }
        .service-card.revealed, .project-card.revealed, .about-content.revealed, 
        .contact-container.revealed, .hero-content.revealed {
            opacity: 1;
            transform: translateY(0);
        }
        /* Hero content starts visible */
        .hero-content {
            opacity: 1;
            transform: translateY(0);
        }
    `;
    document.head.appendChild(style);

    window.addEventListener('scroll', handleScrollReveal);
    handleScrollReveal(); // Initial check

    const contactForm = document.querySelector('.contact-form form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const nameInput = this.querySelector('input[placeholder="Your Name"]');
            const emailInput = this.querySelector('input[placeholder="Your Email"]');
            const subjectInput = this.querySelector('input[placeholder="Subject"]');
            const messageInput = this.querySelector('textarea[placeholder="Your Message"]');
            
            let isValid = true;
            let errorMessage = '';
            
            // Simple validation
            if (nameInput && nameInput.value.trim() === '') {
                isValid = false;
                errorMessage = 'Please enter your name.';
                showFormError(nameInput, errorMessage);
            } else if (nameInput) {
                clearFormError(nameInput);
            }
            
            if (emailInput && emailInput.value.trim() === '') {
                isValid = false;
                errorMessage = 'Please enter your email address.';
                showFormError(emailInput, errorMessage);
            } else if (emailInput && !isValidEmail(emailInput.value.trim())) {
                isValid = false;
                errorMessage = 'Please enter a valid email address.';
                showFormError(emailInput, errorMessage);
            } else if (emailInput) {
                clearFormError(emailInput);
            }
            
            if (subjectInput && subjectInput.value.trim() === '') {
                isValid = false;
                errorMessage = 'Please enter a subject.';
                showFormError(subjectInput, errorMessage);
            } else if (subjectInput) {
                clearFormError(subjectInput);
            }
            
            if (messageInput && messageInput.value.trim() === '') {
                isValid = false;
                errorMessage = 'Please enter your message.';
                showFormError(messageInput, errorMessage);
            } else if (messageInput) {
                clearFormError(messageInput);
            }
            
            if (isValid) {
                // Simulate form submission
                const submitBtn = this.querySelector('button[type="submit"]');
                const originalBtnText = submitBtn.textContent;
                submitBtn.textContent = 'Sending...';
                submitBtn.disabled = true;
                
                // Simulate API call
                setTimeout(() => {
                    showNotification('Message sent successfully! I will get back to you soon.', 'success');
                    contactForm.reset();
                    submitBtn.textContent = originalBtnText;
                    submitBtn.disabled = false;
                }, 1500);
            }
        });
    }
    
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
    
    function showFormError(inputElement, message) {
        inputElement.style.borderColor = '#ff006e';
        // Remove existing error message
        const existingError = inputElement.parentElement.querySelector('.form-error');
        if (existingError) existingError.remove();
        
        const errorSpan = document.createElement('span');
        errorSpan.className = 'form-error';
        errorSpan.textContent = message;
        errorSpan.style.color = '#ff006e';
        errorSpan.style.fontSize = '0.8rem';
        errorSpan.style.marginTop = '5px';
        errorSpan.style.display = 'block';
        inputElement.parentElement.appendChild(errorSpan);
    }
    
    function clearFormError(inputElement) {
        inputElement.style.borderColor = '#ddd';
        const existingError = inputElement.parentElement.querySelector('.form-error');
        if (existingError) existingError.remove();
    }
    
    function showNotification(message, type = 'success') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            bottom: 20px;
            right: 20px;
            padding: 12px 20px;
            background-color: ${type === 'success' ? '#4cc9f0' : '#ff006e'};
            color: white;
            border-radius: 8px;
            font-weight: 500;
            z-index: 1000;
            box-shadow: 0 4px 15px rgba(0,0,0,0.2);
            animation: slideIn 0.3s ease-out;
            cursor: pointer;
        `;
        
        // Add animation keyframes if not exists
        if (!document.querySelector('#notification-styles')) {
            const notificationStyles = document.createElement('style');
            notificationStyles.id = 'notification-styles';
            notificationStyles.textContent = `
                @keyframes slideIn {
                    from { transform: translateX(100%); opacity: 0; }
                    to { transform: translateX(0); opacity: 1; }
                }
                @keyframes slideOut {
                    from { transform: translateX(0); opacity: 1; }
                    to { transform: translateX(100%); opacity: 0; }
                }
            `;
            document.head.appendChild(notificationStyles);
        }
        
        document.body.appendChild(notification);
        
        // Auto remove after 4 seconds
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease-out';
            setTimeout(() => notification.remove(), 300);
        }, 4000);
        
        // Click to dismiss
        notification.addEventListener('click', () => {
            notification.style.animation = 'slideOut 0.3s ease-out';
            setTimeout(() => notification.remove(), 300);
        });
    }

    const backToTopBtn = document.createElement('button');
    backToTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
    backToTopBtn.className = 'back-to-top';
    backToTopBtn.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        width: 45px;
        height: 45px;
        border-radius: 50%;
        background-color: var(--primary-color, #3a86ff);
        color: white;
        border: none;
        cursor: pointer;
        display: none;
        justify-content: center;
        align-items: center;
        font-size: 1.2rem;
        z-index: 99;
        box-shadow: 0 2px 10px rgba(0,0,0,0.2);
        transition: all 0.3s ease;
    `;
    document.body.appendChild(backToTopBtn);
    
    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            backToTopBtn.style.display = 'flex';
        } else {
            backToTopBtn.style.display = 'none';
        }
    });
    
    backToTopBtn.addEventListener('mouseenter', () => {
        backToTopBtn.style.backgroundColor = '#8338ec';
        backToTopBtn.style.transform = 'translateY(-3px)';
    });
    
    backToTopBtn.addEventListener('mouseleave', () => {
        backToTopBtn.style.backgroundColor = '#3a86ff';
        backToTopBtn.style.transform = 'translateY(0)';
    });

    const footerYear = document.querySelector('footer p:last-child');
    if (footerYear) {
        const currentYear = new Date().getFullYear();
        footerYear.innerHTML = footerYear.innerHTML.replace('2026', currentYear);
    }

    const projectCards = document.querySelectorAll('.project-card');
    projectCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px)';
            this.style.transition = 'transform 0.3s ease, box-shadow 0.3s ease';
            this.style.boxShadow = '0 15px 40px rgba(0,0,0,0.15)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = 'var(--box-shadow, 0 5px 15px rgba(0,0,0,0.1))';
        });
    });

    function fixHeroImagePosition() {
        const heroImage = document.querySelector('.hero-image img');
        if (heroImage) {
            if (window.innerWidth <= 768) {
                heroImage.style.position = 'relative';
                heroImage.style.marginRight = '0';
                heroImage.style.right = 'auto';
                heroImage.style.width = '80%';
                heroImage.style.maxWidth = '300px';
                heroImage.style.height = 'auto';
                heroImage.style.margin = '0 auto';
            } else {
                heroImage.style.position = 'absolute';
                heroImage.style.marginRight = '6rem';
                heroImage.style.right = '0';
                heroImage.style.width = '300px';
                heroImage.style.height = '540px';
            }
        }
        
        const aboutImage = document.querySelector('.about-image img');
        if (aboutImage) {
            if (window.innerWidth <= 992) {
                aboutImage.style.position = 'relative';
                aboutImage.style.top = '0';
                aboutImage.style.left = 'auto';
                aboutImage.style.width = '80%';
                aboutImage.style.maxWidth = '300px';
                aboutImage.style.height = 'auto';
                aboutImage.style.margin = '0 auto';
                aboutImage.style.display = 'block';
            } else {
                aboutImage.style.position = 'relative';
                aboutImage.style.top = '100%';
                aboutImage.style.left = '6rem';
                aboutImage.style.width = '300px';
                aboutImage.style.height = '500px';
            }
        }
    }
    
    // Run on load and resize
    window.addEventListener('load', fixHeroImagePosition);
    window.addEventListener('resize', fixHeroImagePosition);
    
    // 10. Typing Effect for Hero Text (Optional Enhancement)
    const heroTitle = document.querySelector('.hero-text h1');
    if (heroTitle && !heroTitle.hasAttribute('data-typed')) {
        const originalText = heroTitle.innerHTML;
        const nameSpan = heroTitle.querySelector('span');
        const prefixText = heroTitle.textContent.split('Muwanguzi David Jeremiah')[0];
        
        // Only apply if not already modified
        heroTitle.setAttribute('data-typed', 'true');
    }
    
    function toggleBodyScroll(disable) {
        if (disable) {
            body.style.overflow = 'hidden';
        } else {
            body.style.overflow = '';
        }
    }
    
    const originalHamburgerHandler = hamburger ? hamburger.cloneNode(true) : null;
    if (hamburger && navLinks) {
        // Remove existing listeners and add new enhanced one
        const newHamburger = hamburger.cloneNode(true);
        hamburger.parentNode.replaceChild(newHamburger, hamburger);
        
        newHamburger.addEventListener('click', function() {
            this.classList.toggle('active');
            navLinks.classList.toggle('active');
            if (navLinks.classList.contains('active')) {
                body.style.overflow = 'hidden';
            } else {
                body.style.overflow = '';
            }
        });
        
        // Close menu on link click and restore scroll
        const navItems2 = navLinks.querySelectorAll('a');
        navItems2.forEach(link => {
            link.addEventListener('click', function() {
                newHamburger.classList.remove('active');
                navLinks.classList.remove('active');
                body.style.overflow = '';
            });
        });
    }
});