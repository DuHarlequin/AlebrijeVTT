import React, { useState } from 'react';
import { MousePointer2, Ruler, EyeOff, Lightbulb, Hexagon } from 'lucide-react';

export function TacticalToolbar() {
  const [activeTool, setActiveTool] = useState('select');

  const tools = [
    { id: 'select', icon: <MousePointer2 size={24} />, title: 'Selección de Miniatura' },
    { id: 'ruler', icon: <Ruler size={24} />, title: 'Regla Euclidiana' },
    { id: 'fog', icon: <EyeOff size={24} />, title: 'Niebla de Guerra' },
    { id: 'light', icon: <Lightbulb size={24} />, title: 'Pincel de Iluminación' },
    { id: 'grid', icon: <Hexagon size={24} />, title: 'Ajuste de Cuadrícula' },
  ];

  return (
    <div 
      className="glass-panel"
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '60px',
        height: '100vh',
        zIndex: 10,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        paddingTop: '20px',
        gap: '15px',
        borderRight: '1px solid var(--bg-panel-border)',
        borderTop: 'none',
        borderBottom: 'none',
        borderLeft: 'none'
      }}
    >
      <div style={{ 
        fontFamily: 'var(--font-fantasy)', 
        color: 'var(--accent-gold)', 
        fontSize: '24px', 
        fontWeight: 'bold', 
        marginBottom: '20px',
        textShadow: '0 0 10px var(--accent-gold-glow)'
      }}>
        A
      </div>

      {tools.map((tool) => (
        <button
          key={tool.id}
          title={tool.title}
          onClick={() => setActiveTool(tool.id)}
          style={{
            background: activeTool === tool.id ? 'rgba(212, 175, 55, 0.2)' : 'transparent',
            border: activeTool === tool.id ? '1px solid var(--accent-gold)' : '1px solid transparent',
            color: activeTool === tool.id ? 'var(--accent-gold)' : 'var(--text-muted)',
            borderRadius: '8px',
            width: '40px',
            height: '40px',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            cursor: 'pointer',
            transition: 'all 0.2s ease',
          }}
        >
          {tool.icon}
        </button>
      ))}
    </div>
  );
}
