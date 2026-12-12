import { useState } from 'react'

function RecallRoom({ subjects, flashcards, setFlashcards }) {
  // Viewer navigation and flip state
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isFlipped, setIsFlipped] = useState(false)

  // Subject filter state
  const [subjectFilter, setSubjectFilter] = useState('all')

  // Inline form visibility and editing state
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [editingFlashcardId, setEditingFlashcardId] = useState(null)

  // Controlled form inputs and validation message
  const [selectedSubjectId, setSelectedSubjectId] = useState('')
  const [question, setQuestion] = useState('')
  const [answer, setAnswer] = useState('')
  const [errorMessage, setErrorMessage] = useState('')

  const hasSubjects = subjects.length > 0
  const isEditing = editingFlashcardId !== null

  // Filter flashcards belonging to the chosen subject
  const filteredFlashcards =
    subjectFilter === 'all'
      ? flashcards
      : flashcards.filter((card) => card.subjectId === Number(subjectFilter))

  const selectedFilterSubject =
    subjectFilter === 'all'
      ? null
      : subjects.find((subject) => subject.id === Number(subjectFilter))

  // Keep the displayed index within valid bounds
  const safeIndex =
    filteredFlashcards.length === 0
      ? 0
      : Math.min(currentIndex, filteredFlashcards.length - 1)

  const currentCard =
    filteredFlashcards.length > 0 ? filteredFlashcards[safeIndex] : null

  const currentCardSubject = currentCard
    ? subjects.find((subject) => subject.id === currentCard.subjectId)
    : null

  // Clear form fields and close the inline form
  function resetForm() {
    setSelectedSubjectId('')
    setQuestion('')
    setAnswer('')
    setErrorMessage('')
    setEditingFlashcardId(null)
    setIsFormOpen(false)
  }

  // Open the form in Add mode if at least one subject exists
  function handleOpenAddForm() {
    if (!hasSubjects) {
      return
    }

    setSelectedSubjectId('')
    setQuestion('')
    setAnswer('')
    setErrorMessage('')
    setEditingFlashcardId(null)
    setIsFormOpen(true)
  }

  // Populate the shared form with the currently displayed flashcard
  function handleStartEdit(card) {
    setSelectedSubjectId(String(card.subjectId))
    setQuestion(card.question)
    setAnswer(card.answer)
    setErrorMessage('')
    setEditingFlashcardId(card.id)
    setIsFormOpen(true)
  }

  // Reset viewer state and close any open edit form when changing the subject filter
  function handleFilterChange(event) {
    setSubjectFilter(event.target.value)
    setCurrentIndex(0)
    setIsFlipped(false)

    if (isEditing) {
      resetForm()
    }
  }

  // Validate inputs and save either a new flashcard or edits to an existing one
  function handleSubmit(event) {
    event.preventDefault()

    if (!hasSubjects) {
      setErrorMessage('Please create a subject in My Learning Shelf first.')
      return
    }

    const trimmedQuestion = question.trim()
    const trimmedAnswer = answer.trim()
    const parsedSubjectId = Number(selectedSubjectId)
    const matchedSubject = subjects.find((subject) => subject.id === parsedSubjectId)

    if (!selectedSubjectId || !matchedSubject) {
      setErrorMessage('Please select a valid subject.')
      return
    }

    if (!trimmedQuestion) {
      setErrorMessage('Please enter a question for the front of the flashcard.')
      return
    }

    if (trimmedQuestion.length > 200) {
      setErrorMessage('Question must be 200 characters or fewer.')
      return
    }

    if (!trimmedAnswer) {
      setErrorMessage('Please enter an answer for the back of the flashcard.')
      return
    }

    if (trimmedAnswer.length > 500) {
      setErrorMessage('Answer must be 500 characters or fewer.')
      return
    }

    if (isEditing) {
      const updatedFlashcards = flashcards.map((card) =>
        card.id === editingFlashcardId
          ? {
              ...card,
              subjectId: matchedSubject.id,
              question: trimmedQuestion,
              answer: trimmedAnswer,
            }
          : card
      )
      setFlashcards(updatedFlashcards)
      setIsFlipped(false)

      // Keep currentIndex valid if moving the edited card removes it from the active filter
      if (subjectFilter !== 'all' && matchedSubject.id !== Number(subjectFilter)) {
        const remainingInFilter = filteredFlashcards.length - 1
        setCurrentIndex(Math.min(safeIndex, Math.max(remainingInFilter - 1, 0)))
      }
    } else {
      const newFlashcard = {
        id: Date.now(),
        subjectId: matchedSubject.id,
        question: trimmedQuestion,
        answer: trimmedAnswer,
      }
      setFlashcards([...flashcards, newFlashcard])

      if (subjectFilter === 'all' || Number(subjectFilter) === matchedSubject.id) {
        setCurrentIndex(filteredFlashcards.length)
      }
      setIsFlipped(false)
    }

    resetForm()
  }

  // Confirm with the user before deleting the current flashcard
  function handleDelete(card) {
    const confirmed = window.confirm(
      'Are you sure you want to delete this flashcard from your Recall Room?'
    )

    if (!confirmed) {
      return
    }

    setFlashcards(flashcards.filter((item) => item.id !== card.id))
    setIsFlipped(false)

    const remainingInFilter = filteredFlashcards.length - 1
    if (safeIndex >= remainingInFilter) {
      setCurrentIndex(Math.max(remainingInFilter - 1, 0))
    }

    if (editingFlashcardId === card.id) {
      resetForm()
    }
  }

  function handleFlipCard() {
    setIsFlipped(!isFlipped)
  }

  function handlePreviousCard() {
    if (safeIndex > 0) {
      setCurrentIndex(safeIndex - 1)
      setIsFlipped(false)
    }
  }

  function handleNextCard() {
    if (safeIndex < filteredFlashcards.length - 1) {
      setCurrentIndex(safeIndex + 1)
      setIsFlipped(false)
    }
  }

  return (
    <section className="module-page" aria-labelledby="recall-welcome-heading">
      <header className="welcome-banner welcome-banner--peach">
        <div>
          <span className="welcome-badge">Recall Room</span>
          <h2 id="recall-welcome-heading" className="welcome-heading">
            Make knowledge stick.
          </h2>
          <p className="welcome-subheading">
            Challenge your memory, revisit concepts and strengthen your understanding.
          </p>
        </div>

        <div className="banner-bento-tiles" aria-hidden="true">
          <div className="bento-tile bento-tile--lavender">🧠</div>
          <div className="bento-tile bento-tile--mint">✨</div>
          <div className="bento-tile bento-tile--butter">🃏</div>
          <div className="bento-tile">💡</div>
        </div>
      </header>

      <section className="subjects-section" aria-labelledby="my-flashcards-heading">
        <div className="subjects-header">
          <div className="subjects-title-group">
            <h3 id="my-flashcards-heading" className="subjects-heading">
              My Flashcards
            </h3>
            <span className="subjects-count-badge subjects-count-badge--peach">
              {flashcards.length} {flashcards.length === 1 ? 'Flashcard' : 'Flashcards'}
            </span>
          </div>

          <div className="vault-controls">
            <div className="filter-group">
              <label htmlFor="recall-subject-filter" className="filter-label">
                Filter:
              </label>
              <select
                id="recall-subject-filter"
                className="filter-select"
                value={subjectFilter}
                onChange={handleFilterChange}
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
              className="add-subject-btn add-flashcard-btn"
              onClick={handleOpenAddForm}
              disabled={!hasSubjects}
            >
              + Add Flashcard
            </button>
          </div>
        </div>

        {!hasSubjects && (
          <div className="vault-notice-card" role="status">
            <strong>No subjects yet:</strong> Create a subject in{' '}
            <span className="notice-highlight">My Learning Shelf</span> first before adding flashcards.
          </div>
        )}

        {isFormOpen && hasSubjects && (
          <div className="subject-form-card">
            <h4 className="subject-form-heading">
              {isEditing ? 'Edit Flashcard' : 'Add Flashcard'}
            </h4>

            <form className="subject-form" onSubmit={handleSubmit} noValidate>
              <div className="form-field">
                <label htmlFor="flashcard-subject-select" className="form-label">
                  Subject
                </label>
                <select
                  id="flashcard-subject-select"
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
                <div className="form-label-row">
                  <label htmlFor="flashcard-question-input" className="form-label">
                    Question (Front)
                  </label>
                  <span className="char-counter">{question.length}/200</span>
                </div>
                <textarea
                  id="flashcard-question-input"
                  className="form-textarea"
                  rows={3}
                  placeholder="Write a prompt or concept question to test your memory..."
                  value={question}
                  onChange={(event) => {
                    setQuestion(event.target.value)
                    if (errorMessage) {
                      setErrorMessage('')
                    }
                  }}
                />
              </div>

              <div className="form-field">
                <div className="form-label-row">
                  <label htmlFor="flashcard-answer-input" className="form-label">
                    Answer (Back)
                  </label>
                  <span className="char-counter">{answer.length}/500</span>
                </div>
                <textarea
                  id="flashcard-answer-input"
                  className="form-textarea"
                  rows={4}
                  placeholder="Write the clear explanation or answer you want to recall..."
                  value={answer}
                  onChange={(event) => {
                    setAnswer(event.target.value)
                    if (errorMessage) {
                      setErrorMessage('')
                    }
                  }}
                />
              </div>

              {errorMessage && (
                <p className="form-error" role="alert">
                  {errorMessage}
                </p>
              )}

              <div className="form-actions">
                <button type="submit" className="btn-primary">
                  {isEditing ? 'Save Changes' : 'Add Flashcard'}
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

        {flashcards.length === 0 ? (
          <div className="empty-shelf-card">
            <div className="empty-shelf-icon empty-shelf-icon--peach" aria-hidden="true">
              🧠
            </div>
            <h4 className="empty-shelf-title">
              Give your memory something to work with.
            </h4>
            <p className="empty-shelf-description">
              {hasSubjects
                ? 'Click "+ Add Flashcard" above to create your first question-and-answer card for active recall.'
                : 'Once you create a learning shelf in My Learning Shelf, you can build flashcards and practice active recall here.'}
            </p>
          </div>
        ) : filteredFlashcards.length === 0 ? (
          <div className="empty-shelf-card">
            <div className="empty-shelf-icon empty-shelf-icon--lavender" aria-hidden="true">
              🔍
            </div>
            <h4 className="empty-shelf-title">
              No flashcards in {selectedFilterSubject ? selectedFilterSubject.name : 'this subject'} yet
            </h4>
            <p className="empty-shelf-description">
              Add a flashcard for this subject or switch the filter back to "All Subjects" to revise your cards.
            </p>
          </div>
        ) : (
          <div className="recall-viewer">
            <div className="recall-counter-row">
              <span className="recall-card-counter">
                Card {safeIndex + 1} of {filteredFlashcards.length}
              </span>
            </div>

            <div className="flashcard-scene">
              <button
                type="button"
                className={`flashcard-flipper ${isFlipped ? 'is-flipped' : ''}`}
                onClick={handleFlipCard}
                aria-pressed={isFlipped}
                aria-label={
                  isFlipped
                    ? 'Flashcard answer side. Click to see question.'
                    : 'Flashcard question side. Click to reveal answer.'
                }
              >
                <div className="flashcard-face flashcard-face--front">
                  <div className="flashcard-face-header">
                    <span className="flashcard-side-label">QUESTION</span>
                    <span className="flashcard-subject-pill">
                      {currentCardSubject ? currentCardSubject.name : 'Unknown Subject'}
                    </span>
                  </div>

                  <p className="flashcard-face-text">{currentCard.question}</p>

                  <span className="flashcard-hint">Click to reveal answer</span>
                </div>

                <div className="flashcard-face flashcard-face--back">
                  <div className="flashcard-face-header">
                    <span className="flashcard-side-label">ANSWER</span>
                    <span className="flashcard-subject-pill">
                      {currentCardSubject ? currentCardSubject.name : 'Unknown Subject'}
                    </span>
                  </div>

                  <p className="flashcard-face-text">{currentCard.answer}</p>

                  <span className="flashcard-hint">Click to see question</span>
                </div>
              </button>
            </div>

            <div className="recall-controls-bar">
              <div className="recall-nav-buttons">
                <button
                  type="button"
                  className="recall-nav-btn"
                  onClick={handlePreviousCard}
                  disabled={safeIndex === 0}
                >
                  ← Previous
                </button>
                <button
                  type="button"
                  className="recall-nav-btn"
                  onClick={handleNextCard}
                  disabled={safeIndex >= filteredFlashcards.length - 1}
                >
                  Next →
                </button>
              </div>

              <div className="subject-card-actions">
                <button
                  type="button"
                  className="card-action-btn"
                  onClick={() => handleStartEdit(currentCard)}
                >
                  Edit
                </button>
                <button
                  type="button"
                  className="card-action-btn card-action-btn--delete"
                  onClick={() => handleDelete(currentCard)}
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        )}
      </section>
    </section>
  )
}

export default RecallRoom
