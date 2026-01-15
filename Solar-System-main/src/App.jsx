import React, { useState, Suspense } from 'react';
import Home from './pages/Home';
import './App.css';

/**
 * App Component
 * Root application component with routing support
 */
function App() {
  const [currentPage, setCurrentPage] = useState('home');

  // Navigate to Saturn viewer
  const navigateToSaturn = () => {
    setCurrentPage('saturn');
    window.scrollTo(0, 0);
  };

  // Navigate back to home
  const navigateToHome = () => {
    setCurrentPage('home');
    window.scrollTo(0, 0);
  };

  return (
    <div className="App">
      {currentPage === 'home' ? (
        <Home onSaturnNavigate={navigateToSaturn} />
      ) : (
        <Suspense fallback={<div style={{color: '#fff', textAlign: 'center', marginTop: '50vh'}}>Loading Saturn Viewer...</div>}>
          <SaturnPage onBackNavigate={navigateToHome} />
        </Suspense>
      )}
    </div>
  );
}

// Lazy load Saturn component
const SaturnPage = React.lazy(() => import('./pages/SaturnPage'));

export default App;
