import React, { useMemo, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Edit2, Trash2, Plus } from 'lucide-react';
import ResourceCard from './ResourceCard.jsx';
import AddResourceModal from './AddResourceModal.jsx';
import '../styles/SubjectDetailPage.css';

const SubjectDetailPage = ({ state, dispatch, searchQuery, getSubjectProgress }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [isAddResourceOpen, setIsAddResourceOpen] = useState(false);
  
  const subject = state.subjects.find(s => s.id === id);
  const subjectResources = subject ? state.resources.filter(r => r.subjectId === subject.id) : [];
  
  const filteredResources = useMemo(() => {
    if (!searchQuery.trim()) return subjectResources;
    const query = searchQuery.toLowerCase();
    return subjectResources.filter(r => 
      r.title.toLowerCase().includes(query) || 
      r.tags.some(tag => tag.toLowerCase().includes(query))
    );
  }, [subjectResources, searchQuery]);

  if (!subject) {
    return (
      <div className="not-found-container text-center">
        <h2>Subject Not Found</h2>
        <p>The subject you are looking for does not exist.</p>
        <button className="btn-primary mt-4" onClick={() => navigate('/')}>Return to Dashboard</button>
      </div>
    );
  }

  const progress = getSubjectProgress(subject.id);

  const handleDeleteSubject = () => {
    if (window.confirm('Are you sure you want to delete this subject and all its resources? This cannot be undone.')) {
      dispatch({ type: 'DELETE_SUBJECT', payload: { id: subject.id } });
      navigate('/');
    }
  };

  return (
    <div className="subject-detail-page">
      <div className="detail-header flex items-center justify-between">
        <div className={`subject-title-large flex items-center gap-3 subject-text-${subject.color}`}>
          <LayoutDashboard size={32} />
          <h1>{subject.title}</h1>
        </div>
        
        <div className="header-actions flex items-center gap-2">
          <button className="btn-secondary flex items-center gap-2">
            <Edit2 size={16} />
            <span className="hide-mobile">Edit Subject</span>
          </button>
          <button className="btn-danger flex items-center gap-2" onClick={handleDeleteSubject}>
            <Trash2 size={16} />
            <span className="hide-mobile">Delete Subject</span>
          </button>
        </div>
      </div>

      <div className="detail-content-layout">
        <div className="detail-sidebar">
          <div className="progress-card">
            <h3>{progress.percentage}% complete</h3>
            <div className="progress-bar-container-large">
              <div 
                className={`progress-bar-large subject-color-${subject.color}`} 
                style={{ width: `${progress.percentage}%` }}
              ></div>
            </div>
            <p className="progress-stats">{progress.read} / {progress.total} resources read</p>
          </div>
          
          <button 
            className="btn-primary btn-full flex items-center justify-center gap-2"
            onClick={() => setIsAddResourceOpen(true)}
          >
            <Plus size={18} />
            Add New Resource
          </button>
        </div>
        
        <div className="detail-main">
          {filteredResources.length === 0 ? (
            <div className="empty-state">
              <p>No resources found.</p>
            </div>
          ) : (
            <div className="grid-container">
              {filteredResources.map(resource => (
                <ResourceCard 
                  key={resource.id}
                  resource={resource}
                  subjectColor={subject.color}
                  variant="grid"
                  dispatch={dispatch}
                />
              ))}
            </div>
          )}
        </div>
      </div>
      
      <AddResourceModal 
        isOpen={isAddResourceOpen} 
        onClose={() => setIsAddResourceOpen(false)} 
        dispatch={dispatch} 
        subjectId={subject.id} 
      />
    </div>
  );
};

export default SubjectDetailPage;
