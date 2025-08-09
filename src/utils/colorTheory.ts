// Color Theory Utilities
export interface RGB {
  r: number;
  g: number;
  b: number;
}

export interface HSL {
  h: number;
  s: number;
  l: number;
}

export interface GeneratedPalette {
  primary: string;
  secondary: string;
  accent: string;
  background: string;
  surface: string;
  text: string;
  textSecondary: string;
  success: string;
  warning: string;
  error: string;
  shades: string[];
  tints: string[];
}

export class ColorTheory {
  // Convert hex to RGB
  static hexToRgb(hex: string): RGB {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? {
      r: parseInt(result[1], 16),
      g: parseInt(result[2], 16),
      b: parseInt(result[3], 16)
    } : { r: 0, g: 0, b: 0 };
  }

  // Convert RGB to hex
  static rgbToHex(r: number, g: number, b: number): string {
    const componentToHex = (c: number) => {
      const hex = Math.round(Math.max(0, Math.min(255, c))).toString(16);
      return hex.length === 1 ? "0" + hex : hex;
    };
    return "#" + componentToHex(r) + componentToHex(g) + componentToHex(b);
  }

  // Convert RGB to HSL
  static rgbToHsl(r: number, g: number, b: number): HSL {
    r /= 255;
    g /= 255;
    b /= 255;
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    let h = 0, s = 0;
    const l = (max + min) / 2;

    if (max === min) {
      h = s = 0; // achromatic
    } else {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      switch (max) {
        case r: h = (g - b) / d + (g < b ? 6 : 0); break;
        case g: h = (b - r) / d + 2; break;
        case b: h = (r - g) / d + 4; break;
      }
      h /= 6;
    }
    return { h: h * 360, s: s * 100, l: l * 100 };
  }

  // Convert HSL to RGB
  static hslToRgb(h: number, s: number, l: number): RGB {
    h /= 360;
    s /= 100;
    l /= 100;
    
    const hue2rgb = (p: number, q: number, t: number) => {
      if (t < 0) t += 1;
      if (t > 1) t -= 1;
      if (t < 1/6) return p + (q - p) * 6 * t;
      if (t < 1/2) return q;
      if (t < 2/3) return p + (q - p) * (2/3 - t) * 6;
      return p;
    };

    let r, g, b;
    if (s === 0) {
      r = g = b = l; // achromatic
    } else {
      const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
      const p = 2 * l - q;
      r = hue2rgb(p, q, h + 1/3);
      g = hue2rgb(p, q, h);
      b = hue2rgb(p, q, h - 1/3);
    }
    return { r: r * 255, g: g * 255, b: b * 255 };
  }

  // Generate shades (darker versions)
  static generateShades(baseColor: string, count: number = 5): string[] {
    const rgb = this.hexToRgb(baseColor);
    const hsl = this.rgbToHsl(rgb.r, rgb.g, rgb.b);
    const shades: string[] = [];
    
    for (let i = 1; i <= count; i++) {
      const lightness = Math.max(5, hsl.l - (i * 15));
      const shadedRgb = this.hslToRgb(hsl.h, hsl.s, lightness);
      shades.push(this.rgbToHex(shadedRgb.r, shadedRgb.g, shadedRgb.b));
    }
    return shades;
  }

  // Generate tints (lighter versions)
  static generateTints(baseColor: string, count: number = 5): string[] {
    const rgb = this.hexToRgb(baseColor);
    const hsl = this.rgbToHsl(rgb.r, rgb.g, rgb.b);
    const tints: string[] = [];
    
    for (let i = 1; i <= count; i++) {
      const lightness = Math.min(95, hsl.l + (i * 15));
      const tintedRgb = this.hslToRgb(hsl.h, hsl.s, lightness);
      tints.push(this.rgbToHex(tintedRgb.r, tintedRgb.g, tintedRgb.b));
    }
    return tints;
  }

  // Generate complementary color
  static generateComplementary(baseColor: string): string {
    const rgb = this.hexToRgb(baseColor);
    const hsl = this.rgbToHsl(rgb.r, rgb.g, rgb.b);
    const complementaryHue = (hsl.h + 180) % 360;
    const complementaryRgb = this.hslToRgb(complementaryHue, hsl.s, hsl.l);
    return this.rgbToHex(complementaryRgb.r, complementaryRgb.g, complementaryRgb.b);
  }

  // Generate analogous colors
  static generateAnalogous(baseColor: string): string[] {
    const rgb = this.hexToRgb(baseColor);
    const hsl = this.rgbToHsl(rgb.r, rgb.g, rgb.b);
    const analogous: string[] = [];
    
    // Generate colors 30 degrees apart
    [-30, 30].forEach(offset => {
      const newHue = (hsl.h + offset + 360) % 360;
      const analogousRgb = this.hslToRgb(newHue, hsl.s, hsl.l);
      analogous.push(this.rgbToHex(analogousRgb.r, analogousRgb.g, analogousRgb.b));
    });
    
    return analogous;
  }

