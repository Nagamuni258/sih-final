/**
 * GoSikkim API Integration Script
 * Injected into all pages to handle Auth and Bookings seamlessly.
 */

const API_BASE = '/api';

// --- Helper Functions ---
function getAuthToken() {
    return localStorage.getItem('sikkim_token');
}

function setAuthToken(token, user) {
    localStorage.setItem('sikkim_token', token);
    localStorage.setItem('sikkim_user', JSON.stringify(user));
}

function clearAuth() {
    localStorage.removeItem('sikkim_token');
    localStorage.removeItem('sikkim_user');
}

function isAuthenticated() {
    return !!getAuthToken();
}

function getUser() {
    const userStr = localStorage.getItem('sikkim_user');
    return userStr ? JSON.parse(userStr) : null;
}

// --- Dynamic Navbar Logic ---
function updateNavbarAuth() {
    // Find all links that point to login.html
    const loginLinks = document.querySelectorAll('a[href="login.html"]');
    if (!loginLinks.length) return;

    if (isAuthenticated()) {
        const user = getUser();
        loginLinks.forEach(link => {
            link.textContent = `Logout (${user.username})`;
            link.href = "#";
            link.addEventListener('click', (e) => {
                e.preventDefault();
                clearAuth();
                alert('You have been logged out.');
                window.location.reload();
            });
            
            // Inject 'My Bookings' link
            if (!document.getElementById('myBookingsLink')) {
                const myBookings = document.createElement('a');
                myBookings.id = 'myBookingsLink';
                myBookings.href = 'my-bookings.html';
                myBookings.className = link.className;
                myBookings.textContent = 'My Bookings';
                myBookings.style.marginRight = '15px';
                myBookings.style.border = '1px solid currentColor'; // Keep button look
                link.parentNode.insertBefore(myBookings, link);
            }
        });
    }
}

// --- API Calls ---

async function apiCall(endpoint, method = 'GET', body = null) {
    const headers = {
        'Content-Type': 'application/json'
    };

    const token = getAuthToken();
    if (token) {
        headers['Authorization'] = `Bearer ${token}`;
    }

    const config = {
        method,
        headers
    };

    if (body) {
        config.body = JSON.stringify(body);
    }

    try {
        const res = await fetch(`${API_BASE}${endpoint}`, config);
        const data = await res.json();
        
        if (!res.ok) {
            throw new Error(data.error || 'API Request Failed');
        }
        return data;
    } catch (err) {
        console.error("API Error:", err);
        throw err;
    }
}

// Ensure navbar updates on every page load
document.addEventListener('DOMContentLoaded', () => {
    updateNavbarAuth();
});

// Expose functions globally for the page scripts
window.GoSikkimAPI = {
    login: async (email, password) => {
        const res = await apiCall('/auth/login', 'POST', { email, password });
        setAuthToken(res.token, res.user);
        return res;
    },
    signup: async (username, email, password) => {
        const res = await apiCall('/auth/signup', 'POST', { username, email, password });
        setAuthToken(res.token, res.user);
        return res;
    },
    get: async (endpoint) => {
        return await apiCall(endpoint, 'GET');
    },
    getUser,
    isAuthenticated,
    bookPackageFixed: async (packageId, checkIn, checkOut, guests) => {
        const user = getUser();
        return await apiCall('/bookings', 'POST', {
            bookingType: 'package',
            packageId: parseInt(packageId),
            checkIn,
            checkOut,
            guests: parseInt(guests),
            contactName: user.username,
            contactEmail: user.email
        });
    },
    bookAccommodationFixed: async (accommodationId, checkIn, checkOut, guests) => {
        const user = getUser();
        return await apiCall('/bookings', 'POST', {
            bookingType: 'accommodation',
            accommodationId: parseInt(accommodationId),
            checkIn,
            checkOut,
            guests: parseInt(guests),
            contactName: user.username,
            contactEmail: user.email
        });
    }
};
