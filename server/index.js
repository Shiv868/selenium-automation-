import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import accountRoutes from './routes/accountRoutes.js';
import { errorHandler } from './middleware/errorMiddleware.js';
import { setupAccounts } from './utils/setupUtils.js';

// Load environment variables
dotenv.config();

// Initialize express
const app = express();

// Get current directory
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const browser = await puppeteer.launch({
  args: ['--no-sandbox', '--disable-setuid-sandbox']
});


// Middleware
app.use(cors());
app.use(express.json());

// API Routes
app.use('/api/accounts', accountRoutes);

// Serve static assets if in production
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(join(__dirname, '../client/dist')));

  app.get('*', (req, res) => {
    res.sendFile(join(__dirname, '../client/dist/index.html'));
  });
} else {
  // Basic route for API health check
  app.get('/', (req, res) => {
    res.json({ message: 'API is running' });
  });
}

// Error handling middleware
app.use(errorHandler);

// Setup initial accounts if none exist
setupAccounts();

// Set port and start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});