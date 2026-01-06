import React from 'react';
import CodeBlock from './CodeBlock';

const Tutorial = ({ tutorial, serialNumber }) => {
  if (!tutorial) {
    return (
      <div className="tutorial-content welcome-screen">
        <div className="welcome-content">
          <h1>🚀 Welcome to FastAPI Tutorial</h1>
          <p className="welcome-subtitle">Learn FastAPI with 120+ interactive examples and explanations</p>
          <div className="welcome-features">
            <div className="feature-item">
              <span className="feature-icon">💻</span>
              <h3>Interactive Code Editor</h3>
              <p>Try code examples in VSCode-style editor</p>
            </div>
            <div className="feature-item">
              <span className="feature-icon">🔍</span>
              <h3>Search & Filter</h3>
              <p>Quickly find topics with the search bar</p>
            </div>
            <div className="feature-item">
              <span className="feature-icon">📚</span>
              <h3>Bilingual Learning</h3>
              <p>Explanations in English and Tanglish</p>
            </div>
          </div>
          <p className="get-started">👈 Select a topic from the sidebar to get started!</p>
        </div>
      </div>
    );
  }

  const { content } = tutorial;
  const hasContent = content.answer || content.code || content.explanation;

  return (
    <div className="tutorial-content">
      <div className="tutorial-header">
        <span className="tutorial-badge">Question {serialNumber}</span>
        <span className="tutorial-category">{tutorial.category}</span>
      </div>

      <h1>{tutorial.title}</h1>

      {!hasContent && (
        <div className="coming-soon">
          <h3>📝 Content Coming Soon</h3>
          <p>This tutorial is being prepared. Check back later for the complete explanation and code examples!</p>
        </div>
      )}

      {content.answer && (
        <div className="section">
          <p className="answer-text">{content.answer}</p>
        </div>
      )}

      {content.points && (
        <ul className="points-list">
          {content.points.map((point, index) => (
            <li key={index}>{point}</li>
          ))}
        </ul>
      )}

      {content.code && (
        <div className="section">
          <h3>💻 Code Example:</h3>
          <CodeBlock code={content.code} />
        </div>
      )}

      {content.runCommand && (
        <div className="section command-section">
          <h3>▶ Run with:</h3>
          <code className="command-box">{content.runCommand}</code>
        </div>
      )}

      {content.steps && (
        <div className="section">
          <h3>📋 Steps:</h3>
          <ol className="steps-list">
            {content.steps.map((step, index) => (
              <li key={index}>{step}</li>
            ))}
          </ol>
        </div>
      )}

      {content.explanation && (
        <div className="section explanation-section">
          <h3>💡 Explanation (Tamil-English):</h3>
          <p className="explanation-text">{content.explanation}</p>
        </div>
      )}

      <div className="navigation-buttons">
        <button className="nav-btn prev-btn">❮ Previous</button>
        <button className="nav-btn next-btn">Next ❯</button>
      </div>
    </div>
  );
};

export default Tutorial;
