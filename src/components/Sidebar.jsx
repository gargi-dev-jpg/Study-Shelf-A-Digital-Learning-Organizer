// Sidebar navigation items paired with their pastel accent theme
const NAV_ITEMS = [
  { id: 'shelf', label: 'My Learning Shelf', icon: '📚', accent: 'lavender' },
  { id: 'vault', label: 'Resource Vault', icon: '🗂️', accent: 'sky' },
  { id: 'roadmap', label: 'Learning Roadmap', icon: '🗺️', accent: 'mint' },
  { id: 'recall', label: 'Recall Room', icon: '🧠', accent: 'butter' },
  { id: 'insights', label: 'Learning Insights', icon: '📊', accent: 'peach' },
]

function Sidebar({ activePage, onSelectPage }) {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="brand-mark" aria-hidden="true">
          📖
        </div>
        <div>
          <h1 className="brand-title">Study Shelf</h1>
          <p className="brand-tagline">A Digital Learning Organizer</p>
        </div>
      </div>

      <nav className="sidebar-nav" aria-label="Study Shelf sections">
        <span className="nav-section-label">Workspace</span>
        {NAV_ITEMS.map((item) => {
          const isActive = activePage === item.id

          return (
            <button
              key={item.id}
              type="button"
              className={`nav-button ${isActive ? `active accent-${item.accent}` : ''}`}
              onClick={() => onSelectPage(item.id)}
              aria-current={isActive ? 'page' : undefined}
            >
              <span className="nav-icon" aria-hidden="true">
                {item.icon}
              </span>
              <span className="nav-label">{item.label}</span>
            </button>
          )
        })}
      </nav>

      <div className="sidebar-footer">
        Organize subjects, collect resources, plan roadmaps, and revise calmly in one place.
      </div>
    </aside>
  )
}

export default Sidebar
