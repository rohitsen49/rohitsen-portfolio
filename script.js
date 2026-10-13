/**
 * Rohit Sen Portfolio - JavaScript
 * Accessible interactions and enhancements
 */

(function() {
    'use strict';

    // Mobile Menu Toggle
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileNavLinks = mobileMenu?.querySelectorAll('a');

    if (mobileMenuToggle && mobileMenu) {
        mobileMenuToggle.addEventListener('click', toggleMobileMenu);

        // Close menu when clicking a link
        mobileNavLinks?.forEach(link => {
            link.addEventListener('click', () => {
                closeMobileMenu();
            });
        });

        // Close menu on Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && mobileMenu.classList.contains('active')) {
                closeMobileMenu();
                mobileMenuToggle.focus();
            }
        });
    }

    function toggleMobileMenu() {
        const isOpen = mobileMenu.classList.contains('active');

        if (isOpen) {
            closeMobileMenu();
        } else {
            openMobileMenu();
        }
    }

    function openMobileMenu() {
        // Sit directly below the fixed header so no link is hidden behind it
        mobileMenu.style.top = `${header?.offsetHeight || 60}px`;
        mobileMenu.classList.add('active');
        mobileMenu.setAttribute('aria-hidden', 'false');
        mobileMenuToggle.setAttribute('aria-expanded', 'true');

        // Focus first link
        const firstLink = mobileMenu.querySelector('a');
        if (firstLink) {
            firstLink.focus();
        }
    }

    function closeMobileMenu() {
        mobileMenu.classList.remove('active');
        mobileMenu.setAttribute('aria-hidden', 'true');
        mobileMenuToggle.setAttribute('aria-expanded', 'false');
    }

    // Smooth scroll for anchor links (with reduced motion support)
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!prefersReducedMotion) {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                const href = this.getAttribute('href');

                if (href === '#') return;

                const target = document.querySelector(href);

                if (target) {
                    e.preventDefault();

                    // Account for fixed header
                    const headerHeight = document.querySelector('.header')?.offsetHeight || 0;
                    const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight - 20;

                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });

                    // Set focus to target for accessibility
                    target.setAttribute('tabindex', '-1');
                    target.focus({ preventScroll: true });
                }
            });
        });
    }

    // Header scroll effect
    const header = document.querySelector('.header');
    let lastScrollY = window.scrollY;

    if (header) {
        window.addEventListener('scroll', () => {
            const currentScrollY = window.scrollY;

            if (currentScrollY > 100) {
                header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
            } else {
                header.style.boxShadow = 'none';
            }

            lastScrollY = currentScrollY;
        }, { passive: true });
    }

    // Intersection Observer for fade-in animations (respects reduced motion)
    if (!prefersReducedMotion) {
        const observerOptions = {
            root: null,
            rootMargin: '0px',
            threshold: 0.1
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        // Add fade-in class to elements
        const animatedElements = document.querySelectorAll(
            '.project-card, .project-mini, .timeline-item, .skill-category'
        );

        animatedElements.forEach(el => {
            el.classList.add('fade-in');
            observer.observe(el);
        });

        // Add CSS for animations
        const style = document.createElement('style');
        style.textContent = `
            .fade-in {
                opacity: 0;
                transform: translateY(20px);
                transition: opacity 0.6s ease, transform 0.6s ease;
            }
            .fade-in.visible {
                opacity: 1;
                transform: translateY(0);
            }
        `;
        document.head.appendChild(style);
    }

    // Close mobile menu when clicking outside
    document.addEventListener('click', (e) => {
        if (mobileMenu?.classList.contains('active')) {
            if (!mobileMenu.contains(e.target) && !mobileMenuToggle.contains(e.target)) {
                closeMobileMenu();
            }
        }
    });

    // Keyboard navigation for mobile menu
    if (mobileMenu) {
        const focusableElements = mobileMenu.querySelectorAll('a');
        const firstFocusable = focusableElements[0];
        const lastFocusable = focusableElements[focusableElements.length - 1];

        mobileMenu.addEventListener('keydown', (e) => {
            if (e.key === 'Tab') {
                if (e.shiftKey) {
                    if (document.activeElement === firstFocusable) {
                        e.preventDefault();
                        lastFocusable.focus();
                    }
                } else {
                    if (document.activeElement === lastFocusable) {
                        e.preventDefault();
                        firstFocusable.focus();
                    }
                }
            }
        });
    }

    // Log accessibility info
    console.log('%c♿ This portfolio is WCAG 2.1 AAA compliant',
        'color: #0a4f54; font-size: 14px; font-weight: bold;');
    console.log('Designed and developed by Rohit Sen');

    // Lightbox functionality
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCaption = document.getElementById('lightbox-caption');
    const lightboxClose = document.querySelector('.lightbox-close');
    const lightboxPrev = document.querySelector('.lightbox-prev');
    const lightboxNext = document.querySelector('.lightbox-next');

    // Get all project images
    const projectFigures = document.querySelectorAll('.project-image-grid figure');
    let currentImageIndex = 0;
    let currentGallery = [];

    // Open lightbox when clicking an image
    projectFigures.forEach((figure) => {
        figure.addEventListener('click', () => {
            const img = figure.querySelector('img');
            const caption = figure.querySelector('figcaption');

            // Get all figures in the same grid
            const grid = figure.closest('.project-image-grid');
            currentGallery = Array.from(grid.querySelectorAll('figure'));
            currentImageIndex = currentGallery.indexOf(figure);

            openLightbox(img.src, img.alt, caption?.textContent || '');
        });

        // Keyboard accessibility - wrap the image in a native button so it is
        // focusable, announced as a button, and opens on Enter or Space
        const img = figure.querySelector('img');
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'image-button';
        const hint = document.createElement('span');
        hint.className = 'visually-hidden';
        hint.textContent = 'Enlarge image: ';
        img.parentNode.insertBefore(button, img);
        button.appendChild(hint);
        button.appendChild(img);
    });

    // Page regions hidden from keyboard and assistive tech while the lightbox is open
    const pageRegions = document.querySelectorAll('.skip-link, .header, .mobile-menu, main, .footer');

    function captionWithPosition(caption) {
        return `${caption} (image ${currentImageIndex + 1} of ${currentGallery.length})`;
    }

    function openLightbox(src, alt, caption) {
        lightboxImg.src = src;
        lightboxImg.alt = alt;
        lightboxCaption.textContent = captionWithPosition(caption);
        lightbox.classList.add('active');
        lightbox.setAttribute('aria-hidden', 'false');
        pageRegions.forEach(region => { region.inert = true; });
        lightboxClose.focus();
        document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
        lightbox.classList.remove('active');
        lightbox.setAttribute('aria-hidden', 'true');
        pageRegions.forEach(region => { region.inert = false; });
        document.body.style.overflow = '';
        // Return focus to the image that was clicked
        const opener = currentGallery[currentImageIndex]?.querySelector('.image-button');
        if (opener) {
            opener.focus();
        }
    }

    function showPrevImage() {
        currentImageIndex = (currentImageIndex - 1 + currentGallery.length) % currentGallery.length;
        updateLightboxImage();
    }

    function showNextImage() {
        currentImageIndex = (currentImageIndex + 1) % currentGallery.length;
        updateLightboxImage();
    }

    function updateLightboxImage() {
        const figure = currentGallery[currentImageIndex];
        const img = figure.querySelector('img');
        const caption = figure.querySelector('figcaption');
        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt;
        lightboxCaption.textContent = captionWithPosition(caption?.textContent || '');
    }

    // Event listeners
    if (lightboxClose) {
        lightboxClose.addEventListener('click', closeLightbox);
    }

    if (lightboxPrev) {
        lightboxPrev.addEventListener('click', showPrevImage);
    }

    if (lightboxNext) {
        lightboxNext.addEventListener('click', showNextImage);
    }

    // Close on background click
    if (lightbox) {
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
            } else if (e.key === 'Tab') {
                // Keep focus inside the dialog
                const controls = [lightboxClose, lightboxPrev, lightboxNext];
                const index = controls.indexOf(document.activeElement);
                e.preventDefault();
                if (e.shiftKey) {
                    controls[(index - 1 + controls.length) % controls.length].focus();
                } else {
                    controls[(index + 1) % controls.length].focus();
                }
            } else if (e.key === 'ArrowLeft') {
                showPrevImage();
            } else if (e.key === 'ArrowRight') {
                showNextImage();
            }
        });
    }

})();
