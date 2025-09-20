
import React from 'react';
import type { Session } from '@supabase/supabase-js';
import { supabase } from '../services/supabaseClient';

interface LoggedInProps {
  session: Session;
}

const LoggedIn: React.FC<LoggedInProps> = ({ session }) => {
  const handleLogout = async () => {
    await supabase.auth.signOut();
  };

  return (
    <div className="w-full max-w-md p-8 space-y-6 bg-white rounded-xl shadow-lg dark:bg-gray-800 text-center">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
        You are Logged In!
      </h1>
      <p className="text-gray-700 dark:text-gray-300">
        Welcome, <span className="font-medium">{session.user.email}</span>
      </p>
      <button
        onClick={handleLogout}
        className="w-full py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
      >
        Sign Out
      </button>
    </div>
  );
};

export default LoggedIn;
