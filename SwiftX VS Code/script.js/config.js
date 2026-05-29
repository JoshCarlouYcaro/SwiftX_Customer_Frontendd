// =============================================
// SwiftX API Configuration
// =============================================
// Central configuration for all API URLs and storage keys
// Easy to update when backend changes

const API_CONFIG = {
    // API Base URL - UPDATE THIS when backend is ready
    BASE_URL: 'https://api.swiftx.com/v1',  // Replace with actual backend URL
    
// API Endpoints
    ENDPOINTS: {
        LOGIN: '/auth/login',
        REGISTER: '/auth/register',
        LOGOUT: '/auth/logout',
        REFRESH_TOKEN: '/auth/refresh',
        USER_PROFILE: '/user/profile',
        REGSERVICE: '/auth/register',  // Registration API
        MENU: '/menu',
        RESTAURANTS: '/restaurants',
        CART: '/cart',
        ORDER: '/orders',
        ADDRESS: '/addresses'
    },
    
    // Storage Keys - Consistent naming convention
    STORAGE_KEYS: {
        AUTH_TOKEN: 'swx_auth_token',        // JWT token
        REFRESH_TOKEN: 'swx_refresh_token', // Refresh token
        USER_DATA: 'swx_user_data',        // User info object
        CART_DATA: 'swx_cart_data',         // Cart items
        SELECTED_VEHICLE: 'swx_vehicle',    // Selected delivery vehicle
        ITEM_DESCRIPTION: 'swx_item_desc'  // Item description for delivery
    },
    
    // Request timeout in milliseconds
    TIMEOUT: 10000,
    
    // Demo mode - Set to true for testing without backend
    DEMO_MODE: true
};
