import fs from 'fs/promises';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import { encrypt, decrypt } from './encryptionUtils.js';

// Get current directory and set accounts file path
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const ACCOUNTS_FILE = join(__dirname, '../data/accounts.json');

// Helper function to ensure data directory exists
const ensureDataDir = async () => {
  const dataDir = join(__dirname, '../data');
  try {
    await fs.access(dataDir);
  } catch (error) {
    await fs.mkdir(dataDir, { recursive: true });
  }
};

/**
 * Get all accounts with sensitive data encrypted
 * @returns {Promise<Array>} List of accounts
 */
export const getAccounts = async () => {
  try {
    await ensureDataDir();
    
    try {
      const data = await fs.readFile(ACCOUNTS_FILE, 'utf8');
      return JSON.parse(data);
    } catch (error) {
      // If file doesn't exist or is invalid, return empty array
      if (error.code === 'ENOENT' || error instanceof SyntaxError) {
        return [];
      }
      throw error;
    }
  } catch (error) {
    console.error('Error reading accounts:', error);
    return [];
  }
};

/**
 * Get account by ID
 * @param {string} id - Account ID
 * @returns {Promise<Object|null>} Account object or null if not found
 */
export const getAccountById = async (id) => {
  const accounts = await getAccounts();
  return accounts.find(account => account.id === id) || null;
};

/**
 * Save accounts to file
 * @param {Array} accounts - List of accounts to save
 * @returns {Promise<boolean>} Success status
 */
export const saveAccounts = async (accounts) => {
  try {
    await ensureDataDir();
    await fs.writeFile(ACCOUNTS_FILE, JSON.stringify(accounts, null, 2));
    return true;
  } catch (error) {
    console.error('Error saving accounts:', error);
    return false;
  }
};

/**
 * Add a new account
 * @param {Object} accountData - Account data
 * @returns {Promise<Object>} Created account
 */
export const addAccount = async (accountData) => {
  const accounts = await getAccounts();
  
  // Create new account with encrypted credentials
  const newAccount = {
    id: Date.now().toString(),
    name: accountData.name,
    mobileNumber: encrypt(accountData.mobileNumber),
    password: encrypt(accountData.password),
    lastClaim: null,
    nextClaimTime: null,
    createdAt: new Date().toISOString()
  };
  
  accounts.push(newAccount);
  await saveAccounts(accounts);
  
  // Return account without decrypted data
  return {
    ...newAccount,
    mobileNumber: '********' + decrypt(newAccount.mobileNumber).slice(-4),
    password: '********'
  };
};

/**
 * Update account countdown information
 * @param {string} id - Account ID
 * @param {Object} countdownInfo - Countdown information
 * @returns {Promise<Object|null>} Updated account or null if not found
 */
export const updateAccountCountdown = async (id, countdownInfo) => {
  const accounts = await getAccounts();
  const index = accounts.findIndex(account => account.id === id);
  
  if (index === -1) return null;
  
  // Calculate next claim time based on countdown
  const now = new Date();
  const totalSeconds = 
    (countdownInfo.hours * 3600) + 
    (countdownInfo.minutes * 60) + 
    countdownInfo.seconds;
  
  const nextClaimTime = new Date(now.getTime() + (totalSeconds * 1000));
  
  // Update account
  accounts[index] = {
    ...accounts[index],
    nextClaimTime: nextClaimTime.toISOString(),
    countdown: countdownInfo,
    updatedAt: now.toISOString()
  };
  
  await saveAccounts(accounts);
  
  // Return account without decrypted data
  return {
    ...accounts[index],
    mobileNumber: '********' + decrypt(accounts[index].mobileNumber).slice(-4),
    password: '********'
  };
};

/**
 * Update account after successful claim
 * @param {string} id - Account ID
 * @returns {Promise<Object|null>} Updated account or null if not found
 */
export const updateAccountAfterClaim = async (id) => {
  const accounts = await getAccounts();
  const index = accounts.findIndex(account => account.id === id);
  
  if (index === -1) return null;
  
  const now = new Date();
  // Set next claim time to 24 hours from now
  const nextClaimTime = new Date(now.getTime() + (24 * 60 * 60 * 1000));
  
  // Update account
  accounts[index] = {
    ...accounts[index],
    lastClaim: now.toISOString(),
    nextClaimTime: nextClaimTime.toISOString(),
    countdown: { hours: 24, minutes: 0, seconds: 0, canClaimNow: false },
    updatedAt: now.toISOString()
  };
  
  await saveAccounts(accounts);
  
  // Return account without decrypted data
  return {
    ...accounts[index],
    mobileNumber: '********' + decrypt(accounts[index].mobileNumber).slice(-4),
    password: '********'
  };
};