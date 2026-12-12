import { useState } from 'react'

// Visual styling metadata for each supported resource type
const RESOURCE_TYPE_INFO = {
  video: {
    label: 'Video',
    emoji: '🎬',
    color: '#FBC4AB',
  },
  website: {
    label: 'Website',
    emoji: '🌐',
    color: '#BFDBFE',
  },
  note: {
    label: 'Personal Note',
    emoji: '📝',
    color: '#FDE68A',
  },
}

// Validate that a string is a properly formatted HTTP or HTTPS URL
function isValidHttpUrl(value) {
  try {
    const parsedUrl = new URL(value)
    return parsedUrl.protocol === 'http:' || parsedUrl.protocol === 'https:'
  } catch {
    return false
  }
}

function ResourceVault({ subjects, resources, setResources }) {
  // Inline form visibility and editing state
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [editingResourceId, setEditingResourceId] = useState(null)

  // Controlled form inputs
  const [title, setTitle] = useState('')
  const [selectedSubjectId, setSelectedSubjectId] = useState('')
  const [resourceType, setResourceType] = useState('')
  const [content, setContent] = useState('')
  const [errorMessage, setErrorMessage] = useState('')

  // Subject filter and expanded note card tracking
  const [subjectFilter, setSubjectFilter] = useState('all')
  const [expandedNoteIds, setExpandedNoteIds] = useState([])

  const hasSubjects = subjects.length > 0
  const isEditing = editingResourceId !== null

  // Reset all form states and close the inline form
  function resetForm() {
    setTitle('')
    setSelectedSubjectId('')
    setResourceType('')
    setContent('')
    setErrorMessage('')
    setEditingResourceId(null)
    setIsFormOpen(false)
  }

  // Open the form in Add mode if at least one subject exists
  function handleOpenAddForm() {
    if (!hasSubjects) {
      return
    }

    setTitle('')
    setSelectedSubjectId('')
    setResourceType('')
    setContent('')
    setErrorMessage('')
    setEditingResourceId(null)
    setIsFormOpen(true)
  }

  // Populate the shared inline form with the chosen resource's values
  function handleStartEdit(resource) {
    setTitle(resource.title)
    setSelectedSubjectId(String(resource.subjectId))
    setResourceType(resource.type)
    setContent(resource.content)
    setErrorMessage('')
    setEditingResourceId(resource.id)
    setIsFormOpen(true)
  }

  // Clear content whenever the user switches resource type so leftover values do not carry over
  function handleTypeChange(event) {
    setResourceType(event.target.value)
    setContent('')
    if (errorMessage) {
      setErrorMessage('')
    }
  }

  // Validate inputs and save either a new resource or updates to an existing one
  function handleSubmit(event) {
    event.preventDefault()

    if (!hasSubjects) {
      setErrorMessage('Please create a subject in My Learning Shelf first.')
      return
    }

    const trimmedTitle = title.trim()
    const trimmedContent = content.trim()
    const parsedSubjectId = Number(selectedSubjectId)
    const matchedSubject = subjects.find((subject) => subject.id === parsedSubjectId)

    if (!trimmedTitle) {
      setErrorMessage('Please enter a resource title.')
      return
    }

    if (trimmedTitle.length > 80) {
      setErrorMessage('Resource title must be 80 characters or fewer.')
      return
    }

    if (!selectedSubjectId || !matchedSubject) {
      setErrorMessage('Please select a valid subject.')
      return
    }

    if (resourceType !== 'video' && resourceType !== 'website' && resourceType !== 'note') {
      setErrorMessage('Please select a resource type.')
      return
    }

    if (resourceType === 'video' || resourceType === 'website') {
      if (!trimmedContent) {
        setErrorMessage('Please enter a resource URL.')
        return
      }

      if (!isValidHttpUrl(trimmedContent)) {
        setErrorMessage(
          'Please enter a valid HTTP or HTTPS URL (for example, https://example.com).'
        )
        return
      }
    }

    if (resourceType === 'note') {
      if (!trimmedContent) {
        setErrorMessage('Please write your personal note.')
        return
      }

      if (trimmedContent.length > 1000) {
        setErrorMessage('Personal notes must be 1000 characters or fewer.')
        return
      }
    }

    if (isEditing) {
      const updatedResources = resources.map((resource) =>
        resource.id === editingResourceId
          ? {
              ...resource,
              subjectId: matchedSubject.id,
              title: trimmedTitle,
              type: resourceType,
              content: trimmedContent,
            }
          : resource
      )
      setResources(updatedResources)
    } else {
      const newResource = {
        id: Date.now(),
        subjectId: matchedSubject.id,
        title: trimmedTitle,
        type: resourceType,
        content: trimmedContent,
      }
      setResources([...resources, newResource])
    }

    resetForm()
  }

  // Confirm with the user before deleting a resource
  function handleDelete(resource) {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${resource.title}" from your Resource Vault?`
    )

    if (!confirmed) {
      return
    }

    setResources(resources.filter((item) => item.id !== resource.id))

    if (editingResourceId === resource.id) {
      resetForm()
    }
  }

  // Expand or collapse a personal note card
  function handleToggleNote(resourceId) {
    if (expandedNoteIds.includes(resourceId)) {
      setExpandedNoteIds(expandedNoteIds.filter((id) => id !== resourceId))
    } else {
      setExpandedNoteIds([...expandedNoteIds, resourceId])
    }
  }

  // Filter displayed resources by the selected subject without changing total count
  const filteredResources =
    subjectFilter === 'all'
      ? resources
      : resources.filter((resource) => resource.subjectId === Number(subjectFilter))

  const selectedFilterSubject =
    subjectFilter === 'all'
      ? null
      : subjects.find((subject) => subject.id === Number(subjectFilter))

  return (
    <section className="module-page" aria-labelledby="vault-welcome-heading">
      <header className="welcome-banner welcome-banner--butter">
        <div>
          <span className="welcome-badge welcome-badge--lavender">Resource Vault</span>
          <h2 id="vault-welcome-heading" className="welcome-heading">
            Good knowledge deserves a home.
          </h2>
          <p className="welcome-subheading">
            Collect the resources that make your learning journey better.
          </p>
        </div>

        <div className="banner-bento-tiles" aria-hidden="true">
          <div className="bento-tile bento-tile--peach">🎬</div>
          <div className="bento-tile bento-tile--sky">🌐</div>
          <div className="bento-tile bento-tile--mint">📝</div>
          <div className="bento-tile">🗂️</div>
        </div>
      </header>

      <section className="subjects-section" aria-labelledby="my-resources-heading">
        <div className="subjects-header">
          <div className="subjects-title-group">
            <h3 id="my-resources-heading" className="subjects-heading">
              My Resources
            </h3>
            <span className="subjects-count-badge subjects-count-badge--sky">
              {resources.length} {resources.length === 1 ? 'Resource' : 'Resources'}
            </span>
          </div>

          <div className="vault-controls">
            <div className="filter-group">
              <label htmlFor="subject-filter-select" className="filter-label">
                Filter:
              </label>
              <select
                id="subject-filter-select"
                className="filter-select"
                value={subjectFilter}
                onChange={(event) => setSubjectFilter(event.target.value)}
                disabled={!hasSubjects}
              >
                <option value="all">All Subjects</option>
                {subjects.map((subject) => (
                  <option key={subject.id} value={subject.id}>
                    {subject.name}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="button"
              className="add-subject-btn add-resource-btn"
              onClick={handleOpenAddForm}
              disabled={!hasSubjects}
            >
              + Add Resource
            </button>
          </div>
        </div>

        {!hasSubjects && (
          <div className="vault-notice-card" role="status">
            <strong>No subjects yet:</strong> Create a subject in{' '}
            <span className="notice-highlight">My Learning Shelf</span> before adding resources to your vault.
          </div>
        )}

        {isFormOpen && hasSubjects && (
          <div className="subject-form-card">
            <h4 className="subject-form-heading">
              {isEditing ? 'Edit Resource' : 'Add Resource'}
            </h4>

            <form className="subject-form" onSubmit={handleSubmit} noValidate>
              <div className="form-field">
                <div className="form-label-row">
                  <label htmlFor="resource-title-input" className="form-label">
                    Resource Title
                  </label>
                  <span className="char-counter">{title.length}/80</span>
                </div>
                <input
                  id="resource-title-input"
                  type="text"
                  className="form-input"
                  placeholder="e.g. MDN JavaScript Guide, Lecture 4 Notes, React Docs"
                  value={title}
                  onChange={(event) => {
                    setTitle(event.target.value)
                    if (errorMessage) {
                      setErrorMessage('')
                    }
                  }}
                />
              </div>

              <div className="form-row-two">
                <div className="form-field">
                  <label htmlFor="resource-subject-select" className="form-label">
                    Subject
                  </label>
                  <select
                    id="resource-subject-select"
                    className="form-input"
                    value={selectedSubjectId}
                    onChange={(event) => {
                      setSelectedSubjectId(event.target.value)
                      if (errorMessage) {
                        setErrorMessage('')
                      }
                    }}
                  >
                    <option value="">Select a subject</option>
                    {subjects.map((subject) => (
                      <option key={subject.id} value={subject.id}>
                        {subject.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-field">
                  <label htmlFor="resource-type-select" className="form-label">
                    Resource Type
                  </label>
                  <select
                    id="resource-type-select"
                    className="form-input"
                    value={resourceType}
                    onChange={handleTypeChange}
                  >
                    <option value="">Select resource type</option>
                    <option value="video">Video</option>
                    <option value="website">Website</option>
                    <option value="note">Personal Note</option>
                  </select>
                </div>
              </div>

              {(resourceType === 'video' || resourceType === 'website') && (
                <div className="form-field">
                  <label htmlFor="resource-url-input" className="form-label">
                    {resourceType === 'video' ? 'Video URL' : 'Website URL'}
                  </label>
                  <input
                    id="resource-url-input"
                    type="url"
                    className="form-input"
                    placeholder="https://example.com"
                    value={content}
                    onChange={(event) => {
                      setContent(event.target.value)
                      if (errorMessage) {
                        setErrorMessage('')
                      }
                    }}
                  />
                </div>
              )}

              {resourceType === 'note' && (
                <div className="form-field">
                  <div className="form-label-row">
                    <label htmlFor="resource-note-input" className="form-label">
                      Personal Note
                    </label>
                    <span className="char-counter">{content.length}/1000</span>
                  </div>
                  <textarea
                    id="resource-note-input"
                    className="form-textarea"
                    rows={4}
                    placeholder="Write key takeaways, summaries, formulas, or study notes..."
                    value={content}
                    onChange={(event) => {
                      setContent(event.target.value)
                      if (errorMessage) {
                        setErrorMessage('')
                      }
                    }}
                  />
                </div>
              )}

              {errorMessage && (
                <p className="form-error" role="alert">
                  {errorMessage}
                </p>
              )}

              <div className="form-actions">
                <button type="submit" className="btn-primary">
                  {isEditing ? 'Save Changes' : 'Add Resource'}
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

        {resources.length === 0 ? (
          <div className="empty-shelf-card">
            <div className="empty-shelf-icon empty-shelf-icon--butter" aria-hidden="true">
              🗂️
            </div>
            <h4 className="empty-shelf-title">Your vault is waiting to be filled.</h4>
            <p className="empty-shelf-description">
              {hasSubjects
                ? 'Click "+ Add Resource" above to save your first video, website link, or personal study note.'
                : 'Once you create a learning shelf in My Learning Shelf, you can start collecting videos, websites, and notes here.'}
            </p>
          </div>
        ) : filteredResources.length === 0 ? (
          <div className="empty-shelf-card">
            <div className="empty-shelf-icon empty-shelf-icon--sky" aria-hidden="true">
              🔍
            </div>
            <h4 className="empty-shelf-title">
              No resources in {selectedFilterSubject ? selectedFilterSubject.name : 'this subject'} yet
            </h4>
            <p className="empty-shelf-description">
              Add a resource for this subject or switch the filter back to "All Subjects" to view your full vault.
            </p>
          </div>
        ) : (
          <div className="subjects-grid">
            {filteredResources.map((resource) => {
              const typeInfo = RESOURCE_TYPE_INFO[resource.type]
              const matchedSubject = subjects.find(
                (subject) => subject.id === resource.subjectId
              )
              const isNoteExpanded = expandedNoteIds.includes(resource.id)
              const notePreview =
                resource.content.length > 90
                  ? `${resource.content.slice(0, 90)}...`
                  : resource.content

              return (
                <article
                  key={resource.id}
                  className="subject-card resource-card"
                  style={{ backgroundColor: typeInfo.color }}
                >
                  <div className="resource-card-top">
                    <span className="subject-card-emoji" aria-hidden="true">
                      {typeInfo.emoji}
                    </span>
                    <div className="resource-badges">
                      <span className="resource-type-pill">{typeInfo.label}</span>
                      <span className="resource-subject-pill">
                        {matchedSubject ? matchedSubject.name : 'Unknown Subject'}
                      </span>
                    </div>
                  </div>

                  <div className="subject-card-body">
                    <h4 className="subject-card-title">{resource.title}</h4>

                    {resource.type === 'note' ? (
                      isNoteExpanded ? (
                        <div className="resource-note-expanded">
                          <p className="resource-note-preview">{resource.content}</p>
                        </div>
                      ) : (
                        <p className="resource-note-preview">{notePreview}</p>
                      )
                    ) : (
                      <p className="resource-url-preview">{resource.content}</p>
                    )}
                  </div>

                  <div className="resource-card-footer">
                    <div className="resource-primary-action">
                      {resource.type === 'video' && (
                        <a
                          href={resource.content}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="card-action-btn card-action-link"
                        >
                          Watch Video ↗
                        </a>
                      )}

                      {resource.type === 'website' && (
                        <a
                          href={resource.content}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="card-action-btn card-action-link"
                        >
                          Open Website ↗
                        </a>
                      )}

                      {resource.type === 'note' && (
                        <button
                          type="button"
                          className="card-action-btn card-action-link"
                          onClick={() => handleToggleNote(resource.id)}
                        >
                          {isNoteExpanded ? 'Hide Note' : 'Read Note'}
                        </button>
                      )}
                    </div>

                    <div className="subject-card-actions">
                      <button
                        type="button"
                        className="card-action-btn"
                        onClick={() => handleStartEdit(resource)}
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        className="card-action-btn card-action-btn--delete"
                        onClick={() => handleDelete(resource)}
                      >
                        Delete
                      </button>
                    </div>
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

export default ResourceVault
