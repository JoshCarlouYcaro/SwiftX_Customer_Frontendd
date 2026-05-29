document.addEventListener('DOMContentLoaded', () => {
    const otpForm = document.getElementById('otpForm');
    const closeBtn = document.querySelector('.close-btn');
    const resendBtn = document.getElementById('resendBtn');

    // Handle submit actions
    otpForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const otpValue = document.getElementById('otpInput').value;

        if (otpValue.length !== 6) {
            alert('Please enter a complete 6-digit OTP code.');
            return;
        }

        console.log(`Verifying Forgot Password OTP Code submission: ${otpValue}`);
        alert('Code accepted! Proceeding to setup your new password.');
    });

    // Mock Resend action loop
    resendBtn.addEventListener('click', (e) => {
        e.preventDefault();
        console.log('SMS token resend system called.');
        alert('A new 6-digit code has been texted to your mobile device.');
    });

    // Back routing loop execution
    closeBtn.addEventListener('click', () => {
        window.history.back();
    });
});