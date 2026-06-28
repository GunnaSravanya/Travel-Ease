// Wait for the DOM contents to be completely loaded in the web browser before initializing the form event handling.
document.addEventListener('DOMContentLoaded', () => {
    // Look up the login form element in the document tree using its unique ID value.
    const loginForm = document.getElementById('login-form');
    // If the form element does not exist on the current page, exit the script initialization execution immediately.
    if (!loginForm) return;

    // Instantiate URLSearchParams to retrieve parameters passed to this page via the browser URL query string.
    const urlParams = new URLSearchParams(window.location.search);
    // Extract the redirection target page name from query string parameters, defaulting to index.html if not provided.
    const redirectPage = urlParams.get('redirect') || 'index.html';

    // Register a submit event handler on the login form to control submission validation logic.
    loginForm.addEventListener('submit', (e) => {
        // Prevent the browser from executing a standard HTTP form submission page reload.
        e.preventDefault();

        // Retrieve the email text input DOM element from the form structure.
        const emailInput = document.getElementById('login-email');
        // Retrieve the password text input DOM element from the form structure.
        const passwordInput = document.getElementById('login-password');

        // Initialize a boolean validation flag to track whether form entries meet input criteria.
        let isValid = true;
        // Reset any invalid highlight styles on the email input box from previous submissions.
        emailInput.classList.remove('is-invalid');
        // Reset any invalid highlight styles on the password input box from previous submissions.
        passwordInput.classList.remove('is-invalid');

        // Check if the trimmed value of the email text input box is empty.
        if (!emailInput.value.trim()) {
            // Apply the bootstrap invalid feedback border highlight style to the email input box.
            emailInput.classList.add('is-invalid');
            // Toggle the validation state tracker to false because input is invalid.
            isValid = false;
        }
        // Check if the value of the password input box is empty.
        if (!passwordInput.value) {
            // Apply the bootstrap invalid feedback border highlight style to the password input box.
            passwordInput.classList.add('is-invalid');
            // Toggle the validation state tracker to false because input is invalid.
            isValid = false;
        }

        // If any form field validation checks failed, exit the submission handler function immediately.
        if (!isValid) return;

        // Clean and normalize user inputs by trimming whitespace and converting email character values to lowercase.
        const email = emailInput.value.trim().toLowerCase();
        // Extract raw password characters entered in the password field.
        const password = passwordInput.value;

        // Retrieve and parse the array of registered user accounts from localStorage (defaulting to empty array).
        const registeredUsers = JSON.parse(localStorage.getItem('registered_users')) || [];

        // Search the array of registered users for a record matching the typed email and password credentials.
        let matchedUser = registeredUsers.find(user => user.email === email && user.password === password);

        // Check if a match was not found and see if the user entered the default fallback demo account credentials.
        if (!matchedUser && email === 'demo@travelease.com' && password === 'password123') {
            // Instantiate a mock user object representing the default developer testing profile.
            matchedUser = { name: 'Demo Explorer', email: 'demo@travelease.com' };
        }

        // If the credentials match a registered user account or the developer test account.
        if (matchedUser) {
            // Write the current active session user object properties into the browser's localStorage.
            localStorage.setItem('user', JSON.stringify({
                name: matchedUser.name,
                email: matchedUser.email
            }));

            // Direct the browser window to navigate to the target redirect page.
            window.location.href = redirectPage;
        // If the email and password do not match any registered accounts.
        } else {
            // Flag the email input field as invalid to highlight it red in the UI.
            emailInput.classList.add('is-invalid');
            // Flag the password input field as invalid to highlight it red in the UI.
            passwordInput.classList.add('is-invalid');

            // Select the sibling validation text element located right after the password input field.
            const feedback = passwordInput.nextElementSibling;
            // Confirm the feedback element is present and has the custom feedback styling class.
            if (feedback && feedback.classList.contains('invalid-feedback-custom')) {
                // Set the warning text content to guide the developer/user to sign up or use demo credentials.
                feedback.textContent = 'Invalid email or password. Use demo@travelease.com / password123 or sign up!';
            }
        }
    });

    // Locate all DOM elements configured to toggle the password visibility states.
    const toggleButtons = document.querySelectorAll('.password-toggle');
    // Loop through each toggle button to attach click event handlers.
    toggleButtons.forEach(btn => {
        // Register a click event handler on the specific password toggle button.
        btn.addEventListener('click', function() {
            // Get the ID of the target password text input element from the button's data attribute.
            const targetId = this.getAttribute('data-target');
            // Find the targeted password text input element in the page layout.
            const targetInput = document.getElementById(targetId);
            // If the input element exists on the page.
            if (targetInput) {
                // If the input characters are currently obscured as a password type.
                if (targetInput.type === 'password') {
                    // Change the input type parameter to display plain text characters.
                    targetInput.type = 'text';
                    // Update the button icon content to show an eye icon with a diagonal line through it.
                    this.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/><path d="M6.61 6.61A13.52 13.52 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/><line x1="2" y1="2" x2="22" y2="22"/></svg>';
                // If the input characters are currently visible as plain text type.
                } else {
                    // Obscure the input characters again by reverting input type parameters to password.
                    targetInput.type = 'password';
                    // Update the button icon content to show a standard open eye icon.
                    this.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>';
                }
            }
        });
    });
});
