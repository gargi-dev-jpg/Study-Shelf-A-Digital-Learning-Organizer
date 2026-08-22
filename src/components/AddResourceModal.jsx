import React, { useState } from 'react';
import Modal from './Modal.jsx';

const AddResourceModal = ({ isOpen, onClose, dispatch, subjectId }) => {
  const [title, setTitle] = useState('');
  const [type, setType] = useState('note');
  const [tagsInput, setTagsInput] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    const tags = tagsInput.split(',')
      .map(t => t.trim().toLowerCase())
      .filter(t => t !== '');

    dispatch({
      type: 'ADD_RESOURCE',
      payload: {
        id: `r_${Date.now()}`,
        subjectId,
        title: title.trim(),
        type,
        tags,
        isBookmarked: false,
        isRead: false,
        createdAt: Date.now(),
        checklist: [] // Checklist items could be added via an edit modal in the future, for now it's empty
      }
    });

    setTitle('');
    setType('note');
    setTagsInput('');
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Add New Resource">
      <form className="modal-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="resource-title">Resource Title</label>
          <input 
            type="text" 
            id="resource-title" 
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Chapter 1 Summary"
            autoFocus
            required
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="resource-type">Resource Type</label>
          <select id="resource-type" value={type} onChange={(e) => setType(e.target.value)}>
            <option value="note">Note</option>
            <option value="link">Link</option>
            <option value="file">File</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="resource-tags">Tags (comma separated)</label>
          <input 
            type="text" 
            id="resource-tags" 
            value={tagsInput}
            onChange={(e) => setTagsInput(e.target.value)}
            placeholder="e.g. math, exam, review"
          />
        </div>

        <button type="submit" className="btn-primary mt-4">Add Resource</button>
      </form>
    </Modal>
  );
};

export default AddResourceModal;
