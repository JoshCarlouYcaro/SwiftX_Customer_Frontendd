document.addEventListener('DOMContentLoaded', () => {
    // Wait until the DOM is fully loaded before running script

    const form = document.getElementById('addressForm');
    const mapBtn = document.getElementById('openMapBtn');
    const backBtn = document.getElementById('back-btn'); // Tugma sa id ng HTML mo

    // BACK BUTTON - Rekta lundag sa home.html, walang history back back
    if (backBtn) {
        backBtn.addEventListener('click', () => {
            window.location.href = "home.html";
        });
    }

    // MAP BUTTON
    if (mapBtn) {
        mapBtn.addEventListener('click', () => {
            console.log("Opening Map Selection...");
        });
    }

    // FORM SUBMISSION
    if (form) {
        form.addEventListener('submit', (e) => {
            // Babasahin muna ng browser ang mga 'required' attributes sa HTML.
            // Kapag may blanko, hihinto ito rito at magpapakita ng native error popup.
            
            e.preventDefault(); // Pigilan ang page reload kapag kumpleto ang inputs

            // Collect data mula sa input fields niyo
            const data = {
                unit: document.getElementById('floor').value.trim(),
                phone: document.getElementById('phone').value.trim(),
                name: document.getElementById('contact').value.trim(),
                note: document.getElementById('landmark').value.trim(),
                saveAddress: document.getElementById('remember').checked
            };

            // PHONE NUMBER VALIDATION: Dapat eksaktong 11 digits at mga numero lamang
            const phoneRegex = /^\d{11}$/; 
            if (!phoneRegex.test(data.phone)) {
                alert("Error: Please enter a valid 11-digit phone number (e.g., 09292096887).");
                return;
            }

            // KUNG NAKAPASA SA MGA KONDISYON AT VALIDATION:
            console.log("Form Submitted & Validated:", data);
            
            // Magpapakita ng hiningi mong alert confirmation box
            alert("Address Saved Successfully! Your delivery details have been recorded.");

            // Awtomatikong lilipat agad sa home dashboard page
            window.location.href = "home.html";
        });
    }
});