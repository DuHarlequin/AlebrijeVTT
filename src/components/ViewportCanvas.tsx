import React from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Grid, Environment } from '@react-three/drei';
import { Physics, RigidBody } from '@react-three/rapier';
import * as THREE from 'three';
import { Miniature } from './game/Miniature';
import { TerrainShader } from './game/TerrainShader';
import { DiceForge } from './game/DiceForge';
import { useGameStore } from '../store/gameStore';

function Scene() {
  const tokenPosition = useGameStore((state) => state.tokenPosition);

  // Convert 2D coord {x, y} to 3D vector [x, 0, y]
  const v3Position = new THREE.Vector3(tokenPosition.x, 0, tokenPosition.y);

  return (
    <>
      <ambientLight intensity={0.2} />
      <directionalLight position={[10, 15, 10]} intensity={1.5} castShadow shadow-mapSize={[2048, 2048]} />
      
      <Physics gravity={[0, -9.81, 0]}>
        {/* Tablero Base (Físico + Shader) */}
        <RigidBody type="fixed" colliders="cuboid" position={[0, -0.1, 0]}>
          <TerrainShader tokenPosition={v3Position} />
          {/* Físico invisible para el suelo */}
          <mesh visible={false}>
            <boxGeometry args={[100, 0.2, 100]} />
            <meshBasicMaterial />
          </mesh>
        </RigidBody>

        <DiceForge />
      </Physics>
      
      <Grid 
        position={[0, 0.01, 0]} 
        args={[100, 100]} 
        cellSize={1} 
        cellThickness={1} 
        cellColor="#6f6f6f" 
        sectionSize={5} 
        sectionThickness={1.5} 
        sectionColor="#d4af37" 
        fadeDistance={40} 
        fadeStrength={1} 
      />

      <Miniature position={[v3Position.x, v3Position.y, v3Position.z]} />

      <Environment preset="night" />
    </>
  );
}

export function ViewportCanvas() {
  return (
    <div style={{
      position: 'absolute',
      top: 0,
      left: 0,
      width: '100vw',
      height: '100vh',
      zIndex: 1,
      backgroundColor: '#000000'
    }}>
      <Canvas shadows camera={{ position: [0, 15, 20], fov: 45 }}>
        <Scene />
        <OrbitControls 
          makeDefault
          minPolarAngle={0} 
          maxPolarAngle={Math.PI / 2.1} 
          minDistance={2} 
          maxDistance={50}
        />
      </Canvas>
    </div>
  );
}
