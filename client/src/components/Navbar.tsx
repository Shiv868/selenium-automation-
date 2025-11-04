import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Clock, Users, Plus, Menu, X } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav className="bg-white shadow-sm border-b border-gray-200">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <NavLink to="/" className="flex items-center gap-2">
              <Clock className="h-6 w-6 text-blue-500" />
              <span className="font-bold text-xl text-gray-900">Point Claim</span>
            </NavLink>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex md:items-center md:space-x-4">
            <NavLink 
              to="/" 
              className={({ isActive }) => 
                `px-3 py-2 rounded-md font-medium ${
                  isActive ? 'text-blue-600 bg-blue-50' : 'text-gray-700 hover:text-blue-600 hover:bg-gray-50'
                } transition-colors duration-200`
              }
            >
              Dashboard
            </NavLink>
            <NavLink 
              to="/accounts" 
              className={({ isActive }) => 
                `px-3 py-2 rounded-md font-medium ${
                  isActive ? 'text-blue-600 bg-blue-50' : 'text-gray-700 hover:text-blue-600 hover:bg-gray-50'
                } transition-colors duration-200`
              }
            >
              Accounts
            </NavLink>
            <NavLink 
              to="/add-account" 
              className="ml-4 btn btn-primary"
            >
              <Plus className="h-4 w-4" />
              Add Account
            </NavLink>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={toggleMenu}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-blue-600 hover:bg-gray-50 focus:outline-none"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isMenuOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.2 }}
          className="md:hidden bg-white border-b border-gray-200"
        >
          <div className="px-2 pt-2 pb-3 space-y-1">
            <NavLink
              to="/"
              className={({ isActive }) =>
                `block px-3 py-2 rounded-md font-medium ${
                  isActive ? 'text-blue-600 bg-blue-50' : 'text-gray-700 hover:text-blue-600 hover:bg-gray-50'
                } transition-colors duration-200`
              }
              onClick={() => setIsMenuOpen(false)}
            >
              <div className="flex items-center gap-2">
                <Clock className="h-5 w-5" />
                Dashboard
              </div>
            </NavLink>
            <NavLink
              to="/accounts"
              className={({ isActive }) =>
                `block px-3 py-2 rounded-md font-medium ${
                  isActive ? 'text-blue-600 bg-blue-50' : 'text-gray-700 hover:text-blue-600 hover:bg-gray-50'
                } transition-colors duration-200`
              }
              onClick={() => setIsMenuOpen(false)}
            >
              <div className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                Accounts
              </div>
            </NavLink>
            <NavLink
              to="/add-account"
              className="block btn btn-primary w-full"
              onClick={() => setIsMenuOpen(false)}
            >
              <Plus className="h-4 w-4" />
              Add Account
            </NavLink>
          </div>
        </motion.div>
      )}
    </nav>
  );
};

export default Navbar;