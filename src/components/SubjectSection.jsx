import React from 'react';
import { LayoutDashboard } from 'lucide-react';
import { Link } from 'react-router-dom';
import ResourceCard from './ResourceCard.jsx';
import '../styles/SubjectSection.css';

const SubjectSection = ({ subject, resources, progress, viewMode, dispatch }) => {
  return (
    <div className={`subject-section ${viewMode}`}>
      <div className={`subject-header subject-color-${subject.color}`}>
        <div className="flex items-center justify-between">
          <Link to={`/subject/${subject.id}`} className="subject-title flex items-center gap-2">
            <LayoutDashboard size={24} />
            <h2>{subject.title}</h2>
          </Link>
          <span className="progress-text">{progress.percentage}% complete</span>
        </div>
        <div className="progress-bar-container">
          <div className="progress-bar" style={{ width: `${progress.percentage}%` }}></div>
        </div>
      </div>

      <div className={`subject-content ${viewMode}-container`}>
        {resources.length === 0 ? (
          <p className="empty-msg">No resources in this subject yet.</p>
        ) : (
          resources.map(resource => (
            <ResourceCard 
              key={resource.id} 
              resource={resource} 
              subjectColor={subject.color}
              variant={viewMode === 'shelf' ? 'shelf-item' : viewMode}
              dispatch={dispatch}
            />
          ))
        )}
      </div>
      
      {viewMode === 'shelf' && <div className="shelf-base"></div>}
    </div>
  );
};

export default SubjectSection;
