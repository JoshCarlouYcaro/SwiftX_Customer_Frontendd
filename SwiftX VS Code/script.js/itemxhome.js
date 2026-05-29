document.addEventListener('DOMContentLoaded', () => {
    // DOM ELEMENTS
    const vCards = document.querySelectorAll('.v-card');
    const proceedBtn = document.getElementById('proceedBtn');
    const pickupLink = document.getElementById('pickupLink');
    const dropoffLink = document.getElementById('dropoffLink');
    const itemDescInput = document.getElementById('itemDesc');
    
    let selectedVehicle = 'motorcycle'; // Default

    // ==========================================
    // 1. LOAD SAVED DATA (Addresses & Progress)
    // ==========================================
    function loadSavedProgress() {
        // Load Addresses
        const savedAddresses = localStorage.getItem('swiftx_order_addresses');
        if (savedAddresses) {
            const data = JSON.parse(savedAddresses);
            
            if (pickupLink && data.pickup && data.pickup.map) {
                // Pinagsama ang map at floor parameters para maging detalyado ang preview
                const floorText = data.pickup.floor ? `, ${data.pickup.floor}` : '';
                pickupLink.value = `${data.pickup.map}${floorText}`;
            }
            
            if (dropoffLink && data.dropoff && data.dropoff.map) {
                const floorText = data.dropoff.floor ? `, ${data.dropoff.floor}` : '';
                dropoffLink.value = `${data.dropoff.map}${floorText}`;
            }
        }

        // Load Description & Vehicle preference kung meron na
        const savedDesc = localStorage.getItem('itemDescription');
        if (savedDesc && itemDescInput) {
            itemDescInput.value = savedDesc;
        }

        const savedVehicle = localStorage.getItem('selectedVehicle');
        if (savedVehicle) {
            selectedVehicle = savedVehicle;
            vCards.forEach(card => {
                if (card.getAttribute('data-vehicle') === selectedVehicle) {
                    vCards.forEach(c => c.classList.remove('active'));
                    card.classList.add('active');
                }
            });
        }
    }

    // ==========================================
    // 2. VEHICLE SELECTION ACTION
    // ==========================================
    vCards.forEach(card => {
        card.addEventListener('click', () => {
            if (card.classList.contains('disabled')) return;

            vCards.forEach(c => c.classList.remove('active'));
            card.classList.add('active');
            selectedVehicle = card.getAttribute('data-vehicle');
            
            console.log("Selected Vehicle:", selectedVehicle);
        });
    });

    // ==========================================
    // 3. PROGRESS SAVING & NAVIGATION
    // ==========================================
    function saveProgress() {
        if (itemDescInput) {
            localStorage.setItem('itemDescription', itemDescInput.value);
        }
        localStorage.setItem('selectedVehicle', selectedVehicle);
    }

    // Pindutin man ang pickup, dropoff o yung main button, pupunta sa address page at ise-save ang progress
    if (pickupLink) {
        pickupLink.addEventListener('click', () => {
            saveProgress();
            window.location.href = 'itemxpickup.html';
        });
    }

    if (dropoffLink) {
        dropoffLink.addEventListener('click', () => {
            saveProgress();
            window.location.href = 'itemxpickup.html';
        });
    }

    if (proceedBtn) {
        proceedBtn.addEventListener('click', () => {
            saveProgress();
            window.location.href = '../index.html/itemxreview.html';
        });
    }

    // PATAKBUNIN ANG LOADER SA SIMULA
    loadSavedProgress();
});