/**
 * EventHub Design System — Colors
 * Extracted from Figma: EventHub Community
 */

export const Colors = {
  // Primary
  primary: '#5669FF',
  primaryLight: '#8B97FF',
  primaryDark: '#3A4FCC',

  // Accent / Category Colors
  coral: '#F0635A',
  orange: '#F59762',
  green: '#29D697',
  yellow: '#FFCF50',

  // Neutrals
  white: '#FFFFFF',
  black: '#120D26',
  dark: '#120D26',

  // Text
  textPrimary: '#120D26',
  textSecondary: '#747688',
  textLight: '#9D9D9D',
  textHint: '#BDBDBD',

  // Backgrounds
  background: '#FFFFFF',
  backgroundSecondary: '#F6F6F6',
  backgroundCard: '#FFFFFF',

  // Borders
  border: '#E8E8E8',
  borderLight: '#F0F0F0',

  // Status
  success: '#29D697',
  error: '#F0635A',
  warning: '#FFCF50',
  info: '#5669FF',

  // Gradient stops
  gradientStart: '#5669FF',
  gradientEnd: '#7C88FF',

  // Overlay
  overlay: 'rgba(18, 13, 38, 0.5)',
  overlayLight: 'rgba(18, 13, 38, 0.2)',

  // Category badge backgrounds
  sportsBg: 'rgba(240, 99, 90, 0.1)',
  musicBg: 'rgba(41, 214, 151, 0.1)',
  foodBg: 'rgba(86, 105, 255, 0.1)',
} as const;

export type ColorKey = keyof typeof Colors;
