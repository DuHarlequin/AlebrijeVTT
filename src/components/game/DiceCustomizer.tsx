import React from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stage } from '@react-three/drei';
import { useGameStore } from '../../store/gameStore';

function SpinningDiePreview() {
  const { diceConfig } = useGameStore();

  return (
    <mesh castShadow receiveShadow rotation={[0.5, 0.5, 0]}>
      <icosahedronGeometry args={[1.5]} />
      <meshStandardMaterial
        color={diceConfig.color}
        metalness={diceConfig.metalness}
        roughness={diceConfig.roughness}
        emissive={diceConfig.emissive}
        emissiveIntensity={0.5}
      />
    </mesh>
  );
}

export function DiceCustomizer() {
  const { diceConfig, updateDiceConfig } = useGameStore();

  return (
    <div style={{
      width: '100%',
      height: '100%',
      display: 'flex',
      background: 'radial-gradient(circle, #101115 0%, #050608 100%)',
      padding: '40px',
      boxSizing: 'border-box',
      gap: '40px'
    }}>
      {/* 3D Preview Panel */}
      <div className="glass-panel" style={{
        flex: 1.2,
        borderRadius: '16px',
        border: '1px solid rgba(212, 175, 55, 0.2)',
        overflow: 'hidden',
        position: 'relative',
        height: '100%',
        minHeight: '450px',
        display: 'flex',
        flexDirection: 'column'
      }}>
        <div style={{ position: 'absolute', top: '20px', left: '20px', zIndex: 10 }}>
          <h3 style={{ fontFamily: 'var(--font-fantasy)', color: 'var(--accent-gold)', margin: 0 }}>Laboratorio de Alquimia</h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '13px', margin: '5px 0 0 0' }}>Vista previa interactiva en 3D de tus dados personalizados</p>
        </div>
        
        <div style={{ flex: 1, width: '100%' }}>
          <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
            <ambientLight intensity={0.5} />
            <directionalLight position={[5, 5, 5]} intensity={1} />
            <SpinningDiePreview />
            <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={2} />
          </Canvas>
        </div>
      </div>

      {/* Customization controls */}
      <div className="glass-panel" style={{
        flex: 0.8,
        borderRadius: '16px',
        border: '1px solid rgba(212, 175, 55, 0.2)',
        padding: '30px',
        display: 'flex',
        flexDirection: 'column',
        gap: '25px',
        boxSizing: 'border-box'
      }}>
        <h3 style={{ fontFamily: 'var(--font-fantasy)', color: 'var(--accent-gold)', borderBottom: '1px solid var(--bg-panel-border)', paddingBottom: '10px', margin: 0 }}>
          Cosméticos de la Forja
        </h3>

        {/* Color */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <label style={{ color: 'var(--text-muted)', fontSize: '12px', fontWeight: 'bold' }}>COLOR DEL DADO</label>
          <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
            <input 
              type="color" 
              value={diceConfig.color}
              onChange={e => updateDiceConfig({ color: e.target.value })}
              style={{ width: '50px', height: '40px', border: 'none', background: 'transparent', cursor: 'pointer' }}
            />
            <span style={{ fontFamily: 'monospace', color: 'white' }}>{diceConfig.color.toUpperCase()}</span>
          </div>
        </div>

        {/* Metalness */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', fontWeight: 'bold' }}>
            <span style={{ color: 'var(--text-muted)' }}>METALICIDAD</span>
            <span style={{ color: 'white' }}>{diceConfig.metalness}</span>
          </div>
          <input 
            type="range" 
            min="0" 
            max="1" 
            step="0.05"
            value={diceConfig.metalness}
            onChange={e => updateDiceConfig({ metalness: parseFloat(e.target.value) })}
            style={{ width: '100%', accentColor: 'var(--accent-gold)' }}
          />
        </div>

        {/* Roughness */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', fontWeight: 'bold' }}>
            <span style={{ color: 'var(--text-muted)' }}>RUGOSIDAD (OPACIDAD)</span>
            <span style={{ color: 'white' }}>{diceConfig.roughness}</span>
          </div>
          <input 
            type="range" 
            min="0" 
            max="1" 
            step="0.05"
            value={diceConfig.roughness}
            onChange={e => updateDiceConfig({ roughness: parseFloat(e.target.value) })}
            style={{ width: '100%', accentColor: 'var(--accent-gold)' }}
          />
        </div>

        {/* Emissive glow */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <label style={{ color: 'var(--text-muted)', fontSize: '12px', fontWeight: 'bold' }}>BRILLO MÁGICO (EMISIÓN)</label>
          <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
            <input 
              type="color" 
              value={diceConfig.emissive}
              onChange={e => updateDiceConfig({ emissive: e.target.value })}
              style={{ width: '50px', height: '40px', border: 'none', background: 'transparent', cursor: 'pointer' }}
            />
            <span style={{ fontFamily: 'monospace', color: 'white' }}>{diceConfig.emissive.toUpperCase()}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
