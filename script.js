document.addEventListener('DOMContentLoaded', () => {
    // --- Mobile Navigation ---
    const mobileMenu = document.getElementById('mobile-menu');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    mobileMenu.addEventListener('click', () => {
        mobileMenu.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // --- Sticky Navbar Shadow ---
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 0) {
            navbar.style.boxShadow = "0 2px 10px rgba(0,0,0,0.1)";
        } else {
            navbar.style.boxShadow = "none";
        }
    });

    // --- FAQ Accordion Functionality ---
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        question.addEventListener('click', () => {
            // Close other items
            faqItems.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('active');
                }
            });
            // Toggle current item
            item.classList.toggle('active');
        });
    });

    // --- Simple Scroll Animation for Statistics ---
    // (Optional: Numbers will animate when scrolled into view)
    const statsSection = document.querySelector('.stats-section');
    const counters = document.querySelectorAll('.counter');
    let started = false; // Function started ? No

    window.addEventListener('scroll', () => {
        if (window.scrollY + window.innerHeight > statsSection.offsetTop && !started) {
            counters.forEach(counter => {
                const target = +counter.innerText.replace('+', '');
                const updateCount = () => {
                    const count = +counter.innerText.replace('+', '');
                    // Lower inc to slow and higher to slow
                    const inc = target / 200;

                    if (count < target) {
                        counter.innerText = Math.ceil(count + inc) + '+';
                        setTimeout(updateCount, 20);
                    } else {
                        counter.innerText = target + '+';
                    }
                };
                counter.innerText = '0+'; // Start from 0
                updateCount();
            });
            started = true;
        }
    });
});