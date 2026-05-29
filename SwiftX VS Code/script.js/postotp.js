document.addEventListener('DOMContentLoaded', () => {
    const passwordForm = document.getElementById('passwordForm');
    const closeBtn = document.querySelector('.close-btn');

    // Handle Form Submission and Matching Validation
    passwordForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const newPassword = document.getElementById('newPassword').value;
        const confirmPassword = document.getElementById('confirmPassword').value;

        // Basic password match validation na lang ang nandito ngayon
        if (newPassword !== confirmPassword) {
            alert("Passwords do not match. Please try again.");
            return;
        }

        console.log('Password updated successfully.');
        alert('Your password has been changed successfully!');
        
        // Burahin ang email sa memory dahil tapos na ang biyahe ng forgot password
        localStorage.removeItem('userResetEmail');

        // Itapon na ang user sa huling destinasyon: login.html
        window.location.href = "login.html"; 

        passwordForm.reset();
    });

    // Close button flow
    closeBtn.addEventListener('click', () => {
        window.history.back(); 
    });
});