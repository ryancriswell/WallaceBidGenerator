import { getCurrentUser } from 'aws-amplify/auth';
import { useContext, useEffect } from 'react';
import { createContext, useState } from 'react';

const AuthContext = createContext();

export function useAuth() {
  return useContext(AuthContext);
}

const checkAuthStatus = async () => {
  try {
    const { userId } = await getCurrentUser(); // Check if there's a logged-in user
    return !!userId;
  } catch (error) {
    console.error('Error checking authentication status:', error);
    return false;
  }
};

export function AuthProvider({ children }) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const fetchAuthStatus = async () => {
      try {
        const result = await checkAuthStatus();
        setIsLoggedIn(result);
      } catch (error) {
        setIsLoggedIn(false);
        console.error('Error checking authentication status:', error);
      }
    };

    fetchAuthStatus();
  }, []);

  const context = {
    isLoggedIn,
    setIsLoggedIn,
  };

  return (
    <AuthContext.Provider value={context}>{children}</AuthContext.Provider>
  );
}
