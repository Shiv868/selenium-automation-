import axios from 'axios';

// Create axios instance
const api = axios.create({
  baseURL: 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json'
  }
});

/**
 * Get all accounts
 * @returns {Promise<Array>} List of accounts
 */
export const getAccounts = async () => {
  const response = await api.get('/accounts');
  return response.data;
};

/**
 * Add a new account
 * @param {Object} accountData - Account data
 * @returns {Promise<Object>} Created account
 */
export const addAccount = async (accountData) => {
  const response = await api.post('/accounts', accountData);
  return response.data;
};

/**
 * Refresh account countdown
 * @param {string} accountId - Account ID
 * @returns {Promise<Object>} Countdown information
 */
export const refreshAccountCountdown = async (accountId) => {
  const response = await api.get(`/accounts/${accountId}/countdown`);
  return response.data;
};

/**
 * Claim points for an account
 * @param {string} accountId - Account ID
 * @returns {Promise<Object>} Claim result
 */
export const claimAccountPoints = async (accountId) => {
  const response = await api.post(`/accounts/${accountId}/claim`);
  return response.data;
};

export default api;