document.addEventListener('DOMContentLoaded', () => {
    const fileUpload = document.getElementById('fileUpload');
    const profilePic = document.getElementById('profilePic');
    const accountForm = document.getElementById('accountForm');
    const closeBtn = document.querySelector('.close-btn');
    const verifyBtn = document.getElementById('verifyBtn');

    // Handle dynamic profile picture preview
    fileUpload.addEventListener('change', (event) => {
        const file = event.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = function(e) {
                profilePic.style.backgroundImage = `url('${e.target.result}')`;
            }
            reader.readAsDataURL(file);
        }
    });

    // Handle Email Verification Action Button
    verifyBtn.addEventListener('click', () => {
        const emailVal = document.getElementById('emailAddress').value;
        if (!emailVal) {
            alert('Please enter an email address before verifying.');
        } else {
            alert(`Verification code dispatched successfully to: ${emailVal}`);
        }
    });

    // Handle Form Submission
    accountForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const formData = {
            username: document.getElementById('username').value,
            fullName: document.getElementById('fullName').value,
            phoneNumber: document.getElementById('phoneNumber').value,
            emailAddress: document.getElementById('emailAddress').value,
            gender: document.getElementById('gender').value,
            birthdate: document.getElementById('birthdate').value
        };

        console.log('Saved Account Information:', formData);
        alert('Account information saved successfully!');
    });

    // Close button event
  closeBtn.addEventListener('click', (e) => {
    // Pigilan ang default form submission behavior ng browser
    e.preventDefault(); 
    
    if(confirm("Are you sure you want to exit? Unsaved changes might be lost.")) {
        console.log("Exit flow initiated.");
        window.location.href = '../index.html/home.html';
    }
});
});