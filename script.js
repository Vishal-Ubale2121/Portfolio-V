document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu Toggle
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            const icon = menuToggle.querySelector('i');
            if (navLinks.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });

        // Close menu when a link is clicked
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                const icon = menuToggle.querySelector('i');
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            });
        });
    }

    // Navbar Hide/Show on Scroll
    let lastScrollTop = 0;
    const navbar = document.querySelector('.navbar');

    window.addEventListener('scroll', () => {
        let scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        if (scrollTop > lastScrollTop && scrollTop > 80) {
            // Scroll Down
            navbar.style.transform = 'translateY(-100%)';
        } else {
            // Scroll Up
            navbar.style.transform = 'translateY(0)';
            if (scrollTop > 80) {
                navbar.style.boxShadow = '0 10px 30px -10px rgba(2, 12, 27, 0.7)';
            } else {
                navbar.style.boxShadow = 'none';
            }
        }
        lastScrollTop = scrollTop;
    });

    // Intersection Observer for Fade-In Animation
    const faders = document.querySelectorAll('.section, .project-card, .edu-item, .job');
    
    // Add fade-in class initially
    faders.forEach(fader => {
        fader.classList.add('fade-in');
    });

    const appearOptions = {
        threshold: 0,
        rootMargin: "0px 0px -100px 0px"
    };

    const appearOnScroll = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            } else {
                entry.target.classList.add('appear');
                observer.unobserve(entry.target);
            }
        });
    }, appearOptions);

    faders.forEach(fader => {
        appearOnScroll.observe(fader);
    });

    // Typing Effect for Headline
    const typeTextSpan = document.getElementById('typing-text');
    if(typeTextSpan) {
        const textArray = ["Azure Cloud", "Python Backend", "FastAPI Systems", "Django Apps"];
        let textIndex = 0;
        let charIndex = 0;
        let isDeleting = false;

        function type() {
            const currentText = textArray[textIndex];
            
            if (isDeleting) {
                typeTextSpan.textContent = currentText.substring(0, charIndex - 1);
                charIndex--;
            } else {
                typeTextSpan.textContent = currentText.substring(0, charIndex + 1);
                charIndex++;
            }

            let typeSpeed = isDeleting ? 50 : 100;

            if (!isDeleting && charIndex === currentText.length) {
                typeSpeed = 2000;
                isDeleting = true;
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                textIndex = (textIndex + 1) % textArray.length;
                typeSpeed = 500;
            }

            setTimeout(type, typeSpeed);
        }

        setTimeout(type, 1000);
    }

    // 3D Cube Interactive Rotation
    const cube = document.querySelector('.cube');
    const cubeContainer = document.querySelector('.cube-container');

    if (cube && cubeContainer) {
        cubeContainer.addEventListener('mousemove', (e) => {
            // Stop the continuous CSS animation
            cube.style.animation = 'none';
            
            const rect = cubeContainer.getBoundingClientRect();
            
            // Calculate mouse position relative to the center of the container
            const x = e.clientX - rect.left - (rect.width / 2);
            const y = e.clientY - rect.top - (rect.height / 2);
            
            // Map the position to rotation degrees (max 180 degrees spin)
            // Moving mouse Right/Left spins Y axis. Moving mouse Up/Down spins X axis.
            const rotateX = -(y / (rect.height / 2)) * 180;
            const rotateY = (x / (rect.width / 2)) * 180;
            
            cube.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        });

        cubeContainer.addEventListener('mouseleave', () => {
            // Restart the continuous tumble animation when mouse leaves
            cube.style.transform = '';
            cube.style.animation = 'rotateCube 15s infinite linear';
        });
    }
});
