document.addEventListener('DOMContentLoaded', () => {

    // =============================================================
    // 1. DYNAMIC PRICE AGGREGATOR ENGINE (NO HARDCODING)
    // =============================================================
    const computeLiveStatusInvoice = () => {
        const subtotalElement = document.querySelector('.data-subtotal');
        const deliveryElement = document.querySelector('.data-delivery');
        const serviceElement = document.querySelector('.data-service');
        const statusGrandTotal = document.getElementById('statusGrandTotal');

        const extractFloatVal = (node) => {
            if (!node) return 0;
            const pureDigits = node.innerText.replace(/[^0-9.]/g, '');
            return parseFloat(pureDigits) || 0;
        };

        const subtotal = extractFloatVal(subtotalElement);
        const deliveryFee = extractFloatVal(deliveryElement);
        const serviceFee = extractFloatVal(serviceElement);

        const accumulatedSum = subtotal + deliveryFee + serviceFee;

        if (statusGrandTotal) {
            statusGrandTotal.innerText = `₱ ${accumulatedSum.toFixed(2)}`;
        }
    };

    computeLiveStatusInvoice();

    // =============================================================
    // 2. 10-SECOND LIVE RIDER ALLOCATION SIMULATOR
    // =============================================================
    setTimeout(() => {
        console.log("Demo Trigger: Rider allocated successfully after 10 seconds.");

        // A. I-update ang mga Text Headers mula sa Waiting patungong Live
        const statusTitle = document.getElementById('statusTitle');
        const mapTitle = document.getElementById('mapTitle');
        if (statusTitle) statusTitle.innerText = "Order Confirmed!";
        if (mapTitle) mapTitle.innerText = "Live Tracking Map";

        // B. Alisin ang waiting image at doon pa lang ikakarga ang live map background image
        const mapDisplayArea = document.getElementById('mapDisplayArea');
        const waitingStateImg = document.getElementById('waitingStateImg');
        if (waitingStateImg) {
            waitingStateImg.remove(); // Tinatanggal ang static waiting.png asset
        }
        if (mapDisplayArea) {
            // Dito pa lang lalabas ang mapa pagkalipas ng 10 seconds
            mapDisplayArea.style.background = "url('https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=1000') center";
            mapDisplayArea.style.backgroundSize = "cover";
        }

        // C. I-reveal ang Rider Profile card container nina Josh Carlou
        const riderProfileCard = document.getElementById('riderProfileCard');
        if (riderProfileCard) {
            riderProfileCard.style.display = "block"; 
        }

        // D. I-activate ang Contact Rider System Button
        const contactRiderBtn = document.getElementById('contactRiderBtn');
        if (contactRiderBtn) {
            contactRiderBtn.disabled = false;
            contactRiderBtn.style.opacity = "1";
            contactRiderBtn.style.cursor = "pointer";
        }

        // E. Itago ang Cancel Order Button (Bawal na mag-cancel dahil may rider na)
        const cancelOrderBtn = document.getElementById('cancelOrderBtn');
        if (cancelOrderBtn) {
            cancelOrderBtn.style.display = "none";
        }

    }, 10000); // 10-second transition interval clock
});

// =============================================================
// 3. INTERACTIVE EVENT HANDLERS FOR CALL-TO-ACTIONS
// =============================================================
function contactRiderTrigger() {
    const riderName = document.getElementById('riderName')?.innerText || "Rider";
    alert(`Connecting with ${riderName}...\nOpening chat/call communications channel gateway.`);
}

function returnToHomeTrigger() {
    window.location.href = '../index.html/itemxhome.html';
}

// Bagong trigger para sa pag-cancel ng order habang naghihintay
function cancelOrderTrigger() {
    if (confirm("Are you sure you want to cancel your order? This action cannot be undone.")) {
        alert("Your SwiftX order has been cancelled successfully.");
        // Pagka-click ng OK, ibabalik ang user sa main home page
        window.location.href = '../index.html/itemxhome.html';
    }
}