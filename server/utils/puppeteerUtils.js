import puppeteer from 'puppeteer';
import { decrypt } from './encryptionUtils.js';

/**
 * Launch a browser instance with Puppeteer
 * @returns {Promise<Browser>} Puppeteer browser instance
 */
export const launchBrowser = async () => {
  return await puppeteer.launch({
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage']
  });
};

/**
 * Login to the target website
 * @param {Page} page - Puppeteer page instance
 * @param {Object} account - Account credentials (encrypted)
 * @returns {Promise<boolean>} Success status
 */
export const loginToWebsite = async (page, account) => {
  try {
    // Navigate to login page
    await page.goto('https://www.lfwork.top/index/login/index.html', {
      waitUntil: 'networkidle2',
      timeout: 30000
    });

    // Decrypt credentials
    const mobile = decrypt(account.mobileNumber);
    const password = decrypt(account.password);

    // Fill the login form
    await page.type('#phone', mobile.replace('91', '')); // Remove country code as it's pre-filled
    await page.type('#password', password);
    
    // Click the login button and wait for navigation
    await Promise.all([
      page.click('.btns a'),
      page.waitForNavigation({ waitUntil: 'networkidle2', timeout: 30000 })
    ]);

    // Check if login was successful by checking if we're redirected to earnings page
    const currentUrl = page.url();
    return currentUrl.includes('/index/index/');
  } catch (error) {
    console.error(`Login error for account ${account.name}:`, error.message);
    return false;
  }
};

/**
 * Navigate to earnings page and get countdown timer
 * @param {Page} page - Puppeteer page instance
 * @returns {Promise<Object>} Countdown information
 */
export const getCountdownInfo = async (page) => {
  try {
    // Navigate to earnings page
    await page.goto('https://www.lfwork.top/index/index/earnings.html', {
      waitUntil: 'networkidle2',
      timeout: 30000
    });

    // Extract countdown information
    const countdownInfo = await page.evaluate(() => {
      const countdownElement = document.querySelector('#Countdown1');
      const claimButton = document.querySelector('.devqtbtn_Detailsqt');
      
      if (!countdownElement) {
        return { 
          hours: 0, 
          minutes: 0, 
          seconds: 0, 
          canClaimNow: claimButton && !claimButton.classList.contains('disabled')
        };
      }

      // Parse timer text (assumes format like "23:59:59")
      const timerText = countdownElement.textContent.trim();
      const [hours, minutes, seconds] = timerText.split(':').map(Number);
      
      return {
        hours: hours || 0,
        minutes: minutes || 0,
        seconds: seconds || 0,
        canClaimNow: claimButton && !claimButton.classList.contains('disabled')
      };
    });

    return countdownInfo;
  } catch (error) {
    console.error('Error getting countdown info:', error.message);
    return { hours: 0, minutes: 0, seconds: 0, canClaimNow: false, error: error.message };
  }
};

/**
 * Claim points by clicking the claim button
 * @param {Page} page - Puppeteer page instance
 * @returns {Promise<Object>} Claim result
 */
export const claimPoints = async (page) => {
  try {
    // Navigate to earnings page if not already there
    const currentUrl = page.url();
    if (!currentUrl.includes('/earnings.html')) {
      await page.goto('https://www.lfwork.top/index/index/earnings.html', {
        waitUntil: 'networkidle2',
        timeout: 30000
      });
    }

    // Check if claim button is available
    const canClaim = await page.evaluate(() => {
      const claimButton = document.querySelector('.devqtbtn_Detailsqt');
      return claimButton && !claimButton.classList.contains('disabled');
    });

    if (!canClaim) {
      return { 
        success: false, 
        message: 'Claim button is not available yet' 
      };
    }

    // Click the claim button and wait for any confirmation
    await Promise.all([
      page.click('.devqtbtn_Detailsqt'),
      page.waitForResponse(response => 
        response.url().includes('getmoney') && response.status() === 200
      )
    ]);

    // Verify claim was successful by checking the response
    const claimResult = await page.evaluate(() => {
      const claimButton = document.querySelector('.devqtbtn_Detailsqt');
      return { 
        success: claimButton.classList.contains('disabled'),
        message: 'Points claimed successfully'
      };
    });

    return claimResult;
  } catch (error) {
    console.error('Error claiming points:', error.message);
    return { success: false, message: error.message };
  }
};

/**
 * Close browser and cleanup
 * @param {Browser} browser - Puppeteer browser instance
 */
export const closeBrowser = async (browser) => {
  if (browser) {
    await browser.close();
  }
};