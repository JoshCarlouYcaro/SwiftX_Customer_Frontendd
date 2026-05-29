document.addEventListener('DOMContentLoaded', () => {
    const forgotForm = document.getElementById('forgotForm');
    const closeBtn = document.querySelector('.close-btn');

    // Handle Route Selection Submission
    forgotForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Find checked option value
        const selectedMethod = document.querySelector('input[name="recoveryMethod"]:checked').value;

        console.log(`Verification flow initiated via: ${selectedMethod}`);
        
        // DITO NATIN TINANGGAL ANG IF-ELSE NG PHONE:
        // Diretso na siya sa enteremail.html para mag-type ng email
        if (selectedMethod === 'email') {
            window.location.href = "enteremail.html";
        }
    });

    // Close Interaction action
    closeBtn.addEventListener('click', () => {
        window.history.back(); 
    });
});