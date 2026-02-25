import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const location = useLocation();

  return (
    <nav className="navbar">
      <div className="navbar-left">
        <Link to="/" className="navbar-logo">
          Knowledge Hub
        </Link>
      </div>
      <div className="navbar-center">
        <Link
          to="/"
          className={location.pathname === '/' ? 'nav-link active' : 'nav-link'}
        >
          Home
        </Link>
        {user && (
          <>
            <Link
              to="/articles/new"
              className={
                location.pathname.startsWith('/articles/new')
                  ? 'nav-link active'
                  : 'nav-link'
              }
            >
              New Article
            </Link>
            <Link
              to="/dashboard"
              className={
                location.pathname.startsWith('/dashboard')
                  ? 'nav-link active'
                  : 'nav-link'
              }
            >
              My Articles
            </Link>
          </>
        )}
      </div>
      <div className="navbar-right">
        {user ? (
          <>
            <span className="nav-username">Hi, {user.username}</span>
            <button className="btn btn-outline" onClick={logout}>
              Logout
            </button>
          </>
        ) : (
          <>
            <Link
              to="/login"
              className={
                location.pathname === '/login' ? 'nav-link active' : 'nav-link'
              }
            >
              Login
            </Link>
            <Link
              to="/signup"
              className={
                location.pathname === '/signup' ? 'nav-link active' : 'nav-link'
              }
            >
              Signup
            </Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;

