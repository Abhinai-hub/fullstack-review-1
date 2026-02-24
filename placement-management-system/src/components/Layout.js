import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { Sun, Moon, Bell, LogOut } from 'lucide-react';

const Layout = ({ children, navigation, title }) => {
  const [showNotifications, setShowNotifications] = useState(false);
  const { user, logout, notifications, markNotificationRead } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="dashboard-layout">
      <aside className="sidebar">
        <div className="sidebar-header">
          <div className="sidebar-logo">P</div>
          <div className="sidebar-title">Placement Portal</div>
        </div>
        <ul className="nav-menu">
          {navigation.map((item, index) => (
            <li key={index} className="nav-item">
              <a
                href={item.path}
                className={`nav-link ${location.pathname === item.path ? 'active' : ''}`}
                onClick={(e) => {
                  e.preventDefault();
                  navigate(item.path);
                }}
              >
                {item.icon}
                <span>{item.label}</span>
              </a>
            </li>
          ))}
          <li className="nav-item" style={{ marginTop: '20px' }}>
            <a href="#" className="nav-link" onClick={(e) => { e.preventDefault(); handleLogout(); }}>
              <LogOut size={20} />
              <span>Logout</span>
            </a>
          </li>
        </ul>
      </aside>

      <main className="main-content">
        <header className="top-header">
          <h1 className="header-title">{title}</h1>
          <div className="header-actions">
            <button className="theme-toggle" onClick={toggleTheme}>
              {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
            </button>
            <button className="notification-btn" onClick={() => setShowNotifications(!showNotifications)}>
              <Bell size={20} />
              {unreadCount > 0 && <span className="notification-badge">{unreadCount}</span>}
            </button>
            <div className="user-profile">
              <div className="user-avatar">{user?.name?.charAt(0)}</div>
              <div className="user-info">
                <div className="user-name">{user?.name}</div>
                <div className="user-role">{user?.role}</div>
              </div>
            </div>
          </div>
        </header>

        {showNotifications && (
          <div className="notification-dropdown">
            <div className="notification-header">Notifications</div>
            {notifications.map(notif => (
              <div
                key={notif.id}
                className={`notification-item ${!notif.read ? 'unread' : ''}`}
                onClick={() => markNotificationRead(notif.id)}
              >
                <div className="notification-message">{notif.message}</div>
                <div className="notification-time">{notif.time}</div>
              </div>
            ))}
          </div>
        )}

        <div className="content-area">
          {children}
        </div>
      </main>
    </div>
  );
};

export default Layout;
