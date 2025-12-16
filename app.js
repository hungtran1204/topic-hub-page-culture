// ===================================
// PACIFIC HUB - CULTURE PAGE
// Desktop-focused interactive features
// ===================================

document.addEventListener('DOMContentLoaded', function() {
    console.log('%c🏝️ Pacific Hub Culture Page Initialized', 'color: #00a8e8; font-size: 20px; font-weight: bold;');
    console.log('%cExploring Polynesia, Melanesia, and Micronesia cultures', 'color: #666; font-size: 14px;');

    // Initialize all features
    initCarouselNavigation();
    initSmoothScrolling();
    initScrollAnimations();
    initLazyLoading();
    initCardInteractions();
    trackUserEngagement();

    // ===================================
    // CAROUSEL NAVIGATION
    // ===================================
    function initCarouselNavigation() {
        const carousel = document.getElementById('polynesiaCarousel');
        const prevBtn = document.querySelector('.prev-btn');
        const nextBtn = document.querySelector('.next-btn');

        if (!carousel || !prevBtn || !nextBtn) return;

        const scrollAmount = 400;

        // Next button
        nextBtn.addEventListener('click', function() {
            carousel.scrollBy({
                left: scrollAmount,
                behavior: 'smooth'
            });
            console.log('Carousel scrolled right');
        });

        // Previous button
        prevBtn.addEventListener('click', function() {
            carousel.scrollBy({
                left: -scrollAmount,
                behavior: 'smooth'
            });
            console.log('Carousel scrolled left');
        });

        // Update button states based on scroll position
        function updateCarouselButtons() {
            const scrollLeft = carousel.scrollLeft;
            const maxScroll = carousel.scrollWidth - carousel.clientWidth;

            // Disable/enable buttons based on position
            if (scrollLeft <= 0) {
                prevBtn.style.opacity = '0.5';
                prevBtn.style.cursor = 'not-allowed';
            } else {
                prevBtn.style.opacity = '1';
                prevBtn.style.cursor = 'pointer';
            }

            if (scrollLeft >= maxScroll - 5) {
                nextBtn.style.opacity = '0.5';
                nextBtn.style.cursor = 'not-allowed';
            } else {
                nextBtn.style.opacity = '1';
                nextBtn.style.cursor = 'pointer';
            }
        }

        carousel.addEventListener('scroll', updateCarouselButtons);
        updateCarouselButtons(); // Initial state

        // Touch/mouse drag scrolling
        let isDown = false;
        let startX;
        let scrollLeftStart;

        carousel.addEventListener('mousedown', function(e) {
            isDown = true;
            carousel.style.cursor = 'grabbing';
            startX = e.pageX - carousel.offsetLeft;
            scrollLeftStart = carousel.scrollLeft;
        });

        carousel.addEventListener('mouseleave', function() {
            isDown = false;
            carousel.style.cursor = 'grab';
        });

        carousel.addEventListener('mouseup', function() {
            isDown = false;
            carousel.style.cursor = 'grab';
        });

        carousel.addEventListener('mousemove', function(e) {
            if (!isDown) return;
            e.preventDefault();
            const x = e.pageX - carousel.offsetLeft;
            const walk = (x - startX) * 2;
            carousel.scrollLeft = scrollLeftStart - walk;
        });

        // Keyboard navigation
        document.addEventListener('keydown', function(e) {
            if (e.key === 'ArrowLeft') {
                prevBtn.click();
            } else if (e.key === 'ArrowRight') {
                nextBtn.click();
            }
        });
    }

    // ===================================
    // SMOOTH SCROLLING
    // ===================================
    function initSmoothScrolling() {
        const anchorLinks = document.querySelectorAll('a[href^="#"]');

        anchorLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                const href = this.getAttribute('href');

                if (href === '#' || href.length <= 1) {
                    e.preventDefault();
                    return;
                }

                const target = document.querySelector(href);
                if (target) {
                    e.preventDefault();
                    const headerOffset = 100;
                    const elementPosition = target.getBoundingClientRect().top;
                    const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                    window.scrollTo({
                        top: offsetPosition,
                        behavior: 'smooth'
                    });

                    console.log(`Scrolled to section: ${href}`);
                }
            });
        });
    }

    // ===================================
    // SCROLL ANIMATIONS
    // ===================================
    function initScrollAnimations() {
        const observerOptions = {
            threshold: 0.15,
            rootMargin: '0px 0px -100px 0px'
        };

        const animateObserver = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('fade-in');
                    animateObserver.unobserve(entry.target);
                }
            });
        }, observerOptions);

        // Observe all cards
        const cards = document.querySelectorAll(
            '.carousel-card, .grid-card, .flex-card'
        );

        cards.forEach((card, index) => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(30px)';
            card.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
            animateObserver.observe(card);
        });

        // Animate section headers
        const sectionHeaders = document.querySelectorAll('.section-header');

        const headerObserver = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('slide-in');
                    headerObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.3 });

        sectionHeaders.forEach(header => {
            header.style.opacity = '0';
            header.style.transform = 'translateX(-30px)';
            header.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            headerObserver.observe(header);
        });
    }

    // ===================================
    // LAZY LOADING
    // ===================================
    function initLazyLoading() {
        const imageObserverOptions = {
            root: null,
            rootMargin: '100px',
            threshold: 0.01
        };

        const imageObserver = new IntersectionObserver(function(entries, observer) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;

                    // Load image
                    if (img.dataset.src) {
                        img.src = img.dataset.src;
                        img.removeAttribute('data-src');
                    }

                    // Fade in effect
                    img.addEventListener('load', function() {
                        this.style.transition = 'opacity 0.5s ease';
                        this.style.opacity = '1';
                    });

                    imageObserver.unobserve(img);
                }
            });
        }, imageObserverOptions);

        // Observe all images
        const images = document.querySelectorAll('img[data-src], img[loading="lazy"]');
        images.forEach(img => imageObserver.observe(img));
    }

    // ===================================
    // CARD INTERACTIONS
    // ===================================
    function initCardInteractions() {
        const allCards = document.querySelectorAll(
            '.carousel-card, .grid-card, .flex-card'
        );

        allCards.forEach(card => {
            // Make cards clickable
            card.addEventListener('click', function(e) {
                if (e.target.tagName === 'A') return;

                const link = this.querySelector('a');
                const title = this.querySelector('h3')?.textContent;
                const region = this.dataset.region;

                if (link) {
                    console.log(`Navigating to: ${title} (${region})`);
                    link.click();
                } else {
                    console.log(`Card clicked: ${title} - Region: ${region}`);
                    // In production: send to analytics
                    // gtag('event', 'card_click', {
                    //     'article_title': title,
                    //     'region': region,
                    //     'page': 'culture'
                    // });
                }
            });

            // Add cursor pointer
            card.style.cursor = 'pointer';

            // Enhanced hover effects
            card.addEventListener('mouseenter', function() {
                const badge = this.querySelector('.location-badge');
                if (badge) {
                    badge.style.transform = 'scale(1.1)';
                    badge.style.transition = 'transform 0.3s ease';
                }
            });

            card.addEventListener('mouseleave', function() {
                const badge = this.querySelector('.location-badge');
                if (badge) {
                    badge.style.transform = 'scale(1)';
                }
            });
        });
    }

    // ===================================
    // VIEW MORE BUTTONS
    // ===================================
    const viewMoreButtons = document.querySelectorAll('.view-more-btn');

    viewMoreButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const buttonText = this.textContent.trim();
            const region = this.className.includes('polynesia') ? 'Polynesia' :
                          this.className.includes('melanesia') ? 'Melanesia' :
                          this.className.includes('micronesia') ? 'Micronesia' : 'Unknown';

            console.log(`View More clicked: ${region}`);
            // In production: navigate to filtered archive
            // window.location.href = '/blogs/all/tagged/topic-culture-' + region.toLowerCase();

            // Visual feedback
            this.textContent = 'Loading...';
            setTimeout(() => {
                this.textContent = buttonText;
            }, 1000);
        });
    });

    // ===================================
    // USER ENGAGEMENT TRACKING
    // ===================================
    function trackUserEngagement() {
        let startTime = Date.now();
        let regionViews = {
            polynesia: 0,
            melanesia: 0,
            micronesia: 0
        };
        let sectionTimes = {};

        // Track which regions user views
        const regionObserver = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const region = entry.target.id;

                    if (region && regionViews.hasOwnProperty(region)) {
                        regionViews[region]++;
                        console.log(`User viewed ${region} section (${regionViews[region]} times)`);
                    }

                    // Track time in section
                    if (!sectionTimes[region]) {
                        sectionTimes[region] = { start: Date.now() };
                    } else {
                        sectionTimes[region].start = Date.now();
                    }
                } else {
                    // Calculate time spent when leaving section
                    const region = entry.target.id;
                    if (sectionTimes[region] && sectionTimes[region].start) {
                        const timeSpent = Date.now() - sectionTimes[region].start;
                        sectionTimes[region].total = (sectionTimes[region].total || 0) + timeSpent;
                        delete sectionTimes[region].start;
                    }
                }
            });
        }, { threshold: 0.5 });

        // Observe region sections
        const regions = document.querySelectorAll('.region-section');
        regions.forEach(region => regionObserver.observe(region));

        // Track scroll depth
        let maxScrollDepth = 0;

        window.addEventListener('scroll', function() {
            const windowHeight = window.innerHeight;
            const documentHeight = document.documentElement.scrollHeight;
            const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

            const scrollDepth = Math.round((scrollTop / (documentHeight - windowHeight)) * 100);
            maxScrollDepth = Math.max(maxScrollDepth, scrollDepth);
        });

        // Log engagement metrics on page exit
        window.addEventListener('beforeunload', function() {
            const totalTime = Math.round((Date.now() - startTime) / 1000);

            console.log('📊 Culture Page Engagement Metrics:');
            console.log(`⏱️ Time on page: ${totalTime} seconds`);
            console.log(`📏 Max scroll depth: ${maxScrollDepth}%`);
            console.log('🌍 Region views:', regionViews);
            console.log('⏲️ Time per section:', sectionTimes);

            // Calculate most engaged region
            const mostViewedRegion = Object.keys(regionViews).reduce((a, b) => 
                regionViews[a] > regionViews[b] ? a : b
            );
            console.log(`🏆 Most engaged region: ${mostViewedRegion}`);

            // In production: send to analytics
            // gtag('event', 'page_engagement', {
            //     'page': 'culture',
            //     'time_on_page': totalTime,
            //     'scroll_depth': maxScrollDepth,
            //     'region_views': JSON.stringify(regionViews),
            //     'most_viewed_region': mostViewedRegion
            // });
        });
    }

    // ===================================
    // ACTIVE SECTION HIGHLIGHTING
    // ===================================
    const navLinks = document.querySelectorAll('.main-nav a');
    const sections = document.querySelectorAll('.region-section');

    window.addEventListener('scroll', function() {
        let current = '';

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;

            if (window.pageYOffset >= sectionTop - 150) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });

    // ===================================
    // PERFORMANCE MONITORING
    // ===================================
    if (window.performance) {
        window.addEventListener('load', function() {
            setTimeout(function() {
                const perfData = window.performance.timing;
                const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
                const domContentLoaded = perfData.domContentLoadedEventEnd - perfData.navigationStart;

                console.log('⚡ Performance Metrics:');
                console.log(`📄 Page load time: ${(pageLoadTime / 1000).toFixed(2)}s`);
                console.log(`🔧 DOM ready: ${(domContentLoaded / 1000).toFixed(2)}s`);

                // Warn if load time exceeds target
                if (pageLoadTime > 2000) {
                    console.warn('⚠️ Page load time exceeds 2 seconds target. Consider optimizing images.');
                } else {
                    console.log('✅ Page load time within target (<2s)');
                }
            }, 0);
        });
    }

    // ===================================
    // CONSOLE EASTER EGGS
    // ===================================
    console.log('%c🌺 Fun Facts:', 'color: #4caf50; font-weight: bold; font-size: 14px;');
    console.log('Polynesia: Triangle formed by Hawaii, New Zealand, and Easter Island');
    console.log('Melanesia: Over 1,000 languages spoken across Papua New Guinea');
    console.log('Micronesia: Over 600 islands scattered across the Pacific');

    // ===================================
    // ACCESSIBILITY ENHANCEMENTS
    // ===================================

    // Skip to main content link
    const skipLink = document.createElement('a');
    skipLink.href = '#polynesia';
    skipLink.textContent = 'Skip to main content';
    skipLink.className = 'skip-link';
    skipLink.style.cssText = `
        position: absolute;
        top: -40px;
        left: 0;
        background: #00a8e8;
        color: #fff;
        padding: 8px;
        text-decoration: none;
        z-index: 100;
    `;
    skipLink.addEventListener('focus', function() {
        this.style.top = '0';
    });
    skipLink.addEventListener('blur', function() {
        this.style.top = '-40px';
    });
    document.body.insertBefore(skipLink, document.body.firstChild);

    // Announce region changes to screen readers
    const regions = document.querySelectorAll('.region-section');
    regions.forEach(region => {
        const regionName = region.id;
        const announcement = document.createElement('div');
        announcement.setAttribute('role', 'status');
        announcement.setAttribute('aria-live', 'polite');
        announcement.className = 'sr-only';
        announcement.textContent = `Now viewing ${regionName} culture section`;
        region.insertBefore(announcement, region.firstChild);
    });

    console.log('✅ Culture page fully initialized with all interactive features');
});

// ===================================
// EXPORT FOR EXTERNAL USE
// ===================================
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        initCarouselNavigation,
        initSmoothScrolling,
        initScrollAnimations
    };
}