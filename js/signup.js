// Wait for the browser to completely load the DOM elements before executing the signup form validation logic.
document.addEventListener('DOMContentLoaded', () => {
    // Select the signup form element in the document using its unique element identifier.
    const signupForm = document.getElementById('signup-form');
    // If the signup form is not present on the current active page, terminate script execution immediately.
    if (!signupForm) return;

    // Register a form submission listener to intercept the user action and perform client-side validations.
    signupForm.addEventListener('submit', (e) => {
        // Prevent the browser from performing a standard page reload submission.
        e.preventDefault();

        // Retrieve the full name text input DOM element.
        const nameInput = document.getElementById('signup-name');
        // Retrieve the email address input DOM element.
        const emailInput = document.getElementById('signup-email');
        // Retrieve the password text input DOM element.
        const passwordInput = document.getElementById('signup-password');
        // Retrieve the confirm password text input DOM element.
        const confirmPasswordInput = document.getElementById('signup-confirm-password');

        // Instantiate a validation tracker variable to true.
        let isValid = true;

        // Iterate through all inputs to clear previous validation styling before analyzing new inputs.
        [nameInput, emailInput, passwordInput, confirmPasswordInput].forEach(input => {
            // Strip the bootstrap red border class name from the input.
            input.classList.remove('is-invalid');
            // Strip the bootstrap green border class name from the input.
            input.classList.remove('is-valid');
        });

        // Validate the Full Name input by checking if it contains at least 2 non-whitespace characters.
        if (nameInput.value.trim().length < 2) {
            // Add invalid warning indicators to the name input element.
            nameInput.classList.add('is-invalid');
            // Set the global validation status to false.
            isValid = false;
        // If the name is valid.
        } else {
            // Mark the name field visually green in the UI.
            nameInput.classList.add('is-valid');
        }

        // Establish a standard email regular expression pattern.
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        // Check if the trimmed value of the email input matches the email regex pattern.
        if (!emailRegex.test(emailInput.value.trim())) {
            // Add invalid warning indicators to the email input element.
            emailInput.classList.add('is-invalid');
            // Set the global validation status to false.
            isValid = false;
        // If the email matches the regex.
        } else {
            // Mark the email field visually green in the UI.
            emailInput.classList.add('is-valid');
        }

        // Validate the password length by checking if it contains at least 6 characters.
        if (passwordInput.value.length < 6) {
            // Add invalid warning indicators to the password input element.
            passwordInput.classList.add('is-invalid');
            // Set the global validation status to false.
            isValid = false;
        // If the password meets length requirements.
        } else {
            // Mark the password field visually green in the UI.
            passwordInput.classList.add('is-valid');
        }

        // Confirm the matching status by verifying if confirm password equals password and is not blank.
        if (confirmPasswordInput.value !== passwordInput.value || confirmPasswordInput.value === '') {
            // Add invalid warning indicators to the confirm password input element.
            confirmPasswordInput.classList.add('is-invalid');
            // Set the global validation status to false.
            isValid = false;
        // If passwords match.
        } else {
            // Mark the confirm password field visually green in the UI.
            confirmPasswordInput.classList.add('is-valid');
        }

        // If any of the form validation requirements fail, abort registration execution.
        if (!isValid) return;

        // Retrieve and parse the database array of registered users from localStorage (defaulting to empty array).
        const registeredUsers = JSON.parse(localStorage.getItem('registered_users')) || [];
        
        // Search through registered accounts to check if the entered email address already exists.
        const emailExists = registeredUsers.some(user => user.email.toLowerCase() === emailInput.value.trim().toLowerCase());
        // If the email has already been taken by an existing account.
        if (emailExists) {
            // Add invalid warning indicators to the email input element.
            emailInput.classList.add('is-invalid');
            // Select the validation text feedback element located directly next to the input.
            const feedback = emailInput.nextElementSibling;
            // Confirm the feedback DOM element is found.
            if (feedback && feedback.classList.contains('invalid-feedback-custom')) {
                // Update the feedback message to alert the user about the existing email address.
                feedback.textContent = 'This email is already registered.';
            }
            // Terminate form submission and prevent registration.
            return;
        }

        // Create a new user database record object.
        const newUser = {
            // Assign the trimmed name string.
            name: nameInput.value.trim(),
            // Assign the trimmed and lowercased email string.
            email: emailInput.value.trim().toLowerCase(),
            // Assign the raw password characters.
            password: passwordInput.value
        };

        // Push the new user record object into the array of registered users.
        registeredUsers.push(newUser);
        // Save the updated registered users array back into localStorage.
        localStorage.setItem('registered_users', JSON.stringify(registeredUsers));

        // Auto-login the user immediately after registering by writing user details to the 'user' localStorage key.
        localStorage.setItem('user', JSON.stringify({
            name: newUser.name,
            email: newUser.email
        }));

        // Retrieve URLSearchParams parameters to determine if a redirection target was set.
        const urlParams = new URLSearchParams(window.location.search);
        // Extract the redirection target page, defaulting to index.html if not specified.
        const redirectPage = urlParams.get('redirect') || 'index.html';
        // Instruct the browser window to navigate to the redirection target page.
        window.location.href = redirectPage;
    });

    // Locate all elements configured to act as password visibility toggles.
    const toggleButtons = document.querySelectorAll('.password-toggle');
    // Loop through each toggle element to register event handlers.
    toggleButtons.forEach(btn => {
        // Add a click handler to toggle input types.
        btn.addEventListener('click', function() {
            // Read the targeted input field ID from the data attribute.
            const targetId = this.getAttribute('data-target');
            // Look up the targeted input DOM element.
            const targetInput = document.getElementById(targetId);
            // If the targeted input element is present.
            if (targetInput) {
                // If the input characters are currently obscured.
                if (targetInput.type === 'password') {
                    // Update input type parameter to display plain text.
                    targetInput.type = 'text';
                    // Update button icon content to show an eye icon with a diagonal line.
                    this.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/><path d="M6.61 6.61A13.52 13.52 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/><line x1="2" y1="2" x2="22" y2="22"/></svg>';
                // If the input characters are currently visible in plain text.
                } else {
                    // Revert input type parameter to password to obscure characters.
                    targetInput.type = 'password';
                    // Update button icon content to show a standard open eye icon.
                    this.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>';
                }
            }
        });
    });
});
// End of domestic DOM ready signup.js logic script execution wrapper.
