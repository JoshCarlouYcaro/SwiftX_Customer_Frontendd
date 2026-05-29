// =============================================
// SwiftX Authentication Service
// =============================================
// Handles login, logout, token management, and API authentication
// Ready for backend integration

const AuthService = {
    /**
     * Login user with credentials
     * @param {string} username - Username or email
     * @param {string} password - User password
     * @returns {Promise} - Login result with user data
     */
    async login(username, password) {
        // If demo mode is enabled, use demo credentials
        if (API_CONFIG.DEMO_MODE) {
            return this.demoLogin(username, password);
        }
        
        try {
            const response = await fetch(API_CONFIG.BASE_URL + API_CONFIG.ENDPOINTS.LOGIN, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ username, password }),
                timeout: API_CONFIG.TIMEOUT
            });
            
            if (!response.ok) {
                const error = await response.json();
                throw new Error(error.message || 'Login failed');
            }
            
            const data = await response.json();
            this.setTokens(data.token, data.refreshToken);
            this.setUserData(data.user);
            
            return { success: true, user: data.user };
        } catch (error) {
            console.error('Login error:', error);
            return { success: false, message: error.message };
        }
    },
    
    /**
     * Demo login for testing without backend
     */
    demoLogin(username, password) {
        // Demo credentials - replace with actual backend credentials
        const DEMO_CREDENTIALS = {
            username: 'admin',
            password: '123'
        };
        
        if (username === DEMO_CREDENTIALS.username && password === DEMO_CREDENTIALS.password) {
            // Generate demo tokens
            const demoToken = 'demo_token_' + Date.now();
            const demoRefreshToken = 'demo_refresh_' + Date.now();
            
            this.setTokens(demoToken, demoRefreshToken);
            
            // Demo user data
            const demoUser = {
                id: 1,
                username: username,
                name: 'Demo Admin',
                email: 'admin@swiftx.com'
            };
            
            this.setUserData(demoUser);
            
            return { 
                success: true, 
                user: demoUser,
                isDemo: true 
            };
        }
        
        return { 
            success: false, 
            message: 'Invalid username or password' 
        };
    },
    
    /**
     * Logout user and clear tokens
     */
    async logout() {
        // Try to notify backend (ignore errors)
        if (!API_CONFIG.DEMO_MODE) {
            try {
                await fetch(API_CONFIG.BASE_URL + API_CONFIG.ENDPOINTS.LOGOUT, {
                    method: 'POST',
                    headers: this.getAuthHeaders()
                });
            } catch (e) {
                // Ignore backend errors
            }
        }
        
        // Clear local storage
        localStorage.removeItem(API_CONFIG.STORAGE_KEYS.AUTH_TOKEN);
        localStorage.removeItem(API_CONFIG.STORAGE_KEYS.REFRESH_TOKEN);
        localStorage.removeItem(API_CONFIG.STORAGE_KEYS.USER_DATA);
        
        return { success: true };
    },
    
    /**
     * Check if user is authenticated
     */
    isAuthenticated() {
        const token = localStorage.getItem(API_CONFIG.STORAGE_KEYS.AUTH_TOKEN);
        return !!token;
    },
    
    /**
     * Get current user data
     */
    getUserData() {
        const userData = localStorage.getItem(API_CONFIG.STORAGE_KEYS.USER_DATA);
        return userData ? JSON.parse(userData) : null;
    },
    
    /**
     * Set authentication tokens
     */
    setTokens(token, refreshToken) {
        localStorage.setItem(API_CONFIG.STORAGE_KEYS.AUTH_TOKEN, token);
        if (refreshToken) {
            localStorage.setItem(API_CONFIG.STORAGE_KEYS.REFRESH_TOKEN, refreshToken);
        }
    },
    
    /**
     * Set user data
     */
    setUserData(user) {
        localStorage.setItem(API_CONFIG.STORAGE_KEYS.USER_DATA, JSON.stringify(user));
    },
    
    /**
     * Get authorization headers
     */
    getAuthHeaders() {
        const token = localStorage.getItem(API_CONFIG.STORAGE_KEYS.AUTH_TOKEN);
        const headers = {
            'Content-Type': 'application/json'
        };
        
        if (token) {
            headers['Authorization'] = `Bearer ${token}`;
        }
        
        return headers;
    },
    
    /**
     * Make authenticated API request
     */
    async apiRequest(endpoint, options = {}) {
        if (API_CONFIG.DEMO_MODE) {
            return { success: false, message: 'Demo mode - API requests disabled' };
        }
        
        try {
            const response = await fetch(API_CONFIG.BASE_URL + endpoint, {
                ...options,
                headers: {
                    ...this.getAuthHeaders(),
                    ...options.headers
                }
            });
            
            if (!response.ok) {
                if (response.status === 401) {
                    // Token expired, try to refresh
                    const refreshed = await this.refreshToken();
                    if (refreshed) {
                        // Retry request
                        return this.apiRequest(endpoint, options);
                    }
                    // Refresh failed, logout
                    this.logout();
                    window.location.href = 'login.html';
                }
                throw new Error('API request failed');
            }
            
            return await response.json();
        } catch (error) {
            console.error('API request error:', error);
            throw error;
        }
    },
    
/**
     * Refresh authentication token
     */
    async refreshToken() {
        const refreshToken = localStorage.getItem(API_CONFIG.STORAGE_KEYS.REFRESH_TOKEN);
        if (!refreshToken) return false;
        
        try {
            const response = await fetch(API_CONFIG.BASE_URL + API_CONFIG.ENDPOINTS.REFRESH_TOKEN, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ refreshToken })
            });
            
            if (!response.ok) return false;
            
            const data = await response.json();
            this.setTokens(data.token, data.refreshToken);
            return true;
        } catch (e) {
            return false;
        }
    },
    
    /**
     * Register new user
     * @param {object} userData - User registration data
     * @returns {Promise} - Registration result
     */
    async register(userData) {
        // If demo mode is enabled, simulate registration
        if (API_CONFIG.DEMO_MODE) {
            return this.demoRegister(userData);
        }
        
        try {
            const response = await fetch(API_CONFIG.BASE_URL + API_CONFIG.ENDPOINTS.REGSERVICE, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(userData)
            });
            
            if (!response.ok) {
                const error = await response.json();
                throw new Error(error.message || 'Registration failed');
            }
            
            const data = await response.json();
            return { success: true, message: data.message };
        } catch (error) {
            console.error('Registration error:', error);
            return { success: false, message: error.message };
        }
    },
    
    /**
     * Demo registration for testing without backend
     */
    demoRegister(userData) {
        // Simulate successful registration
        console.log('Demo registration:', userData);
        return { 
            success: true, 
            message: 'Registration successful! Please login.',
            isDemo: true 
        };
    }
};
