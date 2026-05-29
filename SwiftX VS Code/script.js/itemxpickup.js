// STORAGE KEY
const STORAGE_KEY = 'swiftx_order_addresses';

// DOM ELEMENTS
const addressForm = document.getElementById('addressForm');
const panelTitle = document.getElementById('panelTitle');
const submitBtn = document.getElementById('submitBtn');
const backBtn = document.getElementById('backBtn');

const pickupSection = document.getElementById('pickupSection');
const dropoffSection = document.getElementById('dropoffSection');

// CURRENT STATE VARIABLE
let currentStep = 'pickup'; // Pwedeng 'pickup' o 'dropoff'

// MASTER DATA OBJECT
let addressData = {
    pickup: {},
    dropoff: {},
    rememberMe: false
};

// LOAD SKELETON DATA
function loadSavedData() {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
        addressData = JSON.parse(saved);
        
        // I-populate ang Pick-up fields kung may laman na
        if (document.getElementById('pickupMap')) document.getElementById('pickupMap').value = addressData.pickup.map || '';
        if (document.getElementById('pickupFloor')) document.getElementById('pickupFloor').value = addressData.pickup.floor || '';
        if (document.getElementById('pickupPhone')) document.getElementById('pickupPhone').value = addressData.pickup.phone || '';
        if (document.getElementById('pickupName')) document.getElementById('pickupName').value = addressData.pickup.name || '';
        if (document.getElementById('pickupLandmark')) document.getElementById('pickupLandmark').value = addressData.pickup.landmark || '';

        // I-populate ang Drop-off fields
        if (document.getElementById('dropoffMap')) document.getElementById('dropoffMap').value = addressData.dropoff.map || '';
        if (document.getElementById('dropoffFloor')) document.getElementById('dropoffFloor').value = addressData.dropoff.floor || '';
        if (document.getElementById('dropoffPhone')) document.getElementById('dropoffPhone').value = addressData.dropoff.phone || '';
        if (document.getElementById('dropoffName')) document.getElementById('dropoffName').value = addressData.dropoff.name || '';
        if (document.getElementById('dropoffLandmark')) document.getElementById('dropoffLandmark').value = addressData.dropoff.landmark || '';

        if (document.getElementById('rememberAddress')) {
            document.getElementById('rememberAddress').checked = addressData.rememberMe || false;
        }
    }
    
    // PATAKBUNIN ITO SA SIMULA PARA HINDI MA-BLOCK NG BROWSER ANG PICKUP
    toggleRequiredFields();
}

// DYNAMIC REQUIRED FIELD TOGGLER (Eto ang kailangan para mag-switch ang step)
function toggleRequiredFields() {
    if (!dropoffSection || !pickupSection) return;
    
    const dropoffInputs = dropoffSection.querySelectorAll('input[required], textarea[required]');
    const pickupInputs = pickupSection.querySelectorAll('input[required], textarea[required]');

    if (currentStep === 'pickup') {
        // Tanggalin ang pagka-required ng dropoff habang nasa pickup state
        dropoffInputs.forEach(input => {
            input.disabled = true; // Mas safe i-disable para hindi basahin ng HTML5 validation
        });
        pickupInputs.forEach(input => {
            input.disabled = false;
        });
    } else if (currentStep === 'dropoff') {
        // Ibalik ang validation sa dropoff kapag lumipat na
        dropoffInputs.forEach(input => {
            input.disabled = false;
        });
        pickupInputs.forEach(input => {
            input.disabled = true; // I-disable ang pickup para hindi guluhin ang dropoff submit
        });
    }
}

// FORM SUBMIT HANDLER
if (addressForm) {
    addressForm.addEventListener('submit', (e) => {
        e.preventDefault();

        if (currentStep === 'pickup') {
            // 1. Isave ang Pick-up details sa Data Object
            addressData.pickup = {
                map: document.getElementById('pickupMap').value.trim(),
                floor: document.getElementById('pickupFloor').value.trim(),
                phone: document.getElementById('pickupPhone').value.trim(),
                name: document.getElementById('pickupName').value.trim(),
                landmark: document.getElementById('pickupLandmark').value.trim()
            };

            // 2. Lumipat sa Drop-off UI State
            currentStep = 'dropoff';
            toggleRequiredFields(); // Baguhin ang mga required rules bago ipakita ang UI

            if (panelTitle) panelTitle.innerText = 'Drop-Off';
            if (pickupSection) pickupSection.style.display = 'none';
            if (dropoffSection) dropoffSection.style.display = 'block';
            if (submitBtn) submitBtn.innerText = 'Confirm Order Address';
            
            // I-scroll ang sidebar pabalik sa taas para malinis tignan
            const formPanel = document.querySelector('.form-panel');
            if (formPanel) formPanel.scrollTop = 0;

        } else if (currentStep === 'dropoff') {
            // 1. Isave ang Drop-off details sa Data Object
            addressData.dropoff = {
                map: document.getElementById('dropoffMap').value.trim(),
                floor: document.getElementById('dropoffFloor').value.trim(),
                phone: document.getElementById('dropoffPhone').value.trim(),
                name: document.getElementById('dropoffName').value.trim(),
                landmark: document.getElementById('dropoffLandmark').value.trim()
            };
            
            if (document.getElementById('rememberAddress')) {
                addressData.rememberMe = document.getElementById('rememberAddress').checked;
            }

            // 2. I-save ang kabuuang Master Data sa LocalStorage
            localStorage.setItem(STORAGE_KEY, JSON.stringify(addressData));

            // 3. I-redirect pabalik sa Main Home page
            alert('Addresses Saved Successfully!');
            window.location.href = 'itemxhome.html';
        }
    });
}

// BACK BUTTON CONTROLLER
if (backBtn) {
    backBtn.onclick = () => {
        if (currentStep === 'dropoff') {
            currentStep = 'pickup';
            toggleRequiredFields(); // I-reset ang dynamic inputs

            if (panelTitle) panelTitle.innerText = 'Pick-Up';
            if (pickupSection) pickupSection.style.display = 'block';
            if (dropoffSection) dropoffSection.style.display = 'none';
            if (submitBtn) submitBtn.innerText = 'Save and Continue';
        } else {
            window.history.back();
        }
    };
}

// INIT
document.addEventListener('DOMContentLoaded', loadSavedData);