import { useReducer, useEffect } from 'react';

const STORAGE_KEY = 'study_shelf_data';
const SCHEMA_VERSION = 1;

const INITIAL_DUMMY_DATA = {
  version: SCHEMA_VERSION,
  subjects: [
    { id: 's1', title: 'Computer Science', color: 'blue', createdAt: Date.now() },
    { id: 's2', title: 'Mathematics', color: 'red', createdAt: Date.now() - 1000 },
    { id: 's3', title: 'History', color: 'green', createdAt: Date.now() - 2000 },
  ],
  resources: [
    {
      id: 'r1',
      subjectId: 's1',
      title: 'Lecture 1: React Basics',
      type: 'note',
      tags: ['react', 'fundamentals'],
      isBookmarked: true,
      isRead: true,
      createdAt: Date.now(),
      checklist: [
        { id: 'c1', text: 'Watch video', isCompleted: true },
        { id: 'c2', text: 'Read docs', isCompleted: false },
      ]
    },
    {
      id: 'r2',
      subjectId: 's1',
      title: 'useReducer Pattern',
      type: 'link',
      tags: ['react', 'advanced'],
      isBookmarked: false,
      isRead: false,
      createdAt: Date.now() - 1000,
      checklist: []
    },
    {
      id: 'r3',
      subjectId: 's2',
      title: 'Calculus Assignment 2',
      type: 'file',
      tags: ['calculus', 'assignment'],
      isBookmarked: true,
      isRead: false,
      createdAt: Date.now() - 2000,
      checklist: [
        { id: 'c3', text: 'Part A', isCompleted: true },
        { id: 'c4', text: 'Part B', isCompleted: false },
      ]
    },
    {
      id: 'r4',
      subjectId: 's3',
      title: 'World War II Summary',
      type: 'note',
      tags: ['ww2', 'summary'],
      isBookmarked: false,
      isRead: true,
      createdAt: Date.now() - 3000,
      checklist: []
    }
  ]
};

const libraryReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_SUBJECT':
      return { ...state, subjects: [...state.subjects, action.payload] };
    
    case 'EDIT_SUBJECT':
      return {
        ...state,
        subjects: state.subjects.map(s => s.id === action.payload.id ? { ...s, ...action.payload.updates } : s)
      };
      
    case 'DELETE_SUBJECT':
      return {
        ...state,
        subjects: state.subjects.filter(s => s.id !== action.payload.id),
        resources: state.resources.filter(r => r.subjectId !== action.payload.id) // Cascade delete
      };
      
    case 'ADD_RESOURCE':
      return { ...state, resources: [...state.resources, action.payload] };
      
    case 'EDIT_RESOURCE':
      return {
        ...state,
        resources: state.resources.map(r => r.id === action.payload.id ? { ...r, ...action.payload.updates } : r)
      };
      
    case 'DELETE_RESOURCE':
      return { ...state, resources: state.resources.filter(r => r.id !== action.payload.id) };
      
    case 'TOGGLE_BOOKMARK':
      return {
        ...state,
        resources: state.resources.map(r => r.id === action.payload.id ? { ...r, isBookmarked: !r.isBookmarked } : r)
      };
      
    case 'TOGGLE_READ_STATUS':
      return {
        ...state,
        resources: state.resources.map(r => r.id === action.payload.id ? { ...r, isRead: !r.isRead } : r)
      };
      
    case 'TOGGLE_CHECKLIST_ITEM':
      return {
        ...state,
        resources: state.resources.map(r => {
          if (r.id === action.payload.resourceId) {
            return {
              ...r,
              checklist: r.checklist.map(c => 
                c.id === action.payload.itemId ? { ...c, isCompleted: !c.isCompleted } : c
              )
            };
          }
          return r;
        })
      };

    case 'IMPORT_DATA':
      return { ...action.payload, version: SCHEMA_VERSION };
      
    case 'CLEAR_DATA':
      return { version: SCHEMA_VERSION, subjects: [], resources: [] };
      
    default:
      return state;
  }
};

export const useStudyLibrary = () => {
  const [state, dispatch] = useReducer(libraryReducer, null, () => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (parsed.version === SCHEMA_VERSION) {
          return parsed;
        }
        // Handle migrations here if SCHEMA_VERSION increases in the future
      }
    } catch (e) {
      console.error('Error loading data from localStorage', e);
    }
    return INITIAL_DUMMY_DATA;
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      if (e.name === 'QuotaExceededError') {
        console.error('LocalStorage quota exceeded! Unable to save data.');
        alert('Storage limit reached! Please delete some resources or clear data in Settings to save changes.');
      } else {
        console.error('Error saving data to localStorage', e);
      }
    }
  }, [state]);

  // Derived calculations (can be used directly or wrapped in useMemo where consumed)
  const getSubjectProgress = (subjectId) => {
    const subjectResources = state.resources.filter(r => r.subjectId === subjectId);
    if (subjectResources.length === 0) return { read: 0, total: 0, percentage: 0 };
    const read = subjectResources.filter(r => r.isRead).length;
    const total = subjectResources.length;
    return {
      read,
      total,
      percentage: Math.round((read / total) * 100)
    };
  };

  return { state, dispatch, getSubjectProgress };
};
