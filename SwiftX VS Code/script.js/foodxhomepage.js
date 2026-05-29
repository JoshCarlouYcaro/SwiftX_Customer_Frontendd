// DATA SOURCE
const data = [
    {
        category: "Order Again",
        items: [
            { name: "McDonald's - Valencia", img: "https://via.placeholder.com/300x150", target: "foodxrestaurant.html" },
            { name: "Jollibee - Maramag", img: "https://via.placeholder.com/300x150", target: "shops/jollibee.html" }
        ]
    },
    {
        category: "Restaurants",
        items: [
            { name: "McDonald's - Valencia", img: "https://via.placeholder.com/300x150", target: "foodxrestaurant.html" },
            { name: "Chowking", img: "https://via.placeholder.com/300x150", target: "shops/chowking.html" }
        ]
    }
];

// TARGET CONTAINER
const app = document.getElementById("app");

// RENDER UI
data.forEach(section => {

    const sectionDiv = document.createElement("div");
    sectionDiv.className = "section";

    const title = document.createElement("h3");
    title.innerText = section.category;

    const row = document.createElement("div");
    row.className = "row";

    section.items.forEach(item => {

        const btn = document.createElement("button");
        btn.className = "card-btn";

        btn.onclick = () => {
            window.location.href = item.target;
        };

        btn.innerHTML = `
            <div class="card">
                <img src="${item.img}">
                <p>${item.name}</p>
            </div>
        `;

        row.appendChild(btn);
    });

    sectionDiv.appendChild(title);
    sectionDiv.appendChild(row);
    app.appendChild(sectionDiv);
});
function toggleMenu() {
    const sideMenu = document.getElementById('sideMenu');
    
    // Chine-check kung may "active" class na, kung wala idadagdag, kung meron tatanggalin
    sideMenu.classList.toggle('active');
    
    // Optional: I-disable ang scroll ng background pag naka-open ang menu
    if (sideMenu.classList.contains('active')) {
        document.body.style.overflow = 'hidden';
    } else {
        document.body.style.overflow = 'auto';
    }
}