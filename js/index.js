// Listen for the DOM contents to be completely loaded in the browser before running general index page script handlers.
document.addEventListener('DOMContentLoaded', () => {
    // Look up the destination search input element on destinations.html.
    const destSearch = document.getElementById('dest-search');
    // Look up the category dropdown selector element on destinations.html.
    const destCategoryFilter = document.getElementById('dest-category-filter');
    // Gather all destination cards present in the list layout.
    const destCards = document.querySelectorAll('.destination-grid-item');

    // Define search filter function to hide/show destinations dynamically.
    function filterDestinations() {
        // Exit function execution if either search input or category selector are missing on current page.
        if (!destSearch && !destCategoryFilter) return;

        // Clean query text by trimming whitespace and converting letters to lowercase.
        const query = destSearch ? destSearch.value.toLowerCase().trim() : '';
        // Extract selected category dropdown option, converting characters to lowercase.
        const category = destCategoryFilter ? destCategoryFilter.value.toLowerCase() : 'all';

        // Loop through each destination card wrapper to check matching constraints.
        destCards.forEach(card => {
            // Read card title text contents and convert to lowercase.
            const title = card.querySelector('.card-title').textContent.toLowerCase();
            // Read card body description text contents and convert to lowercase.
            const desc = card.querySelector('.card-text').textContent.toLowerCase();
            // Retrieve custom category code attribute value assigned to this wrapper card.
            const cardCat = card.getAttribute('data-category').toLowerCase();

            // Verify if search query term matches card title text or body description details.
            const matchesSearch = title.includes(query) || desc.includes(query);
            // Verify if selected category filter option is all or matches the card's specific category.
            const matchesCategory = category === 'all' || cardCat === category;

            // If card matches search term and category criteria.
            if (matchesSearch && matchesCategory) {
                // Restore standard card block layout display.
                card.style.display = 'block';
            // If card does not match the criteria.
            } else {
                // Hide card layout completely from page grid.
                card.style.display = 'none';
            }
        });
    }

    // Bind event handler to trigger filtering whenever user inputs text in destination search.
    if (destSearch) destSearch.addEventListener('input', filterDestinations);
    // Bind event handler to trigger filtering whenever user changes active option in category filter.
    if (destCategoryFilter) destCategoryFilter.addEventListener('change', filterDestinations);


    // Look up packages search text input element on packages.html.
    const pkgSearch = document.getElementById('pkg-search');
    // Look up packages travel style selector dropdown element.
    const pkgTypeFilter = document.getElementById('pkg-type-filter');
    // Look up price range slider filter element.
    const pkgPriceFilter = document.getElementById('pkg-price-filter');
    // Look up budget text indicator label display element.
    const pkgPriceValue = document.getElementById('pkg-price-value');
    // Gather all package item cards in the packages page layout.
    const pkgCards = document.querySelectorAll('.package-grid-item');

    // Define packages catalog filter function based on query details, theme types, and price budgets.
    function filterPackages() {
        // Exit function execution if all package filter elements are missing on current page.
        if (!pkgSearch && !pkgTypeFilter && !pkgPriceFilter) return;

        // Clean user input query terms, converting letters to lowercase.
        const query = pkgSearch ? pkgSearch.value.toLowerCase().trim() : '';
        // Extract selected theme filter option, converting characters to lowercase.
        const type = pkgTypeFilter ? pkgTypeFilter.value.toLowerCase() : 'all';
        // Parse current budget integer value of the price range slider (defaulting to Infinity if missing).
        const maxPrice = pkgPriceFilter ? parseInt(pkgPriceFilter.value) : Infinity;

        // Update the budget text label indicator value to mirror current slider position.
        if (pkgPriceFilter && pkgPriceValue) {
            pkgPriceValue.textContent = pkgPriceFilter.value;
        }

        // Loop through each package card in grid layout to check matching criteria.
        pkgCards.forEach(card => {
            // Read package display title text contents and convert to lowercase.
            const title = card.querySelector('.card-title').textContent.toLowerCase();
            // Retrieve custom theme type attribute value assigned to the card.
            const cardType = card.getAttribute('data-type').toLowerCase();
            // Parse custom package base cost attribute value assigned to the card.
            const price = parseInt(card.getAttribute('data-price')) || 0;

            // Verify if search query text is present in the package title.
            const matchesSearch = title.includes(query);
            // Verify if selected theme filter option is all or matches the card type attribute.
            const matchesType = type === 'all' || cardType === type;
            // Verify if package base cost is within selected maximum price budget limit.
            const matchesPrice = price <= maxPrice;

            // If card matches search string, style type, and pricing budget.
            if (matchesSearch && matchesType && matchesPrice) {
                // Restore standard card block layout display.
                card.style.display = 'block';
            // If card fails any criteria check.
            } else {
                // Hide card layout completely from page grid.
                card.style.display = 'none';
            }
        });
    }

    // Bind event handler to trigger filtering whenever user inputs text in package search.
    if (pkgSearch) pkgSearch.addEventListener('input', filterPackages);
    // Bind event handler to trigger filtering whenever user changes active option in packages filter.
    if (pkgTypeFilter) pkgTypeFilter.addEventListener('change', filterPackages);
    // Bind event handler to trigger filtering whenever user drags price range slider handle.
    if (pkgPriceFilter) {
        pkgPriceFilter.addEventListener('input', filterPackages);
        // Execute package filtering once during initial page load to sync budget text labels.
        filterPackages();
    }


    // Look up message contact form element on contact.html.
    const contactForm = document.getElementById('contact-form');
    // If the contact form exists on the page.
    if (contactForm) {
        // Register form submit event listener to manage message submissions.
        contactForm.addEventListener('submit', (e) => {
            // Block standard browser action reload.
            e.preventDefault();

            // Locate full name text input field on contact form.
            const nameInput = document.getElementById('contact-name');
            // Locate email address input field on contact form.
            const emailInput = document.getElementById('contact-email');
            // Locate subject text input field on contact form.
            const subjectInput = document.getElementById('contact-subject');
            // Locate main message content text area input field on contact form.
            const messageInput = document.getElementById('contact-message');

            // Initialize form verification tracker flag.
            let isValid = true;

            // Loop through each contact form field to clean warning outlines.
            [nameInput, emailInput, subjectInput, messageInput].forEach(input => {
                if (input) {
                    // Strip bootstrap invalid feedback border highlight style class.
                    input.classList.remove('is-invalid');
                    // Strip bootstrap validation success border highlight style class.
                    input.classList.remove('is-valid');
                }
            });

            // Validate name input field (confirm it is populated).
            if (!nameInput.value.trim()) {
                // Highlight input field red in the UI layout.
                nameInput.classList.add('is-invalid');
                // Flag form status as invalid.
                isValid = false;
            // If name is correct.
            } else {
                // Mark input field green showing valid input.
                nameInput.classList.add('is-valid');
            }

            // Establish standard email regex pattern check.
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            // Validate email format matches regex.
            if (!emailRegex.test(emailInput.value.trim())) {
                // Highlight input field red in the UI layout.
                emailInput.classList.add('is-invalid');
                // Flag form status as invalid.
                isValid = false;
            // If email is correct.
            } else {
                // Mark input field green showing valid input.
                emailInput.classList.add('is-valid');
            }

            // Validate subject input field (confirm it is populated).
            if (!subjectInput.value.trim()) {
                // Highlight input field red in the UI layout.
                subjectInput.classList.add('is-invalid');
                // Flag form status as invalid.
                isValid = false;
            // If subject is correct.
            } else {
                // Mark input field green showing valid input.
                subjectInput.classList.add('is-valid');
            }

            // Validate message text area has at least 10 characters.
            if (messageInput.value.trim().length < 10) {
                // Highlight text area field red in the UI layout.
                messageInput.classList.add('is-invalid');
                // Flag form status as invalid.
                isValid = false;
            // If message meets length constraints.
            } else {
                // Mark text area field green showing valid input.
                messageInput.classList.add('is-valid');
            }

            // If any contact form validation checks failed, abort simulation process.
            if (!isValid) return;

            // Locate success status alert box on contact page.
            const successAlert = document.getElementById('contact-success-alert');
            // If success alert box is present in the layout.
            if (successAlert) {
                // Strip Bootstrap display hide utility class to make alert visible.
                successAlert.classList.remove('d-none');
                // Apply manual flex/block style to ensure component is displayed.
                successAlert.style.display = 'block';
                
                // Set timer to automatically clear success notifications after 5 seconds.
                setTimeout(() => {
                    // Hide alert element again.
                    successAlert.style.display = 'none';
                }, 5000);
            }

            // Reset all form inputs to default values.
            contactForm.reset();
            // Clear success border outlines across all contact input fields.
            [nameInput, emailInput, subjectInput, messageInput].forEach(input => {
                if (input) input.classList.remove('is-valid');
            });
        });
    }
});
