(function() {
    // Initialize AOS
    AOS.init({
        duration: 1000,
        once: true,
        offset: 100
    });

    // Language Detection and Switching
    const detectLanguage = () => {
        const lang = navigator.language || navigator.userLanguage;
        return lang && lang.startsWith('es') ? 'es' : 'en';
    };

    const setLanguage = (lang) => {
        document.querySelectorAll('[data-en]').forEach(el => {
            const key = lang === 'en' ? 'data-en' : 'data-es';
            if (el.hasAttribute(key)) {
                el.textContent = el.getAttribute(key);
            }
        });
        
        document.querySelectorAll('.lang-btn').forEach(btn => {
            btn.classList.toggle('active', btn.textContent.toLowerCase() === lang);
        });
        
        localStorage.setItem('preferred-language', lang);
    };

    window.setLanguage = setLanguage;

    // Initialize language
    const savedLang = localStorage.getItem('preferred-language');
    setLanguage(savedLang || detectLanguage());

    // Hide loader after page load with enhanced animation
    window.addEventListener('load', () => {
        setTimeout(() => {
            document.getElementById('loader').classList.add('hidden');
        }, 1500);
    });

    // Navbar scroll effect
    let lastScroll = 0;
    window.addEventListener('scroll', () => {
        const navbar = document.getElementById('navbar');
        const currentScroll = window.scrollY;
        
        if (currentScroll > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        // Hide/show navbar on scroll
        if (currentScroll > lastScroll && currentScroll > 100) {
            navbar.style.transform = 'translateY(-100%)';
        } else {
            navbar.style.transform = 'translateY(0)';
        }
        lastScroll = currentScroll;
        
        // Animate timeline progress
        const timeline = document.querySelector('.timeline-progress');
        if (timeline) {
            const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
            const scrolled = (window.scrollY / scrollHeight) * 100;
            timeline.style.height = scrolled + '%';
        }
    });

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offset = 80;
                const targetPosition = target.offsetTop - offset;
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Mobile menu toggle
    window.toggleMobileMenu = function() {
        const navMenu = document.querySelector('.nav-menu');
        navMenu.classList.toggle('active');
    };

    // Counter animation
    const animateCounters = () => {
        const counters = document.querySelectorAll('.counting');
        
        counters.forEach(counter => {
            const target = counter.getAttribute('data-target');
            const isNumber = !isNaN(target);
            
            if (isNumber) {
                const targetNum = parseInt(target);
                const duration = 2000;
                const increment = targetNum / (duration / 16);
                let current = 0;
                
                const updateCounter = () => {
                    current += increment;
                    if (current < targetNum) {
                        counter.textContent = Math.floor(current);
                        requestAnimationFrame(updateCounter);
                    } else {
                        counter.textContent = targetNum;
                    }
                };
                
                updateCounter();
            }
        });
    };

    // Trigger counter animation when in viewport
    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px 0px -100px 0px'
    };

    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && entry.target.classList.contains('counting')) {
                animateCounters();
                counterObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.counting').forEach(counter => {
        counterObserver.observe(counter);
    });

    // Enhanced security measures
    document.addEventListener('contextmenu', e => e.preventDefault());
    
    document.addEventListener('keydown', e => {
        if (e.ctrlKey && (e.key === 'u' || e.key === 's' || e.key === 'a')) {
            e.preventDefault();
        }
        if (e.key === 'F12') {
            e.preventDefault();
        }
    });

    // Typing effect for hero title
    const heroTitle = document.querySelector('.hero-title .gradient-text');
    if (heroTitle) {
        const text = heroTitle.textContent;
        heroTitle.textContent = '';
        let index = 0;
        
        const typeWriter = () => {
            if (index < text.length) {
                heroTitle.textContent += text.charAt(index);
                index++;
                setTimeout(typeWriter, 100);
            }
        };
        
        setTimeout(typeWriter, 1000);
    }

    // Parallax effect
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const parallaxElements = document.querySelectorAll('[data-parallax]');
        
        parallaxElements.forEach(element => {
            const speed = element.getAttribute('data-parallax');
            element.style.transform = `translateY(${scrolled * speed}px)`;
        });
    });

})();