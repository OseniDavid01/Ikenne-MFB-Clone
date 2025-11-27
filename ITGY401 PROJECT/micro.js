const hamburger = document.querySelector(".hamburger");
        const navMenu = document.querySelector(".nav-menu");

        hamburger.addEventListener("click", () => {
            hamburger.classList.toggle("active");
            navMenu.classList.toggle("active");
        });

        document.querySelectorAll(".nav-link").forEach(n => n.addEventListener("click", () => {
            hamburger.classList.remove("active");
            navMenu.classList.remove("active");
        }));

        // --- TESTIMONIAL SLIDER ---
        let slideIndex = 0;
        const slides = document.querySelectorAll(".slide");
        const dots = document.querySelectorAll(".dot");

        function showSlides() {
            // Hide all slides
            slides.forEach(slide => slide.classList.remove("active"));
            dots.forEach(dot => dot.classList.remove("active"));

            // Increment index
            slideIndex++;
            if (slideIndex > slides.length) {slideIndex = 1}

            // Show current slide
            slides[slideIndex - 1].classList.add("active");
            dots[slideIndex - 1].classList.add("active");

            // Change every 5 seconds
            setTimeout(showSlides, 5000); 
        }

        // Initialize Slider
        showSlides();

        // Manual Dot Click
        function currentSlide(n) {
            // Reset automatic timer (simple version: just switch slide)
            slideIndex = n - 1;
            slides.forEach(slide => slide.classList.remove("active"));
            dots.forEach(dot => dot.classList.remove("active"));
            
            slides[slideIndex].classList.add("active");
            dots[slideIndex].classList.add("active");
        }