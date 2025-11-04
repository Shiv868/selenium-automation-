import { getAccounts, addAccount } from './accountManager.js';

/**
 * Setup initial accounts if none exist
 * @returns {Promise<void>}
 */
export const setupAccounts = async () => {
  try {
    const accounts = await getAccounts();
    
    // If accounts already exist, don't create defaults
    if (accounts.length > 0) {
      return;
    }
    
    console.log('No accounts found. To add accounts, use the app interface.');
  } catch (error) {
    console.error('Error setting up initial accounts:', error);
  }
};