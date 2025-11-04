import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Plus, RefreshCw, AlertTriangle } from 'lucide-react';
import AccountCard from '../components/AccountCard';
import { getAccounts } from '../services/api';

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

const Dashboard: React.FC = () => {
  const [accounts, setAccounts] = useState<Account[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  const fetchAccounts = async () => {
    try {
      setLoading(true);
      const data = await getAccounts();
      setAccounts(data);
      setError(null);
    } catch (err) {
      setError('Failed to load accounts');
    } finally {
      setLoading(false);
    }
  };
  
  useEffect(() => {
    fetchAccounts();
  }, []);
  
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };
  
  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: 'spring',
        stiffness: 100,
        damping: 12
      }
    }
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Points Dashboard</h1>
          <p className="text-gray-600">
            Monitor and claim your points easily
          </p>
        </div>
        
        <div className="flex gap-4 mt-4 md:mt-0">
          <button 
            onClick={fetchAccounts} 
            className="btn btn-primary"
            disabled={loading}
          >
            <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
            Refresh All
          </button>
          
          <Link to="/add-account" className="btn bg-white text-gray-700 border border-gray-300 hover:bg-gray-50">
            <Plus className="h-4 w-4" />
            Add Account
          </Link>
        </div>
      </div>
      
      {error && (
        <div className="mb-6 p-4 bg-red-50 text-red-700 rounded-lg flex items-center">
          <AlertTriangle className="h-5 w-5 mr-2" />
          {error}
        </div>
      )}
      
      {loading && accounts.length === 0 ? (
        <div className="flex justify-center items-center p-12">
          <RefreshCw className="h-8 w-8 animate-spin text-blue-500" />
        </div>
      ) : accounts.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-lg shadow-md p-8 text-center"
        >
          <div className="mx-auto w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mb-4">
            <Plus className="h-8 w-8 text-blue-500" />
          </div>
          <h2 className="text-xl font-semibold mb-2">No Accounts Added Yet</h2>
          <p className="text-gray-600 mb-6">
            Add your first account to start tracking and claiming points
          </p>
          <Link to="/add-account" className="btn btn-primary">
            Add Your First Account
          </Link>
        </motion.div>
      ) : (
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-2"
        >
          {accounts.map(account => (
            <motion.div key={account.id} variants={itemVariants}>
              <AccountCard account={account} onRefresh={fetchAccounts} />
            </motion.div>
          ))}
        </motion.div>
      )}
    </div>
  );
};

export default Dashboard;