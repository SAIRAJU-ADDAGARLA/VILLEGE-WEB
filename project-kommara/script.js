// ===== TEAM MEMBER DATA =====
const seniorTeamMembers = [
    {
        name: "Rajesh Kumar",
        nickname: "Raju",
        role: "Team Captain",
        quote: "Leadership is not about being in charge, it's about taking care of those in your charge.",
        image: "https://picsum.photos/seed/senior1/300/300.jpg"
    },
    {
        name: "Priya Sharma",
        nickname: "Priya",
        role: "Cultural Coordinator",
        quote: "Our culture is the heart of our village, and we are its heartbeat.",
        image: "https://picsum.photos/seed/senior2/300/300.jpg"
    },
    {
        name: "Amit Patel",
        nickname: "Amit Bhai",
        role: "Youth Mentor",
        quote: "The future belongs to those who believe in the beauty of their dreams.",
        image: "https://picsum.photos/seed/senior3/300/300.jpg"
    },
    {
        name: "Sunita Reddy",
        nickname: "Sunita",
        role: "Community Organizer",
        quote: "Unity is strength, and together we can move mountains.",
        image: "https://picsum.photos/seed/senior4/300/300.jpg"
    },
    {
        name: "Vikram Singh",
        nickname: "Vicky",
        role: "Sports Director",
        quote: "Sports teach us discipline, teamwork, and the spirit of never giving up.",
        image: "https://picsum.photos/seed/senior5/300/300.jpg"
    },
    {
        name: "Anjali Nair",
        nickname: "Anju",
        role: "Education Lead",
        quote: "Education is the most powerful weapon we can use to change the world.",
        image: "https://picsum.photos/seed/senior6/300/300.jpg"
    },
    {
        name: "Mohan Das",
        nickname: "Mohan",
        role: "Spiritual Guide",
        quote: "Spirituality is not about religion, it's about connecting with our true self.",
        image: "https://picsum.photos/seed/senior7/300/300.jpg"
    },
    {
        name: "Lakshmi Devi",
        nickname: "Lakshmi",
        role: "Women's Welfare",
        quote: "Empowering women is empowering the entire village.",
        image: "https://picsum.photos/seed/senior8/300/300.jpg"
    },
    {
        name: "Rahul Verma",
        nickname: "Rahul",
        role: "Technical Advisor",
        quote: "Technology bridges tradition and progress.",
        image: "https://picsum.photos/seed/senior9/300/300.jpg"
    },
    {
        name: "Meera Joshi",
        nickname: "Meera",
        role: "Arts & Culture",
        quote: "Art is the language of the soul, and culture is its vocabulary.",
        image: "https://picsum.photos/seed/senior10/300/300.jpg"
    },
    {
        name: "Karthik Iyer",
        nickname: "Karthik",
        role: "Environmental Lead",
        quote: "Protecting nature is protecting our future generations.",
        image: "https://picsum.photos/seed/senior11/300/300.jpg"
    }
];

const juniorTeamMembers = [
    {
        name: "Arjun Kumar",
        nickname: "Aru",
        role: "Young Leader",
        quote: "Today's youth is tomorrow's leader.",
        image: "https://picsum.photos/seed/junior1/300/300.jpg"
    },
    {
        name: "Diya Sharma",
        nickname: "Di",
        role: "Cultural Ambassador",
        quote: "Our traditions are our treasures, let's cherish them forever.",
        image: "https://picsum.photos/seed/junior2/300/300.jpg"
    },
    {
        name: "Rohan Patel",
        nickname: "Rohan",
        role: "Sports Champion",
        quote: "Play hard, play fair, play together.",
        image: "https://picsum.photos/seed/junior3/300/300.jpg"
    },
    {
        name: "Sneha Reddy",
        nickname: "Sne",
        role: "Education Advocate",
        quote: "Learning today, leading tomorrow.",
        image: "https://picsum.photos/seed/junior4/300/300.jpg"
    },
    {
        name: "Aditya Singh",
        nickname: "Adi",
        role: "Tech Enthusiast",
        quote: "Innovation starts with imagination.",
        image: "https://picsum.photos/seed/junior5/300/300.jpg"
    },
    {
        name: "Pooja Nair",
        nickname: "Poo",
        role: "Artistic Talent",
        quote: "Creativity is intelligence having fun.",
        image: "https://picsum.photos/seed/junior6/300/300.jpg"
    },
    {
        name: "Vivek Das",
        nickname: "Vivu",
        role: "Spiritual Seeker",
        quote: "Faith is the light that guides us through darkness.",
        image: "https://picsum.photos/seed/junior7/300/300.jpg"
    },
    {
        name: "Kavya Devi",
        nickname: "Kav",
        role: "Social Worker",
        quote: "Service to others is the rent we pay for our place on earth.",
        image: "https://picsum.photos/seed/junior8/300/300.jpg"
    },
    {
        name: "Rohit Verma",
        nickname: "Rohit",
        role: "Science Explorer",
        quote: "Curiosity is the wick in the candle of learning.",
        image: "https://picsum.photos/seed/junior9/300/300.jpg"
    },
    {
        name: "Ananya Joshi",
        nickname: "Anu",
        role: "Dance Performer",
        quote: "Dance is the hidden language of the soul.",
        image: "https://picsum.photos/seed/junior10/300/300.jpg"
    },
    {
        name: "Kiran Iyer",
        nickname: "Kiran",
        role: "Nature Lover",
        quote: "In every walk with nature, one receives far more than he seeks.",
        image: "https://picsum.photos/seed/junior11/300/300.jpg"
    }
];

