import React, { createContext, useState, useContext } from 'react';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [notifications, setNotifications] = useState([
    { id: 1, message: 'New job posted: Software Engineer at TechCorp', time: '2 hours ago', read: false },
    { id: 2, message: 'Application shortlisted for Data Analyst position', time: '5 hours ago', read: false },
    { id: 3, message: 'Interview scheduled for tomorrow at 10 AM', time: '1 day ago', read: true }
  ]);

  const login = (email, password, role) => {
    // Mock authentication
    const userData = {
      email,
      role,
      name: role === 'student' ? 'John Doe' : 
            role === 'employer' ? 'TechCorp HR' : 
            role === 'officer' ? 'Dr. Smith' : 'Admin User',
      id: Math.random().toString(36).substr(2, 9)
    };
    setUser(userData);
    return userData;
  };

  const logout = () => {
    setUser(null);
  };

  const markNotificationRead = (id) => {
    setNotifications(notifications.map(n => 
      n.id === id ? { ...n, read: true } : n
    ));
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, notifications, markNotificationRead }}>
      {children}
    </AuthContext.Provider>
  );
};
