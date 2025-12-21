document.addEventListener('DOMContentLoaded', () => {
    // --- Navigation & Scroll ---
    const navbar = document.querySelector('.navbar');
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            hamburger.classList.toggle('toggle');
        });
    }

    // Close mobile nav on link click
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            if (navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
                hamburger.classList.remove('toggle');
            }
        });
    });

    // --- Hero Slideshow ---
    const slides = document.querySelectorAll('.slide');
    const dotsContainer = document.querySelector('.slider-dots');
    const nextBtn = document.querySelector('.next-slide');
    const prevBtn = document.querySelector('.prev-slide');

    if (slides.length > 0 && dotsContainer) {
        let currentSlide = 0;
        const slideIntervalProp = 5000;
        let slideInterval;

        // Create Dots
        slides.forEach((_, index) => {
            const dot = document.createElement('div');
            dot.classList.add('dot');
            if (index === 0) dot.classList.add('active');
            dot.addEventListener('click', () => goToSlide(index));
            dotsContainer.appendChild(dot);
        });

        const dots = document.querySelectorAll('.dot');

        function goToSlide(n) {
            slides[currentSlide].classList.remove('active');
            dots[currentSlide].classList.remove('active');
            currentSlide = (n + slides.length) % slides.length;
            slides[currentSlide].classList.add('active');
            dots[currentSlide].classList.add('active');
            resetTimer();
        }

        function nextSlide() { goToSlide(currentSlide + 1); }
        function prevSlide() { goToSlide(currentSlide - 1); }

        if (nextBtn) nextBtn.addEventListener('click', nextSlide);
        if (prevBtn) prevBtn.addEventListener('click', prevSlide);

        // Touch Swipe Support
        let touchStartX = 0;
        let touchEndX = 0;
        const sliderElement = document.querySelector('.hero-slider');

        if (sliderElement) {
            sliderElement.addEventListener('touchstart', (e) => {
                touchStartX = e.changedTouches[0].screenX;
            }, { passive: true });

            sliderElement.addEventListener('touchend', (e) => {
                touchEndX = e.changedTouches[0].screenX;
                handleSwipe();
            }, { passive: true });
        }

        function handleSwipe() {
            const swipeThreshold = 50;
            if (touchEndX < touchStartX - swipeThreshold) {
                nextSlide();
            } else if (touchEndX > touchStartX + swipeThreshold) {
                prevSlide();
            }
        }

        function resetTimer() {
            clearInterval(slideInterval);
            slideInterval = setInterval(nextSlide, slideIntervalProp);
        }
        slideInterval = setInterval(nextSlide, slideIntervalProp);
    }

    // --- Enquiry Modal Logic ---
    const modal = document.getElementById('enquiryModal');
    const overlay = document.getElementById('modalOverlay');
    const closeBtn = document.getElementById('closeModal');
    const productInput = document.getElementById('modal-product');
    const enquiryForm = document.getElementById('modalEnquiryForm');

    function openModal(productName = "General Enquiry") {
        if (modal && productInput) {
            productInput.value = productName;
            modal.classList.add('active');
            overlay.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    }

    function closeModal() {
        if (modal) {
            modal.classList.remove('active');
            overlay.classList.remove('active');
            document.body.style.overflow = '';
        }
    }

    // Global Event Delegation for Enquire Buttons & Mobile Menu Close
    document.addEventListener('click', (e) => {
        // Enquire Now Buttons - using closest for robustness
        const enquireBtn = e.target.closest('.btn-enquire');
        if (enquireBtn) {
            const card = enquireBtn.closest('.product-card');
            const productName = card ? card.getAttribute('data-product') :
                (enquireBtn.getAttribute('data-product') || "General Enquiry");
            openModal(productName);
            return; // Stop further processing if button clicked
        }

        // WhatsApp Enquiry Buttons
        const whatsappBtn = e.target.closest('.btn-whatsapp-enquiry');
        if (whatsappBtn) {
            const card = whatsappBtn.closest('.product-card');
            const productName = card ? card.getAttribute('data-product') : "Selected Stone";
            const message = `Hello, I’m interested in ${productName} from A1_Design_Center. Please share details.`;
            const whatsappUrl = `https://wa.me/15551234567?text=${encodeURIComponent(message)}`;
            window.open(whatsappUrl, '_blank');
            return;
        }

        // Close Mobile Menu if clicking outside
        if (navLinks.classList.contains('active') &&
            !navLinks.contains(e.target) &&
            !hamburger.contains(e.target)) {
            navLinks.classList.remove('active');
            hamburger.classList.remove('toggle');
            document.body.style.overflow = '';
        }
    });

    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    if (overlay) overlay.addEventListener('click', closeModal);

    // Escape key to close modal
    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeModal();
            if (lightbox) lightbox.style.display = "none";
        }
    });

    if (enquiryForm) {
        enquiryForm.addEventListener('submit', (e) => {
            e.preventDefault();
            // Show Success Feedback
            const btn = enquiryForm.querySelector('button');
            const originalText = btn.innerText;
            btn.innerText = 'Sending...';
            btn.disabled = true;

            setTimeout(() => {
                alert('Thank you for your enquiry! Our team will contact you soon.');
                closeModal();
                btn.innerText = originalText;
                btn.disabled = false;
                enquiryForm.reset();
            }, 1000);
        });
    }

    // --- Portfolio Lightbox ---
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const captionText = document.getElementById('caption');
    const closeLightbox = document.querySelector('.close-lightbox');
    const portfolioItems = document.querySelectorAll('.portfolio-item');

    if (portfolioItems.length > 0 && lightbox) {
        portfolioItems.forEach(item => {
            item.addEventListener('click', () => {
                const img = item.querySelector('img');
                const title = item.querySelector('h3').innerText;
                const category = item.querySelector('p').innerText;
                lightbox.style.display = "block";
                lightboxImg.src = img.src;
                captionText.innerHTML = `<strong>${title}</strong><br><span>${category}</span>`;
            });
        });
    }

    if (closeLightbox) closeLightbox.addEventListener('click', () => lightbox.style.display = "none");
    if (lightbox) {
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) lightbox.style.display = "none";
        });
    }

    // --- Portfolio Filtering ---
    const filterBtns = document.querySelectorAll('.filter-btn');
    if (filterBtns.length > 0) {
        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                const filterValue = btn.getAttribute('data-filter');
                portfolioItems.forEach(item => {
                    item.style.display = (filterValue === 'all' || item.classList.contains(filterValue)) ? 'block' : 'none';
                });
            });
        });
    }
});
