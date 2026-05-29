// STORAGE KEY & CONSTANTS
const STORAGE_KEY = 'swiftx_cart_data'; // key for saving cart in localStorage
const deliveryFee = 39.00;             // fixed delivery fee

// LOAD CART FROM LOCAL STORAGE
function loadCart() {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
}

// RENDER ALL CART ITEMS
function renderItems() {
    const cartObj = loadCart();               // get current cart
    const items = Object.values(cartObj);     // convert object to array
    const list = document.getElementById('items-list'); // container for items
    let subtotal = 0;                          // running subtotal
    list.innerHTML = '';                       // clear previous items

    items.forEach(item => {
        subtotal += item.price * item.qty;    // add item total to subtotal

        // CREATE ITEM ELEMENT
        const div = document.createElement('div');
        div.className = 'order-item';
        div.innerHTML = `
            <img src="${item.img}" class="item-img">
            <div class="item-details">
                <div class="item-header">
                    <p class="item-name">${item.name}</p>
                    <span class="item-price">₱ ${(item.price*item.qty).toFixed(2)}</span>
                </div>
                <div class="item-controls">
                    <div class="qty-pill">
                        <button class="qty-btn minus-btn">-</button>
                        <span class="qty-num">${item.qty}</span>
                        <button class="qty-btn plus-btn">+</button>
                    </div>
                    ${item.hasSize ? `<button class="change-size-btn">Change Size</button>` : ''}
                    <button class="trash-btn"><i class="ph ph-trash"></i></button>
                </div>
            </div>
        `;
        list.appendChild(div); // add item to DOM

        // EVENT HANDLERS
        // Decrease quantity
        div.querySelector('.minus-btn').onclick = () => {
            if(cartObj[item.id].qty > 1) cartObj[item.id].qty--;
            localStorage.setItem(STORAGE_KEY, JSON.stringify(cartObj));
            renderItems(); // re-render after change
        };

        // Increase quantity
        div.querySelector('.plus-btn').onclick = () => {
            cartObj[item.id].qty++;
            localStorage.setItem(STORAGE_KEY, JSON.stringify(cartObj));
            renderItems();
        };

        // Remove item
        div.querySelector('.trash-btn').onclick = () => {
            delete cartObj[item.id];
            localStorage.setItem(STORAGE_KEY, JSON.stringify(cartObj));
            renderItems();
        };

        // Change size (if applicable)
        if(item.hasSize) div.querySelector('.change-size-btn').onclick = () => changeSize(item.id);
    });

    // UPDATE TOTALS
    document.getElementById('subtotal-val').innerText = `₱ ${subtotal.toFixed(2)}`;
    document.getElementById('grand-total-val').innerText = `₱ ${(subtotal + deliveryFee).toFixed(2)}`;
}

// CHANGE SIZE FUNCTION (placeholder)
function changeSize(id) { 
    alert(`Open size options for item ${id}`); 
}

// INITIALIZE
document.addEventListener('DOMContentLoaded', () => {
    renderItems(); // render cart on load

    const reviewBtn = document.getElementById('review-btn');
    const addressBox = document.getElementById('address-box');
    const changeDelivery = document.getElementById('change-delivery');

    // REVIEW BUTTON CLICK
    if(reviewBtn) reviewBtn.onclick = () => {
        const cart = loadCart();
        if(Object.keys(cart).length === 0) alert("Your cart is empty!");
        else window.location.href = '../index.html/paymentandaddresspage.html';
    };

    // ADDRESS BOX CLICK
    if(addressBox) addressBox.onclick = () => window.location.href = '../index.html/addresspage.html';

    // CHANGE DELIVERY CLICK
    if(changeDelivery) changeDelivery.onclick = () => alert("Delivery type options");
});