import React from 'react';
import { Search, Moon, Sun, Menu, Library } from 'lucide-react';
import { Link } from 'react-router-dom';
import '../styles/Header.css';

const Header = ({ theme, setTheme, searchQuery, setSearchQuery, toggleMobileNav, logout }) => {
  return (
    <header className="header flex items-center justify-between">
      <div className="header-left flex items-center gap-4">
        <button className="mobile-menu-btn btn-icon" onClick={toggleMobileNav}>
          <Menu size={24} />
        </button>
        <Link to="/" className="logo-link flex items-center gap-2">
          <Library className="logo-icon" size={28} />
          <h1>Study Shelf</h1>
        </Link>
      </div>

      <div className="search-container flex items-center">
        <Search className="search-icon" size={18} />
        <input 
          type="text" 
          placeholder="Search notes and links..." 
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      <div className="header-right flex items-center gap-4">
        <div className="theme-toggle flex items-center">
          <button 
            className={`btn-icon ${theme === 'light' ? 'active' : ''}`}
            onClick={() => setTheme('light')}
            title="Light Mode"
          >
            <Sun size={20} />
          </button>
          <button 
            className={`btn-icon ${theme === 'dark' ? 'active' : ''}`}
            onClick={() => setTheme('dark')}
            title="Dark Mode"
          >
            <Moon size={20} />
          </button>
        </div>
        <button className="btn-secondary logout-btn flex items-center gap-2" onClick={logout} title="Logout">
          <span className="hide-mobile" style={{fontSize: '0.85rem'}}>Logout</span>
        </button>
      </div>
    </header>
  );
};

export default Header;
