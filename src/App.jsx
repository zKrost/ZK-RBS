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

    </div>
  );
}

export default App;
