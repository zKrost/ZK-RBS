import React, { useState } from 'react';

const PortForwarding = ({ onGenerate }) => {
  const [formData, setFormData] = useState({
    publicIp: '',
    privateIp: '',
    port: '',
    protocol: 'tcp',
    comment: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const generateScript = () => {
    const script = `# Regra de NAT: Redirecionamento de Porta\n` +
                   `/ip firewall nat add action=dst-nat chain=dstnat comment="${formData.comment}" ` +
                   `dst-address=${formData.publicIp} dst-port=${formData.port} protocol=${formData.protocol} ` +
                   `to-addresses=${formData.privateIp} to-ports=${formData.port}`;
    onGenerate(script);
  };

  return (
    <div className="card">
      <h3>Redirecionamento de Portas (NAT)</h3>
      <div className="form-container" style={{ marginTop: '1.5rem' }}>
        <div className="form-grid">
          <div className="input-group">
            <label htmlFor="publicIp">IP Público</label>
            <input id="publicIp" name="publicIp" value={formData.publicIp} onChange={handleChange} placeholder="1.2.3.4" />
          </div>
          <div className="input-group">
            <label htmlFor="privateIp">IP Privado (Servidor)</label>
            <input id="privateIp" name="privateIp" value={formData.privateIp} onChange={handleChange} placeholder="192.168.1.10" />
          </div>
          <div className="input-group">
            <label htmlFor="port">Porta (Ex: 80, 443, 3389)</label>
            <input id="port" name="port" value={formData.port} onChange={handleChange} placeholder="80" />
          </div>
          <div className="input-group">
            <label htmlFor="protocol">Protocolo</label>
            <select id="protocol" name="protocol" value={formData.protocol} onChange={handleChange}>
              <option value="tcp">TCP</option>
              <option value="udp">UDP</option>
            </select>
          </div>
        </div>
        <div className="input-group full-width" style={{ marginTop: '1rem' }}>
          <label htmlFor="comment">Comentário</label>
          <input id="comment" name="comment" value={formData.comment} onChange={handleChange} placeholder="Redirecionamento" />
        </div>
        
        <button className="generate-btn" onClick={generateScript}>
          Gerar Regra de NAT
        </button>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .card h3 {
          color: var(--primary-color);
          font-weight: 700;
          letter-spacing: 0.5px;
          text-transform: uppercase;
          font-size: 1.1rem;
        }
      `}} />
    </div>
  );
};

export default PortForwarding;
