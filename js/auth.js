// Wait for the browser to fully parse the HTML document and load the DOM tree before running scripts.
document.addEventListener('DOMContentLoaded', () => {
    // Define an array of page filenames that require user authentication before they can be viewed.
    const protectedPages = ['booking.html', 'packages.html'];
    // Extract the active page filename from the window location pathname (defaulting to index.html if empty).
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    // Retrieve and parse the currently logged in user object from localStorage to check auth status.
    const currentUser = JSON.parse(localStorage.getItem('user'));

    // Check if the current page is in the protected list and if there is no logged-in user session.
    if (protectedPages.includes(currentPage) && !currentUser) {
        // Redirect the unauthorized user to the login page, appending the current page to redirect back later.
        window.location.href = `login.html?redirect=${currentPage}`;
        // Terminate function execution immediately to prevent any further page loading or rendering.
        return;
    }

    // Locate the placeholder element where the shared responsive navigation bar should be injected.
    const navbarPlaceholder = document.getElementById('navbar-placeholder');
    // If the navigation bar placeholder exists in the current page's HTML structure.
    if (navbarPlaceholder) {
        // Call the renderNavbar helper function to construct and inject the navigation bar HTML.
        renderNavbar(currentUser, currentPage);
    }

    // Locate the placeholder element where the shared footer layout should be injected.
    const footerPlaceholder = document.getElementById('footer-placeholder');
    // If the footer placeholder exists in the current page's HTML structure.
    if (footerPlaceholder) {
        // Call the renderFooter helper function to construct and inject the site footer HTML.
        renderFooter();
    }

    // Add a click event listener to the document to handle interactions with dynamically rendered buttons.
    document.addEventListener('click', (e) => {
        // Check if the clicked target element exists and has the specific ID for log out.
        if (e.target && e.target.id === 'logout-btn') {
            // Prevent the default anchor click action from performing a standard URL navigation.
            e.preventDefault();
            // Remove the user session object from localStorage to terminate the logged-in state.
            localStorage.removeItem('user');
            // Redirect the user back to the public landing homepage after logging out.
            window.location.href = 'index.html';
        }
    });
});

// Define a function to draw the responsive navigation bar HTML based on authentication state.
function renderNavbar(user, currentPage) {
    // Re-locate the navbar placeholder element to inject the constructed navigation code.
    const navbarPlaceholder = document.getElementById('navbar-placeholder');
    
    // Define an inline helper function to return the 'active' class string if the page matches.
    const isActive = (pageName) => currentPage === pageName ? 'active' : '';

    // Hardcoded auth section as requested by user
    const authSection = `
        <div class="d-flex align-items-center gap-2 ms-lg-3">
            <a href="login.html" class="nav-link text-white pe-3 ${isActive('login.html')}">Sign In</a>
            <a href="signup.html" class="btn btn-primary-custom" style="padding: 0.4rem 1.2rem; font-size: 0.95rem;">Sign Up</a>
        </div>
    `;

    // Inject the complete navbar HTML structure including brand icon, page links, and auth options.
    navbarPlaceholder.innerHTML = `
        <nav class="navbar navbar-expand-lg navbar-dark navbar-custom sticky-top">
            <div class="container">
                <a class="navbar-brand" href="index.html">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="me-1" style="color: #14b8a6;"><path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-1.1.1-1.3.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-4 4H3l-1 1v2l1.5.5L4 19v-2h2l4-4 3.5 5.5c.3.4.8.5 1.3.3l.5-.3c.4-.3.6-.9.5-1.3z"/></svg>
                    Travel Ease
                </a>
                <button class="navbar-toggler border-0" type="button" data-bs-toggle="collapse" data-bs-target="#navbarText" aria-controls="navbarText" aria-expanded="false" aria-label="Toggle navigation">
                    <span class="navbar-toggler-icon"></span>
                </button>
                <div class="collapse navbar-collapse" id="navbarText">
                    <ul class="navbar-nav ms-auto mb-2 mb-lg-0 align-items-lg-center">
                        <li class="nav-item">
                            <a class="nav-link ${isActive('index.html') || isActive('')}" href="index.html">Home</a>
                        </li>
                        <li class="nav-item">
                            <a class="nav-link ${isActive('about.html')}" href="about.html">About</a>
                        </li>
                        <li class="nav-item">
                            <a class="nav-link ${isActive('packages.html')}" href="packages.html">Packages</a>
                        </li>
                        <li class="nav-item">
                            <a class="nav-link ${isActive('booking.html')}" href="booking.html">Book Now</a>
                        </li>
                        <li class="nav-item">
                            <a class="nav-link ${isActive('destinations.html')}" href="destinations.html">Destinations</a>
                        </li>
                        <li class="nav-item">
                            <a class="nav-link ${isActive('contact.html')}" href="contact.html">Contact</a>
                        </li>
                    </ul>
                    ${authSection}
                </div>
            </div>
        </nav>
    `;

    // Retrieve the welcome text span using class selection to apply specific overrides.
    const welcomeSpan = navbarPlaceholder.querySelector('.text-teal');
    // If the welcome span is found in the newly rendered HTML structure.
    if (welcomeSpan) {
        // Set the text color of the welcome name element to the primary teal accent color.
        welcomeSpan.style.color = '#14b8a6';
    }
}

