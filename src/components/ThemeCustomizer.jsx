import { useState, useEffect } from 'react';
import { FaCog } from 'react-icons/fa';

const ThemeCustomizer = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activePreset, setActivePreset] = useState(() => {
    return localStorage.getItem('theme-accent-preset') || 'blue';
  });

  const presets = {
    blue: { primary: '#3b82f6', secondary: '#8b5cf6' },
    green: { primary: '#10b981', secondary: '#06b6d4' },
    amber: { primary: '#f59e0b', secondary: '#ef4444' },
    pink: { primary: '#ec4899', secondary: '#8b5cf6' }
  };

  const applyPreset = (key) => {
    const preset = presets[key];
    if (preset) {
      document.documentElement.style.setProperty('--accent-blue', preset.primary);
      document.documentElement.style.setProperty('--accent-purple', preset.secondary);
      localStorage.setItem('theme-accent-preset', key);
      setActivePreset(key);
    }
  };

  useEffect(() => {
    const preset = presets[activePreset];
    if (preset) {
      document.documentElement.style.setProperty('--accent-blue', preset.primary);
      document.documentElement.style.setProperty('--accent-purple', preset.secondary);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <>
      {/* Toggle Button */}
      <button 
        className="customizer-trigger-btn" 
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Open theme customizer"
      >
        <FaCog size={20} />
      </button>

      {/* Floating Panel */}
      <div className={`customizer-panel ${isOpen ? 'panel-open' : ''}`}>
        <h3 className="customizer-title">Customize Theme</h3>
        
        <h4 className="customizer-subtitle">Accent Colors</h4>
        <div className="customizer-presets">
          {Object.keys(presets).map((key) => (
            <button
              key={key}
              onClick={() => applyPreset(key)}
              className={`preset-color-btn color-${key} ${activePreset === key ? 'preset-active' : ''}`}
              title={`${key.charAt(0).toUpperCase() + key.slice(1)} Preset`}
              aria-label={`${key} theme preset`}
            />
          ))}
        </div>
      </div>
    </>
  );
};

export default ThemeCustomizer;
