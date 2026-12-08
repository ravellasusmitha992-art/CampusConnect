import React, { useCallback, useEffect, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import api from '../api/axios.js';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [unread, setUnread] = useState(0);

  const refresh = useCallback(async () => {
    if (!user) {
      setUnread(0);
      return;
    }
    try {
      const r = await api.get('/notifications/unread-count');
      setUnread(r.data.count || 0);
    } catch (e) {
      /* Keep navigation available if notifications are offline. */
    }
  }, [user]);

  useEffect(() => {
    refresh();
    if (!user) return undefined;
    const timer = window.setInterval(refresh, 30000);
    return () => window.clearInterval(timer);
  }, [refresh, user]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="navbar">
      <Link to="/" className="brand" style={{ textDecoration: 'none' }}>
        CampusConnect
      </Link>
      <div>
        {user ? (
          <>
            {user.role !== 'ADMIN' && (
              <>
                <NavLink to="/events" className={({ isActive }) => isActive ? 'active' : ''}>Events</NavLink>
                <NavLink to="/announcements" className={({ isActive }) => isActive ? 'active' : ''}>Announcements</NavLink>
              </>
            )}
            <NavLink to="/notifications" className={({ isActive }) => isActive ? 'active' : ''}>
              Notifications {unread > 0 && <span className="notification-count">{unread > 99 ? '99+' : unread}</span>}
            </NavLink>
            <NavLink to="/forum" className={({ isActive }) => isActive ? 'active' : ''}>Forum</NavLink>
            {user.role === 'ADMIN' && (
              <NavLink to="/admin" className={({ isActive }) => isActive ? 'active' : ''}>Admin</NavLink>
            )}
            <button onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <>
            <NavLink to="/login" className={({ isActive }) => isActive ? 'active' : ''}>Login</NavLink>
            <NavLink to="/register" className={({ isActive }) => isActive ? 'active' : ''}>Register</NavLink>
          </>
        )}
      </div>
    </div>
  );
}