document.addEventListener("DOMContentLoaded", () => {
    // ==========================================================================
    // DOM ELEMENTS
    // ==========================================================================
    const container = document.getElementById("particles-container");
    
    // Screens
    const welcomeScreen = document.getElementById("screen-welcome");
    const messageScreen = document.getElementById("screen-message");
    const galleryScreen = document.getElementById("screen-gallery");
    
    // Buttons
    const btnTouchMe = document.getElementById("btn-touch-me");
    const btnGoToGallery = document.getElementById("btn-go-to-gallery");
    
    // Slider
    const sliderTrack = document.getElementById("slider-track");
    const btnPrev = document.getElementById("btn-prev");
    const btnNext = document.getElementById("btn-next");
    const dotsContainer = document.getElementById("slider-dots");
    const dots = document.querySelectorAll(".dot");
    const slides = document.querySelectorAll(".slide-card");
    let currentSlide = 0;
    const totalSlides = slides.length;

    // ==========================================================================
    // BACKGROUND PARTICLES GENERATOR
    // ==========================================================================
    function createParticle() {
        const types = ["bubble", "heart", "sparkle"];
        const type = types[Math.floor(Math.random() * types.length)];
        const particle = document.createElement("div");
        
        // Sizing & Positioning
        const size = Math.random() * 20 + 8; // Between 8px and 28px
        const left = Math.random() * 100; // Left % position
        const duration = Math.random() * 10 + 10; // Between 10s and 20s
        const delay = Math.random() * 5; // Start delay
        
        particle.style.left = `${left}%`;
        particle.style.animationDelay = `${delay}s`;
        
        if (type === "heart") {
            particle.classList.add("particle", "particle-heart");
            particle.style.width = `${size}px`;
            particle.style.height = `${size}px`;
            particle.style.animationDuration = `${duration + 3}s`;
        } else if (type === "sparkle") {
            particle.classList.add("particle", "particle-sparkle");
            particle.style.width = `${size * 0.8}px`;
            particle.style.height = `${size * 0.8}px`;
            particle.style.animationDuration = `${duration - 2}s`;
        } else {
            particle.classList.add("particle");
            particle.style.width = `${size}px`;
            particle.style.height = `${size}px`;
            particle.style.animationDuration = `${duration}s`;
            // Subtle random pink tones for bubbles
            const hues = [340, 350, 0, 10];
            const hue = hues[Math.floor(Math.random() * hues.length)];
            particle.style.backgroundColor = `hsl(${hue}, 100%, 80%, 0.4)`;
        }
        
        container.appendChild(particle);
        
        // Remove after animation completes
        setTimeout(() => {
            particle.remove();
        }, (duration + delay) * 1000);
    }

    // Seed initial particles
    for (let i = 0; i < 20; i++) {
        createParticle();
    }
    // Continuously generate particles
    setInterval(createParticle, 800);

    // Burst particles function (used on button click)
    function createBurst(x, y) {
        for (let i = 0; i < 30; i++) {
            const particle = document.createElement("div");
            particle.classList.add("particle", Math.random() > 0.5 ? "particle-heart" : "particle-sparkle");
            
            const size = Math.random() * 15 + 10;
            particle.style.width = `${size}px`;
            particle.style.height = `${size}px`;
            
            // Set spawn position
            particle.style.position = "absolute";
            particle.style.left = `${x}px`;
            particle.style.top = `${y}px`;
            particle.style.bottom = "auto";
            
            // Calculate a random direction and distance
            const angle = Math.random() * Math.PI * 2;
            const velocity = Math.random() * 120 + 40;
            const destX = Math.cos(angle) * velocity;
            const destY = Math.sin(angle) * velocity;
            
            // Custom styles for instantaneous burst
            particle.style.transform = `translate(-50%, -50%) rotate(${Math.random() * 360}deg)`;
            particle.style.transition = `all ${Math.random() * 0.8 + 0.6}s cubic-bezier(0.1, 0.8, 0.3, 1)`;
            particle.style.opacity = "1";
            
            container.appendChild(particle);
            
            // Trigger animation frame to push particles out
            requestAnimationFrame(() => {
                particle.style.left = `${x + destX}px`;
                particle.style.top = `${y + destY}px`;
                particle.style.opacity = "0";
                particle.style.transform = `translate(-50%, -50%) scale(0.1) rotate(${Math.random() * 360}deg)`;
            });
            
            // Remove after transition
            setTimeout(() => {
                particle.remove();
            }, 1500);
        }
    }



    // ==========================================================================
    // SCREEN TRANSITIONS
    // ==========================================================================
    function transitionScreen(fromScreen, toScreen) {
        fromScreen.classList.remove("active-screen");
        fromScreen.classList.add("hidden-screen");
        
        setTimeout(() => {
            fromScreen.style.display = "none";
            toScreen.style.display = "flex";
            
            // Trigger animation frame for transition
            requestAnimationFrame(() => {
                toScreen.classList.remove("hidden-screen");
                toScreen.classList.add("active-screen");
            });
        }, 500); // Wait for fade-out transition (0.5s)
    }

    btnTouchMe.addEventListener("click", (e) => {
        // Trigger particle burst animation
        const rect = btnTouchMe.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        createBurst(centerX, centerY);
        
        // Go to Letter Screen
        transitionScreen(welcomeScreen, messageScreen);
    });

    btnGoToGallery.addEventListener("click", () => {
        // Go to Gallery Screen
        transitionScreen(messageScreen, galleryScreen);
    });

    // ==========================================================================
    // CAROUSEL / SLIDER LOGIC
    // ==========================================================================
    function updateSlider() {
        // Shift track
        sliderTrack.style.transform = `translateX(-${currentSlide * 100}%)`;
        
        // Update active dot
        const allDots = dotsContainer.querySelectorAll(".dot");
        allDots.forEach((dot, index) => {
            if (index === currentSlide) {
                dot.classList.add("active");
            } else {
                dot.classList.remove("active");
            }
        });
    }

    function nextSlide() {
        currentSlide = (currentSlide + 1) % totalSlides;
        updateSlider();
    }

    function prevSlide() {
        currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
        updateSlider();
    }

    btnNext.addEventListener("click", nextSlide);
    btnPrev.addEventListener("click", prevSlide);

    // Click dot navigation
    dotsContainer.addEventListener("click", (e) => {
        if (e.target.classList.contains("dot")) {
            currentSlide = parseInt(e.target.getAttribute("data-slide"));
            updateSlider();
        }
    });

    // Swipe Support for mobile devices
    let touchStartX = 0;
    let touchEndX = 0;
    
    sliderTrack.addEventListener("touchstart", (e) => {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    sliderTrack.addEventListener("touchend", (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    }, { passive: true });

    function handleSwipe() {
        const threshold = 50; // Minimum swipe distance in pixels
        if (touchStartX - touchEndX > threshold) {
            nextSlide(); // Swiped left -> next
        } else if (touchEndX - touchStartX > threshold) {
            prevSlide(); // Swiped right -> prev
        }
    }
});
