import { useState } from 'react';
import './App.css';
import { ColorTheory } from './utils/colorTheory';
import type { GeneratedPalette } from './utils/colorTheory';

// Theme Generator Component
const ThemeGenerator = ({ onThemeGenerated }: { onThemeGenerated: (palette: GeneratedPalette) => void }) => {
  const [baseColor, setBaseColor] = useState("#3b82f6");
  const [generationType, setGenerationType] = useState<'complementary' | 'analogous' | 'triadic' | 'monochromatic'>('complementary');

  const generateTheme = () => {
    const palette = ColorTheory.generatePalette(baseColor);
    
    // Adjust secondary color based on generation type
    switch (generationType) {
      case 'analogous':
        const analogous = ColorTheory.generateAnalogous(baseColor);
        palette.secondary = analogous[0];
        break;
      case 'triadic':
        const triadic = ColorTheory.generateTriadic(baseColor);
        palette.secondary = triadic[0];
        break;
      case 'monochromatic':
        palette.secondary = palette.shades[1];
        break;
      default:
        // complementary is already set
        break;
    }
    
    onThemeGenerated(palette);
  };

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-gray-800 hover:-translate-y-1 hover:text-xl transition-all ease-in duration-200">
        🎨 Generate Theme
      </h3>
      
      <div className="space-y-4">
        <div>
          <label className="text-sm font-medium text-gray-700 mb-2 block">Base Color</label>
          <div className="flex items-center space-x-3">
            <input
              type="color"
              value={baseColor}
              onChange={(e) => setBaseColor(e.target.value)}
              className="w-12 h-12 rounded-lg border-2 border-gray-300 cursor-pointer hover:border-gray-400 transition-colors"
            />
            <input
              type="text"
              value={baseColor}
              onChange={(e) => setBaseColor(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md text-sm font-mono uppercase focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="#000000"
            />
          </div>
        </div>

        <div>
          <label className="text-sm font-medium text-gray-700 mb-2 block">Color Harmony</label>
          <select
            value={generationType}
            onChange={(e) => setGenerationType(e.target.value as any)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="complementary">Complementary</option>
            <option value="analogous">Analogous</option>
            <option value="triadic">Triadic</option>
            <option value="monochromatic">Monochromatic</option>
          </select>
        </div>

        <button
          onClick={generateTheme}
          className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white py-3 px-4 rounded-lg font-medium hover:from-purple-700 hover:to-blue-700 transition-all transform hover:-translate-y-0.5"
        >
          ✨ Generate Theme
        </button>
      </div>
    </div>
  );
};

// Color Palette Display Component
const ColorPaletteDisplay = ({ palette }: { palette: GeneratedPalette | null }) => {
  if (!palette) return null;

  const copyToClipboard = (color: string) => {
    navigator.clipboard.writeText(color);
    alert(`Copied ${color} to clipboard!`);
  };

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-gray-800 hover:-translate-y-1 hover:text-xl transition-all ease-in duration-200">
        🎨 Generated Palette
      </h3>
      
      {/* Main Colors */}
      <div className="grid grid-cols-2 gap-2">
        {[
          { name: 'Primary', color: palette.primary },
          { name: 'Secondary', color: palette.secondary },
          { name: 'Accent', color: palette.accent },
          { name: 'Background', color: palette.background },
        ].map(({ name, color }) => (
          <div
            key={name}
            className="p-3 rounded-lg border cursor-pointer hover:shadow-md transition-all"
            style={{ backgroundColor: color }}
            onClick={() => copyToClipboard(color)}
          >
            <div className="text-xs font-medium" style={{ color: ColorTheory.isLightColor(color) ? '#000' : '#fff' }}>
              {name}
            </div>
            <div className="text-xs font-mono" style={{ color: ColorTheory.isLightColor(color) ? '#000' : '#fff' }}>
              {color}
            </div>
          </div>
        ))}
      </div>

      {/* Shades */}
      <div>
        <h4 className="text-sm font-medium text-gray-700 mb-2">Shades</h4>
        <div className="flex space-x-1">
          {palette.shades.map((shade, index) => (
            <div
              key={index}
              className="w-8 h-8 rounded cursor-pointer hover:scale-110 transition-transform"
              style={{ backgroundColor: shade }}
              onClick={() => copyToClipboard(shade)}
              title={shade}
            />
          ))}
        </div>
      </div>

      {/* Tints */}
      <div>
        <h4 className="text-sm font-medium text-gray-700 mb-2">Tints</h4>
        <div className="flex space-x-1">
          {palette.tints.map((tint, index) => (
            <div
              key={index}
              className="w-8 h-8 rounded cursor-pointer hover:scale-110 transition-transform border border-gray-200"
              style={{ backgroundColor: tint }}
              onClick={() => copyToClipboard(tint)}
              title={tint}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

interface ColorPickerProps {
  label: string;
  color: string;
  onChange: (color: string) => void;
}

const ColorPicker = ({ label, color, onChange } : ColorPickerProps) => {
  return (
    <div className="flex flex-col space-y-2">
      <label className="text-sm font-medium text-gray-700">{label}</label>
      <div className="flex items-center space-x-3">
        <input
          type="color"
          value={color}
          onChange={(e) => onChange(e.target.value)}
          className="w-12 h-12 rounded-lg border-2 border-gray-300 cursor-pointer hover:border-gray-400 transition-colors"
        />
        <input
          type="text"
          value={color}
          onChange={(e) => onChange(e.target.value)}
          className="px-3 py-2 border border-gray-300 rounded-md text-sm font-mono uppercase focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          placeholder="#000000"
          pattern="^#[0-9A-Fa-f]{6}$"
        />
      </div>
    </div>
  );
};

const ColorPreview = ({ colors } : { colors: Record<string, string> }) => {
  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-gray-800 hover:-translate-y-1 hover:text-xl transition-all ease-in duration-200">Preview</h3>
      <div 
        className="p-6 rounded-lg shadow-lg transition-all duration-300"
        style={{ backgroundColor: colors.background }}
      >
        <h1 
          className="text-3xl font-bold mb-4 hover:-translate-y-1 hover:text-4xl transition-all ease-in duration-200"
          style={{ color: colors.primary }}
        >
          Theme Preview
        </h1>
        <p 
          className="text-base mb-4"
          style={{ color: colors.text }}
        >
          This is how your theme will look with the selected colors.
        </p>
        <div className="flex space-x-3">
          <button 
            className="px-4 py-2 rounded-md font-medium transition-colors hover:opacity-90"
            style={{ 
              backgroundColor: colors.primary, 
              color: colors.background 
            }}
          >
            Primary Button
          </button>
          <button 
            className="px-4 py-2 rounded-md border-2 font-medium transition-colors hover:opacity-90"
            style={{ 
              borderColor: colors.secondary,
              color: colors.secondary,
              backgroundColor: 'transparent'
            }}
          >
            Secondary Button
          </button>
        </div>
      </div>
    </div>
  );
};

const PredefinedThemes = ({ onThemeSelect }: { onThemeSelect: (theme: Record<string, string>) => void }) => {
  const themes = [
    { name: 'Ocean Blue', colors: { primary: '#3b82f6', secondary: '#06b6d4', background: '#f8fafc', text: '#1e293b' } },
    { name: 'Forest Green', colors: { primary: '#10b981', secondary: '#34d399', background: '#f0fdf4', text: '#064e3b' } },
    { name: 'Sunset Orange', colors: { primary: '#f97316', secondary: '#fb923c', background: '#fffbeb', text: '#9a3412' } },
    { name: 'Purple Dreams', colors: { primary: '#8b5cf6', secondary: '#a78bfa', background: '#faf5ff', text: '#581c87' } },
    { name: 'Dark Mode', colors: { primary: '#6366f1', secondary: '#8b5cf6', background: '#111827', text: '#f9fafb' } },
  ];

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-gray-800 hover:-translate-y-1 hover:text-xl transition-all ease-in duration-200">Quick Themes</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {themes.map((theme) => (
          <button
            key={theme.name}
            onClick={() => onThemeSelect(theme.colors)}
            className="p-3 rounded-lg border-2 border-transparent hover:border-gray-300 transition-all ease-in-out duration-200 text-left"
          >
            <div className="flex items-center space-x-2 mb-2">
              <div 
                className="w-4 h-4 rounded-full" 
                style={{ backgroundColor: theme.colors.primary }}
              ></div>
              <div 
                className="w-4 h-4 rounded-full" 
                style={{ backgroundColor: theme.colors.secondary }}
              ></div>
              <span className="text-sm font-medium">{theme.name}</span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

function App() {
  const [colors, setColors] = useState({
    primary: '#3b82f6',
    secondary: '#06b6d4', 
    background: '#ffffff',
    text: '#1f2937'
  });

  const [generatedPalette, setGeneratedPalette] = useState<GeneratedPalette | null>(null);

  const updateColor = (colorKey: string, newColor: string) => {
    setColors(prev => ({
      ...prev,
      [colorKey]: newColor
    }));
  };

  const handleThemeGenerated = (palette: GeneratedPalette) => {
    setGeneratedPalette(palette);
    setColors({
      primary: palette.primary,
      secondary: palette.secondary,
      background: palette.background,
      text: palette.text
    });
  };

  const handlePredefinedThemeSelect = (theme: Record<string, string>) => {
    const themeColors = {
      primary: theme.primary || '#3b82f6',
      secondary: theme.secondary || '#06b6d4',
      background: theme.background || '#ffffff',
      text: theme.text || '#1f2937'
    };
    setColors(themeColors);
  };

  const exportTheme = () => {
    const cssVariables = Object.entries(colors)
      .map(([key, value]) => `  --color-${key}: ${value};`)
      .join('\n');
    
    const cssCode = `:root {\n${cssVariables}\n}`;
    navigator.clipboard.writeText(cssCode);
    alert('CSS variables copied to clipboard!');
  };

  const exportFullPalette = () => {
    if (!generatedPalette) return;
    
    const fullVariables = Object.entries(generatedPalette)
      .filter(([key]) => key !== 'shades' && key !== 'tints')
      .map(([key, value]) => `  --color-${key}: ${value};`)
      .concat(
        generatedPalette.shades.map((shade, i) => `  --color-shade-${i + 1}: ${shade};`),
        generatedPalette.tints.map((tint, i) => `  --color-tint-${i + 1}: ${tint};`)
      )
      .join('\n');
    
    const cssCode = `:root {\n${fullVariables}\n}`;
    navigator.clipboard.writeText(cssCode);
    alert('Full palette CSS variables copied to clipboard!');
  };

  const resetTheme = () => {
    setColors({
      primary: '#3b82f6',
      secondary: '#06b6d4',
      background: '#ffffff', 
      text: '#1f2937'
    });
    setGeneratedPalette(null);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            🎨 Theme Color Generator
          </h1>
          <p className="text-gray-600">
            Create and customize your perfect color theme
          </p>
        </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Color Controls */}
          <div className="space-y-6">
            {/* Theme Generator */}
            <div className="bg-white p-6 rounded-xl shadow-md shadow-gray-400">
              <ThemeGenerator onThemeGenerated={handleThemeGenerated} />
            </div>

            {/* Manual Color Settings */}
            <div className="bg-white p-6 rounded-xl shadow-md shadow-gray-400">
              <h2 className="text-xl font-semibold text-gray-800 mb-4 hover:-translate-y-1 hover:text-xl transition-all ease-in duration-200">
                Manual Color Settings
              </h2>
              <div className="space-y-4">
                <ColorPicker
                  label="Primary Color"
                  color={colors.primary}
                  onChange={(color) => updateColor('primary', color)}
                />
                <ColorPicker
                  label="Secondary Color"
                  color={colors.secondary}
                  onChange={(color) => updateColor('secondary', color)}
                />
                <ColorPicker
                  label="Background Color"
                  color={colors.background}
                  onChange={(color) => updateColor('background', color)}
                />
                <ColorPicker
                  label="Text Color"
                  color={colors.text}
                  onChange={(color) => updateColor('text', color)}
                />
              </div>
            </div>

            {/* Predefined Themes */}
            <div className="bg-white p-6 rounded-xl shadow-md shadow-gray-400">
              <PredefinedThemes onThemeSelect={handlePredefinedThemeSelect} />
            </div>

            {/* Export Controls */}
            <div className="flex space-x-3">
              <button
                onClick={exportTheme}
                className="flex-1 bg-blue-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-blue-700 transition-colors"
              >
                📋 Export CSS
              </button>
              {generatedPalette && (
                <button
                  onClick={exportFullPalette}
                  className="flex-1 bg-purple-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-purple-700 transition-colors"
                >
                  🎨 Export Full Palette
                </button>
              )}
              <button
                onClick={resetTheme}
                className="px-4 py-3 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-colors"
              >
                🔄 Reset
              </button>
            </div>
          </div>

          {/* Preview */}
          <div className='flex flex-col gap-y-6'>

          <div className="bg-white p-6 rounded-xl shadow-md shadow-gray-400 flex flex-col gap-y-4">
            <ColorPreview colors={colors} />
          </div>
          {/* Generated Palette Display */}
          {generatedPalette && (
            <div className="bg-white p-6 rounded-xl shadow-md shadow-gray-400">
              <ColorPaletteDisplay palette={generatedPalette} />
            </div>
          )}
          </div>

        </div>
      </div>
    </div>
  );
}

export default App;
