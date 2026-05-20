import React, { useEffect } from 'react';
import { ViewportCanvas } from '../components/ViewportCanvas';
import { TacticalToolbar } from '../components/TacticalToolbar';
import { RightConsole } from '../components/RightConsole';
import { CinematicHUD } from '../components/CinematicHUD';
import { HomebreweryNotebook } from '../components/game/HomebreweryNotebook';
import { VTT2DTable } from '../components/game/VTT2DTable';
import { CharacterCreator } from '../components/game/CharacterCreator';
import { DiceCustomizer } from '../components/game/DiceCustomizer';
import { useGameStore } from '../store/gameStore';
import { Box, Grid, User, Palette } from 'lucide-react';

export function VTTApplication() {
  const { addMessage, activeHubTab, setActiveHubTab } = useGameStore();

  useEffect(() => {
    const bc = new BroadcastChannel('alebrije_vtt_sync');
    
    bc.onmessage = (event) => {
      console.log('Received broadcast sync:', event.data);
      if (event.data.type === 'CHAT_MSG') {
        addMessage(event.data.payload);
      }
    };

    return () => bc.close();
  }, [addMessage]);

  return (
    <div style={{ width: '100vw', height: '100vh', position: 'relative', overflow: 'hidden', display: 'flex' }}>
      
      {/* VTT Modular Lateral Hub Navigation Dock */}
      <div className="glass-panel" style={{
        width: '70px',
        height: '100vh',
        zIndex: 40,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: '20px 0',
        gap: '25px',
        borderRight: '1px solid var(--bg-panel-border)',
        borderTop: 'none',
        borderBottom: 'none',
        borderLeft: 'none',
        background: 'rgba(5, 6, 8, 0.85)'
      }}>
        {/* Logo Icon */}
        <div style={{ 
          fontFamily: 'var(--font-fantasy)', 
          fontSize: '24px', 
          color: 'var(--accent-gold)', 
          fontWeight: 'bold', 
          marginBottom: '20px',
          textShadow: '0 0 10px var(--accent-gold-glow)'
        }}>
          A
        </div>

        {/* Tab Buttons */}
        {[
          { id: '3d', icon: <Box size={22} />, label: 'Mesa 3D' },
          { id: '2d', icon: <Grid size={22} />, label: 'Mesa 2D' },
          { id: 'character', icon: <User size={22} />, label: 'Ficha' },
          { id: 'dice', icon: <Palette size={22} />, label: 'Dados' }
        ].map((tab) => {
          const isActive = activeHubTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveHubTab(tab.id as any)}
              title={tab.label}
              style={{
                background: isActive ? 'rgba(212, 175, 55, 0.15)' : 'transparent',
                border: 'none',
                color: isActive ? 'var(--accent-gold)' : 'var(--text-muted)',
                width: '45px',
                height: '45px',
                borderRadius: '8px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                transition: 'all 0.2s',
                boxShadow: isActive ? '0 0 10px rgba(212, 175, 55, 0.1)' : 'none'
              }}
            >
              {tab.icon}
            </button>
          );
        })}
      </div>

      {/* Main Content Area */}
      <div style={{ flex: 1, height: '100vh', position: 'relative' }}>
        
        {/* Render Active Module */}
        {activeHubTab === '3d' && (
          <>
            <ViewportCanvas />
            <TacticalToolbar />
            <HomebreweryNotebook />
          </>
        )}

        {activeHubTab === '2d' && (
          <VTT2DTable />
        )}

        {activeHubTab === 'character' && (
          <CharacterCreator />
        )}

        {activeHubTab === 'dice' && (
          <DiceCustomizer />
        )}

        {/* Unified Overlays across VTT views */}
        <RightConsole />
        <CinematicHUD />
      </div>
    </div>
  );
}
