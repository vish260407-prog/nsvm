
import React, { useRef, useLayoutEffect, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text3D, Center, PerspectiveCamera, Environment, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import gsap from 'gsap';

const FONT_URL = "https://unpkg.com/three@0.150.0/examples/fonts/helvetiker_bold.typeface.json";

const SingleLetter = ({ char, position, index, timeline }) => {
  const ref = useRef();

  useLayoutEffect(() => {
    if (!ref.current) return;

    // Typing / Reveal animation
    timeline.fromTo(ref.current.scale, 
      { x: 0, y: 0, z: 0 }, 
      { x: 1, y: 1, z: 1, duration: 0.2, ease: "back.out(2)" }, 
      0.5 + (index * 0.1) // Staggered reveal
    );

    timeline.fromTo(ref.current, 
      { visible: false }, 
      { visible: true, duration: 0.01 }, 
      0.5 + (index * 0.1)
    );
  }, [timeline, index]);

  return (
    <Text3D
      ref={ref}
      font={FONT_URL}
      size={1.2}
      height={0.3}
      position={position}
      curveSegments={12}
      bevelEnabled
      bevelThickness={0.05}
      bevelSize={0.02}
      bevelOffset={0}
      bevelSegments={5}
      visible={false}
    >
      {char}
      <meshStandardMaterial 
        color="#ffffff"
        metalness={1}
        roughness={0.2}
        emissive="#ffffff"
        emissiveIntensity={0.05}
      />
    </Text3D>
  );
};

const Gear = ({ position, rotationSpeed = 0.01 }) => {
  const ref = useRef();
  
  useFrame(() => {
    if (ref.current) {
      ref.current.rotation.z += rotationSpeed;
    }
  });

  return (
    <group position={position} ref={ref}>
      {/* Simple Industrial Gear using Torus and Boxes */}
      <mesh>
        <torusGeometry args={[0.5, 0.2, 16, 32]} />
        <meshStandardMaterial color="#333" metalness={1} roughness={0.5} />
      </mesh>
      {[...Array(8)].map((_, i) => (
        <mesh key={i} rotation={[0, 0, (i * Math.PI) / 4]}>
          <boxGeometry args={[1.4, 0.2, 0.2]} />
          <meshStandardMaterial color="#333" metalness={1} roughness={0.5} />
        </mesh>
      ))}
    </group>
  );
};

const Scene = ({ onReady }) => {
  const cameraRef = useRef();
  const shineRef = useRef();
  const mainTimeline = useRef(gsap.timeline());
  
  const text = "NSVM INDUSTRIES";
  const letters = text.split("");

  useLayoutEffect(() => {
    if (!cameraRef.current || !shineRef.current) return;

    // Metallic Shine Sweep
    mainTimeline.current.fromTo(shineRef.current.position, 
      { x: -10 }, 
      { x: 10, duration: 2, ease: "power1.inOut" }, 
      1.5
    );

    // Camera Zoom
    mainTimeline.current.fromTo(cameraRef.current.position, { z: 12 }, { z: 8, duration: 3, ease: "power2.out" }, 0);

    // Signal that scene is ready to start timing
    if (onReady) onReady();

    return () => {
      mainTimeline.current.kill();
    };
  }, [onReady]);

  return (
    <>
      <color attach="background" args={['#111111']} />
      <fog attach="fog" args={['#111111', 5, 15]} />
      
      <PerspectiveCamera ref={cameraRef} makeDefault position={[0, 0, 10]} fov={50} />
      
      <ambientLight intensity={0.3} />
      <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} />
      
      {/* Shine Light */}
      <pointLight ref={shineRef} position={[-10, 0, 5]} color="#FF6B00" intensity={5} distance={10} />
      
      <Environment preset="city" />

      <Gear position={[0, 2, 0]} rotationSpeed={0.02} />

      <group position={[-5.5, 0, 0]}>
        {letters.map((char, i) => (
          <SingleLetter 
            key={i} 
            char={char} 
            index={i} 
            position={[i * 0.75, 0, 0]} 
            timeline={mainTimeline.current} 
          />
        ))}
      </group>

      <Sparkles count={50} scale={10} size={1} speed={0.2} color="#FF6B00" />
    </>
  );
};

export default Scene;
