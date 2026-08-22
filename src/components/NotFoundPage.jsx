import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Library, MapPin, HelpCircle } from 'lucide-react';
import '../styles/NotFoundPage.css';

const NotFoundPage = () => {
  const navigate = useNavigate();

  return (
    <div className="not-found-page">
      <div className="not-found-illustration">
        <div className="empty-shelf-icon">
          <Library size={120} strokeWidth={1} />
          <MapPin className="map-pin-icon" size={32} color="#e74c3c" />
          <HelpCircle className="help-icon" size={40} color="#5a6c7d" />
        </div>
      </div>
      
      <h1>404 - Page Not Found</h1>
      <p>The shelf you are looking for seems to have been misplaced.</p>
      <p>It might be in another aisle.</p>
      
      <button className="btn-primary mt-6" onClick={() => navigate('/')}>
        Return to Dashboard
      </button>
    </div>
  );
};

export default NotFoundPage;
