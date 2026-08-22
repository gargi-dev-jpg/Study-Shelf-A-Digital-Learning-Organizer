import React from 'react';
import { FileText, Link as LinkIcon, File, Star, CheckSquare, Square, ChevronDown, ChevronUp } from 'lucide-react';
import '../styles/ResourceCard.css';

const ResourceCard = ({ 
  resource, 
  subjectColor, 
  subjectTitle,
  variant = 'grid', 
  dispatch 
}) => {
  const [showChecklist, setShowChecklist] = React.useState(false);

  const getIcon = () => {
    switch (resource.type) {
      case 'note': return <FileText size={16} />;
      case 'link': return <LinkIcon size={16} />;
      case 'file': return <File size={16} />;
      default: return <FileText size={16} />;
    }
  };

  const handleToggleBookmark = (e) => {
    e.stopPropagation();
    dispatch({ type: 'TOGGLE_BOOKMARK', payload: { id: resource.id } });
  };

  const handleToggleRead = (e) => {
    e.stopPropagation();
    dispatch({ type: 'TOGGLE_READ_STATUS', payload: { id: resource.id } });
  };

  const handleToggleChecklist = (e, itemId) => {
    e.stopPropagation();
    dispatch({ type: 'TOGGLE_CHECKLIST_ITEM', payload: { resourceId: resource.id, itemId } });
  };

  const formattedDate = new Date(resource.createdAt).toLocaleDateString('en-US', {
    month: 'short', day: 'numeric', year: 'numeric'
  });

  // Shelf view variant
  if (variant === 'shelf-item') {
    return (
      <div className={`resource-card shelf-item ${resource.isRead ? 'read' : ''}`}>
        <div className="shelf-item-top flex items-center justify-between">
          <div className={`resource-type-icon subject-text-${subjectColor}`}>
            {getIcon()}
          </div>
          {resource.isBookmarked && <Star size={12} fill="var(--subject-orange)" color="var(--subject-orange)" />}
        </div>
        <h4 className="shelf-item-title">{resource.title}</h4>
        <div className="shelf-item-footer">
          {resource.type === 'note' && <FileText size={14} className="text-muted" />}
          {resource.type === 'link' && <LinkIcon size={14} className="text-muted" />}
          {resource.type === 'file' && <File size={14} className="text-muted" />}
        </div>
      </div>
    );
  }

  // Grid / List view variant
  return (
    <div className={`resource-card ${variant} ${resource.isRead ? 'read' : ''}`}>
      <div className="card-header flex items-center justify-between">
        <div className="card-type-subject flex items-center gap-2">
          {subjectTitle && (
            <div className={`subject-badge subject-color-${subjectColor}`}>
              {getIcon()}
              <span>{subjectTitle}</span>
            </div>
          )}
          {!subjectTitle && (
            <div className={`resource-type-icon subject-text-${subjectColor}`}>
              {getIcon()} 
              <span style={{fontSize: '0.8rem', textTransform: 'capitalize'}}>{resource.type}</span>
            </div>
          )}
        </div>
        <button className="bookmark-btn btn-icon" onClick={handleToggleBookmark}>
          <Star size={18} fill={resource.isBookmarked ? "var(--subject-orange)" : "none"} color={resource.isBookmarked ? "var(--subject-orange)" : "var(--text-color-secondary)"} />
        </button>
      </div>

      <h3 className="card-title">{resource.title}</h3>
      <div className="card-date">{formattedDate}</div>
      
      <div className="card-tags flex items-center gap-2">
        {resource.tags.map(tag => (
          <span key={tag} className="tag">#{tag}</span>
        ))}
      </div>

      <div className="card-actions flex items-center gap-2" onClick={handleToggleRead}>
        {resource.isRead ? <CheckSquare size={18} className="read-icon" /> : <Square size={18} className="unread-icon" />}
        <span>Mark as Read</span>
      </div>

      {resource.checklist && resource.checklist.length > 0 && (
        <div className="card-checklist">
          <div className="checklist-header flex items-center justify-between" onClick={() => setShowChecklist(!showChecklist)}>
            <span>Checklist ({resource.checklist.filter(c => c.isCompleted).length}/{resource.checklist.length})</span>
            {showChecklist ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </div>
          {showChecklist && (
            <div className="checklist-items">
              {resource.checklist.map(item => (
                <div key={item.id} className="checklist-item flex items-center gap-2" onClick={(e) => handleToggleChecklist(e, item.id)}>
                  {item.isCompleted ? <CheckSquare size={14} className="read-icon" /> : <Square size={14} className="unread-icon" />}
                  <span className={item.isCompleted ? 'completed-text' : ''}>{item.text}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default ResourceCard;
