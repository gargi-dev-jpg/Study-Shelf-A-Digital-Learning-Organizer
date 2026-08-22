import React, { useRef } from 'react';
import { Sun, Moon, Monitor } from 'lucide-react';
import '../styles/SettingsView.css';

const SettingsView = ({ state, dispatch, theme, setTheme }) => {
  const fileInputRef = useRef(null);

  const handleExport = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(state));
    const downloadAnchorNode = document.createElement('a');
    downloadAnchorNode.setAttribute("href",     dataStr);
    downloadAnchorNode.setAttribute("download", "studyshelf_backup.json");
    document.body.appendChild(downloadAnchorNode); // required for firefox
    downloadAnchorNode.click();
    downloadAnchorNode.remove();
  };

  const handleImport = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const importedData = JSON.parse(event.target.result);
        if (importedData.subjects && importedData.resources) {
          dispatch({ type: 'IMPORT_DATA', payload: importedData });
          alert('Data imported successfully!');
        } else {
          alert('Invalid backup file format.');
        }
      } catch (err) {
        console.error("Error parsing JSON:", err);
        alert('Error parsing JSON file.');
      }
    };
    reader.readAsText(file);
  };

  const handleClearData = () => {
    if (window.confirm('Are you sure you want to delete ALL library, subject, and progress data permanently? This action cannot be undone.')) {
      dispatch({ type: 'CLEAR_DATA' });
      alert('All data has been cleared.');
    }
  };

  return (
    <div className="settings-page">
      <div className="settings-header">
        <h1>Settings</h1>
      </div>

      <div className="settings-container">
        <section className="settings-section">
          <h2>Appearance Preferences</h2>
          <div className="settings-block">
            <label className="settings-label">Theme Mode</label>
            <div className="theme-options flex gap-4">
              <button 
                className={`theme-btn flex items-center gap-2 ${theme === 'light' ? 'active' : ''}`}
                onClick={() => setTheme('light')}
              >
                <Sun size={18} /> Light {theme === 'light' ? '(selected)' : ''}
              </button>
              <button 
                className={`theme-btn flex items-center gap-2 ${theme === 'dark' ? 'active' : ''}`}
                onClick={() => setTheme('dark')}
              >
                <Moon size={18} /> Dark {theme === 'dark' ? '(selected)' : ''}
              </button>
              <button 
                className={`theme-btn flex items-center gap-2 ${theme === 'system' ? 'active' : ''}`}
                onClick={() => setTheme('system')}
              >
                <Monitor size={18} /> System Default {theme === 'system' ? '(selected)' : ''}
              </button>
            </div>
          </div>
        </section>

        <section className="settings-section">
          <h2>Data Management</h2>
          <div className="settings-block">
            <div className="data-actions-row flex gap-4">
              <button className="btn-secondary flex-1" onClick={handleExport}>
                Export Library Data (JSON)
              </button>
              <input 
                type="file" 
                accept=".json" 
                style={{display: 'none'}} 
                ref={fileInputRef}
                onChange={handleImport}
              />
              <button className="btn-secondary flex-1" onClick={() => fileInputRef.current.click()}>
                Import Data
              </button>
            </div>
            
            <button className="btn-danger-outline btn-full mt-4" onClick={handleClearData}>
              Clear All Local Data (Requires Confirmation)
            </button>
            <p className="settings-help-text mt-4">
              All library, subject, and progress data will be deleted permanently.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
};

export default SettingsView;
