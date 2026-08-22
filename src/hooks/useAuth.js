import { useState, useEffect } from 'react';

const AUTH_KEY = 'study_shelf_auth';

export const useAuth = () => {
  const [currentUser, setCurrentUser] = useState(() => {
    return localStorage.getItem(AUTH_KEY) || null;
  });

  const login = (username) => {
    localStorage.setItem(AUTH_KEY, username);
    setCurrentUser(username);
  };

  const logout = () => {
    localStorage.removeItem(AUTH_KEY);
    setCurrentUser(null);
  };

  return { currentUser, login, logout };
};
