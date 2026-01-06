import React, { useState } from 'react';

const Sidebar = ({ tutorials, activeTutorial, onSelectTutorial }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [collapsedCategories, setCollapsedCategories] = useState({});

  // Group tutorials by category
  const categories = tutorials.reduce((acc, tutorial) => {
    const cat = tutorial.category;
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(tutorial);
    return acc;
  }, {});

  // Filter tutorials based on search
  const filteredCategories = Object.keys(categories).reduce((acc, category) => {
    const filtered = categories[category].filter(tutorial =>
      tutorial.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      category.toLowerCase().includes(searchQuery.toLowerCase())
    );
    if (filtered.length > 0) {
      acc[category] = filtered;
    }
    return acc;
  }, {});

  const toggleCategory = (category) => {
    setCollapsedCategories(prev => ({
      ...prev,
      [category]: !prev[category]
    }));
  };

  const handleSelectTutorial = (id) => {
    onSelectTutorial(id);
    // Scroll main content to top
    const mainContent = document.querySelector('.main-content');
    if (mainContent) {
      mainContent.scrollTop = 0;
    }
    // Also scroll window to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h2 className="sidebar-title">FastAPI Tutorial</h2>
        <div className="tutorial-count">{tutorials.length} Questions</div>
      </div>

      {/* Search Bar */}
      <div className="search-container">
        <input
          type="text"
          className="search-input"
          placeholder="🔍 Search tutorials..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        {searchQuery && (
          <button className="clear-search" onClick={() => setSearchQuery('')}>
            ✕
          </button>
        )}
      </div>

      <div className="sidebar-content">
        {Object.keys(filteredCategories).sort().map(category => {
          const isCollapsed = collapsedCategories[category];
          const tutorialsInCategory = filteredCategories[category].sort((a, b) => a.id - b.id);

          // Calculate serialized index for each tutorial
          let serialNumber = 0;

          return (
            <div key={category} className="sidebar-section">
              <button
                className="sidebar-category"
                onClick={() => toggleCategory(category)}
              >
                <span className="category-icon">{isCollapsed ? '▶' : '▼'}</span>
                <span className="category-name">{category}</span>
                <span className="category-badge">{tutorialsInCategory.length}</span>
              </button>

              {!isCollapsed && (
                <div className="category-items">
                  {tutorialsInCategory.map((tutorial, index) => {
                    // Find the position of this tutorial in the full sorted list
                    const allTutorials = tutorials.sort((a, b) => a.id - b.id);
                    const globalIndex = allTutorials.findIndex(t => t.id === tutorial.id) + 1;

                    return (
                      <button
                        key={tutorial.id}
                        className={`sidebar-item ${activeTutorial === tutorial.id ? 'active' : ''}`}
                        onClick={() => handleSelectTutorial(tutorial.id)}
                      >
                        <span className="item-number">{globalIndex}</span>
                        <span className="item-title">{tutorial.title}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}

        {Object.keys(filteredCategories).length === 0 && (
          <div className="no-results">
            <p>No tutorials found</p>
            <small>Try a different search term</small>
          </div>
        )}
      </div>
    </aside>
  );
};

export default Sidebar;
