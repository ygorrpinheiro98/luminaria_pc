import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Sun, Moon, X, Minus, Zap, Coffee, Monitor } from 'lucide-react';

const PRESETS = [
  { id: 'focus', name: 'Focus', color: '#ffffff', temp: 6500, icon: <Monitor size={18} /> },
  { id: 'relax', name: 'Relax', color: '#ffcc99', temp: 2700, icon: <Coffee size={18} /> },
  { id: 'night', name: 'Noite', color: '#ff8844', temp: 1500, icon: <Moon size={18} /> },
  { id: 'boost', name: 'Boost', color: '#e0f7ff', temp: 9000, icon: <Zap size={18} /> },
];

const Controller = () => {
  const [intensity, setIntensity] = useState(0);
  const [temp, setTemp] = useState(4000);
  const [activePreset, setActivePreset] = useState(null);

  useEffect(() => {
    // Send update to Electron
    if (window.electronAPI) {
      window.electronAPI.updateLuminaria({ intensity, temp });
    }
  }, [intensity, temp]);

  const handleIntensityChange = (e) => {
    setIntensity(parseInt(e.target.value));
    setActivePreset(null);
  };

  const handleTempChange = (e) => {
    setTemp(parseInt(e.target.value));
    setActivePreset(null);
  };

  const applyPreset = (preset) => {
    setActivePreset(preset.id);
    setIntensity(50); // Default intensity for presets
    setTemp(preset.temp);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="controller-window"
    >
      <header className="window-header">
        <div className="app-title">
          <div className="app-icon">💡</div>
          <span>Luminária PC</span>
        </div>
        <div className="window-controls">
          <button onClick={() => window.electronAPI?.minimizeApp()} className="btn-icon">
            <Minus size={16} />
          </button>
          <button onClick={() => window.electronAPI?.closeApp()} className="btn-icon close">
            <X size={16} />
          </button>
        </div>
      </header>

      <main className="controller-body">
        <section className="control-group">
          <div className="group-label">
            <Sun size={16} />
            <span>Intensidade ({intensity}%)</span>
          </div>
          <input 
            type="range" 
            min="0" 
            max="100" 
            value={intensity} 
            onChange={handleIntensityChange}
            className="slider intensity-slider"
          />
        </section>

        <section className="control-group">
          <div className="group-label">
            <Monitor size={16} />
            <span>Temperatura ({temp}K)</span>
          </div>
          <input 
            type="range" 
            min="1000" 
            max="10000" 
            step="100"
            value={temp} 
            onChange={handleTempChange}
            className="slider temp-slider"
          />
        </section>

        <section className="presets-grid">
          {PRESETS.map((p) => (
            <button 
              key={p.id}
              onClick={() => applyPreset(p)}
              className={`preset-card ${activePreset === p.id ? 'active' : ''}`}
            >
              {p.icon}
              <span>{p.name}</span>
            </button>
          ))}
        </section>
      </main>

      <footer className="controller-footer">
        <div className="status-indicator">
          <div className={`dot ${intensity > 0 ? 'active' : ''}`} />
          <span>{intensity > 0 ? 'Ligada' : 'Desligada'}</span>
        </div>
      </footer>
    </motion.div>
  );
};

export default Controller;
