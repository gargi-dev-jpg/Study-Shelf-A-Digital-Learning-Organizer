import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Bookmark, Settings, Plus, X } from 'lucide-react';
import '../styles/SideNav.css';

const SubjectIcon = ({ color }) => {
  return (
    <div className={`subject-icon subject-color-${color}`}>
      <LayoutDashboard size={14} color="white" />
    </div>
  );
};

const SideNav = ({ subjects, isOpen, closeMobileNav, openAddSubject }) => {
  return (
    <>
      {/* Mobile overlay */}
      {isOpen && <div className="sidenav-overlay" onClick={closeMobileNav}></div>}
      
      <aside className={`sidenav ${isOpen ? 'open' : ''}`}>
        <div className="sidenav-header mobile-only">
          <h2>Menu</h2>
          <button className="btn-icon" onClick={closeMobileNav}>
            <X size={20} />
          </button>
        </div>

        <nav className="main-nav">
          <NavLink to="/" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`} onClick={closeMobileNav}>
            <LayoutDashboard size={20} />
            <span>Dashboard</span>
          </NavLink>
          <NavLink to="/bookmark" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`} onClick={closeMobileNav}>
            <Bookmark size={20} />
            <span>Bookmarks</span>
          </NavLink>
          <NavLink to="/settings" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`} onClick={closeMobileNav}>
            <Settings size={20} />
            <span>Settings</span>
          </NavLink>
        </nav>

        <div className="subjects-nav">
          <div className="subjects-nav-header">
            <span>SubjectNavList</span>
          </div>
          <div className="subjects-list">
            {subjects.map(subject => (
              <NavLink 
                key={subject.id} 
                to={`/subject/${subject.id}`} 
                className={({ isActive }) => `nav-item subject-nav-item ${isActive ? 'active' : ''}`}
                onClick={closeMobileNav}
              >
                <SubjectIcon color={subject.color} />
                <span>{subject.title}</span>
              </NavLink>
            ))}
          </div>
          
          <button className="add-subject-btn flex items-center gap-2" onClick={openAddSubject}>
            <Plus size={16} />
            <span>Add Subject</span>
          </button>
        </div>
      </aside>
    </>
  );
};

export default SideNav;
