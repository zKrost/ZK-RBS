import { useState } from 'react';

const ConfigGenerator = ({ onGenerate }) => {
  const [type, setType] = useState('ip30');
  const [formData, setFormData] = useState({
    ip: '',
    network: '',
    gateway: '',
    user: '',
    password: '',
    identity: 'RB750GR3-HENET',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const generateScript = () => {
    let script = '';
    if (type === 'ip30') {
      script = `/system reset-configuration no-defaults=yes skip-backup=yes run-after-reset="# =========================
# IDENTIDADE
# =========================
/system identity set name=${formData.identity}

# =========================
# USUÁRIOS
# =========================
/user add name=henet password=45262244Hh group=full disabled=no
/user remove admin

# =========================
# DNS
# =========================
/ip dns set servers=177.38.244.1,177.38.244.2 allow-remote-requests=yes

# =========================
# INTERFACES COMENTÁRIOS
# =========================
/interface ethernet set ether1 comment=WAN
/interface ethernet set ether2 comment=LAN
/interface ethernet set ether3 comment=LAN
/interface ethernet set ether4 comment=LAN
/interface ethernet set ether5 comment=LAN

# =========================
# BRIDGE LAN
# =========================
/interface bridge add name=REDE-INTERNA protocol-mode=rstp

/interface bridge port
add bridge=REDE-INTERNA interface=ether2
add bridge=REDE-INTERNA interface=ether3
add bridge=REDE-INTERNA interface=ether4
add bridge=REDE-INTERNA interface=ether5

# =========================
# WAN - IP FIXO (ether1)
# =========================
/ip address add address=${formData.ip}/30 interface=ether1
/ip route add gateway=${formData.gateway}

# =========================
# IP LAN
# =========================
/ip address add address=192.168.0.1/24 interface=REDE-INTERNA

# =========================
# DHCP SERVER NA LAN
# =========================
/ip pool add name=LAN-POOL ranges=192.168.0.2-192.168.0.254
/ip dhcp-server add name=DHCP-LAN interface=REDE-INTERNA address-pool=LAN-POOL lease-time=1d disabled=no
/ip dhcp-server network add address=192.168.0.0/24 gateway=192.168.0.1 dns-server=177.38.244.1,177.38.244.2

# =========================
# ADDRESS LIST PARA NAT
# =========================
/ip firewall address-list add list=LAN-NAT address=192.168.0.0/24

# =========================
# NAT
# =========================
/ip firewall nat add chain=srcnat src-address-list=LAN-NAT out-interface=ether1 action=masquerade

# =========================
# SERVIÇOS (SEGURANÇA)
# =========================
/ip service disable ftp
/ip service disable www
/ip service disable api
/ip service disable api-ssl

/ip service set winbox disabled=no address=0.0.0.0/0

# =========================
# ACESSO MAC / WINBOX
# =========================
/tool mac-server set allowed-interface-list=none
/interface list add name=MAC
/interface list member add list=MAC interface=REDE-INTERNA
/tool mac-server mac-winbox set allowed-interface-list=MAC
"`;
    } else {
      script = `/system reset-configuration no-defaults=yes skip-backup=yes run-after-reset="# =========================
# IDENTIDADE
# =========================
/system identity set name=${formData.identity}

# =========================
# USUÁRIOS
# =========================
/user remove admin
/user add name=henet password=45262244Hh group=full

# =========================
# DNS
# =========================
/ip dns set servers=177.38.244.1,177.38.244.2 allow-remote-requests=yes

# =========================
# COMENTÁRIOS DAS INTERFACES
# =========================
/interface ethernet set ether1 comment=WAN
/interface ethernet set ether2 comment=LAN
/interface ethernet set ether3 comment=LAN
/interface ethernet set ether4 comment=LAN
/interface ethernet set ether5 comment=LAN

# =========================
# BRIDGE LAN
# =========================
/interface bridge add name=REDE-INTERNA protocol-mode=rstp

/interface bridge port
add bridge=REDE-INTERNA interface=ether2
add bridge=REDE-INTERNA interface=ether3
add bridge=REDE-INTERNA interface=ether4
add bridge=REDE-INTERNA interface=ether5

# =========================
# WAN - PPPoE (ether1)
# =========================
/interface pppoe-client add name=pppoe-out1 interface=ether1 user=${formData.user} password=${formData.password} add-default-route=yes use-peer-dns=no disabled=no comment=LINK-HENET

# =========================
# IP LAN
# =========================
/ip address add address=192.168.0.1/24 interface=REDE-INTERNA

# =========================
# ADDRESS LIST PARA NAT
# =========================
/ip firewall address-list add list=LAN-NAT address=192.168.100.0/24

# =========================
# NAT
# =========================
/ip firewall nat add chain=srcnat src-address-list=LAN-NAT out-interface=pppoe-out1 action=masquerade

# =========================
# SERVIÇOS (SEGURANÇA)
# =========================
/ip service disable ftp
/ip service disable www
/ip service disable api
/ip service disable api-ssl

/ip service set winbox disabled=no address=0.0.0.0/0

# =========================
# ACESSO MAC / WINBOX
# =========================
/tool mac-server set allowed-interface-list=none
/interface list add name=MAC
/interface list member add list=MAC interface=REDE-INTERNA
/tool mac-server mac-winbox set allowed-interface-list=MAC
"`;
    }
    onGenerate(script);
  };

  return (
    <div className="card">
      <div className="tabs">
        <button 
          className={type === 'ip30' ? 'active' : ''} 
          onClick={() => setType('ip30')}
        >
          IP /30
        </button>
        <button 
          className={type === 'pppoe' ? 'active' : ''} 
          onClick={() => setType('pppoe')}
        >
          PPPoE
        </button>
      </div>

      <div className="form-container">
        {type === 'ip30' ? (
          <div className="form-grid">
            <div className="input-group">
              <label htmlFor="identity">Identidade da RB</label>
              <input id="identity" name="identity" value={formData.identity} onChange={handleChange} placeholder="RB750GR3-HENET" />
            </div>
            <div className="input-group">
              <label htmlFor="ip">Endereço IP (ex: 10.0.0.2)</label>
              <input id="ip" name="ip" value={formData.ip} onChange={handleChange} placeholder="10.0.0.2" />
            </div>
            <div className="input-group">
              <label htmlFor="network">Network (ex: 10.0.0.0)</label>
              <input id="network" name="network" value={formData.network} onChange={handleChange} placeholder="10.0.0.0" />
            </div>
            <div className="input-group">
              <label htmlFor="gateway">Gateway (ex: 10.0.0.1)</label>
              <input id="gateway" name="gateway" value={formData.gateway} onChange={handleChange} placeholder="10.0.0.1" />
            </div>
          </div>
        ) : (
          <div className="form-grid">
            <div className="input-group">
              <label htmlFor="identity">Identidade da RB</label>
              <input id="identity" name="identity" value={formData.identity} onChange={handleChange} placeholder="RB750GR3-HENET" />
            </div>
            <div className="input-group">
              <label htmlFor="user">Usuário PPPoE</label>
              <input id="user" name="user" value={formData.user} onChange={handleChange} placeholder="usuario@provedor" />
            </div>
            <div className="input-group">
              <label htmlFor="password">Senha PPPoE</label>
              <input id="password" name="password" type="password" value={formData.password} onChange={handleChange} placeholder="******" />
            </div>
          </div>
        )}
        
        <button className="generate-btn" onClick={generateScript}>
          Gerar Script de Configuração
        </button>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .card {
          background: var(--card-bg);
          border: 1px solid var(--border-color);
          border-radius: 12px;
          padding: 2rem;
          box-shadow: var(--shadow);
          margin-bottom: 2rem;
        }
        .tabs {
          display: flex;
          gap: 1rem;
          margin-bottom: 2rem;
          border-bottom: 2px solid var(--border-color);
          padding-bottom: 0.5rem;
        }
        .tabs button {
          background: none;
          border: none;
          color: var(--text-dim);
          font-weight: 600;
          padding: 0.5rem 1rem;
          position: relative;
        }
        .tabs button.active {
          color: var(--primary-color);
        }
        .tabs button.active::after {
          content: '';
          position: absolute;
          bottom: -0.6rem;
          left: 0;
          width: 100%;
          height: 3px;
          background: var(--primary-color);
          border-radius: 2px;
        }
        .form-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 1.5rem;
          margin-bottom: 1.5rem;
        }
        .input-group {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }
        .input-group label {
          font-size: 0.9rem;
          color: var(--secondary-color);
          font-weight: 500;
        }
        .full-width {
          grid-column: 1 / -1;
        }
        .generate-btn {
          width: 100%;
          padding: 1rem;
          background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
          color: white;
          border: none;
          border-radius: 8px;
          font-weight: 700;
          font-size: 1.1rem;
          margin-top: 1rem;
          box-shadow: 0 4px 15px rgba(157, 78, 221, 0.4);
        }
        .generate-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(157, 78, 221, 0.6);
        }
        .generate-btn:active {
          transform: translateY(0);
        }
      `}} />
    </div>
  );
};

export default ConfigGenerator;
