import React from 'react';
import { useGameStore } from '../../store/gameStore';

export function CharacterCreator() {
  const { 
    characterName, 
    characterClass, 
    characterAlignment, 
    hp, 
    maxHp, 
    mp, 
    maxMp, 
    armor, 
    updateCharacter 
  } = useGameStore();

  return (
    <div style={{
      width: '100%',
      height: '100%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '40px',
      boxSizing: 'border-box',
      background: 'radial-gradient(circle, #101115 0%, #050608 100%)',
    }}>
      <div className="glass-panel" style={{
        width: '600px',
        borderRadius: '16px',
        padding: '45px',
        border: '1px solid rgba(212, 175, 55, 0.25)',
        boxShadow: '0 20px 50px rgba(0,0,0,0.8), inset 0 0 30px rgba(212, 175, 55, 0.05)',
        display: 'flex',
        flexDirection: 'column',
        gap: '30px'
      }}>
        {/* Header */}
        <div style={{ textAlign: 'center' }}>
          <h2 style={{ 
            fontFamily: 'var(--font-fantasy)', 
            fontSize: '36px', 
            color: 'var(--accent-gold)', 
            textShadow: '0 0 15px var(--accent-gold-glow)',
            margin: 0
          }}>
            Hojas de Personaje
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '14px', margin: '5px 0 0 0' }}>
            Configura los atributos atómicos de tu miniatura en la mesa
          </p>
        </div>

        {/* Inputs */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
          {/* Nombre */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label style={{ color: 'var(--text-muted)', fontSize: '12px', fontWeight: 'bold', textTransform: 'uppercase' }}>Nombre</label>
            <input 
              type="text" 
              value={characterName} 
              onChange={e => updateCharacter({ name: e.target.value })}
              style={{
                padding: '12px',
                borderRadius: '8px',
                background: 'rgba(0,0,0,0.4)',
                border: '1px solid var(--bg-panel-border)',
                color: 'white',
                outline: 'none',
                transition: 'border 0.2s'
              }}
            />
          </div>

          {/* Clase */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label style={{ color: 'var(--text-muted)', fontSize: '12px', fontWeight: 'bold', textTransform: 'uppercase' }}>Clase de Rol</label>
            <input 
              type="text" 
              value={characterClass} 
              onChange={e => updateCharacter({ class: e.target.value })}
              style={{
                padding: '12px',
                borderRadius: '8px',
                background: 'rgba(0,0,0,0.4)',
                border: '1px solid var(--bg-panel-border)',
                color: 'white',
                outline: 'none'
              }}
            />
          </div>

          {/* Alineamiento */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label style={{ color: 'var(--text-muted)', fontSize: '12px', fontWeight: 'bold', textTransform: 'uppercase' }}>Alineamiento</label>
            <input 
              type="text" 
              value={characterAlignment} 
              onChange={e => updateCharacter({ alignment: e.target.value })}
              style={{
                padding: '12px',
                borderRadius: '8px',
                background: 'rgba(0,0,0,0.4)',
                border: '1px solid var(--bg-panel-border)',
                color: 'white',
                outline: 'none'
              }}
            />
          </div>

          {/* Armadura */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label style={{ color: 'var(--text-muted)', fontSize: '12px', fontWeight: 'bold', textTransform: 'uppercase' }}>Armadura (CA)</label>
            <input 
              type="number" 
              value={armor} 
              onChange={e => updateCharacter({ armor: parseInt(e.target.value) || 0 })}
              style={{
                padding: '12px',
                borderRadius: '8px',
                background: 'rgba(0,0,0,0.4)',
                border: '1px solid var(--bg-panel-border)',
                color: 'white',
                outline: 'none'
              }}
            />
          </div>
        </div>

        {/* Vital Stats sliders/numbers */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', background: 'rgba(0,0,0,0.2)', padding: '20px', borderRadius: '12px', border: '1px solid var(--bg-panel-border)' }}>
          {/* HP */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px' }}>
              <span style={{ color: 'var(--accent-red)', fontWeight: 'bold' }}>Puntos de Vida (PV)</span>
              <span style={{ color: 'white' }}>{hp} / {maxHp}</span>
            </div>
            <input 
              type="range" 
              min="0" 
              max={maxHp} 
              value={hp} 
              onChange={e => updateCharacter({ hp: parseInt(e.target.value) })}
              style={{ width: '100%', accentColor: 'var(--accent-red)' }}
            />
          </div>

          {/* MP */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px' }}>
              <span style={{ color: 'var(--accent-blue)', fontWeight: 'bold' }}>Puntos de Maná (PM)</span>
              <span style={{ color: 'white' }}>{mp} / {maxMp}</span>
            </div>
            <input 
              type="range" 
              min="0" 
              max={maxMp} 
              value={mp} 
              onChange={e => updateCharacter({ mp: parseInt(e.target.value) })}
              style={{ width: '100%', accentColor: 'var(--accent-blue)' }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
