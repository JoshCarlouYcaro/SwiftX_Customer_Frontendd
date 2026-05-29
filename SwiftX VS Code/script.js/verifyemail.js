document.addEventListener('DOMContentLoaded', () => {
    const verifyForm = document.getElementById('verifyForm');
    const closeBtn = document.querySelector('.close-btn');
    const resendBtn = document.getElementById('resendBtn');
    const statusMsg = document.querySelector('.status-msg');

    // Kunin ang email mula sa storage ng enteremail page
    const savedEmail = localStorage.getItem('userResetEmail');
    
    if (savedEmail && statusMsg) {
        statusMsg.innerText = `A code was sent to ${savedEmail}`;
    }

    // Handle OTP verification processing flow
    verifyForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const otpValue = document.getElementById('otpInput').value;

        // 1. Basic structural rule length check
        if (otpValue.length !== 6) {
            alert('Please enter a complete 6-digit OTP code.');
            return;
        }

        // 2. DEMO CHECK: Tinitignan kung tugma sa demo pin na 123456
        if (otpValue !== '123456') {
            alert('Maling OTP code! Para sa demo, gamitin ang 123456.');
            return;
        }

        // Kung 123456 ang tinype, papasok siya rito:
        console.log(`Verifying OTP Token submission: ${otpValue}`);
        alert('OTP verified successfully!');
        
        // INTERCONNECTION: Diretsong lundag sa postotp page para makagawa ng bagong password
        window.location.href = "postotp.html"; 
    });

    // Handle mock resend interaction trigger
    resendBtn.addEventListener('click', (e) => {
        e.preventDefault();
        console.log('New OTP token dispatch routine initialized.');
        alert('A fresh verification token has been forwarded to your email. (Hint: Use 123456)');
    });

    // Close button step backup handler
    closeBtn.addEventListener('click', () => {
        window.history.back();
    });
});