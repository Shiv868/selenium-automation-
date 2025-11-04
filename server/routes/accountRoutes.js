import express from 'express';
import { 
  getAllAccounts, 
  createAccount, 
  getAccount, 
  getAccountCountdown, 
  claimAccountPoints 
} from '../controllers/accountController.js';

const router = express.Router();

// GET all accounts
router.get('/', getAllAccounts);

// POST create new account
router.post('/', createAccount);

// GET specific account
router.get('/:id', getAccount);

// GET account countdown
router.get('/:id/countdown', getAccountCountdown);

// POST claim points
router.post('/:id/claim', claimAccountPoints);

export default router;