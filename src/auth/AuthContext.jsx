import React, { createContext, useContext, useState } from 'react';
import { jwtDecode } from 'jwt-decode';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(localStorage.getItem('token'));

  const login = (jwt) => {
    localStorage.setItem('token', jwt);
    setToken(jwt);
  };

  const logout = () => {
    localStorage.removeItem('token');
    setToken(null);
  };

  // Safely decode token only if it looks like a valid JWT
 let user = null;
let role = null;

if (
  token &&
  typeof token === 'string' &&
  token !== 'null' &&
  token.trim() !== '' &&
  token.split('.').length === 3
) {
  try {
    user = jwtDecode(token);

    // Handle both common cases:
    // Case 1: Role claim is directly as `role`
    // Case 2: Role is in standard claim URI used by Microsoft Identity / ASP.NET Core
    role = user.role || user["http://schemas.microsoft.com/ws/2008/06/identity/claims/role"];

    // You can attach it directly for easier access
    user.role = role;
  } catch (e) {
    user = null;
  }
}

  return (
    <AuthContext.Provider value={{ token, login, logout, user }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);