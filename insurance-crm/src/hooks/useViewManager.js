import { useState } from 'react';

export function useViewManager() {
  const [activeView, setActiveView] = useState('clients');

  const handleNavigate = (view) => {
    setActiveView(view);
  };

  return {
    activeView,
    handleNavigate
  };
}
