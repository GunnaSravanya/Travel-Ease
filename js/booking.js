// Listen for the complete loading of the DOM tree before running the booking reservation scripts.
document.addEventListener('DOMContentLoaded', () => {
    // Select the primary booking form element in the document structure.
    const bookingForm = document.getElementById('booking-form');
    // If the booking form is not found on the page, abort further execution of this script.
    if (!bookingForm) return;

    // Define the base package cost database matching destinations option select values.
    const pricingData = {
        'maldives': { name: 'Maldives Overwater Explorer', price: 1200 },
        'swiss': { name: 'Swiss Alps Ski Escapade', price: 1500 },
        'tokyo': { name: 'Tokyo Neon Horizons', price: 1800 },
        'cairo': { name: 'Cairo & Pyramids Historical Tour', price: 900 },
        'paris': { name: 'Parisian Romance Itinerary', price: 1400 },
        'sydney': { name: 'Sydney Harbour Adventure', price: 1600 }
    };

    // Define pricing tier multipliers depending on selected comfort option levels.
    const packageTypeMultipliers = {
        'standard': 1.0,
        'deluxe': 1.3,
        'luxury': 1.7
    };

    // Reference the destination dropdown select element in the layout.
    const destSelect = document.getElementById('booking-destination');
    // Reference the package style quality dropdown select element.
    const typeSelect = document.getElementById('booking-package-type');
    // Reference the number of guests input box element.
    const guestsInput = document.getElementById('booking-guests');
    // Reference the departure date input picker element.
    const dateInput = document.getElementById('booking-date');
    // Reference the traveller full name input element.
    const nameInput = document.getElementById('booking-name');
    // Reference the traveller email input element.
    const emailInput = document.getElementById('booking-email');

    // Reference the span display text displaying the package base price.
    const basePriceSpan = document.getElementById('live-base-price');
    // Reference the span display text showing the current package multiplier coefficient.
    const multiplierSpan = document.getElementById('live-multiplier');
    // Reference the span display text showing selected traveller numbers.
    const guestsSpan = document.getElementById('live-guests');
    // Reference the span display text showing the calculated total package cost.
    const totalPriceSpan = document.getElementById('live-total-price');

    // Parse parameters passed in URL query parameters (e.g. ?package=maldives).
    const urlParams = new URLSearchParams(window.location.search);
    // Extract the selected package parameter value.
    const preSelectedPackage = urlParams.get('package');
    // Verify the query parameter matches a valid pricing database destination code.
    if (preSelectedPackage && pricingData[preSelectedPackage]) {
        // Automatically assign the selector value in the destination dropdown.
        destSelect.value = preSelectedPackage;
    }

    // Instantiate a new Date object representing the current date.
    const today = new Date();
    // Add one day to the current date to restrict bookings to future departures.
    today.setDate(today.getDate() + 1);
    // Extract the 4-digit year value.
    const yyyy = today.getFullYear();
    // Extract month and pad with a leading zero if value is less than 10.
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    // Extract day and pad with a leading zero if value is less than 10.
    const dd = String(today.getDate()).padStart(2, '0');
    // Apply the formatted YYYY-MM-DD minimum date constraint to the input date picker.
    dateInput.min = `${yyyy}-${mm}-${dd}`;

    // Read and parse currently logged in user details from localStorage.
    const currentUser = JSON.parse(localStorage.getItem('user'));
    // If user details exist.
    if (currentUser) {
        // Populate the name input box if it is currently blank.
        if (nameInput && !nameInput.value) nameInput.value = currentUser.name;
        // Populate the email input box if it is currently blank.
        if (emailInput && !emailInput.value) emailInput.value = currentUser.email;
    }

    // Define a pricing calculation function to update estimations in real-time.
    function calculatePrice() {
        // Retrieve the selected destination code value.
        const selectedDest = destSelect.value;
        // Retrieve the selected package tier type code.
        const selectedType = typeSelect.value;
        // Parse the guest count value (defaulting to 1 if blank or invalid).
        const guests = parseInt(guestsInput.value) || 1;

        // Verify if a destination has been selected and exists in the pricing database.
        if (!selectedDest || !pricingData[selectedDest]) {
            // Set base price output text to 0.
            basePriceSpan.textContent = '0';
            // Set tier multiplier output text to 1.0.
            multiplierSpan.textContent = '1.0';
            // Set guest quantity output text to 0.
            guestsSpan.textContent = '0';
            // Set calculated grand total output text to 0.
            totalPriceSpan.textContent = '0';
            // Exit calculations execution.
            return;
        }

        // Retrieve base package cost from the destination pricing database.
        const basePrice = pricingData[selectedDest].price;
        // Retrieve tier multiplier factor based on selected package quality code.
        const multiplier = packageTypeMultipliers[selectedType] || 1.0;
        // Compute grand total price by multiplying base price, tier multiplier, and guest count.
        const total = Math.round(basePrice * multiplier * guests);

        // Update the base price text indicator in the estimation panel.
        basePriceSpan.textContent = basePrice;
        // Update the tier multiplier text indicator displaying one decimal place.
        multiplierSpan.textContent = multiplier.toFixed(1);
        // Update the guest quantity text indicator in the estimation panel.
        guestsSpan.textContent = guests;
        // Update the calculated grand total price text indicator.
        totalPriceSpan.textContent = total;
    }

    // Attach listeners on relevant pricing factors to recalculate price dynamically on changes.
    [destSelect, typeSelect, guestsInput].forEach(elem => {
        // Bind change events to capture choices in dropdown lists.
        if (elem) elem.addEventListener('change', calculatePrice);
        // Bind input events to capture numeric typing adjustments.
        if (elem) elem.addEventListener('input', calculatePrice);
    });

    // Run calculation once during page load to display initial details.
    calculatePrice();

    // Register submission validation listener to save reservations to database.
    bookingForm.addEventListener('submit', (e) => {
        // Abort default browser form reload action.
        e.preventDefault();

        // Instantiate form validation status tracker variable.
        let isValid = true;
        // Define list of input elements to clean error visual highlights.
        const inputs = [nameInput, emailInput, destSelect, typeSelect, guestsInput, dateInput];

        // Clean style states across all inputs before verifying fields.
        inputs.forEach(input => {
            if (input) {
                // Strip validation warning class.
                input.classList.remove('is-invalid');
                // Strip validation success class.
                input.classList.remove('is-valid');
            }
        });

        // Validate the traveller name input (verify it is not empty).
        if (!nameInput.value.trim()) {
            // Apply invalid warning border styling to the field.
            nameInput.classList.add('is-invalid');
            // Toggle validation status to false.
            isValid = false;
        // If name input is populated.
        } else {
            // Mark the field green to show correct input.
            nameInput.classList.add('is-valid');
        }

        // Establish email regex format pattern.
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        // Check if the trimmed value matches standard email regex format.
        if (!emailRegex.test(emailInput.value.trim())) {
            // Apply invalid warning border styling to the field.
            emailInput.classList.add('is-invalid');
            // Toggle validation status to false.
            isValid = false;
        // If email matches the regex.
        } else {
            // Mark the field green to show correct input.
            emailInput.classList.add('is-valid');
        }

        // Validate destination select field (confirm a value has been chosen).
        if (!destSelect.value) {
            // Apply invalid warning border styling to the select dropdown.
            destSelect.classList.add('is-invalid');
            // Toggle validation status to false.
            isValid = false;
        // If a destination has been selected.
        } else {
            // Mark the selector green to show correct choice.
            destSelect.classList.add('is-valid');
        }

        // Parse guests field integer value.
        const guestsVal = parseInt(guestsInput.value);
        // Verify guest count is a valid integer between 1 and 10.
        if (isNaN(guestsVal) || guestsVal < 1 || guestsVal > 10) {
            // Apply invalid warning border styling to the input box.
            guestsInput.classList.add('is-invalid');
            // Toggle validation status to false.
            isValid = false;
        // If guest count is valid.
        } else {
            // Mark the input box green to show correct input.
            guestsInput.classList.add('is-valid');
        }

        // Validate departure date selection (confirm a date was picked).
        if (!dateInput.value) {
            // Apply invalid warning border styling to the date input picker.
            dateInput.classList.add('is-invalid');
            // Toggle validation status to false.
            isValid = false;
        // If a departure date was selected.
        } else {
            // Mark the date input box green to show correct choice.
            dateInput.classList.add('is-valid');
        }

        // If any form field validation checks failed, abort booking creation.
        if (!isValid) return;

        // Instantiate simulated booking detail object.
        const bookingDetail = {
            // Create a randomized booking ID string prefix.
            id: 'BKN-' + Math.floor(100000 + Math.random() * 900000),
            // Set the customer's full name.
            name: nameInput.value.trim(),
            // Set customer's email address.
            email: emailInput.value.trim().toLowerCase(),
            // Set destination package display title.
            destination: pricingData[destSelect.value].name,
            // Set package luxury tier category description.
            packageType: typeSelect.value,
            // Set passenger quantity.
            guests: guestsVal,
            // Set selected date of departure.
            date: dateInput.value,
            // Set finalized cost.
            totalCost: totalPriceSpan.textContent,
            // Timestamp registration.
            timestamp: new Date().toISOString()
        };

        // Retrieve and parse existing bookings array from localStorage (defaulting to empty array).
        const bookings = JSON.parse(localStorage.getItem('bookings')) || [];
        // Append the new booking detail object to database.
        bookings.push(bookingDetail);
        // Save the updated bookings database array back into localStorage.
        localStorage.setItem('bookings', JSON.stringify(bookings));

        // Instantiate bootstrap Modal controller pointing to our confirmation overlay.
        const successModal = new bootstrap.Modal(document.getElementById('bookingSuccessModal'));
        // Populate randomized booking reference ID in the modal layout.
        document.getElementById('modal-booking-id').textContent = bookingDetail.id;
        // Populate selected destination title in the modal layout.
        document.getElementById('modal-dest').textContent = bookingDetail.destination;
        // Populate computed price total in the modal layout.
        document.getElementById('modal-cost').textContent = bookingDetail.totalCost;
        // Populate selected date of departure in the modal layout.
        document.getElementById('modal-date').textContent = bookingDetail.date;
        // Populate guest numbers in the modal layout.
        document.getElementById('modal-guests').textContent = bookingDetail.guests;

        // Launch modal popup to notify user of successful booking registration.
        successModal.show();

        // Reset the booking form fields back to default empty values.
        bookingForm.reset();
        // Run price estimator calculations to clear the pricing indicators.
        calculatePrice();
    });
});
