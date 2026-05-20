import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const TerrainShaderMaterial = {
  uniforms: {
    uBaseTexture: { value: null },
    uFogTexture: { value: null }, // Render target from FoW
    uNightVisionRadius: { value: 10.0 },
    uTokenPosition: { value: new THREE.Vector3(0, 0, 0) },
    uColor: { value: new THREE.Color('#333333') }
  },
  vertexShader: `
    varying vec2 vUv;
    varying vec3 vWorldPosition;
    void main() {
      vUv = uv;
      vec4 worldPosition = modelMatrix * vec4(position, 1.0);
      vWorldPosition = worldPosition.xyz;
      gl_Position = projectionMatrix * viewMatrix * worldPosition;
    }
  `,
  fragmentShader: `
    precision mediump float;
    varying vec2 vUv;
    varying vec3 vWorldPosition;
    
    uniform vec3 uTokenPosition;
    uniform float uNightVisionRadius;
    uniform vec3 uColor;

    void main() {
      // Calculo de distancia entre el fragmento y la miniatura activa
      float distanceToToken = distance(vWorldPosition.xz, uTokenPosition.xz);
      
      vec4 colorBase = vec4(uColor, 1.0); // En un caso real leeríamos uBaseTexture

      // Efecto de Visión Nocturna si está dentro del rango
      if (distanceToToken <= uNightVisionRadius) {
        float luminancia = dot(colorBase.rgb, vec3(0.299, 0.587, 0.114));
        vec3 colorVisionNocturna = vec3(luminancia * 0.4, luminancia * 0.9, luminancia * 0.4);
        
        // Gradiente suave en el borde del radio
        float falloff = smoothstep(uNightVisionRadius, uNightVisionRadius - 2.0, distanceToToken);
        vec3 finalColor = mix(colorBase.rgb * 0.2, mix(colorBase.rgb, colorVisionNocturna, 0.75), falloff);
        
        gl_FragColor = vec4(finalColor, 1.0);
      } else {
        // Penumbra o Niebla Permanente fuera del radio
        gl_FragColor = vec4(colorBase.rgb * 0.1, 1.0);
      }
    }
  `
};

export function TerrainShader({ tokenPosition }: { tokenPosition: THREE.Vector3 }) {
  const materialRef = useRef<THREE.ShaderMaterial>(null);

  useFrame(() => {
    if (materialRef.current) {
      materialRef.current.uniforms.uTokenPosition.value.copy(tokenPosition);
    }
  });

  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
      <planeGeometry args={[100, 100, 64, 64]} />
      <shaderMaterial
        ref={materialRef}
        attach="material"
        args={[TerrainShaderMaterial]}
        transparent={true}
      />
    </mesh>
  );
}
