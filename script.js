document.addEventListener('DOMContentLoaded', () => {
    
    // --- SPLASH SCREEN & TYPEWRITER EFFECT ---
    const splashScreen = document.getElementById('splash-screen');
    const mainContent = document.getElementById('main-content');
    const typewriterText = document.getElementById('typewriter-text');
    const statusText = document.querySelector('.status-text');
    const loadingBar = document.querySelector('.loading-bar');
    
    const textToType = "RootBinder v2.0";
    let typeIndex = 0;
    
    const statuses = [
        "INITIALIZING CORE MODULES...",
        "LOADING AES-256 ENGINE...",
        "BYPASSING SANDBOX DEFENSES...",
        "PREPARING COMPILER...",
        "SYSTEM READY."
    ];
    let statusIndex = 0;

    function typeWriter() {
        if (typeIndex < textToType.length) {
            typewriterText.innerHTML += textToType.charAt(typeIndex);
            typeIndex++;
            setTimeout(typeWriter, 100);
        } else {
            // Text finished typing, start loading sequence
            simulateLoading();
        }
    }

    function simulateLoading() {
        let progress = 0;
        const interval = setInterval(() => {
            progress += Math.random() * 15;
            if (progress > 100) progress = 100;
            
            loadingBar.style.width = `${progress}%`;
            
            // Update status text based on progress
            const expectedStatusIndex = Math.floor((progress / 100) * (statuses.length - 1));
            if (expectedStatusIndex > statusIndex) {
                statusIndex = expectedStatusIndex;
                statusText.textContent = statuses[statusIndex];
            }

            if (progress === 100) {
                clearInterval(interval);
                statusText.textContent = "SYSTEM READY.";
                statusText.style.color = "#00ff41";
                
                setTimeout(() => {
                    splashScreen.style.opacity = '0';
                    setTimeout(() => {
                        splashScreen.style.display = 'none';
                        mainContent.style.display = 'block';
                        initParticles();
                    }, 1000);
                }, 500);
            }
        }, 300);
    }

    // Start splash animation
    setTimeout(typeWriter, 500);


    // --- PARTICLES.JS INITIALIZATION ---
    function initParticles() {
        if(window.particlesJS) {
            particlesJS('particles-js', {
                "particles": {
                    "number": {
                        "value": 80,
                        "density": {
                            "enable": true,
                            "value_area": 800
                        }
                    },
                    "color": {
                        "value": "#00ff41"
                    },
                    "shape": {
                        "type": "circle",
                        "stroke": {
                            "width": 0,
                            "color": "#000000"
                        }
                    },
                    "opacity": {
                        "value": 0.3,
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
                        "enable": true,
                        "distance": 150,
                        "color": "#00ff41",
                        "opacity": 0.2,
                        "width": 1
                    },
                    "move": {
                        "enable": true,
                        "speed": 2,
                        "direction": "none",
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
                            "mode": "grab"
                        },
                        "onclick": {
                            "enable": true,
                            "mode": "push"
                        },
                        "resize": true
                    },
                    "modes": {
                        "grab": {
                            "distance": 140,
                            "line_linked": {
                                "opacity": 0.5
                            }
                        },
                        "push": {
                            "particles_nb": 4
                        }
                    }
                },
                "retina_detect": true
            });
        }
    }

    // --- MODULE TABS INTERACTIVITY ---
    const moduleItems = document.querySelectorAll('.module-item');
    const visualBox = document.getElementById('visual-pumper');

    const visuals = {
        'pumper': `
            <div class="file-size-anim">
                <span class="size-text" style="color:#888;">1.2 MB</span>
                <i class="fa-solid fa-arrow-right text-neon"></i>
                <span class="size-text text-neon glow">450.0 MB</span>
            </div>
        `,
        'icon': `
            <div style="display:flex; gap: 30px; align-items:center; font-size: 3rem;">
                <i class="fa-solid fa-file-code" style="color:#888;"></i>
                <i class="fa-solid fa-arrow-right-arrow-left text-neon"></i>
                <i class="fa-solid fa-file-pdf text-neon glow"></i>
            </div>
        `,
        'spoofer': `
            <div style="font-family: monospace; font-size: 0.9rem; color: #00ff41; background: #050505; padding: 20px; border: 1px solid #222; border-radius: 4px; text-align: left;">
                <div style="color: #888;">// Original Metadata</div>
                <div>Company: Unknown</div>
                <div style="margin-bottom: 10px;">Product: Stub.exe</div>
                
                <div style="color: #888;">// Spoofed Metadata</div>
                <div class="glow">Company: Google LLC</div>
                <div class="glow">Product: Google Chrome</div>
                <div class="glow">Copyright: © 2026 Google LLC</div>
            </div>
        `
    };

    moduleItems.forEach(item => {
        item.addEventListener('click', () => {
            // Remove active class
            moduleItems.forEach(i => i.classList.remove('active'));
            // Add active class
            item.classList.add('active');
            
            // Update visual
            const target = item.getAttribute('data-target');
            visualBox.innerHTML = visuals[target];
            
            // Slight animation effect on change
            visualBox.style.opacity = '0';
            setTimeout(() => {
                visualBox.style.opacity = '1';
                visualBox.style.transition = 'opacity 0.3s ease';
            }, 50);
        });
    });

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if(targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if(targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80, // Offset for fixed navbar
                    behavior: 'smooth'
                });
            }
        });
    });
});