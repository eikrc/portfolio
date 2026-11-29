export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: { bg: '#060a08', panel: '#0c1410', line: '#1d3327', txt: '#cdeedb', dim: '#6b8f7a', neon: '#39ff88', warn: '#ffb454' },
      fontFamily: { mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'] },
    },
  },
  plugins: [],
}
