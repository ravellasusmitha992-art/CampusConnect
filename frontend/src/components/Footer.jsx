
import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="app-footer" style={{
      background: '#0D1526',
      color: 'white',
      padding: '28px 20px',
      textAlign: 'center',
      marginTop: '40px'
    }}>
      <h3 style={{ color: '#E8A33D', marginBottom: '10px' }}>
        CampusConnect
      </h3>

      <p style={{
        color: 'rgba(255,255,255,0.7)',
        fontSize: '14px',
        marginBottom: '16px'
      }}>
        Connecting students and building campus communities.
      </p>

      <div style={{
        display: 'flex',
        justifyContent: 'center',
        gap: '22px',
        flexWrap: 'wrap',
        marginBottom: '18px'
      }}>
        <Link to="/" style={{ color: 'white', textDecoration: 'none' }}>
          Home
        </Link>
        <Link to="/login" style={{ color: 'white', textDecoration: 'none' }}>
          Login
        </Link>
        <Link to="/register" style={{ color: 'white', textDecoration: 'none' }}>
          Register
        </Link>
      </div>

      <p style={{
        color: 'rgba(255,255,255,0.5)',
        fontSize: '12px'
      }}>
        Â© {new Date().getFullYear()} CampusConnect. All rights reserved.
      </p>
    </footer>
  );
}

