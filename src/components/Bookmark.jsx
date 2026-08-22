import React, { useMemo } from 'react';
import ResourceCard from './ResourceCard.jsx';
import '../styles/Bookmark.css';

const Bookmark = ({ state, dispatch, searchQuery }) => {
  const bookmarkedResources = useMemo(() => {
    let resources = state.resources.filter(r => r.isBookmarked);
    
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      resources = resources.filter(r => 
        r.title.toLowerCase().includes(query) || 
        r.tags.some(tag => tag.toLowerCase().includes(query))
      );
    }
    
    return resources;
  }, [state.resources, searchQuery]);

  const getSubjectInfo = (subjectId) => {
    const subject = state.subjects.find(s => s.id === subjectId);
    return subject ? { title: subject.title, color: subject.color } : { title: 'Unknown', color: 'blue' };
  };

  return (
    <div className="bookmark-page">
      <div className="bookmark-header">
        <h1>Bookmarked Resources</h1>
      </div>

      <div className="bookmark-content">
        {bookmarkedResources.length === 0 ? (
          <div className="empty-state">
            <p>You have no bookmarked resources.</p>
          </div>
        ) : (
          <div className="grid-container">
            {bookmarkedResources.map(resource => {
              const subjectInfo = getSubjectInfo(resource.subjectId);
              return (
                <ResourceCard 
                  key={resource.id}
                  resource={resource}
                  subjectColor={subjectInfo.color}
                  subjectTitle={subjectInfo.title}
                  variant="grid"
                  dispatch={dispatch}
                />
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default Bookmark;
