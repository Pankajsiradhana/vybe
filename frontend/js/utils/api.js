/* ═══════════════════════════════════════════
   VYBE — API Utilities
   Base fetch wrapper for backend calls
   ═══════════════════════════════════════════ */

const API_BASE = '/api';

/**
 * Generic API request wrapper with error handling.
 * @param {string} endpoint - API endpoint path (e.g., '/waitlist')
 * @param {object} options - Fetch options
 * @returns {Promise<object>} Parsed JSON response
 */
export async function apiRequest(endpoint, options = {}) {
    const url = `${API_BASE}${endpoint}`;

    const defaultOptions = {
        headers: {
            'Content-Type': 'application/json'
        }
    };

    const mergedOptions = {
        ...defaultOptions,
        ...options,
        headers: {
            ...defaultOptions.headers,
            ...(options.headers || {})
        }
    };

    try {
        const response = await fetch(url, mergedOptions);

        if (!response.ok) {
            throw new Error(`API error: ${response.status} ${response.statusText}`);
        }

        return await response.json();
    } catch (error) {
        console.error(`API request to ${endpoint} failed:`, error);
        throw error;
    }
}

/**
 * POST request shorthand.
 * @param {string} endpoint - API endpoint
 * @param {object} data - Request body data
 * @returns {Promise<object>}
 */
export async function post(endpoint, data) {
    return apiRequest(endpoint, {
        method: 'POST',
        body: JSON.stringify(data)
    });
}

/**
 * GET request shorthand.
 * @param {string} endpoint - API endpoint
 * @returns {Promise<object>}
 */
export async function get(endpoint) {
    return apiRequest(endpoint, {
        method: 'GET'
    });
}
