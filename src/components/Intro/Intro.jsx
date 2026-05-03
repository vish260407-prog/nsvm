import React, { useEffect, useState, useCallback } from 'react';
import gsap from 'gsap';
import useIsMobile from '../../hooks/useIsMobile';
import './Intro.css';

/* ─── Standard lightweight intro (pure CSS, works everywhere) ─── */
const StandardIntro = ({ fadingOut }) => {
  useEffect(() => {
    gsap.fromTo('.intro-subtitle', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.8, delay: 0.3 });
    gsap.fromTo('.intro-tagline',  { opacity: 0 },         { opacity: 1, duration: 0.8, delay: 0.8 });
  }, []);

  return (
    <div className={`intro-container intro-standard ${fadingOut ? 'fade-out' : ''}`}>
      <div className="intro-mobile-logo">
        <span className="intro-logo-n">N</span>
        <span className="intro-logo-s">S</span>
        <span className="intro-logo-v">V</span>
        <span className="intro-logo-m">M</span>
      </div>
      <div className="intro-overlay">
        <h1 className="intro-subtitle">NSVM INDUSTRIES</h1>
        <p className="intro-tagline">Built with Strength. Designed with Precision.</p>
      </div>
    </div>
  );
};

const isWebGLAvailable = () => {
  try {
    const canvas = document.createElement('canvas');
    return !!(window.WebGLRenderingContext && (canvas.getContext('webgl') || canvas.getContext('experimental-webgl')));
  } catch (e) {
    return false;
  }
};

/* ─── Desktop 3D intro (Three.js) ───────────────────────────────── */
const Intro = ({ onFinish }) => {
  const isMobile = useIsMobile();
  const [fadingOut, setFadingOut] = useState(false);
  const [DesktopComp, setDesktopComp] = useState(null);
  const [sceneReady, setSceneReady] = useState(false);
  const [useFallback, setUseFallback] = useState(false);

  useEffect(() => {
    setSceneReady(false);
    
    // Check if we should use the 3D intro
    if (!isMobile && isWebGLAvailable()) {
      import('./IntroDesktop')
        .then((mod) => {
          setDesktopComp(() => mod.default);
        })
        .catch(() => {
          setUseFallback(true);
          setSceneReady(true);
        });
    } else {
      setUseFallback(true);
      setSceneReady(true); // CSS intro is ready immediately
    }
  }, [isMobile]);

  // Safety timeout to ensure intro always finishes
  useEffect(() => {
    const safetyTimer = setTimeout(() => {
      if (!sceneReady) {
        console.warn("Intro scene timed out, falling back to standard intro.");
        setUseFallback(true);
        setSceneReady(true);
      }
    }, 5000);
    return () => clearTimeout(safetyTimer);
  }, [sceneReady]);

  useEffect(() => {
    if (!sceneReady) return;

    const duration = (isMobile || useFallback) ? 3000 : 4500;
    
    const timer = setTimeout(() => {
      setFadingOut(true);
      setTimeout(() => {
        onFinish();
      }, 800);
    }, duration);
    return () => clearTimeout(timer);
  }, [isMobile, onFinish, sceneReady, useFallback]);

  const handleSceneReady = useCallback(() => {
    setSceneReady(true);
  }, []);

  if (useFallback) {
    return <StandardIntro fadingOut={fadingOut} />;
  }

  if (!DesktopComp) {
    return <div className={`intro-container ${fadingOut ? 'fade-out' : ''}`} />;
  }

  return <DesktopComp fadingOut={fadingOut} onReady={handleSceneReady} />;
};

export default Intro;
