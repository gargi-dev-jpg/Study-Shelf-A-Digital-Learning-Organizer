import { useState } from 'react'

// Five pastel card colours matching the Study Shelf Creative Bento palette
const COLOR_OPTIONS = [
  { name: 'Lavender', value: '#C4B5FD' },
  { name: 'Butter Yellow', value: '#FDE68A' },
  { name: 'Mint Green', value: '#A7F3D0' },
  { name: 'Peach Pink', value: '#FBC4AB' },
  { name: 'Sky Blue', value: '#BFDBFE' },
]

const DEFAULT_COLOR = '#C4B5FD'

function LearningShelf({ subjects, setSubjects, topics, onDeleteSubject }) {
  // Form visibility and editing state
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [editingSubjectId, setEditingSubjectId] = useState(null)

  // Controlled form inputs and validation message
  const [subjectName, setSubjectName] = useState('')
  const [subjectDescription, setSubjectDescription] = useState('')
  const [subjectColor, setSubjectColor] = useState(DEFAULT_COLOR)
  const [errorMessage, setErrorMessage] = useState('')

  const isEditing = editingSubjectId !== null

  // Reset all form fields and close the inline form
  function resetForm() {
    setSubjectName('')
    setSubjectDescription('')
    setSubjectColor(DEFAULT_COLOR)
    setErrorMessage('')
    setEditingSubjectId(null)
    setIsFormOpen(false)
  }

  // Open the form in Add mode with clean default values
  function handleOpenAddForm() {
    setSubjectName('')
    setSubjectDescription('')
    setSubjectColor(DEFAULT_COLOR)
    setErrorMessage('')
    setEditingSubjectId(null)
    setIsFormOpen(true)
  }

  // Populate the shared form with the selected subject's details for editing
  function handleStartEdit(subject) {
    setSubjectName(subject.name)
    setSubjectDescription(subject.description)
    setSubjectColor(subject.color)
    setErrorMessage('')
    setEditingSubjectId(subject.id)
    setIsFormOpen(true)
  }

  // Validate inputs and either add a new subject or update an existing one
  function handleSubmit(event) {
    event.preventDefault()

    const trimmedName = subjectName.trim()
    const trimmedDescription = subjectDescription.trim()

    if (!trimmedName) {
      setErrorMessage('Please enter a subject name.')
      return
    }

    if (trimmedName.length > 40) {
      setErrorMessage('Subject name must be 40 characters or fewer.')
      return
    }

    if (trimmedDescription.length > 150) {
      setErrorMessage('Description must be 150 characters or fewer.')
      return
    }

    // Check for duplicate names while ignoring case, extra spaces, and the edited item
    const isDuplicate = subjects.some(
      (subject) =>
        subject.id !== editingSubjectId &&
        subject.name.trim().toLowerCase() === trimmedName.toLowerCase()
    )

    if (isDuplicate) {
      setErrorMessage('A subject with this name already exists on your shelf.')
      return
    }

    if (isEditing) {
      const updatedSubjects = subjects.map((subject) =>
        subject.id === editingSubjectId
          ? {
              ...subject,
              name: trimmedName,
              description: trimmedDescription,
              color: subjectColor,
            }
          : subject
      )
      setSubjects(updatedSubjects)
    } else {
      const newSubject = {
        id: Date.now(),
        name: trimmedName,
        description: trimmedDescription,
        color: subjectColor,
      }
      setSubjects([...subjects, newSubject])
    }

    resetForm()
  }

  // Confirm with the user before removing a subject and its linked resources, topics, and flashcards
  function handleDelete(subject) {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${subject.name}"? Any resources, roadmap topics, and flashcards associated with this subject will also be deleted.`
    )

    if (!confirmed) {
      return
    }

    onDeleteSubject(subject.id)

    // Close and reset the form if the user deleted the subject being edited
    if (editingSubjectId === subject.id) {
      resetForm()
    }
  }

  return (
    <section className="module-page" aria-labelledby="shelf-welcome-heading">
      <header className="welcome-banner">
        <div>
          <span className="welcome-badge">My Learning Shelf</span>
          <h2 id="shelf-welcome-heading" className="welcome-heading">
            Make room for curiosity.
          </h2>
          <p className="welcome-subheading">
            Your personal space to collect knowledge, explore ideas and grow every day.
          </p>
        </div>

        <div className="banner-bento-tiles" aria-hidden="true">
          <div className="bento-tile bento-tile--butter">📚</div>
          <div className="bento-tile bento-tile--mint">✨</div>
          <div className="bento-tile bento-tile--peach">📝</div>
          <div className="bento-tile bento-tile--sky">🌱</div>
        </div>
      </header>

      <section className="subjects-section" aria-labelledby="my-subjects-heading">
        <div className="subjects-header">
          <div className="subjects-title-group">
            <h3 id="my-subjects-heading" className="subjects-heading">
              My Subjects
            </h3>
            <span className="subjects-count-badge">
              {subjects.length} {subjects.length === 1 ? 'Subject' : 'Subjects'}
            </span>
          </div>

          <button
            type="button"
            className="add-subject-btn"
            onClick={handleOpenAddForm}
          >
            + Add Subject
          </button>
        </div>

        {isFormOpen && (
          <div className="subject-form-card">
            <h4 className="subject-form-heading">
              {isEditing ? 'Edit Subject' : 'Add Subject'}
            </h4>

            <form className="subject-form" onSubmit={handleSubmit} noValidate>
              <div className="form-field">
                <div className="form-label-row">
                  <label htmlFor="subject-name-input" className="form-label">
                    Subject Name
                  </label>
                  <span className="char-counter">{subjectName.length}/40</span>
                </div>
                <input
                  id="subject-name-input"
                  type="text"
                  className="form-input"
                  placeholder="e.g. Data Structures, UI Design, Organic Chemistry"
                  value={subjectName}
                  onChange={(event) => {
                    setSubjectName(event.target.value)
                    if (errorMessage) {
                      setErrorMessage('')
                    }
                  }}
                />
              </div>

              <div className="form-field">
                <div className="form-label-row">
                  <label htmlFor="subject-desc-input" className="form-label">
                    Short Description <span className="optional-label">(optional)</span>
                  </label>
                  <span className="char-counter">{subjectDescription.length}/150</span>
                </div>
                <textarea
                  id="subject-desc-input"
                  className="form-textarea"
                  rows={3}
                  placeholder="Briefly describe what you want to learn or explore in this subject."
                  value={subjectDescription}
                  onChange={(event) => {
                    setSubjectDescription(event.target.value)
                    if (errorMessage) {
                      setErrorMessage('')
                    }
                  }}
                />
              </div>

              <div className="form-field">
                <span className="form-label">Shelf Colour</span>
                <div className="color-picker-row" role="group" aria-label="Choose a pastel colour">
                  {COLOR_OPTIONS.map((option) => {
                    const isSelected = subjectColor === option.value

                    return (
                      <button
                        key={option.value}
                        type="button"
                        className={`color-option-btn ${isSelected ? 'selected' : ''}`}
                        style={{ backgroundColor: option.value }}
                        onClick={() => setSubjectColor(option.value)}
                        aria-pressed={isSelected}
                        title={option.name}
                      >
                        <span className="color-option-check" aria-hidden="true">
                          {isSelected ? '✓' : ''}
                        </span>
                        <span className="color-option-name">{option.name}</span>
                      </button>
                    )
                  })}
                </div>
              </div>

              {errorMessage && (
                <p className="form-error" role="alert">
                  {errorMessage}
                </p>
              )}

              <div className="form-actions">
                <button type="submit" className="btn-primary">
                  {isEditing ? 'Save Changes' : 'Add Subject'}
                </button>
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={resetForm}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {subjects.length === 0 ? (
          <div className="empty-shelf-card">
            <div className="empty-shelf-icon" aria-hidden="true">
              🗄️
            </div>
            <h4 className="empty-shelf-title">Your learning shelves are empty</h4>
            <p className="empty-shelf-description">
              Start building your personal study space by clicking "+ Add Subject" above to create your first learning shelf.
            </p>
          </div>
        ) : (
          <div className="subjects-grid">
            {subjects.map((subject) => {
              const subjectTopics = topics.filter(
                (topic) => topic.subjectId === subject.id
              )
              const totalTopics = subjectTopics.length
              const understoodTopics = subjectTopics.filter(
                (topic) => topic.status === 'understood'
              ).length
              const progressPercent =
                totalTopics === 0
                  ? 0
                  : Math.round((understoodTopics / totalTopics) * 100)

              return (
                <article
                  key={subject.id}
                  className="subject-card"
                  style={{ backgroundColor: subject.color }}
                >
                  <div className="subject-card-top">
                    <span className="subject-card-emoji" aria-hidden="true">
                      📘
                    </span>
                  </div>

                  <div className="subject-card-body">
                    <h4 className="subject-card-title">{subject.name}</h4>
                    {subject.description && (
                      <p className="subject-card-description">{subject.description}</p>
                    )}
                  </div>

                  <div className="subject-progress">
                    <div className="subject-progress-header">
                      <span className="subject-progress-label">
                        {understoodTopics} / {totalTopics} topics understood
                      </span>
                      <span className="subject-progress-percent">
                        {progressPercent}%
                      </span>
                    </div>
                    <div className="progress-track">
                      <div
                        className="progress-fill"
                        style={{ width: `${progressPercent}%` }}
                      />
                    </div>
                  </div>

                  <div className="subject-card-actions">
                    <button
                      type="button"
                      className="card-action-btn"
                      onClick={() => handleStartEdit(subject)}
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      className="card-action-btn card-action-btn--delete"
                      onClick={() => handleDelete(subject)}
                    >
                      Delete
                    </button>
                  </div>
                </article>
              )
            })}
          </div>
        )}
      </section>
    </section>
  )
}

export default LearningShelf
