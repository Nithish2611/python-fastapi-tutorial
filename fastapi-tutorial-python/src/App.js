import React, { useState } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import Tutorial from './components/Tutorial';
import { tutorials } from './data/tutorials';
import './styles/App.css';

function App() {
  const [activeTutorial, setActiveTutorial] = useState(null);

  const handleSelectTutorial = (id) => {
    setActiveTutorial(id);
  };

  const currentTutorial = tutorials.find(t => t.id === activeTutorial);

  // Calculate serialized number (position in sorted array)
  const sortedTutorials = [...tutorials].sort((a, b) => a.id - b.id);
  const serialNumber = currentTutorial
    ? sortedTutorials.findIndex(t => t.id === currentTutorial.id) + 1
    : null;

  return (
    <div className="App">
      <Header />
      <div className="main-container">
        <Sidebar
          tutorials={tutorials}
          activeTutorial={activeTutorial}
          onSelectTutorial={handleSelectTutorial}
        />
        <main className="main-content">
          <Tutorial
            tutorial={currentTutorial}
            serialNumber={serialNumber}
          />
        </main>
      </div>
    </div>
  );
}

export default App;
