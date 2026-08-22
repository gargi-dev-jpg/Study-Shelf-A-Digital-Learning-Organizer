import React, { useMemo } from 'react';
import { LayoutGrid, List, LayoutTemplate } from 'lucide-react';
import SubjectSection from './SubjectSection.jsx';
import '../styles/Home.css';

const Home = ({ state, dispatch, viewMode, setViewMode, searchQuery, getSubjectProgress }) => {
  
  // Filter logic based on search query
  const filteredSubjects = useMemo(() => {
    if (!searchQuery.trim()) {
      return state.subjects;
    }
    const query = searchQuery.toLowerCase();
    
    return state.subjects.filter(subject => {
      // Check if subject title matches
      if (subject.title.toLowerCase().includes(query)) return true;
      
      // Check if any resource in this subject matches
      const subjectResources = state.resources.filter(r => r.subjectId === subject.id);
      return subjectResources.some(r => 
        r.title.toLowerCase().includes(query) || 
        r.tags.some(tag => tag.toLowerCase().includes(query))
      );
    });
  }, [state.subjects, state.resources, searchQuery]);

  return (
    <div className="home-dashboard">
      <div className="dashboard-header flex items-center justify-between">
        <h1>Dashboard</h1>
        
        <div className="view-toggle-group flex items-center">
          <button 
            className={`view-btn flex items-center gap-2 ${viewMode === 'shelf' ? 'active' : ''}`}
            onClick={() => setViewMode('shelf')}
          >
            <LayoutTemplate size={16} />
            <span className="hide-mobile">Shelf</span>
          </button>
          <button 
            className={`view-btn flex items-center gap-2 ${viewMode === 'grid' ? 'active' : ''}`}
            onClick={() => setViewMode('grid')}
          >
            <LayoutGrid size={16} />
            <span className="hide-mobile">Grid</span>
          </button>
          <button 
            className={`view-btn flex items-center gap-2 ${viewMode === 'list' ? 'active' : ''}`}
            onClick={() => setViewMode('list')}
          >
            <List size={16} />
            <span className="hide-mobile">List</span>
          </button>
        </div>
      </div>

      <div className={`dashboard-content ${viewMode === 'shelf' ? 'shelf-layout' : ''}`}>
        {filteredSubjects.length === 0 ? (
          <div className="empty-state">
            <p>No subjects or resources found matching your search.</p>
          </div>
        ) : (
          filteredSubjects.map(subject => {
            // Filter resources for this subject based on search
            let subjectResources = state.resources.filter(r => r.subjectId === subject.id);
            if (searchQuery.trim()) {
              const query = searchQuery.toLowerCase();
              if (!subject.title.toLowerCase().includes(query)) {
                subjectResources = subjectResources.filter(r => 
                  r.title.toLowerCase().includes(query) || 
                  r.tags.some(tag => tag.toLowerCase().includes(query))
                );
              }
            }

            return (
              <SubjectSection 
                key={subject.id}
                subject={subject}
                resources={subjectResources}
                progress={getSubjectProgress(subject.id)}
                viewMode={viewMode}
                dispatch={dispatch}
              />
            );
          })
        )}
      </div>
    </div>
  );
};

export default Home;
