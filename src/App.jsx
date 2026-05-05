import React, { useState, useEffect } from 'react';
import Controller from './components/Controller';
import Overlay from './components/Overlay';

function App() {
  const [view, setView] = useState(window.location.hash.replace('#', '') || 'controller');

  useEffect(() => {
    const handleHashChange = () => {
      setView(window.location.hash.replace('#', '') || 'controller');
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  return (
    <div className="app-container">
      {view === 'controller' && <Controller />}
      {view === 'overlay' && <Overlay />}
    </div>
  );
}

export default App;
