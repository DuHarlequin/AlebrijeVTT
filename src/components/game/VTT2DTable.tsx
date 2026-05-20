import React from 'react';
import { useGameStore } from '../../store/gameStore';

export function VTT2DTable() {
  const { tokenPosition, setTokenPosition, characterName } = useGameStore();

  const gridSize = 12; // 12x12 grid
  const cells = [];

  for (let r = -6; r < 6; r++) {
    for (let c = -6; c < 6; c++) {
      cells.push({ row: r, col: c });
    }
  }

  const handleCellClick = (col: number, row: number) => {
    setTokenPosition({ x: col * 1.5, y: row * 1.5 }); // Multiplying by 1.5 to scale in 3D scene correctly
  };

  return (
    <div style={{
      width: '100%',
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'radial-gradient(circle, #101115 0%, #050608 100%)',
      padding: '40px',
      boxSizing: 'border-box'
    }}>
      <div style={{ marginBottom: '20px', textAlign: 'center' }}>
        <h3 style={{ fontFamily: 'var(--font-fantasy)', color: 'var(--accent-gold)', fontSize: '24px', margin: 0 }}>
          Mesa Táctica 2D
        </h3>
        <p style={{ color: 'var(--text-muted)', fontSize: '14px', margin: '5px 0 0 0' }}>
          Haz clic en cualquier casilla de la grilla para trasladar tu miniatura en tiempo real
        </p>
      </div>

      <div className="glass-panel" style={{
        padding: '20px',
        borderRadius: '16px',
        border: '1px solid rgba(212, 175, 55, 0.2)',
        background: 'rgba(0,0,0,0.6)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        <svg width="480" height="480" style={{ background: '#0e1015', borderRadius: '8px' }}>
          {/* Grid lines */}
          {Array.from({ length: gridSize + 1 }).map((_, i) => {
            const pos = (i / gridSize) * 480;
            return (
              <React.Fragment key={i}>
                <line x1={pos} y1={0} x2={pos} y2={480} stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
                <line x1={0} y1={pos} x2={480} y2={pos} stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
              </React.Fragment>
            );
          })}

          {/* Interactive Cell hitboxes */}
          {cells.map((cell, idx) => {
            // Translate grid coordinates [-6, 5] to SVG layout [0, 11]
            const svgX = (cell.col + 6) * 40;
            const svgY = (cell.row + 6) * 40;

            const isSelected = Math.round(tokenPosition.x / 1.5) === cell.col && Math.round(tokenPosition.y / 1.5) === cell.row;

            return (
              <rect
                key={idx}
                x={svgX}
                y={svgY}
                width="40"
                height="40"
                fill={isSelected ? 'rgba(212, 175, 55, 0.15)' : 'transparent'}
                stroke={isSelected ? 'var(--accent-gold)' : 'transparent'}
                strokeWidth="1.5"
                style={{ cursor: 'pointer' }}
                onClick={() => handleCellClick(cell.col, cell.row)}
              />
            );
          })}

          {/* Token representing the character */}
          <g transform={`translate(${(tokenPosition.x / 1.5 + 6) * 40 + 20}, ${(tokenPosition.y / 1.5 + 6) * 40 + 20})`}>
            <circle r="16" fill="url(#tokenGradient)" stroke="var(--accent-gold)" strokeWidth="2" style={{ filter: 'drop-shadow(0 0 10px rgba(212, 175, 55, 0.6))' }} />
            <text
              textAnchor="middle"
              dy=".3em"
              fill="white"
              fontSize="12px"
              fontWeight="bold"
              style={{ userSelect: 'none', pointerEvents: 'none' }}
            >
              {characterName.substring(0, 2).toUpperCase()}
            </text>
          </g>

          {/* Gradients */}
          <defs>
            <radialGradient id="tokenGradient">
              <stop offset="0%" stopColor="#d4af37" />
              <stop offset="100%" stopColor="#8a6d1c" />
            </radialGradient>
          </defs>
        </svg>
      </div>

      <div style={{ marginTop: '20px', color: 'var(--text-muted)', fontSize: '13px' }}>
        Coordenadas de la miniatura: <span style={{ color: 'var(--accent-gold)', fontWeight: 'bold' }}>X: {(tokenPosition.x).toFixed(1)}, Z: {(tokenPosition.y).toFixed(1)}</span>
      </div>
    </div>
  );
}
