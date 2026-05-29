document.addEventListener('DOMContentLoaded', () => {
    
    // 1. SELECTORS
    const btnCloseSecurity = document.getElementById('btnCloseSecurity');
    const btnSave = document.getElementById('btnSave');
    const btnDeleteAccount = document.getElementById('btnDeleteAccount');
    const settingsCards = document.querySelectorAll('.settings-web-card');

    // 2. CLOSE (X) BUTTON - REDIRECTION TO HOME.HTML
    if (btnCloseSecurity) {
        btnCloseSecurity.addEventListener('click', () => {
            window.location.href = '../index.html/home.html'; // Puwersahang babalik sa home dashboard niyo sa SwiftX
        });
    }

    // 3. SAVE LOGIC HOOK
    if (btnSave) {
        btnSave.addEventListener('click', () => {
            alert('Changes saved successfully.');
        });
    }

    // 4. INTERACTIVE CONFIGURATION CARDS
    settingsCards.forEach(card => {
        card.addEventListener('click', () => {
            const action = card.getAttribute('data-action');
            alert('Opening integration view for: ' + action.toUpperCase());
        });
    });

    // 5. DELETE DESTRUCTIVE ACTION CONTROL
    if (btnDeleteAccount) {
        btnDeleteAccount.addEventListener('click', () => {
            const finalConfirm = confirm('Are you sure you want to completely delete your account? This action is permanent.');
            if (finalConfirm) {
                alert('Account deletion initiated.');
            }
        });
    }
});