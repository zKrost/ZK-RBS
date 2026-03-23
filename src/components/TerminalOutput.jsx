import React, { useState } from 'react';

const TerminalOutput = ({ script }) => {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(script);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (!script) return null;

  return (
    <div className="terminal-container">
      <div className="terminal-header">
        <span>RouterOS Console</span>
        <button
          onClick={copyToClipboard}
          className={`copy-btn ${copied ? 'copied' : ''}`}
        >
          {copied ? 'Copiado!' : 'Copiar Script'}
        </button>
      </div>
      <div className="terminal-body">
        <pre><code>{script}</code></pre>
      </div>
      <style dangerouslySetInnerHTML={{
        __html: `
        .terminal-container {
          margin-top: 2rem;
          background: var(--terminal-bg);
          border: 1px solid var(--border-color);
          border-radius: 8px;
          overflow: hidden;
          box-shadow: var(--shadow);
          animation: fadeInUp 0.5s ease-out;
        }
        .terminal-header {
          background: #1a1a1c;
          padding: 0.8rem 1.2rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
          border-bottom: 1px solid var(--border-color);
        }
        .terminal-header span {
          font-family: monospace;
          color: var(--text-dim);
          font-size: 0.9rem;
        }
        .terminal-body {
          padding: 1.5rem;
          max-height: 400px;
          overflow-y: auto;
        }
        pre {
          margin: 0;
          white-space: pre-wrap;
          word-break: break-all;
        }
        code {
          font-family: 'Fira Code', 'Courier New', monospace;
          color: var(--terminal-text);
          font-size: 0.95rem;
          line-height: 1.5;
        }
        .copy-btn {
          background: var(--primary-color);
          color: white;
          border: none;
          padding: 0.4rem 1rem;
          border-radius: 4px;
          font-size: 0.85rem;
          font-weight: 600;
        }
        .copy-btn:hover {
          background: var(--secondary-color);
        }
        .copy-btn.copied {
          background: #2d6a4f;
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}} />
    </div>
  );
};

export default TerminalOutput;
