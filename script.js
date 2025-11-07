// Enhanced Scroll Animation Observer
const observeElements = () => {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                // Add staggered delay for smoother animation
                setTimeout(() => {
                    entry.target.classList.add('animate');
                    entry.target.style.transition = 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
                }, index * 100);
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    // Observe all elements with animation classes
    const elementsToAnimate = document.querySelectorAll([
        '.research-item',
        '.service-item', 
        '.skill-category',
        '.pricing-card',
        '.section h2',
        '.scroll-animate',
        '.scroll-left',
        '.scroll-right',
        '.scroll-scale'
    ].join(','));

    elementsToAnimate.forEach(element => {
        observer.observe(element);
    });
};

// Parallax Effect
const handleParallax = () => {
    const parallaxElements = document.querySelectorAll('.parallax-bg');
    const scrolled = window.pageYOffset;
    const rate = scrolled * -0.5;

    parallaxElements.forEach(element => {
        element.style.transform = `translateY(${rate}px)`;
    });
};

// Smooth Scroll for Navigation Links
const setupSmoothScroll = () => {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        // Skip links with data-action - they're handled specially in setupServiceNavigation
        if (anchor.hasAttribute('data-action')) {
            return;
        }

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
};

// Add floating animation to service icons
const addFloatingAnimation = () => {
    const serviceItems = document.querySelectorAll('.service-item');
    serviceItems.forEach((item, index) => {
        item.style.animationDelay = `${index * 0.2}s`;
        item.classList.add('floating');
    });
};

// Navbar background change on scroll
const handleNavbarScroll = () => {
    const navbar = document.querySelector('nav');
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        navbar.style.backdropFilter = 'blur(25px)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.backdropFilter = 'blur(20px)';
    }
};

// Add parallax backgrounds to sections
const addParallaxBackgrounds = () => {
    const sections = document.querySelectorAll('.section');
    sections.forEach((section, index) => {
        if (index % 2 === 0) { // Add to odd sections
            const parallaxBg = document.createElement('div');
            parallaxBg.className = 'parallax-bg';
            section.style.position = 'relative';
            section.appendChild(parallaxBg);
        }
    });
};

// Staggered animation for grid items
const setupStaggeredAnimations = () => {
    const gridContainers = document.querySelectorAll([
        '.research-grid', 
        '.services-grid', 
        '.portfolio-grid', 
        '.pricing-grid'
    ].join(','));

    gridContainers.forEach(container => {
        const items = container.children;
        Array.from(items).forEach((item, index) => {
            item.style.animationDelay = `${index * 0.1}s`;
        });
    });
};

// Enhanced smooth typing effect for hero section
const typeEffect = () => {
    const heroTitle = document.querySelector('.hero-content h2');
    if (heroTitle) {
        const text = heroTitle.textContent;
        heroTitle.textContent = '';
        heroTitle.style.borderRight = '3px solid rgba(255, 255, 255, 0.8)';
        heroTitle.style.animation = 'smoothGlow 2s ease-in-out infinite';
        
        let i = 0;
        const typeTimer = setInterval(() => {
            if (i < text.length) {
                heroTitle.textContent += text.charAt(i);
                i++;
                // Add subtle bounce effect for each character
                heroTitle.style.transform = 'scale(1.02)';
                setTimeout(() => {
                    heroTitle.style.transform = 'scale(1)';
                }, 100);
            } else {
                clearInterval(typeTimer);
                setTimeout(() => {
                    heroTitle.style.borderRight = 'none';
                    heroTitle.style.animation = 'none';
                }, 1500);
            }
        }, 80);
    }
};

// Mouse follow effect for hero section
const addMouseFollowEffect = () => {
    const hero = document.querySelector('.hero');
    if (hero) {
        hero.addEventListener('mousemove', (e) => {
            const x = e.clientX / window.innerWidth;
            const y = e.clientY / window.innerHeight;
            
            hero.style.backgroundPosition = `${50 + x * 10}% ${50 + y * 10}%`;
        });
    }
};

// Simple Dark Mode Toggle
const initializeDarkMode = () => {
    // Get current theme from localStorage or default to dark
    const savedTheme = localStorage.getItem('theme') || 'dark';
    
    // Apply the saved theme immediately
    document.documentElement.setAttribute('data-theme', savedTheme);
    
    // Update button icon
    const updateIcon = (theme) => {
        const btn = document.querySelector('.dark-mode-toggle');
        if (btn) {
            btn.textContent = theme === 'dark' ? '☀️' : '🌙';
        }
    };
    
    updateIcon(savedTheme);
    
    // Add click handler
    document.addEventListener('click', (e) => {
        if (e.target.matches('.dark-mode-toggle')) {
            const currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
            
            // Apply new theme
            document.documentElement.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);
            
            // Update icon
            updateIcon(newTheme);
            
            // Visual feedback
            e.target.style.transform = 'scale(0.9)';
            setTimeout(() => {
                e.target.style.transform = 'scale(1)';
            }, 100);
            
            console.log('Theme switched to:', newTheme);
        }
    });
};