// ===== DOM ELEMENTS =====
document.addEventListener('DOMContentLoaded', function() {
    // Initialize loading screen
    const loadingScreen = document.querySelector('.loading-screen');
    
    // Hide loading screen after content loads
    window.addEventListener('load', function() {
        setTimeout(() => {
            loadingScreen.classList.add('hidden');
        }, 1500);
    });

    // Generate team cards
    generateTeamCards();
    
    // Initialize navigation
    initNavigation();
    
    // Initialize scroll effects
    initScrollEffects();
    
    // Initialize 3D card effects
    init3DCardEffects();
    
    // Initialize smooth scrolling
    initSmoothScrolling();
    
    // Initialize parallax effects
    initParallaxEffects();
});

// ===== GENERATE TEAM CARDS =====
function generateTeamCards() {
    const seniorTeamGrid = document.getElementById('senior-team-grid');
    const juniorTeamGrid = document.getElementById('junior-team-grid');
    
    // Generate senior team cards
    seniorTeamMembers.forEach((member, index) => {
        const card = createTeamCard(member, 'senior', index);
        seniorTeamGrid.appendChild(card);
    });
    
    // Generate junior team cards
    juniorTeamMembers.forEach((member, index) => {
        const card = createTeamCard(member, 'junior', index);
        juniorTeamGrid.appendChild(card);
    });
}

function createTeamCard(member, teamType, index) {
    const card = document.createElement('div');
    card.className = 'team-card';
    card.style.animationDelay = `${index * 0.1}s`;
    
    card.innerHTML = `
        <img src="${member.image}" alt="${member.name}" class="team-image">
        <div class="team-info">
            <h3 class="team-name">${member.name}</h3>
            <p class="team-nickname">"${member.nickname}"</p>
            <p class="team-role">${member.role}</p>
            <p class="team-quote">${member.quote}</p>
        </div>
    `;
    
    return card;
}

// ===== NAVIGATION =====
function initNavigation() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Toggle mobile menu
    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
    
    // Close mobile menu when clicking on a link
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
    
    // Active navigation link based on scroll position
    window.addEventListener('scroll', function() {
        let current = '';
        const sections = document.querySelectorAll('section');
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').slice(1) === current) {
                link.classList.add('active');
            }
        });
    });
}

// ===== SCROLL EFFECTS =====
function initScrollEffects() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe all sections
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(50px)';
        section.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        observer.observe(section);
    });
    
    // Observe team cards
    const teamCards = document.querySelectorAll('.team-card');
    teamCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px) rotateX(-10deg)';
        card.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
        observer.observe(card);
    });
}

