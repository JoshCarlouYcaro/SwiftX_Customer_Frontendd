document.addEventListener('DOMContentLoaded', () => {

    // 1. SELECTORS
    const btnClosePassword = document.getElementById('btnClosePassword');
    const changePasswordForm = document.getElementById('changePasswordForm');
    const linkForgot = document.getElementById('linkForgot');

    // 2. CLOSE (X) BUTTON - REDIRECTION BACK TO SECURITY.HTML
    if (btnClosePassword) {
        btnClosePassword.addEventListener('click', () => {
            window.location.href = '../index.html/security.html'; // Babalik sa main security listing dashboard niyo
        });
    }

    // 3. FORGOT PASSWORD ACTION LINK
    if (linkForgot) {
        linkForgot.addEventListener('click', (e) => {
            e.preventDefault();
            alert('Password reset link sequence initiated. Please check your registered email.');
        });
    }

    // 4. FORM SUBMISSION VALIDATION LOGIC
    if (changePasswordForm) {
        changePasswordForm.addEventListener('submit', (e) => {
            e.preventDefault(); // Pigilan ang page reload structure

            const currentPwd = document.getElementById('currentPassword').value;
            const newPwd = document.getElementById('newPassword').value;
            const confirmPwd = document.getElementById('confirmPassword').value;

            // Simple client-side checking bago ituloy sa auth processing
            if (newPwd !== confirmPwd) {
                alert('Validation Error: New Password and Confirm Password do not match.');
                return;
            }

            if (currentPwd === newPwd) {
                alert('Validation Error: Your new password cannot be the same as your current password.');
                return;
            }

            // Kung pumasa sa checking:
            alert('Success: Your SwiftX password has been successfully updated.');
            changePasswordForm.reset(); // I-clear ang input elements
            window.location.href = 'security.html'; // Direktang balik ulit sa configuration menu
        });
    }
});