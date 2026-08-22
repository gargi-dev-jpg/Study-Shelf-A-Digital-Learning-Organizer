import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Library, UserPlus } from 'lucide-react';
import '../styles/Login.css'; // Reusing Login styles for consistency

const Signup = ({ login }) => {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!username.trim() || !email.trim() || !password.trim() || !confirmPassword.trim()) {
      setError('Please fill in all fields.');
      return;
    }
    
    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    
    // Simulated signup. 
    login(username);
    navigate('/');
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-header text-center flex flex-col items-center">
          <Library size={48} color="var(--primary-color)" className="mb-4" />
          <h1>Join Study Shelf</h1>
          <p className="text-muted">Create an account to start organizing.</p>
        </div>
        
        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group">
            <label htmlFor="username">Username</label>
            <input 
              type="text" 
              id="username" 
              placeholder="Choose a username" 
              value={username}
              onChange={(e) => {
                setUsername(e.target.value);
                setError('');
              }}
              autoFocus
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input 
              type="email" 
              id="email" 
              placeholder="Enter your email" 
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setError('');
              }}
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input 
              type="password" 
              id="password" 
              placeholder="Create a password" 
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setError('');
              }}
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="confirmPassword">Confirm Password</label>
            <input 
              type="password" 
              id="confirmPassword" 
              placeholder="Confirm your password" 
              value={confirmPassword}
              onChange={(e) => {
                setConfirmPassword(e.target.value);
                setError('');
              }}
            />
          </div>
          
          {error && <p className="error-text">{error}</p>}
          
          <button type="submit" className="btn-primary btn-full flex items-center justify-center gap-2 mt-4">
            <UserPlus size={18} />
            Create Account
          </button>
        </form>
        
        <div className="login-footer text-center mt-4">
          <p className="text-muted" style={{fontSize: '0.9rem'}}>
            Already have an account? <Link to="/login" className="text-primary">Log in</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Signup;