  // Generate triadic colors
  static generateTriadic(baseColor: string): string[] {
    const rgb = this.hexToRgb(baseColor);
    const hsl = this.rgbToHsl(rgb.r, rgb.g, rgb.b);
    const triadic: string[] = [];
    
    // Generate colors 120 degrees apart
    [120, 240].forEach(offset => {
      const newHue = (hsl.h + offset) % 360;
      const triadicRgb = this.hslToRgb(newHue, hsl.s, hsl.l);
      triadic.push(this.rgbToHex(triadicRgb.r, triadicRgb.g, triadicRgb.b));
    });
    
    return triadic;
  }

  // Check if color is light or dark
  static isLightColor(color: string): boolean {
    const rgb = this.hexToRgb(color);
    const brightness = (rgb.r * 299 + rgb.g * 587 + rgb.b * 114) / 1000;
    return brightness > 128;
  }

  // Generate complete palette from base color
  static generatePalette(baseColor: string): GeneratedPalette {
    const complementary = this.generateComplementary(baseColor);
    const analogous = this.generateAnalogous(baseColor);
    const triadic = this.generateTriadic(baseColor);
    const shades = this.generateShades(baseColor, 5);
    const tints = this.generateTints(baseColor, 5);
    
    // Smart background and text selection
    const isBaseLight = this.isLightColor(baseColor);
    const background = isBaseLight ? tints[3] : "#ffffff";
    const surface = isBaseLight ? tints[2] : "#f8f9fa";
    const text = isBaseLight ? shades[3] : "#1f2937";
    const textSecondary = isBaseLight ? shades[1] : "#6b7280";

    return {
      primary: baseColor,
      secondary: complementary,
      accent: analogous[0] || triadic[0],
      background,
      surface,
      text,
      textSecondary,
      success: "#10b981",
      warning: "#f59e0b", 
      error: "#ef4444",
      shades,
      tints
    };
  }

  // Generate split-complementary colors
  static generateSplitComplementary(baseColor: string): string[] {
    const rgb = this.hexToRgb(baseColor);
    const hsl = this.rgbToHsl(rgb.r, rgb.g, rgb.b);
    const splitComplementary: string[] = [];
    
    // Generate colors 150 and 210 degrees from base
    [150, 210].forEach(offset => {
      const newHue = (hsl.h + offset) % 360;
      const splitRgb = this.hslToRgb(newHue, hsl.s, hsl.l);
      splitComplementary.push(this.rgbToHex(splitRgb.r, splitRgb.g, splitRgb.b));
    });
    
    return splitComplementary;
  }

  // Generate tetradic (square) colors
  static generateTetradic(baseColor: string): string[] {
    const rgb = this.hexToRgb(baseColor);
    const hsl = this.rgbToHsl(rgb.r, rgb.g, rgb.b);
    const tetradic: string[] = [];
    
    // Generate colors 90, 180, 270 degrees from base
    [90, 180, 270].forEach(offset => {
      const newHue = (hsl.h + offset) % 360;
      const tetradicRgb = this.hslToRgb(newHue, hsl.s, hsl.l);
      tetradic.push(this.rgbToHex(tetradicRgb.r, tetradicRgb.g, tetradicRgb.b));
    });
    
    return tetradic;
  }

  // Adjust color brightness
  static adjustBrightness(color: string, amount: number): string {
    const rgb = this.hexToRgb(color);
    const hsl = this.rgbToHsl(rgb.r, rgb.g, rgb.b);
    const newLightness = Math.max(0, Math.min(100, hsl.l + amount));
    const adjustedRgb = this.hslToRgb(hsl.h, hsl.s, newLightness);
    return this.rgbToHex(adjustedRgb.r, adjustedRgb.g, adjustedRgb.b);
  }

  // Adjust color saturation
  static adjustSaturation(color: string, amount: number): string {
    const rgb = this.hexToRgb(color);
    const hsl = this.rgbToHsl(rgb.r, rgb.g, rgb.b);
    const newSaturation = Math.max(0, Math.min(100, hsl.s + amount));
    const adjustedRgb = this.hslToRgb(hsl.h, newSaturation, hsl.l);
    return this.rgbToHex(adjustedRgb.r, adjustedRgb.g, adjustedRgb.b);
  }

  // Get color contrast ratio (WCAG)
  static getContrastRatio(color1: string, color2: string): number {
    const getLuminance = (color: string): number => {
      const rgb = this.hexToRgb(color);
      const [r, g, b] = [rgb.r, rgb.g, rgb.b].map(c => {
        c = c / 255;
        return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
      });
      return 0.2126 * r + 0.7152 * g + 0.0722 * b;
    };

    const lum1 = getLuminance(color1);
    const lum2 = getLuminance(color2);
    const lighter = Math.max(lum1, lum2);
    const darker = Math.min(lum1, lum2);
    
    return (lighter + 0.05) / (darker + 0.05);
  }

  // Check if colors meet WCAG accessibility standards
  static isAccessible(foreground: string, background: string, level: 'AA' | 'AAA' = 'AA'): boolean {
    const ratio = this.getContrastRatio(foreground, background);
    return level === 'AA' ? ratio >= 4.5 : ratio >= 7;
  }
}
