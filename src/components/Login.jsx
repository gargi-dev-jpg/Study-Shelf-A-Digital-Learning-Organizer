import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Library, LogIn } from 'lucide-react';
import '../styles/Login.css';

const Login = ({ login }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!username.trim() || !password.trim()) {
      setError('Please enter both a username and a password to continue.');
      return;
    }
    
    // Note: Simulated login. We are not authenticating the password yet.
    login(username);
    navigate('/');
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-header text-center flex flex-col items-center">
          <Library size={48} color="var(--primary-color)" className="mb-4" />
          <h1>Welcome to Study Shelf</h1>
          <p className="text-muted">Your digital learning organizer.</p>
        </div>
        
        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group">
            <label htmlFor="username">Username</label>
            <input 
              type="text" 
              id="username" 
              placeholder="Enter your username" 
              value={username}
              onChange={(e) => {
                setUsername(e.target.value);
                setError('');
              }}
              autoFocus
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input 
              type="password" 
              id="password" 
              placeholder="Enter your password" 
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setError('');
              }}
            />
          </div>
          
          {error && <p className="error-text">{error}</p>}
          
          
          <button type="submit" className="btn-primary btn-full flex items-center justify-center gap-2 mt-4">
            <LogIn size={18} />
            Enter Library
          </button>
        </form>
        
        <div className="login-footer text-center mt-4">
          <p className="text-muted" style={{fontSize: '0.9rem'}}>
            Don't have an account? <Link to="/signup" className="text-primary">Sign up</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
