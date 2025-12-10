document.addEventListener('DOMContentLoaded', () => {
    // 1. Set Current Year in Footer
    // Using a defensive check in case the element isn't found
    const currentYearSpan = document.getElementById('currentYear');
    if (currentYearSpan) {
        currentYearSpan.textContent = new Date().getFullYear();
    }

    // 2. Mobile Navigation Toggle
    const burgerMenu = document.getElementById('burgerMenu');
    const navLinks = document.getElementById('navLinks');

    if (burgerMenu && navLinks) {
        burgerMenu.addEventListener('click', () => {
            // Toggles the 'active' class (CSS handles the dropdown display)
            navLinks.classList.toggle('active');
            // Toggles the 'is-active' class (CSS handles the burger icon animation/change)
            burgerMenu.classList.toggle('is-active');
        });

        // Close mobile menu when any navigation link is clicked
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                // Only try to remove classes if the menu is currently active
                if (navLinks.classList.contains('active')) {
                    navLinks.classList.remove('active');
                    burgerMenu.classList.remove('is-active');
                }
            });
        });
    }

    // 3. Scroll Animation (Intersection Observer)
    // The Intersection Observer is key for the "interactive" feel by triggering
    // animations only when the content scrolls into the viewport.
    
    // Create a new Intersection Observer instance
    const observer = new IntersectionObserver((entries, observerInstance) => {
        entries.forEach(entry => {
            // If the section is intersecting (visible), add the animation class
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-fade-in'); 
                // Stop observing the element once the animation has been triggered
                observerInstance.unobserve(entry.target); 
            }
        });
    }, {
        // Trigger the animation when 10% of the element is visible
        threshold: 0.1 
    });

    // Apply the observer to all sections (except the hero section, which is visible immediately)
    document.querySelectorAll('section:not(#hero)').forEach(section => {
        observer.observe(section);
    });

    // 4. Project Card Interaction
    document.querySelectorAll('.project-card').forEach(card => {
        card.addEventListener('click', (event) => {
            const projectId = event.currentTarget.getAttribute('data-project');
            // Placeholder for opening a project modal or navigating to a detail page
            alert(`Opening details for Project ${projectId}... (Implement modal or separate page link here)`);
        });
    });
});