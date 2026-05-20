import React, { useState } from 'react';
import { MessageSquare, Dices, Send } from 'lucide-react';
import { useGameStore } from '../store/gameStore';

export function RightConsole() {
  const { chatMessages, diceResults } = useGameStore();
  const [activeTab, setActiveTab] = useState('chat');
  const [inputText, setInputText] = useState('');

  return (
    <div 
      className="glass-panel"
      style={{
        position: 'absolute',
        top: 0,
        right: 0,
        width: '350px',
        height: '100vh',
        zIndex: 10,
        display: 'flex',
        flexDirection: 'column',
        borderLeft: '1px solid var(--bg-panel-border)',
        borderTop: 'none',
        borderBottom: 'none',
        borderRight: 'none'
      }}
    >
      {/* Tabs */}
      <div style={{ display: 'flex', borderBottom: '1px solid var(--bg-panel-border)' }}>
        <button 
          onClick={() => setActiveTab('chat')}
          style={{ flex: 1, padding: '15px', background: 'transparent', color: activeTab === 'chat' ? 'var(--text-main)' : 'var(--text-muted)', border: 'none', borderBottom: activeTab === 'chat' ? '2px solid var(--accent-gold)' : 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
          <MessageSquare size={18} /> Chat
        </button>
        <button 
          onClick={() => setActiveTab('dice')}
          style={{ flex: 1, padding: '15px', background: 'transparent', color: activeTab === 'dice' ? 'var(--text-main)' : 'var(--text-muted)', border: 'none', borderBottom: activeTab === 'dice' ? '2px solid var(--accent-gold)' : 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
          <Dices size={18} /> Historial
        </button>
      </div>

      {/* Messages Area */}
      <div style={{ flex: 1, padding: '20px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '15px' }}>
        
        {activeTab === 'chat' && chatMessages.map((msg: any, idx: number) => (
          <div key={idx} style={{ padding: '10px', background: 'rgba(255,255,255,0.05)', borderRadius: '8px', borderLeft: '3px solid var(--accent-blue)' }}>
            <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: '5px' }}>{msg.sender} • {msg.time}</div>
            <div style={{ fontSize: '14px' }}>{msg.text}</div>
          </div>
        ))}

        {(activeTab === 'chat' || activeTab === 'dice') && diceResults.map((roll: any, idx: number) => (
          <div key={`roll-${idx}`} style={{ padding: '10px', background: 'rgba(212, 175, 55, 0.1)', borderRadius: '8px', borderLeft: '3px solid var(--accent-gold)' }}>
            <div style={{ fontSize: '12px', color: 'var(--accent-gold)', marginBottom: '5px', fontWeight: 'bold' }}>Tirada Física - {roll.type}</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div style={{ fontSize: '24px', fontFamily: 'var(--font-fantasy)', fontWeight: 'bold' }}>{roll.value}</div>
            </div>
          </div>
        ))}

      </div>

      {/* Input Area */}
      <div style={{ padding: '15px', borderTop: '1px solid var(--bg-panel-border)', display: 'flex', gap: '10px' }}>
        <input 
          type="text" 
          value={inputText}
          onChange={e => setInputText(e.target.value)}
          placeholder="Comando o mensaje..." 
          style={{ 
            flex: 1, 
            background: 'rgba(0,0,0,0.3)', 
            border: '1px solid var(--bg-panel-border)', 
            borderRadius: '6px', 
            padding: '10px 15px', 
            color: 'white',
            outline: 'none'
          }} 
        />
        <button style={{ 
          background: 'var(--accent-blue)', 
          border: 'none', 
          borderRadius: '6px', 
          width: '40px', 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center',
          cursor: 'pointer',
          color: 'white'
        }}>
          <Send size={18} />
        </button>
      </div>

      {/* Dice Forge Quick Access */}
      <div style={{ padding: '15px', borderTop: '1px solid var(--bg-panel-border)', display: 'flex', justifyContent: 'space-between' }}>
        {['d4', 'd6', 'd8', 'd10', 'd12', 'd20'].map(dice => (
          <button 
            key={dice} 
            onClick={() => window.dispatchEvent(new CustomEvent('triggerDiceRoll', { detail: { type: dice } }))}
            style={{
            background: 'transparent',
            border: '1px solid rgba(255,255,255,0.2)',
            borderRadius: '4px',
            color: 'var(--text-main)',
            width: '35px',
            height: '35px',
            fontFamily: 'var(--font-fantasy)',
            fontSize: '14px',
            cursor: 'pointer',
            transition: 'all 0.2s',
          }}>
            {dice}
          </button>
        ))}
      </div>
    </div>
  );
}
