import React, { useState, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import Scene from './Scene';
import styled from 'styled-components';

const LoadingFallback = styled.div`
  color: #FF6B00;
  font-family: 'Inter', sans-serif;
  letter-spacing: 0.5em;
  font-size: 0.8rem;
  font-weight: 800;
  text-transform: uppercase;
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  z-index: 10;
`;

const IntroDesktop = ({ fadingOut, onReady }) => {
  const [sceneReady, setSceneReady] = useState(false);

  const handleReady = React.useCallback(() => {
    setSceneReady(true);
    if (onReady) onReady();
  }, [onReady]);

  return (
    <div className={`intro-container ${fadingOut ? 'fade-out' : ''}`}>
      <div style={{ width: '100%', height: '100%', position: 'relative' }}>
        {!sceneReady && <LoadingFallback>System Loading</LoadingFallback>}
        
        <Canvas
          shadows
          gl={{ 
            antialias: true, 
            alpha: true,
            powerPreference: "high-performance",
          }}
          dpr={[1, 2]}
        >
          <Suspense fallback={null}>
            <Scene onReady={handleReady} />
          </Suspense>
        </Canvas>
      </div>
    </div>
  );
};

export default IntroDesktop;
