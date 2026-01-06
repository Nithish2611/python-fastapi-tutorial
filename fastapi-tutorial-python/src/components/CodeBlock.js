import React, { useState } from 'react';
import { Light as SyntaxHighlighter } from 'react-syntax-highlighter';
import python from 'react-syntax-highlighter/dist/esm/languages/hljs/python';
import vscDarkPlus from 'react-syntax-highlighter/dist/esm/styles/hljs/vs2015';
import TryItEditor from './TryItEditor';

SyntaxHighlighter.registerLanguage('python', python);

const CodeBlock = ({ code, language = 'python', showTryIt = true }) => {
  const [copied, setCopied] = useState(false);
  const [showEditor, setShowEditor] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <>
      <div className="code-block-container">
        <div className="code-header">
          <span className="code-label">💻 Code Example</span>
          <button className="copy-btn" onClick={handleCopy}>
            {copied ? '✓ Copied!' : '📋 Copy'}
          </button>
        </div>
        <SyntaxHighlighter
          language={language}
          style={vscDarkPlus}
          customStyle={{
            margin: 0,
            fontSize: '14px',
            padding: '20px'
          }}
        >
          {code}
        </SyntaxHighlighter>
        {showTryIt && (
          <button className="try-it-btn" onClick={() => setShowEditor(true)}>
            ▶ Try it Yourself
          </button>
        )}
      </div>

      {showEditor && (
        <TryItEditor
          initialCode={code}
          onClose={() => setShowEditor(false)}
        />
      )}
    </>
  );
};

export default CodeBlock;