// Service Navigation - Debug Version
const setupServiceNavigation = () => {
    console.log('🚀 Setting up service navigation...');
    
    // Check if elements exist on page load
    setTimeout(() => {
        console.log('📋 Checking elements:');
        console.log('- services-overview:', !!document.getElementById('services-overview'));
        console.log('- genomic-analysis:', !!document.getElementById('genomic-analysis'));
        console.log('- rnaseq-analysis:', !!document.getElementById('rnaseq-analysis'));
        console.log('- clickable elements:', document.querySelectorAll('[data-service]').length);
    }, 100);
    
    // Single event listener for all navigation
    document.addEventListener('click', function(event) {
        console.log('🖱️ Click detected on:', event.target.tagName, event.target.className);

        // Check for any data-service element
        const serviceElement = event.target.closest('[data-service]');
        if (serviceElement) {
            const serviceType = serviceElement.getAttribute('data-service');
            console.log(`🎯 Service clicked: ${serviceType}`);
            event.preventDefault();
            
            // First, get the detail element and move it to body
            const detailElement = document.getElementById(serviceType);
            console.log(`📖 Detail element (${serviceType}) found:`, !!detailElement);
            if (detailElement) {
                // For sub-services from home page, show them as full-screen details
                if (serviceType === 'bacterial-wgs' || 
                    serviceType === 'metagenome-wgs' || 
                    serviceType === 'whole-exome' || 
                    serviceType === '16s-metagenomics' ||
                    serviceType === 'deg-analysis' ||
                    serviceType === 'pathway-analysis' ||
                    serviceType === 'rnaseq-visualization' ||
                    serviceType === 'specialized-rnaseq' ||
                    serviceType === 'sanger-qc' ||
                    serviceType === 'sanger-assembly' ||
                    serviceType === 'sanger-variants' ||
                    serviceType === 'sanger-reporting' ||
                    serviceType === 'workflow-development' ||
                    serviceType === 'containerization' ||
                    serviceType === 'cloud-deployment' ||
                    serviceType === 'pipeline-optimization' ||
                    serviceType === 'web-dashboards' ||
                    serviceType === 'publication-figures' ||
                    serviceType === 'genomic-visualization' ||
                    serviceType === 'exploration-tools' ||
                    serviceType === 'programming-training' ||
                    serviceType === 'ngs-workshops' ||
                    serviceType === 'statistics-training' ||
                    serviceType === 'strategy-consulting') {
                    
                    // For services that have detail pages, continue with navigation
                    if (serviceType === 'bacterial-wgs' || 
                        serviceType === 'metagenome-wgs' || 
                        serviceType === 'deg-analysis' || 
                        serviceType === 'whole-exome' || 
                        serviceType === 'pathway-analysis' ||
                        serviceType === '16s-metagenomics' ||
                        serviceType === 'rnaseq-visualization' ||
                        serviceType === 'sanger-qc' ||
                        serviceType === 'sanger-assembly' ||
                        serviceType === 'sanger-variants' ||
                        serviceType === 'sanger-reporting' ||
                        serviceType === 'workflow-development' ||
                        serviceType === 'containerization' ||
                        serviceType === 'cloud-deployment' ||
                        serviceType === 'pipeline-optimization' ||
                        serviceType === 'web-dashboards' ||
                        serviceType === 'publication-figures' ||
                        serviceType === 'genomic-visualization' ||
                        serviceType === 'exploration-tools' ||
                        serviceType === 'programming-training' ||
                        serviceType === 'ngs-workshops' ||
                        serviceType === 'statistics-training' ||
                        serviceType === 'strategy-consulting') {
                        // These will be handled by the main navigation logic below
                    } else {
                        // Show coming soon message for services without detail pages yet
                        alert(`Detailed page for "${event.target.textContent}" is coming soon! Please contact us for more information.`);
                        return;
                    }
                }
                
                // Move detail element to body (outside main)
                document.body.appendChild(detailElement);
                
                // Create CSS rule for service detail background (dark theme)
                const style = document.createElement('style');
                style.textContent = `
                    #service-detail-background {
                        position: fixed !important;
                        top: 0 !important;
                        left: 0 !important;
                        width: 100vw !important;
                        height: 100vh !important;
                        background: linear-gradient(135deg, #0f0f23 0%, #1a1a2e 20%, #16213e 40%, #0f3460 60%, #533483 80%, #2d1b69 100%) !important;
                        background-size: 400% 400% !important;
                        background-repeat: no-repeat !important;
                        z-index: 9998 !important;
                    }
                `;
                document.head.appendChild(style);
                
                // Create full-screen background container (like html element)
                const backgroundContainer = document.createElement('div');
                backgroundContainer.id = 'service-detail-background';
                document.body.appendChild(backgroundContainer);
                
                // Create overlay pattern (like body::before)
                const overlay = document.createElement('div');
                overlay.id = 'service-detail-overlay';
                overlay.style.position = 'fixed';
                overlay.style.top = '0';
                overlay.style.left = '0';
                overlay.style.width = '100%';
                overlay.style.height = '100%';
                overlay.style.backgroundImage = `
                    radial-gradient(circle at 20% 30%, rgba(102, 126, 234, 0.1) 0%, transparent 50%),
                    radial-gradient(circle at 80% 70%, rgba(240, 147, 251, 0.08) 0%, transparent 40%),
                    radial-gradient(circle at 40% 80%, rgba(118, 75, 162, 0.1) 0%, transparent 45%),
                    radial-gradient(circle at 60% 20%, rgba(79, 172, 254, 0.06) 0%, transparent 35%)
                `;
                detailElement.style.zIndex = '9999';
                overlay.style.pointerEvents = 'none';
                document.body.appendChild(overlay);
                
                // Style the detail element (like body - transparent background)
                detailElement.style.display = 'block';
                detailElement.style.position = 'fixed';
                detailElement.style.top = '0';
                detailElement.style.left = '0';
                detailElement.style.width = '100vw';
                detailElement.style.height = '100vh';
                detailElement.style.zIndex = '10000';
                detailElement.style.background = 'transparent';
                detailElement.style.overflow = 'auto';
                detailElement.style.padding = '2rem';
                detailElement.style.boxSizing = 'border-box';
                
                console.log(`✅ Showing ${serviceType} detail as standalone page`);
                
                // Trigger animations for the service detail page
                setTimeout(() => {
                    const animateElements = detailElement.querySelectorAll('.scroll-animate, .scroll-left, .scroll-right, .scroll-scale');
                    animateElements.forEach((element, index) => {
                        setTimeout(() => {
                            element.classList.add('animate');
                            element.style.transition = 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
                        }, index * 100);
                    });
                }, 200);
                
                // Now hide all other content
                document.querySelector('nav').style.display = 'none';
                document.querySelector('main').style.display = 'none';
                document.querySelector('footer').style.display = 'none';
                
                // Hide floating particles
                document.querySelectorAll('.floating-particle').forEach(particle => {
                    particle.style.display = 'none';
                });
                
                console.log('🙈 Hidden all main content');
                window.scrollTo({ top: 0, behavior: 'smooth' });
            } else {
                console.error(`❌ Could not find detail element: ${serviceType}`);
            }
            return;
        }
        
        // FAQ toggle functionality
        const faqQuestion = event.target.closest('.faq-question');
        if (faqQuestion) {
            event.preventDefault();
            const faqId = faqQuestion.getAttribute('data-faq');
            const faqAnswer = document.getElementById(faqId);
            const faqToggle = faqQuestion.querySelector('.faq-toggle');
            
            if (faqAnswer && faqToggle) {
                if (faqAnswer.style.display === 'none' || !faqAnswer.style.display) {
                    faqAnswer.style.display = 'block';
                    faqToggle.textContent = '−';
                    faqToggle.classList.add('active');
                } else {
                    faqAnswer.style.display = 'none';
                    faqToggle.textContent = '+';
                    faqToggle.classList.remove('active');
                }
            }
            return;
        }

        // Back button click
        const backButton = event.target.closest('[data-action="back-to-services"]');
        if (backButton) {
            event.preventDefault();
            console.log('🔙 Back button clicked');
            
            // Remove the background, overlay and styles if they exist
            const background = document.getElementById('service-detail-background');
            const overlay = document.getElementById('service-detail-overlay');
            const customStyles = document.head.querySelectorAll('style');
            
            if (background) {
                background.remove();
                console.log('🗑️ Removed background container');
            }
            if (overlay) {
                overlay.remove();
                console.log('🗑️ Removed background overlay');
            }
            
            // Remove custom service detail styles
            customStyles.forEach(style => {
                if (style.textContent.includes('#service-detail-background')) {
                    style.remove();
                    console.log('🗑️ Removed custom background styles');
                }
            });
            
            // Find and hide all detail views, move them back to their original location
            const detailViews = document.querySelectorAll('.service-detail-view');
            console.log('📋 Found detail views:', detailViews.length);
            detailViews.forEach(view => {
                // Reset all styles
                view.style.display = 'none';
                view.style.position = '';
                view.style.top = '';
                view.style.left = '';
                view.style.width = '';
                view.style.height = '';
                view.style.zIndex = '';
                view.style.background = '';
                view.style.backgroundSize = '';
                view.style.overflow = '';
                view.style.padding = '';
                view.style.boxSizing = '';
                
                // Move back to services section
                const servicesSection = document.getElementById('services').querySelector('.container');
                if (servicesSection && view.parentNode !== servicesSection) {
                    servicesSection.appendChild(view);
                }
            });
            
            // Restore ALL content - nav, main, footer
            document.querySelector('nav').style.display = 'block';
            document.querySelector('main').style.display = 'block';
            document.querySelector('footer').style.display = 'block';
            
            // Restore floating particles
            document.querySelectorAll('.floating-particle').forEach(particle => {
                particle.style.display = 'block';
            });
            
            console.log('👁️ Restored all main content and moved details back');
            
            // Scroll to services section
            const servicesSection = document.getElementById('services');
            if (servicesSection) {
                servicesSection.scrollIntoView({ behavior: 'smooth' });
                console.log('🎯 Scrolled to services');
            }
            return;
        }

        // My Journey navigation - About link click
        const myJourneyLink = event.target.closest('[data-action="show-my-journey"]');

        if (myJourneyLink) {
            event.preventDefault();
            console.log('📖 About clicked - showing My Journey');

            const aboutOverview = document.getElementById('about-overview');
            const aboutDetail = document.getElementById('about-detail');

            if (aboutOverview && aboutDetail) {
                // Hide overview, show journey timeline
                aboutOverview.style.display = 'none';
                aboutDetail.style.display = 'block';

                // Scroll to about section
                const aboutSection = document.getElementById('about');
                if (aboutSection) {
                    setTimeout(() => {
                        aboutSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }, 100);
                }

                console.log('✅ Journey timeline shown');
            }
            return;
        }

        // Back to About button - go back to home
        const backToAboutButton = event.target.closest('[data-action="back-to-about"]');
        if (backToAboutButton) {
            event.preventDefault();
            console.log('🔙 Back button clicked - going to home');

            const aboutOverview = document.getElementById('about-overview');
            const aboutDetail = document.getElementById('about-detail');

            if (aboutOverview && aboutDetail) {
                // Hide detail, restore overview
                aboutOverview.style.display = 'block';
                aboutDetail.style.display = 'none';
            }

            // Scroll to home section
            const homeSection = document.getElementById('home');
            if (homeSection) {
                homeSection.scrollIntoView({ behavior: 'smooth' });
            }

            console.log('✅ Returned to home');
            return;
        }
    });

    console.log('✅ Service navigation setup complete');
};

