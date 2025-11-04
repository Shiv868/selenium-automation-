import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { RefreshCw, Clock, Check } from 'lucide-react';
import CountdownTimer from './CountdownTimer';
import { refreshAccountCountdown, claimAccountPoints } from '../services/api';

interface Account {
  id: string;
  name: string;
  nextClaimTime: string | null;
  lastClaim: string | null;
  countdown?: {
    hours: number;
    minutes: number;
    seconds: number;
    canClaimNow: boolean;
  };
}

interface AccountCardProps {
  account: Account;
  onRefresh: () => void;
}

const AccountCard: React.FC<AccountCardProps> = ({ account, onRefresh }) => {
  const [loading, setLoading] = useState(false);
  const [claimLoading, setClaimLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  
  const canClaim = account.countdown?.canClaimNow || false;
  
  // Clear messages after 5 seconds
  useEffect(() => {
    if (message || error) {
      const timer = setTimeout(() => {
        setMessage(null);
        setError(null);
      }, 5000);
      
      return () => clearTimeout(timer);
    }
  }, [message, error]);
  
  const handleRefresh = async () => {
    setLoading(true);
    setError(null);
    setMessage(null);
    
    try {
      await refreshAccountCountdown(account.id);
      setMessage('Countdown refreshed');
      onRefresh();
    } catch (err) {
      setError('Failed to refresh countdown');
    } finally {
      setLoading(false);
    }
  };
  
  const handleClaim = async () => {
    setClaimLoading(true);
    setError(null);
    setMessage(null);
    
    try {
      const result = await claimAccountPoints(account.id);
      if (result.success) {
        setMessage('Points claimed successfully!');
      } else {
        setError(result.message || 'Failed to claim points');
      }
      onRefresh();
    } catch (err) {
      setError('Failed to claim points');
    } finally {
      setClaimLoading(false);
    }
  };

  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="card bg-white rounded-lg overflow-hidden shadow-md border border-gray-100"
    >
      <div className="p-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-semibold text-gray-800">{account.name}</h3>
          <button
            onClick={handleRefresh}
            className="p-2 text-gray-500 hover:text-blue-500 transition-colors rounded-full hover:bg-gray-100"
            disabled={loading}
            title="Refresh countdown"
          >
            <RefreshCw className={`h-5 w-5 ${loading ? 'animate-spin' : ''}`} />
          </button>
        </div>
        
        <div className="mb-6">
          <div className="flex items-center text-gray-600 mb-2">
            <Clock className="h-4 w-4 mr-2" />
            <span className="text-sm">Next claim available in:</span>
          </div>
          
          {account.countdown ? (
            <CountdownTimer
              hours={account.countdown.hours}
              minutes={account.countdown.minutes}
              seconds={account.countdown.seconds}
              canClaim={canClaim}
            />
          ) : (
            <div className="flex justify-center py-4 text-gray-500">
              No countdown information available
            </div>
          )}
        </div>
        
        {message && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-4 p-3 bg-green-50 text-green-700 rounded-md text-sm"
          >
            {message}
          </motion.div>
        )}
        
        {error && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-4 p-3 bg-red-50 text-red-700 rounded-md text-sm"
          >
            {error}
          </motion.div>
        )}
        
        <button
          onClick={handleClaim}
          disabled={!canClaim || claimLoading}
          className={`w-full btn ${
            canClaim ? 'btn-success' : 'bg-gray-200 text-gray-500 cursor-not-allowed'
          }`}
        >
          {claimLoading ? (
            <>
              <RefreshCw className="h-4 w-4 animate-spin" />
              Claiming...
            </>
          ) : canClaim ? (
            <>
              <Check className="h-4 w-4" />
              Claim Points
            </>
          ) : (
            'Wait for Countdown'
          )}
        </button>
      </div>
      
      <div className="px-6 py-3 bg-gray-50 border-t border-gray-100 text-sm text-gray-500">
        {account.lastClaim ? (
          <div>Last claimed: {new Date(account.lastClaim).toLocaleString()}</div>
        ) : (
          <div>No previous claims</div>
        )}
      </div>
    </motion.div>
  );
};

export default AccountCard;