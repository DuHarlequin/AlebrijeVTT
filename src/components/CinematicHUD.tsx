import React from 'react';
import { Shield, Heart, Zap, BookOpen, Briefcase } from 'lucide-react';
import { useGameStore } from '../store/gameStore';

export function CinematicHUD() {
  const { hp, maxHp, mp, maxMp, armor } = useGameStore();

  return (
    <div 
      className="glass-panel"
      style={{
        position: 'absolute',
        bottom: '15px',
        left: '50%',
        transform: 'translateX(-50%)',
        zIndex: 20,
        display: 'flex',
        alignItems: 'center',
        padding: '10px 20px',
        borderRadius: '12px',
        gap: '25px',
        border: '1px solid rgba(212, 175, 55, 0.3)',
        boxShadow: '0 10px 40px rgba(0,0,0,0.8), inset 0 0 20px rgba(212, 175, 55, 0.05)'
      }}
    >
      {/* Avatar / Portrait Placeholder */}
      <div style={{
        width: '60px',
        height: '60px',
        borderRadius: '50%',
        border: '2px solid var(--accent-gold)',
        background: 'radial-gradient(circle, #2a2a35 0%, #090a0f 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        boxShadow: '0 0 15px var(--accent-gold-glow)'
      }}>
        <div style={{ fontFamily: 'var(--font-fantasy)', fontSize: '24px', color: 'var(--accent-gold)' }}>H</div>
      </div>

      {/* Vital Stats */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', width: '200px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '12px', fontWeight: 'bold' }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--accent-red)' }}><Heart size={14} /> {hp} / {maxHp} PV</span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--accent-blue)' }}><Zap size={14} /> {mp} / {maxMp} PM</span>
        </div>
        
        {/* HP Bar */}
        <div style={{ width: '100%', height: '8px', background: 'rgba(0,0,0,0.5)', borderRadius: '4px', overflow: 'hidden' }}>
          <div style={{ width: `${(hp / maxHp) * 100}%`, height: '100%', background: 'linear-gradient(90deg, #9b2c2c, #f56565)', boxShadow: '0 0 10px rgba(245, 101, 101, 0.5)' }}></div>
        </div>
        {/* Mana Bar */}
        <div style={{ width: '100%', height: '4px', background: 'rgba(0,0,0,0.5)', borderRadius: '2px', overflow: 'hidden' }}>
          <div style={{ width: `${(mp / maxMp) * 100}%`, height: '100%', background: 'linear-gradient(90deg, #2b6cb0, #4299e1)' }}></div>
        </div>
      </div>

      <div style={{ width: '1px', height: '40px', background: 'var(--bg-panel-border)' }}></div>

      {/* Armor & Stats */}
      <div style={{ display: 'flex', gap: '20px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', color: 'var(--text-main)' }}>
          <Shield size={24} color="var(--text-muted)" />
          <span style={{ fontFamily: 'var(--font-fantasy)', fontSize: '18px', fontWeight: 'bold', marginTop: '2px' }}>{armor}</span>
        </div>
      </div>

      <div style={{ width: '1px', height: '40px', background: 'var(--bg-panel-border)' }}></div>

      {/* Action Buttons */}
      <div style={{ display: 'flex', gap: '15px' }}>
        <button style={{
          background: 'transparent',
          border: 'none',
          color: 'var(--text-muted)',
          cursor: 'pointer',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '4px',
          transition: 'color 0.2s'
        }}>
          <Briefcase size={22} />
          <span style={{ fontSize: '10px' }}>Equipo</span>
        </button>
        <button style={{
          background: 'transparent',
          border: 'none',
          color: 'var(--text-muted)',
          cursor: 'pointer',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '4px',
          transition: 'color 0.2s'
        }}>
          <BookOpen size={22} />
          <span style={{ fontSize: '10px' }}>Diario</span>
        </button>
      </div>
    </div>
  );
}
