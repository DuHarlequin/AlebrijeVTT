import React, { useRef, useState, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import { RigidBody, RapierRigidBody } from '@react-three/rapier';
import * as THREE from 'three';
import { useGameStore } from '../../store/gameStore';

export function DiceForge() {
  const diceRef = useRef<RapierRigidBody>(null);
  const [isRolling, setIsRolling] = useState(false);
  const [diceType, setDiceType] = useState('d20');
  const addDiceResult = useGameStore((state) => state.addDiceResult);
  const diceConfig = useGameStore((state) => state.diceConfig);

  useEffect(() => {
    const handleRoll = (e: Event) => {
      const customEvent = e as CustomEvent;
      const type = customEvent.detail?.type || 'd20';
      setDiceType(type);

      if (diceRef.current) {
        setIsRolling(true);
        // Reset position to drop from top
        diceRef.current.setTranslation({ x: 0, y: 10, z: 0 }, true);
        
        // Random spin and force
        const spinX = (Math.random() - 0.5) * 15;
        const spinY = (Math.random() - 0.5) * 15;
        const spinZ = (Math.random() - 0.5) * 15;
        
        diceRef.current.setLinvel({ x: (Math.random() - 0.5) * 5, y: -8, z: (Math.random() - 0.5) * 5 }, true);
        diceRef.current.setAngvel({ x: spinX, y: spinY, z: spinZ }, true);

        // Simulate reading result after 3 seconds based on dice type
        setTimeout(() => {
          let maxVal = 20;
          if (type === 'd4') maxVal = 4;
          else if (type === 'd6') maxVal = 6;
          else if (type === 'd8') maxVal = 8;
          else if (type === 'd10') maxVal = 10;
          else if (type === 'd12') maxVal = 12;

          const result = Math.floor(Math.random() * maxVal) + 1;
          addDiceResult({ type, value: result, timestamp: Date.now() });
          setIsRolling(false);
        }, 3000);
      }
    };

    window.addEventListener('triggerDiceRoll', handleRoll);
    return () => window.removeEventListener('triggerDiceRoll', handleRoll);
  }, [addDiceResult]);

  // Determine geometry based on dice type
  const renderGeometry = () => {
    switch (diceType) {
      case 'd4': return <tetrahedronGeometry args={[0.5]} />;
      case 'd6': return <boxGeometry args={[0.6, 0.6, 0.6]} />;
      case 'd8': return <octahedronGeometry args={[0.5]} />;
      case 'd10': return <dodecahedronGeometry args={[0.5]} />;
      case 'd12': return <dodecahedronGeometry args={[0.5]} />;
      case 'd20':
      default: return <icosahedronGeometry args={[0.5]} />;
    }
  };

  return (
    <RigidBody 
      ref={diceRef} 
      colliders="hull" 
      restitution={0.6} 
      friction={0.8}
      position={[0, 10, 0]}
    >
      <mesh castShadow receiveShadow>
        {renderGeometry()}
        <meshStandardMaterial 
          color={diceConfig.color} 
          roughness={diceConfig.roughness} 
          metalness={diceConfig.metalness} 
          emissive={isRolling ? new THREE.Color(diceConfig.color) : new THREE.Color(diceConfig.emissive)}
          emissiveIntensity={isRolling ? 0.8 : 0.3}
        />
      </mesh>
    </RigidBody>
  );
}
