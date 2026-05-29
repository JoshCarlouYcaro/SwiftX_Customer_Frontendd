// STORAGE KEYS
const ADDRESS_STORAGE_KEY = 'swiftx_order_addresses';

document.addEventListener('DOMContentLoaded', () => {
    const backBtn = document.getElementById('backBtn');
    const confirmOrderBtn = document.getElementById('confirmOrderBtn');

    // =============================================================
    // 1. DATA RECEIVER ENGINE (Koneksyon sa LocalStorage)
    // =============================================================
    const savedAddresses = localStorage.getItem(ADDRESS_STORAGE_KEY);
    const savedVehicle = localStorage.getItem('selectedVehicle') || 'motorcycle';
    const savedDesc = localStorage.getItem('itemDescription') || 'No description provided.';

    // I-inject ang kasalukuyang pre-selected vehicle configuration details sa UI
    if (document.getElementById('reviewVehicleType')) {
        document.getElementById('reviewVehicleType').innerText = savedVehicle;
    }
    if (document.getElementById('reviewItemDesc')) {
        document.getElementById('reviewItemDesc').innerText = `"${savedDesc}"`;
    }

    // Basahin at i-render ang nanggaling na Pickup at Dropoff parameters sa screen node
    if (savedAddresses) {
        const data = JSON.parse(savedAddresses);

        // Render Pick-up Preview Information Block
        if (data.pickup) {
            const floor = data.pickup.floor ? `, ${data.pickup.floor}` : '';
            const name = data.pickup.name || 'No Name';
            const phone = data.pickup.phone || 'No Phone';
            
            document.getElementById('reviewPickupMap').innerText = `${data.pickup.map}${floor}`;
            document.getElementById('reviewPickupContact').innerText = `Sender: ${name} (${phone})`;
        }

        // Render Drop-off Preview Information Block
        if (data.dropoff) {
            const floor = data.dropoff.floor ? `, ${data.dropoff.floor}` : '';
            const name = data.dropoff.name || 'No Name';
            const phone = data.dropoff.phone || 'No Phone';
            
            document.getElementById('reviewDropoffMap').innerText = `${data.dropoff.map}${floor}`;
            document.getElementById('reviewDropoffContact').innerText = `Receiver: ${name} (${phone})`;
        }
    }

    // =============================================================
    // 2. LIVE ROUTING CORE ENGINE (Leaflet Open API Wireframe)
    // =============================================================
    
    // Default Map Coordinate Reference Points (Naka-center muna sa Metro Manila)
    const defaultLat = 14.5995;
    const defaultLng = 120.9842;
    
    // I-initialize ang core maps system widget layer sa screen
    const map = L.map('reviewMap').setView([defaultLat, defaultLng], 12);

    // Ikabit ang map layout skin (Stadia Smooth Dark edition para bumagay sa black UI mo)
    L.tileLayer('https://tiles.stadiamaps.com/tiles/alidade_smooth_dark/{z}/{x}/{y}{r}.png', {
        maxZoom: 20,
        attribution: '© OpenStreetMap contributors'
    }).addTo(map);

    // HOOK CHANNELS FOR API:
    // Dito mo isasaksak ang dynamic coordinates string value array mula sa GPS tracker balang araw.
    // Sa ngayon ay ginawan muna kita ng magkaibang custom values para makita mo agad kung paano umandar ang rota.
    const pickupCoordinates = [14.5547, 121.0244]; // Makati Node Location (Sample Pins)
    const dropoffCoordinates = [14.5831, 121.0583]; // Ortigas Node Location (Sample Pins)

    // Gumawa at magtusok ng dalawang functional visual map location tracking pins sa display
    const pickupMarker = L.marker(pickupCoordinates).addTo(map)
        .bindPopup('<b>Pick-Up Point</b>').openPopup();

    const dropoffMarker = L.marker(dropoffCoordinates).addTo(map)
        .bindPopup('<b>Drop-Off Point</b>');

    // POLYLINES ROUTING PIPELINE (Lalamove Style Connection Trail Line)
    // Ito ang awtomatikong guhit na nag-uugnay sa dalawang pinagsamang pins sa screen display map view
    const routeCoordinates = [pickupCoordinates, dropoffCoordinates];
    
    const polyline = L.polyline(routeCoordinates, {
        color: '#d64a00',      // Orange theme line base
        weight: 5,             // Haba/kapal ng guhit ng kalsada
        opacity: 0.8,
        dashArray: '10, 10',   // Putol-putol na disenyo ng ruta (Dashed route track)
        smoothFactor: 1
    }).addTo(map);

    // Kusa nitong ia-adjust ang lapit o layo ng zoom lens ng camera base sa distansya ng nakuha mong address
    map.fitBounds(polyline.getBounds(), { padding: [50, 50] });


    // =============================================================
    // 3. EVENT HANDLERS & NAVIGATION CONTROLLER
    // =============================================================
    if (backBtn) {
        backBtn.onclick = () => {
            window.history.back();
        };
    }

    if (confirmOrderBtn) {
        confirmOrderBtn.onclick = () => {
            
            // Burahin ang kasalukuyang address cache pagkatapos mag-book para maging fresh ang susunod na transaction window
            localStorage.removeItem(ADDRESS_STORAGE_KEY);
            window.location.href = 'itemxcheckout.html';
        };
    }
});