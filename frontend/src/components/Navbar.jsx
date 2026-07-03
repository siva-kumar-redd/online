import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { FiGrid, FiMenu, FiUser, FiLogOut, FiChevronDown, FiSearch, FiX } from 'react-icons/fi';
import { useAuth } from '../contexts/AuthContext.jsx';

function Navbar() {
  const { user, logout } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const navigate = useNavigate();

  function handleSearch(e) {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/courses?search=${encodeURIComponent(searchQuery)}`);
      setSearchQuery('');
      setIsSearchOpen(false);
    }
  }

  return (
    <nav className="navbar navbar-expand-lg navbar-dark navbar-custom fixed-top">
      <div className="container">
        <Link className="navbar-brand d-flex align-items-center gap-2 fw-bold" to="/">
          <span className="brand-icon">
            <FiGrid size={24} />
          </span>
          <span className="brand-text">SivaEdutech</span>
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#mainNavbar"
          aria-controls="mainNavbar"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <FiMenu size={24} />
        </button>

        <div className="collapse navbar-collapse" id="mainNavbar">
          <ul className="navbar-nav ms-auto align-items-center">
            <li className="nav-item mx-lg-2">
              <NavLink className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`} to="/">
                Home
              </NavLink>
            </li>
            <li className="nav-item mx-lg-2">
              <NavLink className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`} to="/courses">
                Courses
              </NavLink>
            </li>
            {user && (
  <li className="nav-item mx-lg-2">
    <NavLink
      className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
      to="/my-courses"
    >
      My Courses
    </NavLink>
  </li>
)}

            <li className="nav-item mx-lg-2">
              <button
                className="btn btn-icon nav-link"
                onClick={() => setIsSearchOpen(!isSearchOpen)}
                aria-label="Search"
              >
                <FiSearch size={20} />
              </button>
            </li>

            {!user && (
              <>
                <li className="nav-item mx-lg-2">
                  <NavLink className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`} to="/login">
                    Login
                  </NavLink>
                </li>
                <li className="nav-item mx-lg-2">
                  <NavLink className={({ isActive }) => `btn btn-primary btn-sm rounded-pill px-4${isActive ? ' active' : ''}`} to="/register">
                    Register
                  </NavLink>
                </li>
              </>
            )}

            {user && (
              <>
                <li className="nav-item ms-lg-3" style={{ position: 'relative' }}>
                  <button 
                    className="btn btn-outline-light btn-sm rounded-pill d-flex align-items-center gap-2" 
                    id="userMenu" 
                    onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                  >
                    <span className="avatar rounded-circle bg-white text-primary d-flex align-items-center justify-content-center" style={{ width: 32, height: 32 }}>
                      {user.username?.charAt(0).toUpperCase() || 'U'}
                    </span>
                    <span className="d-none d-lg-inline">{user.username || user.email}</span>
                    <FiChevronDown size={14} />
                  </button>
                  {isUserMenuOpen && (
                    <ul className="dropdown-menu dropdown-menu-end rounded-4 shadow border-0 mt-2 show" style={{ display: 'block', position: 'absolute', right: 0, top: '100%' }}>
                      <li>
                        <Link className="dropdown-item" to="/dashboard" onClick={() => setIsUserMenuOpen(false)}>
                          <FiUser className="me-2" /> Profile
                        </Link>
                      </li>
                      <li>
                        <Link className="dropdown-item" to="/my-courses" onClick={() => setIsUserMenuOpen(false)}>
                          <FiGrid className="me-2" /> My Courses
                        </Link>
                      </li>
                    </ul>
                  )}
                </li>
                <li className="nav-item ms-lg-2">
                  <button className="btn btn-danger btn-sm rounded-pill d-flex align-items-center gap-2" onClick={logout}>
                    <FiLogOut /> Logout
                  </button>
                </li>
              </>
            )}
          </ul>
        </div>
      </div>

      {isSearchOpen && (
        <div className="navbar-search-overlay">
          <div className="container">
            <form className="navbar-search-form" onSubmit={handleSearch}>
              <div className="input-group">
                <span className="input-group-text bg-transparent border-0">
                  <FiSearch size={20} />
                </span>
                <input
                  type="text"
                  className="form-control bg-transparent border-0"
                  placeholder="Search for courses..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  autoFocus
                />
                <button
                  type="button"
                  className="btn btn-icon bg-transparent border-0"
                  onClick={() => setIsSearchOpen(false)}
                >
                  <FiX size={20} />
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
