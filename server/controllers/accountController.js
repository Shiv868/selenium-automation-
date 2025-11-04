import asyncHandler from 'express-async-handler';
import { 
  getAccounts, 
  getAccountById, 
  addAccount, 
  updateAccountCountdown,
  updateAccountAfterClaim
} from '../utils/accountManager.js';
import {
  launchBrowser,
  loginToWebsite,
  getCountdownInfo,
  claimPoints,
  closeBrowser
} from '../utils/puppeteerUtils.js';

/**
 * @desc    Get all accounts
 * @route   GET /api/accounts
 * @access  Public
 */
export const getAllAccounts = asyncHandler(async (req, res) => {
  const accounts = await getAccounts();
  res.json(accounts);
});

/**
 * @desc    Add a new account
 * @route   POST /api/accounts
 * @access  Public
 */
export const createAccount = asyncHandler(async (req, res) => {
  const { name, mobileNumber, password } = req.body;
  
  if (!name || !mobileNumber || !password) {
    res.status(400);
    throw new Error('Please provide name, mobile number, and password');
  }
  
  const newAccount = await addAccount({ name, mobileNumber, password });
  res.status(201).json(newAccount);
});

/**
 * @desc    Get a specific account
 * @route   GET /api/accounts/:id
 * @access  Public
 */
export const getAccount = asyncHandler(async (req, res) => {
  const account = await getAccountById(req.params.id);
  
  if (!account) {
    res.status(404);
    throw new Error('Account not found');
  }
  
  res.json(account);
});

/**
 * @desc    Get countdown for an account
 * @route   GET /api/accounts/:id/countdown
 * @access  Public
 */
export const getAccountCountdown = asyncHandler(async (req, res) => {
  const account = await getAccountById(req.params.id);
  
  if (!account) {
    res.status(404);
    throw new Error('Account not found');
  }
  
  let browser;
  try {
    browser = await launchBrowser();
    const page = await browser.newPage();
    
    // Login to the website
    const loginSuccess = await loginToWebsite(page, account);
    
    if (!loginSuccess) {
      res.status(400);
      throw new Error('Failed to login with provided credentials');
    }
    
    // Get countdown information
    const countdown = await getCountdownInfo(page);
    
    // Update account with new countdown info
    const updatedAccount = await updateAccountCountdown(req.params.id, countdown);
    
    res.json({
      accountId: req.params.id,
      countdown,
      nextClaimTime: updatedAccount.nextClaimTime
    });
  } catch (error) {
    res.status(500);
    throw new Error(`Error getting countdown: ${error.message}`);
  } finally {
    if (browser) await closeBrowser(browser);
  }
});

/**
 * @desc    Claim points for an account
 * @route   POST /api/accounts/:id/claim
 * @access  Public
 */
export const claimAccountPoints = asyncHandler(async (req, res) => {
  const account = await getAccountById(req.params.id);
  
  if (!account) {
    res.status(404);
    throw new Error('Account not found');
  }
  
  let browser;
  try {
    browser = await launchBrowser();
    const page = await browser.newPage();
    
    // Login to the website
    const loginSuccess = await loginToWebsite(page, account);
    
    if (!loginSuccess) {
      res.status(400);
      throw new Error('Failed to login with provided credentials');
    }
    
    // Claim points
    const claimResult = await claimPoints(page);
    
    if (claimResult.success) {
      // Update account with new claim information
      const updatedAccount = await updateAccountAfterClaim(req.params.id);
      
      res.json({
        accountId: req.params.id,
        success: true,
        message: claimResult.message,
        lastClaim: updatedAccount.lastClaim,
        nextClaimTime: updatedAccount.nextClaimTime
      });
    } else {
      res.status(400).json({
        accountId: req.params.id,
        success: false,
        message: claimResult.message
      });
    }
  } catch (error) {
    res.status(500);
    throw new Error(`Error claiming points: ${error.message}`);
  } finally {
    if (browser) await closeBrowser(browser);
  }
});