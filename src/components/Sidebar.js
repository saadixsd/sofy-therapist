import React from 'react';
import './Sidebar.css';

const Sidebar = ({ collapsed, onToggle }) => {
  const navItems = [
    { id: 'chat', label: 'Chat', icon: '💬', active: true },
    { id: 'history', label: 'History', icon: '🕐' },
    { id: 'knowledge', label: 'Knowledge', icon: '📖' },
    { id: 'automations', label: 'Automations', icon: '⚡' },
  ];

  return (
    <div className={`sidebar ${collapsed ? 'collapsed' : ''}`}>
      <div className="sidebar-header">
        <div className="logo-container">
          <div className="logo-icon">✨</div>
          <span className="logo-text">Sofy</span>
        </div>
        <button className="collapse-btn" onClick={onToggle}>
          ←
        </button>
      </div>
      
      <button className="new-chat-btn">
        + New Chat
      </button>

      <nav className="sidebar-nav">
        {navItems.map(item => (
          <div
            key={item.id}
            className={`nav-item ${item.active ? 'active' : ''}`}
          >
            <span className="nav-icon">{item.icon}</span>
            <span className="nav-label">{item.label}</span>
          </div>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="nav-item">
          <span className="nav-icon">⚙️</span>
          <span className="nav-label">Settings</span>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;

