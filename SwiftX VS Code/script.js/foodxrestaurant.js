const STORAGE_KEY = 'swiftx_cart_data';
        // LocalStorage key for cart data

        const menuData = [
            { id: 1, name: "2-pc. Chicken McDo", price: 191, cat: "Chicken", img: "https://mcdonalds.com.ph/cms-images/Chicken%20McDo_Hero.jpg" },
            { id: 2, name: "1-pc. Chicken w/ Rice", price: 99, cat: "Chicken", img: "https://mcdonalds.com.ph/cms-images/Chicken%20McDo_Hero.jpg" },
            { id: 3, name: "Big Mac Meal", price: 210, cat: "Burgers", img: "https://mcdonalds.com.ph/cms-images/Big%20Mac_Hero.jpg" },
            { id: 4, name: "Cheeseburger Deluxe", price: 110, cat: "Burgers", img: "https://mcdonalds.com.ph/cms-images/Cheeseburger_Hero.jpg" },
            { id: 5, name: "Hot Fudge Sundae", price: 55, cat: "Desserts", img: "https://mcdonalds.com.ph/cms-images/Sundae_Hero.jpg" },
            { id: 6, name: "McFlurry Oreo", price: 65, cat: "Desserts", img: "https://mcdonalds.com.ph/cms-images/McFlurry_Hero.jpg" }
        ];
        // Sample menu items with id, name, price, category, and image
        let currentCat = "Chicken";
        // Default category to render

        function render() {
            const list = document.getElementById('menu-list');
            const cart = JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
            list.innerHTML = "";

            // Render items of current category
            menuData.filter(i => i.cat === currentCat).forEach(item => {
                const qty = cart[item.id] ? cart[item.id].qty : 0;

                const actionControl = qty > 0 ? 
                    `<div class="qty-pill">
                        <button onclick="changeQty(${item.id}, -1)">-</button>
                        <span>${qty}</span>
                        <button onclick="changeQty(${item.id}, 1)">+</button>
                    </div>` : 
                    `<button class="add-btn" onclick="changeQty(${item.id}, 1)">+</button>`;

                list.innerHTML += `
                    <div class="menu-item">
                        <div class="item-info">
                            <img src="${item.img}" onerror="this.src='https://via.placeholder.com/65'">
                            <div>
                                <div style="font-weight:600;">${item.name}</div>
                                <div class="price">₱${item.price}</div>
                            </div>
                        </div>
                        ${actionControl}
                    </div>`;
            });
            updateBadge();
        }

        function changeQty(id, delta) {
            let cart = JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
            if (!cart[id]) {
                const item = menuData.find(i => i.id === id);
                cart[id] = { ...item, qty: 0 };
            }
            cart[id].qty += delta;
            if (cart[id].qty <= 0) delete cart[id];
            localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
            render();
        }

        function switchTab(cat, el) {
            currentCat = cat;
            document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
            el.classList.add('active');
            render();
        }

        function updateBadge() {
            const raw = localStorage.getItem(STORAGE_KEY);
            const badge = document.getElementById('cart-count');
            if(!raw) {
                badge.style.display = "none";
                return;
            }
            const cart = JSON.parse(raw);
            const total = Object.values(cart).reduce((sum, i) => sum + i.qty, 0);

            if(total > 0) {
                badge.innerText = total;
                badge.style.display = "block";
            } else {
                badge.style.display = "none";
            }
        }

        window.onload = render;
        // Render menu on page load