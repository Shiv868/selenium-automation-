# Point Claim Automation

A web application to automate and manage daily point claims from websites that require login and have a countdown timer for claiming points.

## Features

- Secure encrypted storage for account credentials
- Puppeteer automation for website login and claim actions
- Express API for managing accounts and triggering automation
- React frontend with real-time countdown timers
- Manual claim triggering via UI

## Project Structure

```
/
├── client/               # React frontend
│   ├── public/           # Static assets
│   ├── src/              # React components and services
│   │   ├── components/   # Reusable UI components
│   │   ├── pages/        # Page components
│   │   ├── services/     # API services
│   │   └── App.tsx       # Main application component
│   ├── package.json      # Frontend dependencies
│   └── vite.config.ts    # Vite configuration
├── server/               # Node.js backend
│   ├── controllers/      # API route controllers
│   ├── data/             # Data storage directory
│   ├── middleware/       # Express middleware
│   ├── routes/           # API route definitions
│   ├── utils/            # Utility functions
│   └── index.js          # Server entry point
├── .env                  # Environment variables
├── package.json          # Project dependencies
└── README.md             # Project documentation
```

## Setup Instructions

### Prerequisites

- Node.js (v16 or later)
- npm or yarn

### Installation

1. Clone the repository:
   ```
   git clone https://github.com/yourusername/point-claim-automation.git
   cd point-claim-automation
   ```

2. Install dependencies:
   ```
   npm run install-all
   ```

3. Create a `.env` file in the root directory with the following variables:
   ```
   PORT=5000
   ENCRYPTION_KEY=your-secure-encryption-key
   ```

4. Start the development server:
   ```
   npm run dev
   ```

5. Open your browser and navigate to `http://localhost:5173`

## Usage

1. Add your accounts using the "Add Account" page
2. View countdown timers on the dashboard
3. Refresh countdown timers manually or trigger claim actions when available
4. Monitor account status and claim history

## Security

- Account credentials are encrypted using AES encryption
- Sensitive data is never stored in plain text
- Authentication is handled securely

## Customization

You may need to modify the Puppeteer automation logic in `server/utils/puppeteerUtils.js` to match the specific website you're targeting. Update the selectors and navigation logic to match your target website's structure.

## License

MIT