/**
 * MECH HEIST' 26 script.js
 * Handles scroll reveal, tab switching, and particle effect initialization.
 */

document.addEventListener("DOMContentLoaded", () => {
    // 1. Initialize Particles
    if (window.particlesJS) {
        particlesJS('particles-js', {
            "particles": {
                "number": {
                    "value": 40,
                    "density": {
                        "enable": true,
                        "value_area": 800
                    }
                },
                "color": {
                    "value": ["#ff0000", "#cc0000", "#777777"]
                },
                "shape": {
                    "type": "circle",
                    "stroke": {
                        "width": 0,
                        "color": "#000000"
                    }
                },
                "opacity": {
                    "value": 0.5,
                    "random": true,
                    "anim": {
                        "enable": true,
                        "speed": 1,
                        "opacity_min": 0.1,
                        "sync": false
                    }
                },
                "size": {
                    "value": 3,
                    "random": true,
                    "anim": {
                        "enable": false,
                        "speed": 40,
                        "size_min": 0.1,
                        "sync": false
                    }
                },
                "line_linked": {
                    "enable": false
                },
                "move": {
                    "enable": true,
                    "speed": 1,
                    "direction": "top",
                    "random": true,
                    "straight": false,
                    "out_mode": "out",
                    "bounce": false,
                    "attract": {
                        "enable": false,
                        "rotateX": 600,
                        "rotateY": 1200
                    }
                }
            },
            "interactivity": {
                "detect_on": "canvas",
                "events": {
                    "onhover": {
                        "enable": true,
                        "mode": "bubble"
                    },
                    "onclick": {
                        "enable": true,
                        "mode": "push"
                    },
                    "resize": true
                },
                "modes": {
                    "bubble": {
                        "distance": 200,
                        "size": 6,
                        "duration": 0.3,
                        "opacity": 1,
                        "speed": 3
                    },
                    "push": {
                        "particles_nb": 4
                    }
                }
            },
            "retina_detect": true
        });
    }

    // 2. Intersection Observer for Scroll Reveal
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.05
    };

    const scrollObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, index * 80);
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Only animate cards and footer as they scroll into view
    const animatedElements = document.querySelectorAll('.card, .info-card, .footer-box, .event-detail-card');
    animatedElements.forEach(el => {
        el.classList.add('will-animate', 'slide-up');
        scrollObserver.observe(el);
    });
});

// Tab Switching Logic
function showTechnical() {
    document.getElementById('techBtn').classList.add('active');
    document.getElementById('nonTechBtn').classList.remove('active');

    document.getElementById('technical-section').style.display = 'flex';
    setTimeout(() => {
        document.getElementById('technical-section').classList.add('fade-in');
    }, 10);

    document.getElementById('nontechnical-section').style.display = 'none';
    document.getElementById('nontechnical-section').classList.remove('fade-in');
}

function showNonTechnical() {
    document.getElementById('nonTechBtn').classList.add('active');
    document.getElementById('techBtn').classList.remove('active');

    document.getElementById('nontechnical-section').style.display = 'flex';
    setTimeout(() => {
        document.getElementById('nontechnical-section').classList.add('fade-in');
    }, 10);

    document.getElementById('technical-section').style.display = 'none';
    document.getElementById('technical-section').classList.remove('fade-in');
}

// LinkedIn App Redirection Logic
document.addEventListener('click', (e) => {
    const linkedinLink = e.target.closest('.linkedin-link');
    if (linkedinLink) {
        e.preventDefault();
        const webUrl = linkedinLink.href;
        const slug = "department-of-mechanical-engineering-nec-9b1a105b";
        const appUrl = `linkedin://in/${slug}`;

        const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);

        if (isMobile) {
            window.location.href = appUrl;
            setTimeout(() => {
                window.open(webUrl, '_blank');
            }, 500);
        } else {
            window.open(webUrl, '_blank');
        }
    }
});
