const STORAGE_KEY = 'swiftx_cart_data';
const cartItemsList = document.getElementById('cart-items-list');
const totalDisplay = document.getElementById('cart-total-price');
const checkoutBtn = document.getElementById('checkout-btn');
const backBtn = document.getElementById('back-btn');

function getCart() {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
}

function saveCart(cart) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
}

function renderCart() {
    const cart = getCart();
    const items = Object.values(cart);
    let grandTotal = 0;

    if (!cartItemsList) return;

    if (items.length === 0) {
        cartItemsList.innerHTML = `
            <div class="text-center py-20 text-gray-500">
                <i class="fa-solid fa-cart-shopping text-5xl mb-4 opacity-20"></i>
                <p class="text-lg">Your cart is empty</p>
                <button onclick="window.location.href='foodxrestaurant.html'" class="mt-4 text-[#d64a00] font-bold">Browse Menu</button>
            </div>`;
        if (totalDisplay) totalDisplay.innerText = `₱ 0.00`;
        return;
    }

    cartItemsList.innerHTML = "";
    
    items.forEach(item => {
        const subtotal = item.price * item.qty;
        grandTotal += subtotal;

        const card = document.createElement('div');
        card.className = 'cart-card flex items-center gap-4'; // Gagamit ng CSS class mo
        card.innerHTML = `
            <img src="${item.img || ''}" style="width:80px; height:80px; border-radius:12px; object-fit:cover;" onerror="this.src='https://via.placeholder.com/80'">
            <div class="flex-1">
                <div class="flex justify-between">
                    <h3 class="font-bold text-sm text-white">${item.name}</h3>
                    <button class="text-gray-500 hover:text-red-500 delete-btn"><i class="fa-solid fa-xmark"></i></button>
                </div>
                <div class="flex justify-between items-center mt-3">
                    <div class="qty-pill"> <!-- Gagamit ng .qty-pill sa CSS mo -->
                        <button class="minus-btn">-</button>
                        <span class="text-sm">${item.qty}</span>
                        <button class="plus-btn">+</button>
                    </div>
                    <span class="font-bold price-red">₱${subtotal.toFixed(2)}</span>
                </div>
            </div>`;
        
        cartItemsList.appendChild(card);

        // Event Listeners
        card.querySelector('.delete-btn').onclick = () => deleteItem(item.id);
        card.querySelector('.minus-btn').onclick = () => updateQty(item.id, -1);
        card.querySelector('.plus-btn').onclick = () => updateQty(item.id, 1);
    });

    if (totalDisplay) totalDisplay.innerText = `₱ ${grandTotal.toFixed(2)}`;
}

function updateQty(id, delta) {
    const cart = getCart();
    if (cart[id]) {
        cart[id].qty += delta;
        if (cart[id].qty <= 0) delete cart[id];
        saveCart(cart);
        renderCart();
    }
}

function deleteItem(id) {
    const cart = getCart();
    delete cart[id];
    saveCart(cart);
    renderCart();
}

if (checkoutBtn) {
    checkoutBtn.onclick = () => {
        const cart = getCart();
        if (Object.keys(cart).length === 0) alert("Your cart is empty!");
        else window.location.href = 'checkoutpage.html';
    };
}

if (backBtn) {
    backBtn.onclick = () => window.history.back();
}

document.addEventListener('DOMContentLoaded', renderCart);