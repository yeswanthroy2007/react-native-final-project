export const Colors = {
  primary: '#BB86FC', // Material Design soft purple
  secondary: '#03DAC6', // Teal
  background: '#121212', // Very dark grey (almost black)
  surface: '#1E1E1E', // Darker grey for cards/surfaces
  error: '#CF6679',
  onPrimary: '#000000',
  onSecondary: '#000000',
  onBackground: '#FFFFFF',
  onSurface: '#FFFFFF',
  onError: '#000000',
  outline: '#383838',
  textSecondary: '#AAAAAA',
  accent: '#7F39FB',
};

export const Spacing = {
  xs: 4,
  s: 8,
  m: 16,
  l: 24,
  xl: 32,
  xxl: 48,
};

export const Typography = {
  h1: {
    fontSize: 32,
    fontWeight: 'bold' as const,
    color: Colors.onBackground,
  },
  h2: {
    fontSize: 24,
    fontWeight: 'bold' as const,
    color: Colors.onBackground,
  },
  body: {
    fontSize: 16,
    color: Colors.onBackground,
  },
  caption: {
    fontSize: 14,
    color: Colors.textSecondary,
  },
};
