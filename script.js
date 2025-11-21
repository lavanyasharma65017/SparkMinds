document.addEventListener('DOMContentLoaded', () => {
    // --- AOS Initialization ---
    AOS.init({
        duration: 1000,
        once: true, // Only animate once when scrolled into view
        offset: 100, // Offset (in px) from the top of the screen
    });

    // --- Theme Toggle Functionality ---
    function toggleTheme() {
        document.body.classList.toggle("dark");
        const icon = document.querySelector(".toggle i");
        if (document.body.classList.contains("dark")) {
            icon.classList.remove("fa-adjust"); // or fa-moon
            icon.classList.add("fa-sun"); // Using sun for dark theme
        } else {
            icon.classList.remove("fa-sun"); // Using adjust for light/auto theme
            icon.classList.add("fa-adjust");
        }
    }
    // Set initial theme based on user's preference or default to dark
    // For a cosmic theme, dark mode should be the default if user preference isn't set
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) {
        // If user prefers light, and we want to default to dark, we do nothing here
        // or apply light if you want it to follow system
        // document.body.classList.remove('dark'); // Uncomment if you want to follow light system preference
    } else {
        // Default to dark theme if no light preference, or preference is dark
        document.body.classList.add('dark');
        const icon = document.querySelector(".toggle i");
        if (icon) { // Check if icon exists before trying to modify it
            icon.classList.remove("fa-adjust");
            icon.classList.add("fa-sun");
        }
    }


    // Expose toggleTheme globally so HTML `onclick` can find it
    window.toggleTheme = toggleTheme;


    // --- Typing Effect ---
    const text = ["Web Developer", "AI/ML Enthusiast", "Problem Solver"];
    let i = 0, j = 0, currentText = "", isDeleting = false;
    const typingElement = document.querySelector(".typing");

    function type() {
        if (!typingElement) return; // Ensure element exists

        if (i < text.length) {
            if (!isDeleting && j <= text[i].length) {
                currentText = text[i].substring(0, j++);
            } else if (isDeleting && j >= 0) {
                currentText = text[i].substring(0, j--);
            }
            typingElement.textContent = currentText;

            let typeSpeed = 100; // Typing speed
            let deleteSpeed = 60; // Deleting speed
            let delayBetweenWords = 1500; // Delay before starting to delete or next word

            if (!isDeleting && j === text[i].length) {
                typeSpeed = delayBetweenWords;
                isDeleting = true;
            } else if (isDeleting && j === 0) {
                isDeleting = false;
                i = (i + 1) % text.length;
                typeSpeed = delayBetweenWords;
            }
            setTimeout(type, typeSpeed);
        }
    }
    type(); // Start the typing effect


    // --- Star Background Generation ---
    const starsContainer = document.querySelector('.stars');
    const numStars = 150; // Total number of stars (adjust for performance/density)

    for (let i = 0; i < numStars; i++) {
        const star = document.createElement('div');
        star.classList.add('star-item'); // Class for individual stars

        // Randomize size
        const size = Math.random() * 2 + 1; // Stars between 1px and 3px
        star.style.width = `${size}px`;
        star.style.height = `${size}px`;

        // Randomize initial position across the entire viewport
        const initialX = Math.random() * 100;
        const initialY = Math.random() * 100;
        star.style.top = `${initialY}vh`;
        star.style.left = `${initialX}vw`;

        // Randomize twinkle animation duration and delay
        const twinkleDuration = Math.random() * 4 + 2; // 2s to 6s
        const twinkleDelay = Math.random() * 5; // 0s to 5s
        star.style.setProperty('--twinkle-duration', `${twinkleDuration}s`);
        star.style.animationDelay = `${twinkleDelay}s, ${Math.random() * 20}s`; // twinkleDelay, moveDelay

        // Randomize movement duration (making some move faster/slower)
        const moveDuration = Math.random() * 20 + 15; // 15s to 35s
        star.style.setProperty('--star-move-duration', `${moveDuration}s`);

        // Randomize movement path for each star
        // Making them move in different directions and distances (e.g., small shifts)
        const moveDistanceX = (Math.random() - 0.5) * 150; // -75vw to 75vw relative shift
        const moveDistanceY = (Math.random() - 0.5) * 150; // -75vh to 75vh relative shift
        
        star.style.setProperty('--initial-x', `0vw`); // Start at its own position
        star.style.setProperty('--initial-y', `0vh`);
        star.style.setProperty('--final-x', `${moveDistanceX}vw`); // End at a random shifted position
        star.style.setProperty('--final-y', `${moveDistanceY}vh`);
        
        // Randomize initial transform for moveStars animation to avoid all starting from same spot
        star.style.transform = `translate(${Math.random() * moveDistanceX}vw, ${Math.random() * moveDistanceY}vh)`;


        starsContainer.appendChild(star);
    }
});