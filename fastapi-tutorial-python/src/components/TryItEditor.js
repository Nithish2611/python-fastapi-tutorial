import React, { useState } from 'react';
import Editor from 'react-simple-code-editor';
import Prism from 'prismjs';
import 'prismjs/components/prism-python';

const TryItEditor = ({ initialCode, onClose }) => {
  const [code, setCode] = useState(initialCode);
  const [output, setOutput] = useState('');
  const [isRunning, setIsRunning] = useState(false);

  const highlight = (code) => {
    return Prism.highlight(code, Prism.languages.python, 'python');
  };

  const runCode = () => {
    setIsRunning(true);
    setOutput('');

    setTimeout(() => {
      try {
        const printStatements = code.match(/print\((.*?)\)/g);
        if (printStatements) {
          const results = printStatements.map(statement => {
            const content = statement.match(/print\((.*?)\)/)[1];
            return content.replace(/['"]/g, '');
          });
          setOutput(results.join('\n'));
        } else {
          setOutput('✓ Code executed successfully!\n\nNote: This is a demo editor. For full Python execution, run code locally.');
        }
      } catch (error) {
        setOutput(`❌ Error: ${error.message}`);
      }
      setIsRunning(false);
    }, 500);
  };

  return (
    <div className="tryit-overlay">
      <div className="tryit-container">
        {/* VSCode-style Header */}
        <div className="tryit-header">
          <div className="header-left">
            <span className="file-icon">📄</span>
            <span className="file-name">main.py</span>
          </div>
          <button className="close-btn" onClick={onClose}>✕</button>
        </div>

        {/* Editor Area */}
        <div className="tryit-body">
          <div className="editor-section">
            <div className="editor-tabs">
              <div className="tab active">
                <span>main.py</span>
              </div>
            </div>
            <Editor
              value={code}
              onValueChange={setCode}
              highlight={highlight}
              padding={20}
              className="vscode-editor"
              style={{
                fontFamily: '"Fira Code", "Consolas", "Monaco", monospace',
                fontSize: 14,
                lineHeight: 1.6,
                backgroundColor: '#1e1e1e',
                color: '#d4d4d4',
                minHeight: '400px'
              }}
            />
          </div>

          {/* Output Terminal */}
          <div className="terminal-section">
            <div className="terminal-header">
              <span>▶ OUTPUT</span>
              <button className="clear-btn" onClick={() => setOutput('')}>Clear</button>
            </div>
            <div className="terminal-output">
              <pre>{output || '> Waiting for execution...'}</pre>
            </div>
          </div>
        </div>

        {/* Action Bar */}
        <div className="tryit-footer">
          <button
            className="run-btn"
            onClick={runCode}
            disabled={isRunning}
          >
            {isRunning ? '⏳ Running...' : '▶ Run Code'}
          </button>
          <button className="reset-btn" onClick={() => setCode(initialCode)}>
            ↻ Reset Code
          </button>
        </div>
      </div>
    </div>
  );
};

export default TryItEditor;