// Define a function to draw the shared site footer layout HTML on every page.
function renderFooter() {
    // Locate the placeholder element where the shared footer must be injected.
    const footerPlaceholder = document.getElementById('footer-placeholder');
    // Inject the structured multi-column footer HTML code containing logos, links, and forms.
    footerPlaceholder.innerHTML = `
        <footer class="footer-custom">
            <div class="container">
                <div class="row g-4">
                    <div class="col-lg-4">
                        <a href="index.html" class="footer-logo">
                            <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="me-1" style="color: #14b8a6;"><path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-1.1.1-1.3.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-4 4H3l-1 1v2l1.5.5L4 19v-2h2l4-4 3.5 5.5c.3.4.8.5 1.3.3l.5-.3c.4-.3.6-.9.5-1.3z"/></svg>
                            Travel Ease
                        </a>
                        <p class="text-secondary small pe-lg-4">
                            Your ultimate luxury travel planner. Discover exotic packages, book hotels and flights, and embark on journeys that create memories of a lifetime.
                        </p>
                        <div class="mt-4">
                            <a href="#" class="footer-social-icon"><i class="fab fa-facebook-f"></i></a>
                            <a href="#" class="footer-social-icon"><i class="fab fa-twitter"></i></a>
                            <a href="#" class="footer-social-icon"><i class="fab fa-instagram"></i></a>
                            <a href="#" class="footer-social-icon"><i class="fab fa-linkedin-in"></i></a>
                        </div>
                    </div>
                    <div class="col-6 col-md-3 col-lg-2">
                        <h5 class="text-white mb-4">Quick Links</h5>
                        <a href="index.html" class="footer-link">Home</a>
                        <a href="about.html" class="footer-link">About Us</a>
                        <a href="destinations.html" class="footer-link">Destinations</a>
                        <a href="packages.html" class="footer-link">Packages</a>
                    </div>
                    <div class="col-6 col-md-3 col-lg-2">
                        <h5 class="text-white mb-4">Support</h5>
                        <a href="contact.html" class="footer-link">Contact Us</a>
                        <a href="booking.html" class="footer-link">Book Now</a>
                        <a href="#" class="footer-link">Privacy Policy</a>
                        <a href="#" class="footer-link">Terms of Service</a>
                    </div>
                    <div class="col-md-6 col-lg-4">
                        <h5 class="text-white mb-4">Newsletter</h5>
                        <p class="text-secondary small mb-3">Subscribe to get the latest travel offers and guidebooks directly in your inbox.</p>
                        <div class="input-group">
                            <input type="email" class="form-control form-control-custom" placeholder="Enter your email" aria-label="Subscribe email">
                            <button class="btn btn-primary-custom" type="button" style="border-radius: 0 10px 10px 0;">Join</button>
                        </div>
                    </div>
                </div>
                <hr class="border-secondary my-5" style="opacity: 0.1;">
                <div class="row align-items-center">
                    <div class="col-md-6 text-center text-md-start">
                        <span class="text-secondary small">&copy; 2026 Travel Ease. All rights reserved. Made for explorers worldwide.</span>
                    </div>
                    <div class="col-md-6 text-center text-md-end mt-3 mt-md-0">
                        <span class="text-secondary small">Designed with ❤️ for a seamless travel booking experience.</span>
                    </div>
                </div>
            </div>
        </footer>
    `;
}
