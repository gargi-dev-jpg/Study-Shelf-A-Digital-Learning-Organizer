import { useState, useEffect } from 'react';

const VIEW_PREF_KEY = 'study_shelf_view_pref';

export const useViewPreference = () => {
  const [viewMode, setViewMode] = useState(() => {
    return localStorage.getItem(VIEW_PREF_KEY) || 'shelf'; // 'shelf', 'grid', 'list'
  });

  useEffect(() => {
    localStorage.setItem(VIEW_PREF_KEY, viewMode);
  }, [viewMode]);

  return [viewMode, setViewMode];
};
