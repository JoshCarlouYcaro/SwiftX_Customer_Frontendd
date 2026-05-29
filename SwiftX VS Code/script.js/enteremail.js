document.addEventListener('DOMContentLoaded', () => {
    const emailForm = document.getElementById('emailForm');
    const closeBtn = document.querySelector('.close-btn');

    if (emailForm) {
        emailForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const emailValue = document.getElementById('emailInput').value;

            // Isasave ang email sa browser storage para makuha ng kabilang page
            localStorage.setItem('userResetEmail', emailValue);

            // Lilipat na ngayon sa verification code page niyo
            window.location.href = "verifyemail.html";
        });
    }

    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            window.history.back();
        });
    }
});