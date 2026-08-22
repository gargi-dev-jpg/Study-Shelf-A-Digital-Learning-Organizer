import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Header from './components/Header.jsx';
import SideNav from './components/SideNav.jsx';
import Home from './components/Home.jsx';
import Bookmark from './components/Bookmark.jsx';
import NotFoundPage from './components/NotFoundPage.jsx';
import Settings from './components/SettingsView.jsx';
import SubjectDetailPage from './components/SubjectDetailPage.jsx';
import Login from './components/Login.jsx';
import Signup from './components/Signup.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import AddSubjectModal from './components/AddSubjectModal.jsx';
import { useStudyLibrary } from './hooks/useStudyLibrary.js';
import { useTheme } from './hooks/useTheme.js';
import { useViewPreference } from './hooks/useViewPreference.js';
import { useAuth } from './hooks/useAuth.js';

const App = () => {
  const { state, dispatch, getSubjectProgress } = useStudyLibrary();
  const [theme, setTheme] = useTheme();
  const [viewMode, setViewMode] = useViewPreference();
  const { currentUser, login, logout } = useAuth();
  
  const [searchQuery, setSearchQuery] = useState('');
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);
  const [isAddSubjectOpen, setIsAddSubjectOpen] = useState(false);

  return (
    <Router>
      <div className="app-container">
        {currentUser && (
          <Header 
            theme={theme} 
            setTheme={setTheme} 
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            toggleMobileNav={() => setIsMobileNavOpen(!isMobileNavOpen)}
            logout={logout}
          />
        )}
        
        <div className="main-content-wrapper">
          {currentUser && (
            <SideNav 
              subjects={state.subjects} 
              isOpen={isMobileNavOpen}
              closeMobileNav={() => setIsMobileNavOpen(false)}
              openAddSubject={() => setIsAddSubjectOpen(true)}
            />
          )}
          
          <main className={currentUser ? "main-scroll-area" : "main-scroll-area-full"}>
            <Routes>
              <Route path="/login" element={
                currentUser ? <Navigate to="/" replace /> : <Login login={login} />
              } />
              
              <Route path="/signup" element={
                currentUser ? <Navigate to="/" replace /> : <Signup login={login} />
              } />
              
              <Route path="/" element={
                <ProtectedRoute currentUser={currentUser}>
                  <Home 
                    state={state} 
                    dispatch={dispatch} 
                    viewMode={viewMode}
                    setViewMode={setViewMode}
                    searchQuery={searchQuery}
                    getSubjectProgress={getSubjectProgress}
                  />
                </ProtectedRoute>
              } />
              
              <Route path="/bookmark" element={
                <ProtectedRoute currentUser={currentUser}>
                  <Bookmark 
                    state={state} 
                    dispatch={dispatch}
                    searchQuery={searchQuery}
                  />
                </ProtectedRoute>
              } />
              
              <Route path="/settings" element={
                <ProtectedRoute currentUser={currentUser}>
                  <Settings 
                    state={state}
                    dispatch={dispatch}
                    theme={theme}
                    setTheme={setTheme}
                  />
                </ProtectedRoute>
              } />
              
              <Route path="/subject/:id" element={
                <ProtectedRoute currentUser={currentUser}>
                  <SubjectDetailPage 
                    state={state} 
                    dispatch={dispatch}
                    searchQuery={searchQuery}
                    getSubjectProgress={getSubjectProgress}
                  />
                </ProtectedRoute>
              } />
              
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </main>
        </div>

        {currentUser && (
          <AddSubjectModal 
            isOpen={isAddSubjectOpen} 
            onClose={() => setIsAddSubjectOpen(false)} 
            dispatch={dispatch} 
          />
        )}
      </div>
    </Router>
  );
};

export default App;
