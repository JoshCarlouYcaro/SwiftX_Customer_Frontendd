document.addEventListener('DOMContentLoaded', () => {
    // 1. DYNAMIC SUMMARY MATH ENGINE (AUTOMATIC / NO HARDCODING)
    const runLiveInvoiceCalculator = () => {
        const subtotalNode = document.querySelector('.data-subtotal');
        const deliveryNode = document.querySelector('.data-delivery');
        const serviceNode = document.querySelector('.data-service');
        const grandTotalDisplay = document.getElementById('grandTotalDisplay');

        // Linisin ang string values (aalisin ang ₱, spaces) para gawing purong numero
        const cleanAndParse = (element) => {
            if (!element) return 0;
            const numericValue = element.innerText.replace(/[^0-9.]/g, '');
            return parseFloat(numericValue) || 0;
        };

        const subtotal = cleanAndParse(subtotalNode);
        const deliveryFee = cleanAndParse(deliveryNode);
        const serviceFee = cleanAndParse(serviceNode);

        // Sum equation
        const computedTotal = subtotal + deliveryFee + serviceFee;

        // I-render sa wrapper interface container
        if (grandTotalDisplay) {
            grandTotalDisplay.innerText = `₱ ${computedTotal.toFixed(2)}`;
        }
    };

    // Patakbuhin kaagad ang kalkulasyon sa start ng window lifecyle
    runLiveInvoiceCalculator();
});

// 2. TOGGLE CONTROLLER FOR RECEIPTS
function toggleSwitch() {
    const switchToggle = document.getElementById('receiptToggle');
    if (switchToggle) {
        switchToggle.classList.toggle('on');
        const isSwitchedOn = switchToggle.classList.contains('on');
        console.log(`Billing preference physical receipt rule status: ${isSwitchedOn}`);
    }
}

// 3. SELECTION CONTROLLER FOR DELIVERY OPTION
function selectDelivery(selectedElement) {
    const deliveryOptions = document.querySelectorAll('.delivery-option');
    deliveryOptions.forEach(option => option.classList.remove('active'));
    selectedElement.classList.add('active');
}

// 4. SELECTION CONTROLLER FOR PAYMENT TILES
function selectPayment(selectedElement) {
    const paymentOptions = document.querySelectorAll('.payment-option');
    paymentOptions.forEach(option => option.classList.remove('active'));
    selectedElement.classList.add('active');
}

// 5. SECURE TRANSACTION PLACE ORDER SUBMISSION
function handleOrder() {
    const placeOrderBtn = document.getElementById('placeOrderBtn');
    const finalAmount = document.getElementById('grandTotalDisplay').innerText;
    
    if (!placeOrderBtn) return;

    // Trigger state changes para sa UX loading state
    placeOrderBtn.innerText = 'PROCESSING...';
    placeOrderBtn.disabled = true;

    setTimeout(() => {
        // Magdagdag ng green success notification color change animation class
        placeOrderBtn.classList.add('btn-success');
        placeOrderBtn.innerText = 'ORDER PLACED!';
        
        // Lalabas ang alert modal confirmation
        alert(`SwiftX Order Transmitted Successfully!\nFinal Bill Total: ${finalAmount}`);
        
        // REDIRECT LOGIC: Lilipat sa itemxorder.html pagka-ok ng alert
        window.location.href = 'itemxorder.html';

    }, 1500);
}