// ===== 3D CARD EFFECTS =====
function init3DCardEffects() {
    const teamCards = document.querySelectorAll('.team-card');
    
    teamCards.forEach(card => {
        card.addEventListener('mousemove', function(e) {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(10px)`;
        });
        
        card.addEventListener('mouseleave', function() {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateZ(0)';
        });
    });
}

// ===== SMOOTH SCROLLING =====
function initSmoothScrolling() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href').slice(1);
            const targetSection = document.getElementById(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 80;
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ===== PARALLAX EFFECTS =====
function initParallaxEffects() {
    const heroBg = document.querySelector('.hero-bg');
    const floatingLotus = document.querySelector('.floating-lotus');
    
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        
        // Parallax for hero background
        if (heroBg) {
            heroBg.style.transform = `translateY(${scrolled * 0.5}px)`;
        }
        
        // Parallax for floating elements
        if (floatingLotus) {
            floatingLotus.style.transform = `translateY(${scrolled * 0.3}px) rotate(${scrolled * 0.1}deg)`;
        }
    });
}

// ===== ENHANCED SCROLL INDICATOR =====
function initScrollIndicator() {
    const scrollIndicator = document.querySelector('.scroll-indicator');
    
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 100) {
            scrollIndicator.style.opacity = '0';
        } else {
            scrollIndicator.style.opacity = '1';
        }
    });
}

// ===== GALLERY LIGHTBOX =====
function initGalleryLightbox() {
    const galleryItems = document.querySelectorAll('.gallery-item');
    const body = document.body;
    
    galleryItems.forEach(item => {
        item.addEventListener('click', function() {
            const img = this.querySelector('img');
            const overlay = this.querySelector('.gallery-overlay');
            const title = overlay.querySelector('h3').textContent;
            const description = overlay.querySelector('p').textContent;
            
            // Create lightbox
            const lightbox = document.createElement('div');
            lightbox.className = 'lightbox';
            lightbox.innerHTML = `
                <div class="lightbox-content">
                    <button class="lightbox-close">&times;</button>
                    <img src="${img.src}" alt="${title}">
                    <div class="lightbox-info">
                        <h3>${title}</h3>
                        <p>${description}</p>
                    </div>
                </div>
            `;
            
            // Add lightbox styles
            const lightboxStyles = `
                .lightbox {
                    position: fixed;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    background: rgba(0, 0, 0, 0.9);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    z-index: 9999;
                    opacity: 0;
                    animation: fadeIn 0.3s forwards;
                }
                
                .lightbox-content {
                    position: relative;
                    max-width: 90%;
                    max-height: 90%;
                    text-align: center;
                }
                
                .lightbox-close {
                    position: absolute;
                    top: -40px;
                    right: 0;
                    background: none;
                    border: none;
                    color: white;
                    font-size: 2rem;
                    cursor: pointer;
                    transition: transform 0.3s ease;
                }
                
                .lightbox-close:hover {
                    transform: scale(1.2);
                }
                
                .lightbox img {
                    max-width: 100%;
                    max-height: 70vh;
                    border-radius: 10px;
                }
                
                .lightbox-info {
                    color: white;
                    margin-top: 1rem;
                }
                
                .lightbox-info h3 {
                    font-family: var(--temple-font);
                    color: var(--gold);
                    margin-bottom: 0.5rem;
                }
                
                @keyframes fadeIn {
                    to { opacity: 1; }
                }
            `;
            
            // Add styles to head
            const styleSheet = document.createElement('style');
            styleSheet.textContent = lightboxStyles;
            document.head.appendChild(styleSheet);
            
            // Add to body
            body.appendChild(lightbox);
            body.style.overflow = 'hidden';
            
            // Close functionality
            const closeBtn = lightbox.querySelector('.lightbox-close');
            closeBtn.addEventListener('click', function() {
                lightbox.remove();
                body.style.overflow = 'auto';
            });
            
            lightbox.addEventListener('click', function(e) {
                if (e.target === lightbox) {
                    lightbox.remove();
                    body.style.overflow = 'auto';
                }
            });
        });
    });
}

// ===== COUNTER ANIMATION =====
function initCounterAnimation() {
    const counters = [
        { element: null, target: 22, suffix: ' Team Members' },
        { element: null, target: 100, suffix: '% Unity' },
        { element: null, target: 50, suffix: '+ Years Heritage' }
    ];
    
    const observerOptions = {
        threshold: 0.5
    };
    
    const counterObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounters();
                counterObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    function animateCounters() {
        counters.forEach(counter => {
            let current = 0;
            const increment = counter.target / 50;
            const timer = setInterval(() => {
                current += increment;
                if (current >= counter.target) {
                    current = counter.target;
                    clearInterval(timer);
                }
                if (counter.element) {
                    counter.element.textContent = Math.floor(current) + counter.suffix;
                }
            }, 30);
        });
    }
}

// ===== PARTICLE EFFECTS =====
function initParticleEffects() {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    canvas.style.position = 'fixed';
    canvas.style.top = '0';
    canvas.style.left = '0';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.pointerEvents = 'none';
    canvas.style.zIndex = '1';
    canvas.style.opacity = '0.3';
    
    document.body.appendChild(canvas);
    
    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    
    const particles = [];
    const particleCount = 50;
    
    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 3 + 1;
            this.speedX = Math.random() * 0.5 - 0.25;
            this.speedY = Math.random() * 0.5 - 0.25;
            this.opacity = Math.random() * 0.5 + 0.2;
        }
        
        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            
            if (this.x > canvas.width) this.x = 0;
            if (this.x < 0) this.x = canvas.width;
            if (this.y > canvas.height) this.y = 0;
            if (this.y < 0) this.y = canvas.height;
        }
        
        draw() {
            ctx.fillStyle = `rgba(255, 215, 0, ${this.opacity})`;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }
    }
    
    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }
    
    function animateParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        particles.forEach(particle => {
            particle.update();
            particle.draw();
        });
        
        requestAnimationFrame(animateParticles);
    }
    
    animateParticles();
}

// ===== PERFORMANCE OPTIMIZATION =====
function optimizePerformance() {
    // Debounce scroll events
    let scrollTimeout;
    window.addEventListener('scroll', function() {
        if (scrollTimeout) {
            window.cancelAnimationFrame(scrollTimeout);
        }
        scrollTimeout = window.requestAnimationFrame(function() {
            // Scroll-based animations here
        });
    });
    
    // Lazy load images
    const images = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', function() {
    initScrollIndicator();
    initGalleryLightbox();
    initCounterAnimation();
    initParticleEffects();
    optimizePerformance();
});

// ===== KEYBOARD NAVIGATION =====
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        const lightbox = document.querySelector('.lightbox');
        if (lightbox) {
            lightbox.remove();
            document.body.style.overflow = 'auto';
        }
    }
});

// ===== TOUCH SUPPORT =====
if ('ontouchstart' in window) {
    document.body.classList.add('touch-device');
    
    // Reduce animations on touch devices
    const style = document.createElement('style');
    style.textContent = `
        .touch-device * {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
        }
    `;
    document.head.appendChild(style);
}
