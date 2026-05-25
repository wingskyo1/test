/**
 * app.js - Scripting file for wingskyo1's creative hub
 * Contains interactive card effects, typewriter effects, active scrolling indicators, and theme toggling.
 */

document.addEventListener('DOMContentLoaded', () => {
    initTypewriter();
    initNavbarScroll();
    initCardSpotlight();
    initThemeToggle();
    initActiveNavObserver();
});

/* ==========================================================================
   1. ANIMATED TYPEWRITER EFFECT
   ========================================================================== */
function initTypewriter() {
    const target = document.getElementById('typing-target');
    if (!target) return;

    const words = [
        '網頁工程師 (Web Developer)',
        '前端工程師 (Frontend Developer)',
        'UI/UX 互動設計師 (Interactive Designer)',
        '創意工程實踐者 (Creative Coder)'
    ];
    
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    function type() {
        const currentWord = words[wordIndex];
        
        if (isDeleting) {
            // Deleting text
            target.textContent = currentWord.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 50; // Deleting is faster
        } else {
            // Typing text
            target.textContent = currentWord.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 120; // Natural typing speed
        }

        // Handle word completion
        if (!isDeleting && charIndex === currentWord.length) {
            // Pause at completion
            typingSpeed = 2000;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            // Move to next word
            wordIndex = (wordIndex + 1) % words.length;
            typingSpeed = 500; // Small pause before next word
        }

        setTimeout(type, typingSpeed);
    }

    // Start typewriter cycle
    setTimeout(type, 1000);
}

/* ==========================================================================
   2. NAVBAR SCROLL STYLING
   ========================================================================== */
function initNavbarScroll() {
    const navbar = document.querySelector('.navbar');
    if (!navbar) return;

    window.addEventListener('scroll', () => {
        if (window.scrollY > 40) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

/* ==========================================================================
   3. TACTILE CARD SPOTLIGHT EFFECT (MOUSE TRACKING GLOW)
   ========================================================================== */
function initCardSpotlight() {
    const cards = document.querySelectorAll('.hover-trigger, .project-card, .contact-container');
    
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            // Calculate cursor position inside the card (in percentage)
            const x = ((e.clientX - rect.left) / rect.width) * 100;
            const y = ((e.clientY - rect.top) / rect.height) * 100;
            
            // Set custom properties on the individual card element
            card.style.setProperty('--mouse-x', `${x}%`);
            card.style.setProperty('--mouse-y', `${y}%`);
        });
    });
}

/* ==========================================================================
   4. LIGHT / DARK THEME TOGGLE
   ========================================================================== */
function initThemeToggle() {
    const toggleBtn = document.getElementById('btn-theme-toggle');
    if (!toggleBtn) return;
    
    const btnText = toggleBtn.querySelector('.btn-text');
    
    // Check local storage or system preference
    const savedTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    let currentTheme = savedTheme || (systemPrefersDark ? 'dark' : 'light');
    
    // Apply initial theme
    document.documentElement.setAttribute('data-theme', currentTheme);
    updateToggleBtnText(currentTheme);

    toggleBtn.addEventListener('click', () => {
        currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', currentTheme);
        localStorage.setItem('theme', currentTheme);
        updateToggleBtnText(currentTheme);
        
        // Add momentary rotation effect to visual orbs
        triggerThemeSwitchFlash();
    });

    function updateToggleBtnText(theme) {
        if (btnText) {
            btnText.textContent = theme === 'dark' ? '極光暗色 🌌' : '明亮白晝 ☀️';
        }
    }
    
    function triggerThemeSwitchFlash() {
        const orbs = document.querySelectorAll('.orb');
        orbs.forEach(orb => {
            orb.style.transition = 'filter 0.5s ease, opacity 0.5s ease';
            orb.style.transform = 'scale(1.2) translate(10px, 10px)';
            setTimeout(() => {
                orb.style.transition = '';
                orb.style.transform = '';
            }, 600);
        });
    }
}

/* ==========================================================================
   5. ACTIVE SCROLL INDICATOR
   ========================================================================== */
function initActiveNavObserver() {
    const sections = document.querySelectorAll('section');
    const navItems = document.querySelectorAll('.nav-item');
    
    if (!sections.length || !navItems.length) return;

    const options = {
        root: null, // viewport
        rootMargin: '-30% 0px -60% 0px', // Trigger when section occupies the active middle portion
        threshold: 0
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const activeId = entry.target.getAttribute('id');
                
                navItems.forEach(item => {
                    item.classList.remove('active');
                    if (item.getAttribute('href') === `#${activeId}`) {
                        item.classList.add('active');
                    }
                });
            }
        });
    }, options);

    sections.forEach(section => {
        observer.observe(section);
    });
}
