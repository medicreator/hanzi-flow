/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: { 950: '#0b0b10', 900: '#12121a', 850: '#171722', 800: '#1d1d2a', 700: '#2a2a3b', 600: '#3a3a50', 400: '#8b8ba3', 300: '#b4b4c8' },
        cinnabar: { 400: '#f05a4f', 500: '#e03a2f', 600: '#b92c23' },
        gold: { 300: '#f5d68a', 400: '#e9bf5a', 500: '#d4a43a' },
      },
      fontFamily: {
        sans: ['"Inter"', '"Noto Sans SC"', 'system-ui', 'sans-serif'],
        han: ['"Noto Sans SC"', '"PingFang SC"', '"Microsoft YaHei"', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
