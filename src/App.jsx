import { useEffect, useState } from 'react'
import './App.css'
import Sidebar from './components/Sidebar.jsx'
import LearningShelf from './components/LearningShelf.jsx'
import ResourceVault from './components/ResourceVault.jsx'
import LearningRoadmap from './components/LearningRoadmap.jsx'
import RecallRoom from './components/RecallRoom.jsx'
import LearningInsights from './components/LearningInsights.jsx'

const STORAGE_KEYS = {
  subjects: 'studyShelf_subjects',
  resources: 'studyShelf_resources',
  topics: 'studyShelf_topics',
  flashcards: 'studyShelf_flashcards',
}

// Safely read and parse a saved array from LocalStorage
function loadSavedArray(storageKey) {
  try {
    const savedValue = localStorage.getItem(storageKey)
    if (!savedValue) {
      return []
    }

    const parsedValue = JSON.parse(savedValue)
    return Array.isArray(parsedValue) ? parsedValue : []
  } catch {
    return []
  }
}

function App() {
  // Track which section is currently open; default to My Learning Shelf
  const [activePage, setActivePage] = useState('shelf')

  // Load persisted data via lazy initialization before the first render
  const [subjects, setSubjects] = useState(() =>
    loadSavedArray(STORAGE_KEYS.subjects)
  )
  const [resources, setResources] = useState(() =>
    loadSavedArray(STORAGE_KEYS.resources)
  )
  const [topics, setTopics] = useState(() =>
    loadSavedArray(STORAGE_KEYS.topics)
  )
  const [flashcards, setFlashcards] = useState(() =>
    loadSavedArray(STORAGE_KEYS.flashcards)
  )

  // Track non-blocking browser storage write failures
  const [storageError, setStorageError] = useState('')

  function saveArrayToStorage(storageKey, items) {
    try {
      localStorage.setItem(storageKey, JSON.stringify(items))
      setStorageError((prevError) => (prevError ? '' : prevError))
    } catch {
      setStorageError(
        'Unable to save changes to browser storage. Your latest changes may not survive a page refresh.'
      )
    }
  }

  // Automatically save each module array to LocalStorage whenever it changes
  useEffect(() => {
    saveArrayToStorage(STORAGE_KEYS.subjects, subjects)
  }, [subjects])

  useEffect(() => {
    saveArrayToStorage(STORAGE_KEYS.resources, resources)
  }, [resources])

  useEffect(() => {
    saveArrayToStorage(STORAGE_KEYS.topics, topics)
  }, [topics])

  useEffect(() => {
    saveArrayToStorage(STORAGE_KEYS.flashcards, flashcards)
  }, [flashcards])

  // Delete a subject along with all resources, roadmap topics, and flashcards linked to it
  function handleDeleteSubject(subjectId) {
    setSubjects(subjects.filter((subject) => subject.id !== subjectId))
    setResources(resources.filter((resource) => resource.subjectId !== subjectId))
    setTopics(topics.filter((topic) => topic.subjectId !== subjectId))
    setFlashcards(flashcards.filter((card) => card.subjectId !== subjectId))
  }

  return (
    <div className="app-layout">
      <Sidebar activePage={activePage} onSelectPage={setActivePage} />

      <main className="main-content">
        {storageError && (
          <div className="vault-notice-card" role="alert">
            <strong>Storage warning:</strong> {storageError}
          </div>
        )}

        {activePage === 'shelf' && (
          <LearningShelf
            subjects={subjects}
            setSubjects={setSubjects}
            topics={topics}
            onDeleteSubject={handleDeleteSubject}
          />
        )}
        {activePage === 'vault' && (
          <ResourceVault
            subjects={subjects}
            resources={resources}
            setResources={setResources}
          />
        )}
        {activePage === 'roadmap' && (
          <LearningRoadmap
            subjects={subjects}
            topics={topics}
            setTopics={setTopics}
          />
        )}
        {activePage === 'recall' && (
          <RecallRoom
            subjects={subjects}
            flashcards={flashcards}
            setFlashcards={setFlashcards}
          />
        )}
        {activePage === 'insights' && (
          <LearningInsights
            subjects={subjects}
            resources={resources}
            topics={topics}
            flashcards={flashcards}
          />
        )}
      </main>
    </div>
  )
}

export default App