// Force pointer cursor on all clickable service items
const fixCursorPointer = () => {
    console.log('🖱️ Fixing cursor pointer for clickable elements...');
    
    // Get all clickable service items
    const clickableElements = document.querySelectorAll('.skill-features li.clickable, li[data-service], [data-service]');
    
    clickableElements.forEach(element => {
        // Force pointer cursor with inline style (highest priority)
        element.style.cursor = 'pointer';
        element.style.setProperty('cursor', 'pointer', 'important');
        
        // Also set it on hover
        element.addEventListener('mouseenter', function() {
            this.style.cursor = 'pointer';
            this.style.setProperty('cursor', 'pointer', 'important');
        });
        
        element.addEventListener('mouseleave', function() {
            this.style.cursor = 'pointer';
            this.style.setProperty('cursor', 'pointer', 'important');
        });
        
        console.log('✅ Applied cursor pointer to:', element.textContent.trim());
    });
    
    console.log(`🖱️ Fixed cursor for ${clickableElements.length} clickable elements`);
};


// Initialize all animations and effects
const initializeEffects = () => {
    observeElements();
    setupSmoothScroll();
    addFloatingAnimation();
    addParallaxBackgrounds();
    setupStaggeredAnimations();
    initializeDarkMode();
    setupServiceNavigation(); // Add service navigation (includes dropdown toggle)
    fixCursorPointer(); // Force pointer cursor on clickable elements

    // Event listeners
    window.addEventListener('scroll', () => {
        handleParallax();
        handleNavbarScroll();
    });

    // Typing effect with delay
    setTimeout(typeEffect, 500);
    
    // Mouse follow effect
    addMouseFollowEffect();
};

// DOM Content Loaded
document.addEventListener('DOMContentLoaded', () => {
    initializeEffects();
    
    // Add extra delay to ensure all elements are rendered
    setTimeout(() => {
        fixCursorPointer();
    }, 1000);
    
    console.log('Navigation ready!');
});

// Additional scroll effects
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallax = document.querySelector('.hero');
    if (parallax) {
        const speed = scrolled * 0.5;
        parallax.style.transform = `translateY(${speed}px)`;
    }
});