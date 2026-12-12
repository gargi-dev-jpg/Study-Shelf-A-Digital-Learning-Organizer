# Study Shelf — A Digital Learning Organizer

Study Shelf is a beginner-friendly, frontend-only ReactJS web application designed to help students organize subjects, collect study resources, plan subject-wise learning roadmaps, revise concepts with flashcards, and track their learning progress in one calm, Creative Bento workspace.

## Problem Statement

Students often scatter study materials across browser bookmarks, scattered folders, paper notes, and generic to-do apps that do not reflect how learning actually works. Study Shelf brings subject organization, resource curation, concept milestones, and active recall together in a focused digital organizer.

## Project Objectives

- Organize learning around subjects rather than generic task checklists.
- Keep study links, videos, and personal notes connected to each subject.
- Break subjects into clear learning milestones (`Unexplored`, `Exploring`, `Understood`).
- Support active recall through interactive question-and-answer flashcards.
- Provide clear, derived progress analytics without external charting or backend complexity.
- Persist user-created data locally in the browser using `localStorage`.

## Modules

1. **My Learning Shelf (`LearningShelf.jsx`)**
   Create, edit, and delete subject shelves with optional descriptions and pastel card colours (`#C4B5FD`, `#FDE68A`, `#A7F3D0`, `#FBC4AB`, `#BFDBFE`), plus automatic roadmap progress bars per subject. Deleting a subject also removes its linked resources, topics, and flashcards after confirmation.
2. **Resource Vault (`ResourceVault.jsx`)**
   Save, filter by subject, edit, and delete study resources across three types: **Video** (`Watch Video`), **Website** (`Open Website`), and **Personal Note** (expandable/collapsible inside the card). Enforces HTTP/HTTPS URL validation and length limits.
3. **Learning Roadmap (`LearningRoadmap.jsx`)**
   Build a vertical, step-by-step milestone roadmap for each subject. Track progress directly from each milestone card (`Unexplored` → `Exploring` → `Understood`), edit or delete steps, and view live completion percentage.
4. **Recall Room (`RecallRoom.jsx`)**
   Create, filter, edit, and delete flashcards linked to subjects. Revise one card at a time with a 3D CSS flip animation between Question (front) and Answer (back), keyboard support, and `Previous` / `Next` navigation.
5. **Learning Insights (`LearningInsights.jsx`)**
   A read-only analytics dashboard displaying total subjects, resources, understood concepts, and flashcards, an overall `conic-gradient` circular progress indicator, resource-type distribution bars, subject-wise progress bars, and compact shelf summaries.

## Technology Stack

- **ReactJS** (Functional Components, `useState`, `useEffect`, Props)
- **JavaScript (ES6)** (`map`, `filter`, `find`, `some`, `JSON.parse`, `JSON.stringify`)
- **HTML5 via JSX**
- **Vanilla CSS3** (CSS Variables, CSS Grid, Flexbox, `conic-gradient()`, 3D `rotateY` card flip, media queries)
- **Vite** (Development server & production bundler)
- **Browser `localStorage`** (Client-side data persistence)

## Folder Structure

```text
study-shelf/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Sidebar.jsx
│   │   ├── LearningShelf.jsx
│   │   ├── ResourceVault.jsx
│   │   ├── LearningRoadmap.jsx
│   │   ├── RecallRoom.jsx
│   │   └── LearningInsights.jsx
│   ├── App.jsx
│   ├── App.css
│   └── main.jsx
├── index.html
├── package.json
└── README.md
```

## Architecture & State Management

- **Centralized State in `App.jsx`**: `App.jsx` owns `activePage`, `subjects`, `resources`, `topics`, and `flashcards`, passing required state and update handlers down to each module via props.
- **ID-Based Relationships**: Resources, roadmap topics, and flashcards store a numeric `subjectId` referencing `subject.id`. Subject names and progress values are looked up or calculated dynamically so renaming or deleting a subject updates every module consistently.
- **Conditional Navigation**: `Sidebar.jsx` updates `activePage` in `App.jsx`, rendering one active module at a time without React Router or page reloads.

## LocalStorage Persistence

`App.jsx` persists the four core data arrays using dedicated keys:

- `studyShelf_subjects`
- `studyShelf_resources`
- `studyShelf_topics`
- `studyShelf_flashcards`

- **Loading**: Each `useState` hook uses lazy initialization (`() => loadSavedArray(...)`) with `try-catch`, `JSON.parse()`, and `Array.isArray()` so saved data loads safely before the first render.
- **Saving**: Four `useEffect` hooks synchronize changes to `localStorage.setItem()` with `JSON.stringify()` and `try-catch` error handling.
- **Derived Data**: Progress bars, counts, and Learning Insights metrics are calculated on render rather than stored separately.

## Running the Project Locally

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
3. Build for production:
   ```bash
   npm run build
   ```
4. Run the linter:
   ```bash
   npm run lint
   ```

## Current Limitations

- **Frontend-Only Storage**: Data is stored only in the current browser's `localStorage`; clearing browser site data removes saved items, and data does not sync across devices or browsers.
- **No Backend or Authentication**: There is no server database, user account system, or cloud backup.
- **No Advanced Study Features**: Spaced repetition scheduling, timers, quizzes, and report exports are not part of this version.
