document.addEventListener("DOMContentLoaded", () => {
    
    // FEATURE 1: Interactive Cart Counter
    let cartCount = 0;
    const cartCountElement = document.getElementById("cart-count");
    const addToCartButtons = document.querySelectorAll(".add-to-cart-btn");

    addToCartButtons.forEach(button => {
        button.addEventListener("click", () => {
            cartCount++;
            cartCountElement.textContent = cartCount;
            
            // Optional: Provide quick visual feedback
            const originalText = button.textContent;
            button.textContent = "Added!";
            button.style.backgroundColor = "var(--color-gold)";
            
            setTimeout(() => {
                button.textContent = originalText;
                button.style.backgroundColor = "var(--color-espresso)";
            }, 1000);
        });
    });

    // FEATURE 2: Form Validation on Contact Page
    const contactForm = document.getElementById("contactForm");
    const formMessage = document.getElementById("form-message");

    if (contactForm) {
        contactForm.addEventListener("submit", function(event) {
            // Prevent the form from refreshing the page
            event.preventDefault(); 
            
            const name = document.getElementById("name").value.trim();
            const email = document.getElementById("email").value.trim();
            const message = document.getElementById("message").value.trim();

            // Basic Validation Logic
            if (name === "" || email === "" || message === "") {
                formMessage.textContent = "Please fill out all fields.";
                formMessage.className = "error";
                return;
            }

            if (!email.includes("@") || !email.includes(".")) {
                formMessage.textContent = "Please enter a valid email address.";
                formMessage.className = "error";
                return;
            }

            // Success State
            formMessage.textContent = "Thank you! Our concierge will reply shortly.";
            formMessage.className = "success";
            contactForm.reset();
        });
    }
});

    const slides = document.querySelectorAll('.carousel-item');
    const prevButton = document.getElementById('prevSlide');
    const nextButton = document.getElementById('nextSlide');
    let currentSlide = 0;

    // Only run carousel logic if the carousel elements actually exist on the page
    if (slides.length > 0) {
        
        // Function to handle switching slides
        function showSlide(index) {
            // Remove the 'active' class from all slides
            slides.forEach(slide => slide.classList.remove('active'));
            
            // Loop back to the beginning if we go past the last slide
            if (index >= slides.length) {
                currentSlide = 0;
            } 
            // Loop to the end if we go backwards from the first slide
            else if (index < 0) {
                currentSlide = slides.length - 1;
            } 
            // Otherwise, just go to the target index
            else {
                currentSlide = index;
            }
            
            // Add the 'active' class to the new current slide
            slides[currentSlide].classList.add('active');
        }

        // Event listeners for the manual navigation buttons
        nextButton.addEventListener('click', () => {
            showSlide(currentSlide + 1);
        });

        prevButton.addEventListener('click', () => {
            showSlide(currentSlide - 1);
        });

        // Auto-advance the carousel every 5 seconds (5000 milliseconds)
        setInterval(() => {
            showSlide(currentSlide + 1);
        }, 5000);
    }

    // FEATURE 4: Mobile Hamburger Menu Toggle
    const menuToggle = document.getElementById('mobile-menu');
    const navLinks = document.querySelector('.nav-links');

    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            // This toggles the 'active' class on and off every time you click
            navLinks.classList.toggle('active');
        });
    }