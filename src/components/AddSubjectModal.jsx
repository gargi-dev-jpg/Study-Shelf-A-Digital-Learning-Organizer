import React, { useState } from 'react';
import Modal from './Modal.jsx';

const COLORS = ['blue', 'red', 'green', 'purple', 'orange'];

const AddSubjectModal = ({ isOpen, onClose, dispatch }) => {
  const [title, setTitle] = useState('');
  const [color, setColor] = useState('blue');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    dispatch({
      type: 'ADD_SUBJECT',
      payload: {
        id: `s_${Date.now()}`,
        title: title.trim(),
        color,
        createdAt: Date.now()
      }
    });

    setTitle('');
    setColor('blue');
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Add New Subject">
      <form className="modal-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="subject-title">Subject Title</label>
          <input 
            type="text" 
            id="subject-title" 
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Physics"
            autoFocus
            required
          />
        </div>
        
        <div className="form-group">
          <label>Subject Color</label>
          <div className="color-options">
            {COLORS.map(c => (
              <div 
                key={c}
                className={`color-swatch subject-color-${c} ${color === c ? 'selected' : ''}`}
                onClick={() => setColor(c)}
                title={c}
              />
            ))}
          </div>
        </div>

        <button type="submit" className="btn-primary mt-4">Create Subject</button>
      </form>
    </Modal>
  );
};

export default AddSubjectModal;
