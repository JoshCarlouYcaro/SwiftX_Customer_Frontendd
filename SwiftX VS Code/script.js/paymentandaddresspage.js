function selectPayment(element) {
    document.querySelectorAll('.payment-option').forEach(opt => opt.classList.remove('active'));
    element.classList.add('active');
}

function toggleSwitch() {
    const sw = document.getElementById('receiptToggle');
    sw.classList.toggle('on');
}

function handleOrder() {
    const btn = document.getElementById('placeOrderBtn');
    if(btn.disabled) return;

    btn.disabled = true;
    btn.innerHTML = '<span>PROCESSING...</span>';

    setTimeout(() => {
        btn.innerHTML = '✓ ORDER PLACED';
        btn.classList.add('btn-success');
        btn.style.boxShadow = "0 5px 15px rgba(34, 197, 94, 0.4)";

        setTimeout(() => {
            window.location.href = 'tracking.html';
        }, 2000);
    }, 1500);
}
