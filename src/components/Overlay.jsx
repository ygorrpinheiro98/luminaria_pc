import React, { useState, useEffect } from 'react';

// Helper to convert Kelvin to RGB
// Based on Tanner Helland's algorithm
function kelvinToRGB(kelvin) {
  let temp = kelvin / 100;
  let r, g, b;

  if (temp <= 66) {
    r = 255;
    g = temp;
    g = 99.4708025861 * Math.log(g) - 161.1195681661;
    if (temp <= 19) {
      b = 0;
    } else {
      b = temp - 10;
      b = 138.5177312231 * Math.log(b) - 305.0447927307;
    }
  } else {
    r = temp - 60;
    r = 329.698727446 * Math.pow(r, -0.1332047592);
    g = temp - 60;
    g = 288.1221695283 * Math.pow(g, -0.0755148492);
    b = 255;
  }

  return {
    r: Math.min(255, Math.max(0, r)),
    g: Math.min(255, Math.max(0, g)),
    b: Math.min(255, Math.max(0, b)),
  };
}

const Overlay = () => {
  const [data, setData] = useState({ intensity: 0, temp: 4000 });

  useEffect(() => {
    if (window.electronAPI) {
      window.electronAPI.onLuminariaData((newValue) => {
        setData(newValue);
      });
    }
  }, []);

  const rgb = kelvinToRGB(data.temp);
  const opacity = data.intensity / 100;

  const style = {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100vw',
    height: '100vh',
    backgroundColor: `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`,
    opacity: opacity,
    pointerEvents: 'none', // Ensure clicks go through (redundant but safe)
    transition: 'background-color 0.5s ease, opacity 0.5s ease',
    zIndex: 9999,
  };

  return <div style={style} />;
};

export default Overlay;
