import React, { useState } from 'react';
import ConfigGenerator from './components/ConfigGenerator';
import PortForwarding from './components/PortForwarding';
import TerminalOutput from './components/TerminalOutput';

function App() {
  const [script, setScript] = useState('');

  const handleGenerate = (newScript) => {
    setScript(newScript);
    // Auto-scroll to terminal
    setTimeout(() => {
      window.scrollTo({
        top: document.body.scrollHeight,
        behavior: 'smooth'
      });
    }, 100);
  };

  return (
    <div className="app-shell">
      <header>
        <div className="logo">
          <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="40" height="40" rx="8" fill="var(--primary-color)"/>
            <path d="M10 20H30M10 14H30M10 26H20" stroke="white" strokeWidth="3" strokeLinecap="round"/>
          </svg>
          <h1>zK-<span>Config</span></h1>
        </div>
        <p className="subtitle">Gerador de Scripts Mikrotik RouterOS</p>
      </header>

      <main>
        <section className="intro">
          <h2>Configure sua rede em segundos</h2>
          <p>Selecione o tipo de configuração, insira os dados e obtenha o script pronto para copiar e colar no seu terminal Mikrotik.</p>
        </section>

        <ConfigGenerator onGenerate={handleGenerate} />
        <PortForwarding onGenerate={handleGenerate} />
        
        <TerminalOutput script={script} />
      </main>

      <footer>
        <p>&copy; 2026 zKrost Network Tools - Modern RB Configurator</p>
      </footer>

      <style dangerouslySetInnerHTML={{ __html: `
        .app-shell {
          display: flex;
          flex-direction: column;
          gap: 2rem;
          max-width: 900px;
          margin: 0 auto;
        }
        header {
          text-align: center;
          margin-bottom: 2rem;
        }
        .logo {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 1rem;
          margin-bottom: 0.5rem;
        }
        .logo h1 {
          font-size: 2.5rem;
          font-weight: 800;
          letter-spacing: -1px;
        }
        .logo h1 span {
          color: var(--primary-color);
        }
        .subtitle {
          color: var(--text-dim);
          font-size: 1.1rem;
          font-weight: 500;
        }
        .intro {
          margin-bottom: 3rem;
          text-align: center;
        }
        .intro h2 {
          font-size: 1.8rem;
          margin-bottom: 1rem;
          background: linear-gradient(90deg, #fff, var(--primary-color));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        .intro p {
          color: var(--text-dim);
          line-height: 1.6;
          max-width: 600px;
          margin: 0 auto;
        }
        footer {
          margin-top: 4rem;
          padding-bottom: 2rem;
          text-align: center;
          color: var(--text-dim);
          font-size: 0.9rem;
          border-top: 1px solid var(--border-color);
          padding-top: 2rem;
        }
        
        /* Mobile adjustments */
        @media (max-width: 768px) {
          .logo h1 {
            font-size: 2rem;
          }
          .intro h2 {
            font-size: 1.5rem;
          }
        }
      `}} />
    </div>
  );
}

export default App;
