document.addEventListener('DOMContentLoaded', () => {
    const passwordForm = document.getElementById('passwordForm');
    const closeBtn = document.querySelector('.close-btn');

    // Handle Form Submission and Matching Validation
    passwordForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const newPassword = document.getElementById('newPassword').value;
        const confirmPassword = document.getElementById('confirmPassword').value;

        // Basic password match validation
        if (newPassword !== confirmPassword) {
            alert("Passwords do not match. Please try again.");
            return;
        }

        console.log('Password updated successfully.');
        alert('Your password has been changed!');
        
        // Clear fields
        passwordForm.reset();
    });

    // Close button flow
    closeBtn.addEventListener('click', () => {
        window.history.back(); // Simple fallback logic to return to account details page
    });
});