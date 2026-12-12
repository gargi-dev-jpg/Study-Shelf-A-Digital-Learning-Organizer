import { useState } from 'react'

// Milestone visual styles based on learning status
const STATUS_INFO = {
  unexplored: {
    label: 'Unexplored',
    color: '#F4F3EE',
  },
  exploring: {
    label: 'Exploring',
    color: '#FDE68A',
  },
  understood: {
    label: 'Understood',
    color: '#A7F3D0',
  },
}

const DEFAULT_STATUS = 'unexplored'

function LearningRoadmap({ subjects, topics, setTopics }) {
  const hasSubjects = subjects.length > 0

  // Default to the first available subject when the roadmap opens
  const [selectedSubjectId, setSelectedSubjectId] = useState(
    hasSubjects ? String(subjects[0].id) : ''
  )

  // Inline form visibility and editing state
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [editingTopicId, setEditingTopicId] = useState(null)

  // Controlled form inputs and validation message
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [status, setStatus] = useState(DEFAULT_STATUS)
  const [errorMessage, setErrorMessage] = useState('')

  // Resolve the active subject safely from the subjects list
  const selectedSubject = hasSubjects
    ? subjects.find((subject) => subject.id === Number(selectedSubjectId)) ||
      subjects[0]
    : null

  const activeSubjectId = selectedSubject ? selectedSubject.id : null
  const isEditing = editingTopicId !== null

  // Filter topics belonging to the currently selected subject
  const subjectTopics = selectedSubject
    ? topics.filter((topic) => topic.subjectId === selectedSubject.id)
    : []

  // Calculate progress directly from the selected subject's topics
  const totalTopics = subjectTopics.length
  const understoodTopics = subjectTopics.filter(
    (topic) => topic.status === 'understood'
  ).length
  const progressPercent =
    totalTopics === 0 ? 0 : Math.round((understoodTopics / totalTopics) * 100)

  // Reset form fields and close the inline form
  function resetForm() {
    setTitle('')
    setDescription('')
    setStatus(DEFAULT_STATUS)
    setErrorMessage('')
    setEditingTopicId(null)
    setIsFormOpen(false)
  }

  // Switch selected subject and close any open form to avoid editing across subjects
  function handleSubjectChange(event) {
    setSelectedSubjectId(event.target.value)
    resetForm()
  }

  // Open the form in Add mode for the selected subject
  function handleOpenAddForm() {
    if (!selectedSubject) {
      return
    }

    setTitle('')
    setDescription('')
    setStatus(DEFAULT_STATUS)
    setErrorMessage('')
    setEditingTopicId(null)
    setIsFormOpen(true)
  }

  // Populate the shared inline form with an existing topic's values
  function handleStartEdit(topic) {
    setTitle(topic.title)
    setDescription(topic.description)
    setStatus(topic.status)
    setErrorMessage('')
    setEditingTopicId(topic.id)
    setIsFormOpen(true)
  }

  // Validate inputs and either create a new milestone or update an existing one
  function handleSubmit(event) {
    event.preventDefault()

    const trimmedTitle = title.trim()
    const trimmedDescription = description.trim()

    if (!selectedSubject || !subjects.some((subject) => subject.id === activeSubjectId)) {
      setErrorMessage('Please select a valid subject from My Learning Shelf first.')
      return
    }

    if (!trimmedTitle) {
      setErrorMessage('Please enter a topic name.')
      return
    }

    if (trimmedTitle.length > 60) {
      setErrorMessage('Topic name must be 60 characters or fewer.')
      return
    }

    if (trimmedDescription.length > 200) {
      setErrorMessage('Description must be 200 characters or fewer.')
      return
    }

    const editingTopic = isEditing
      ? topics.find((topic) => topic.id === editingTopicId)
      : null
    const targetSubjectId = editingTopic ? editingTopic.subjectId : activeSubjectId

    if (!subjects.some((subject) => subject.id === targetSubjectId)) {
      setErrorMessage('The associated subject no longer exists.')
      return
    }

    // Prevent duplicate topic names within the same subject while allowing them in others
    const isDuplicate = topics.some(
      (topic) =>
        topic.subjectId === targetSubjectId &&
        topic.id !== editingTopicId &&
        topic.title.trim().toLowerCase() === trimmedTitle.toLowerCase()
    )

    if (isDuplicate) {
      setErrorMessage('This topic already exists in the selected subject.')
      return
    }

    if (isEditing) {
      const updatedTopics = topics.map((topic) =>
        topic.id === editingTopicId
          ? {
              ...topic,
              title: trimmedTitle,
              description: trimmedDescription,
              status: status,
            }
          : topic
      )
      setTopics(updatedTopics)
    } else {
      const newTopic = {
        id: Date.now(),
        subjectId: targetSubjectId,
        title: trimmedTitle,
        description: trimmedDescription,
        status: status,
      }
      setTopics([...topics, newTopic])
    }

    resetForm()
  }

  // Update a milestone's status directly from its card and keep an open edit form synced
  function handleStatusChange(topicId, newStatus) {
    const updatedTopics = topics.map((topic) =>
      topic.id === topicId ? { ...topic, status: newStatus } : topic
    )
    setTopics(updatedTopics)

    if (editingTopicId === topicId) {
      setStatus(newStatus)
    }
  }

  // Confirm with the user before deleting a milestone from the roadmap
  function handleDelete(topic) {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${topic.title}" from this learning roadmap?`
    )

    if (!confirmed) {
      return
    }

    setTopics(topics.filter((item) => item.id !== topic.id))

    if (editingTopicId === topic.id) {
      resetForm()
    }
  }

  return (
    <section className="module-page" aria-labelledby="roadmap-welcome-heading">
      <header className="welcome-banner welcome-banner--mint">
        <div>
          <span className="welcome-badge">Learning Roadmap</span>
          <h2 id="roadmap-welcome-heading" className="welcome-heading">
            Every concept is a step forward.
          </h2>
          <p className="welcome-subheading">
            Explore topics, connect concepts and watch your knowledge grow.
          </p>
        </div>

        <div className="banner-bento-tiles" aria-hidden="true">
          <div className="bento-tile bento-tile--butter">🧭</div>
          <div className="bento-tile bento-tile--lavender">💡</div>
          <div className="bento-tile bento-tile--sky">🗺️</div>
          <div className="bento-tile">🚩</div>
        </div>
      </header>

      <section className="subjects-section" aria-labelledby="roadmap-controls-heading">
        <div className="subjects-header">
          <div className="subjects-title-group">
            <h3 id="roadmap-controls-heading" className="subjects-heading">
              Subject Roadmap
            </h3>
            {selectedSubject && (
              <span className="subjects-count-badge subjects-count-badge--mint">
                {selectedSubject.name}
              </span>
            )}
          </div>

          <div className="vault-controls">
            <div className="filter-group">
              <label htmlFor="roadmap-subject-select" className="filter-label">
                Subject:
              </label>
              <select
                id="roadmap-subject-select"
                className="filter-select"
                value={selectedSubject ? String(selectedSubject.id) : ''}
                onChange={handleSubjectChange}
                disabled={!hasSubjects}
              >
                {!hasSubjects ? (
                  <option value="">No subjects available</option>
                ) : (
                  subjects.map((subject) => (
                    <option key={subject.id} value={subject.id}>
                      {subject.name}
                    </option>
                  ))
                )}
              </select>
            </div>

            <button
              type="button"
              className="add-subject-btn"
              onClick={handleOpenAddForm}
              disabled={!hasSubjects}
            >
              + Add Topic
            </button>
          </div>
        </div>

        {!hasSubjects ? (
          <>
            <div className="vault-notice-card" role="status">
              <strong>No subjects yet:</strong> Create a subject in{' '}
              <span className="notice-highlight">My Learning Shelf</span> first to start building a learning roadmap.
            </div>

            <div className="empty-shelf-card">
              <div className="empty-shelf-icon" aria-hidden="true">
                🗺️
              </div>
              <h4 className="empty-shelf-title">Every journey begins with a single concept.</h4>
              <p className="empty-shelf-description">
                Head over to My Learning Shelf to create your first subject, then return here to map out your study milestones.
              </p>
            </div>
          </>
        ) : (
          <>
            <div className="roadmap-progress-card">
              <div className="roadmap-progress-top">
                <div>
                  <span className="roadmap-progress-eyebrow">Learning Progress</span>
                  <h4 className="roadmap-progress-title">
                    {selectedSubject.name}
                  </h4>
                </div>
                <span className="roadmap-progress-percent">{progressPercent}%</span>
              </div>

              <div className="progress-track progress-track--lg">
                <div
                  className="progress-fill"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>

              <div className="roadmap-progress-stats">
                <span className="progress-stat-pill">
                  Total Topics: <strong>{totalTopics}</strong>
                </span>
                <span className="progress-stat-pill progress-stat-pill--mint">
                  Understood: <strong>{understoodTopics}</strong>
                </span>
              </div>
            </div>

            {isFormOpen && (
              <div className="subject-form-card">
                <h4 className="subject-form-heading">
                  {isEditing ? 'Edit Topic' : 'Add Topic'}
                </h4>

                <form className="subject-form" onSubmit={handleSubmit} noValidate>
                  <div className="form-field">
                    <div className="form-label-row">
                      <label htmlFor="topic-title-input" className="form-label">
                        Topic Name
                      </label>
                      <span className="char-counter">{title.length}/60</span>
                    </div>
                    <input
                      id="topic-title-input"
                      type="text"
                      className="form-input"
                      placeholder="e.g. Binary Search Trees, Flexbox Layout, React State"
                      value={title}
                      onChange={(event) => {
                        setTitle(event.target.value)
                        if (errorMessage) {
                          setErrorMessage('')
                        }
                      }}
                    />
                  </div>

                  <div className="form-field">
                    <div className="form-label-row">
                      <label htmlFor="topic-desc-input" className="form-label">
                        Short Description <span className="optional-label">(optional)</span>
                      </label>
                      <span className="char-counter">{description.length}/200</span>
                    </div>
                    <textarea
                      id="topic-desc-input"
                      className="form-textarea"
                      rows={3}
                      placeholder="What key concepts or questions does this milestone cover?"
                      value={description}
                      onChange={(event) => {
                        setDescription(event.target.value)
                        if (errorMessage) {
                          setErrorMessage('')
                        }
                      }}
                    />
                  </div>

                  <div className="form-field">
                    <label htmlFor="topic-status-select" className="form-label">
                      Learning Status
                    </label>
                    <select
                      id="topic-status-select"
                      className="form-input"
                      value={status}
                      onChange={(event) => setStatus(event.target.value)}
                    >
                      <option value="unexplored">Unexplored</option>
                      <option value="exploring">Exploring</option>
                      <option value="understood">Understood</option>
                    </select>
                  </div>

                  {errorMessage && (
                    <p className="form-error" role="alert">
                      {errorMessage}
                    </p>
                  )}

                  <div className="form-actions">
                    <button type="submit" className="btn-primary">
                      {isEditing ? 'Save Changes' : 'Add Topic'}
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

            {subjectTopics.length === 0 ? (
              <div className="empty-shelf-card">
                <div className="empty-shelf-icon" aria-hidden="true">
                  🗺️
                </div>
                <h4 className="empty-shelf-title">
                  Every journey begins with a single concept.
                </h4>
                <p className="empty-shelf-description">
                  No milestones in {selectedSubject.name} yet. Click "+ Add Topic" above to add your first learning milestone.
                </p>
              </div>
            ) : (
              <div className="roadmap-timeline">
                {subjectTopics.map((topic, index) => {
                  const statusInfo = STATUS_INFO[topic.status] || STATUS_INFO.unexplored

                  return (
                    <div key={topic.id} className="roadmap-step">
                      <article
                        className="milestone-card"
                        style={{ backgroundColor: statusInfo.color }}
                      >
                        <div className="milestone-number-badge" aria-label={`Step ${index + 1}`}>
                          {index + 1}
                        </div>

                        <div className="milestone-content">
                          <div className="milestone-header-row">
                            <h4 className="milestone-title">{topic.title}</h4>
                            <span className="milestone-status-tag">
                              {statusInfo.label}
                            </span>
                          </div>

                          {topic.description && (
                            <p className="milestone-description">{topic.description}</p>
                          )}

                          <div className="milestone-footer">
                            <div className="milestone-status-control">
                              <label
                                htmlFor={`milestone-status-${topic.id}`}
                                className="milestone-status-label"
                              >
                                Status:
                              </label>
                              <select
                                id={`milestone-status-${topic.id}`}
                                className="milestone-status-select"
                                value={topic.status}
                                onChange={(event) =>
                                  handleStatusChange(topic.id, event.target.value)
                                }
                              >
                                <option value="unexplored">Unexplored</option>
                                <option value="exploring">Exploring</option>
                                <option value="understood">Understood</option>
                              </select>
                            </div>

                            <div className="subject-card-actions">
                              <button
                                type="button"
                                className="card-action-btn"
                                onClick={() => handleStartEdit(topic)}
                              >
                                Edit
                              </button>
                              <button
                                type="button"
                                className="card-action-btn card-action-btn--delete"
                                onClick={() => handleDelete(topic)}
                              >
                                Delete
                              </button>
                            </div>
                          </div>
                        </div>
                      </article>

                      {index < subjectTopics.length - 1 && (
                        <div className="roadmap-connector" aria-hidden="true">
                          <span className="roadmap-connector-line" />
                          <span className="roadmap-connector-arrow">▼</span>
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>
            )}
          </>
        )}
      </section>
    </section>
  )
}

export default LearningRoadmap
