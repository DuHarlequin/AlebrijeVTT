import React, { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export function Miniature({ position = [0, 0, 0] }: { position?: [number, number, number] }) {
  const torsoRef = useRef<THREE.Group>(null);
  const armRef = useRef<THREE.Group>(null);
  const forearmRef = useRef<THREE.Group>(null);
  
  // State for posing (demonstrating decoupled hierarchical rigid posing)
  const [poseTimer, setPoseTimer] = useState(0);

  useFrame((state, delta) => {
    setPoseTimer((t) => t + delta);
    
    // Simulate changing poses via quaternions (as requested in PDF: Posado Rígido Jerárquico Desacoplado)
    if (armRef.current && forearmRef.current) {
      // Breathe animation on torso
      if (torsoRef.current) {
        torsoRef.current.position.y = 0.8 + Math.sin(poseTimer * 2) * 0.05;
      }
      
      // Swing arm
      const armRot = new THREE.Quaternion().setFromEuler(new THREE.Euler(Math.sin(poseTimer) * 0.5, 0, 0.2));
      armRef.current.quaternion.slerp(armRot, 0.1);

      // Bend forearm
      const forearmRot = new THREE.Quaternion().setFromEuler(new THREE.Euler(-0.5 + Math.sin(poseTimer * 2) * 0.3, 0, 0));
      forearmRef.current.quaternion.slerp(forearmRot, 0.1);
    }
  });

  return (
    <group position={new THREE.Vector3(...position)} dispose={null}>
      {/* Root/Torso */}
      <group ref={torsoRef} position={[0, 0.8, 0]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[0.6, 1.2, 0.4]} />
          <meshStandardMaterial color="#c53030" roughness={0.4} />
        </mesh>
        
        {/* Head */}
        <mesh position={[0, 0.8, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.4, 0.4, 0.4]} />
          <meshStandardMaterial color="#2b6cb0" />
        </mesh>

        {/* Right Shoulder/Arm (Clavicula_Der -> Brazo_Superior_Der) */}
        <group ref={armRef} position={[0.4, 0.5, 0]}>
          <mesh position={[0.1, -0.4, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.2, 0.8, 0.2]} />
            <meshStandardMaterial color="#d69e2e" />
          </mesh>
          
          {/* Right Forearm (Codo/Antebrazo) */}
          <group ref={forearmRef} position={[0.1, -0.8, 0]}>
            <mesh position={[0, -0.4, 0]} castShadow receiveShadow>
              <boxGeometry args={[0.15, 0.8, 0.15]} />
              <meshStandardMaterial color="#e2e8f0" />
            </mesh>
          </group>
        </group>
        
        {/* Left Arm (Static for demo) */}
        <group position={[-0.4, 0.5, 0]}>
          <mesh position={[-0.1, -0.4, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.2, 0.8, 0.2]} />
            <meshStandardMaterial color="#d69e2e" />
          </mesh>
        </group>
      </group>
    </group>
  );
}
