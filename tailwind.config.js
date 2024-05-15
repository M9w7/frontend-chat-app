const { info } = require('autoprefixer');
const { setCommentRange } = require('typescript');

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}",
    "./node_modules/flowbite/**/*.js"
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {"1":"#b9ddff","2":"#50aaff","3":"#085fff"},
        secondary: {"1":"#c0c1f7","2":"#736ae8","3":"#5038c9"},
        background: "#000000",
        surface: "#1c2020",
        // surface: "#292C2C",
        // surface: "#171818",
        
        // onSurface: "#E7E8E8",
        onSurface: "#c8c8c8",
        onBackground: "#ffffff",
        // onPrimary: "#d7ebff",
        onPrimary: "#bde0ff",
        onSecondary: "#ebecfc",
        
        // color: {"1": "#FFFFFF", "2": "#B1AFB1", "3": "#635F5F", "4": "#292C2C", "5": "#0e1010"},
        color: {"1": "#FFFFFF", "2": "#B1AFB1", "3": "#635F5F", "4": "#292C2C", "5": "#141717"},

        
        // error: {"1":"#feb2b2","2":"#e53e3e","3":"#9b2c2c"},
        error: {"1":"#fcccd0","2":"#f3767f","3":"#e63946"},
        success: {"1":"#bbf7d0","2":"#22c55e","3":"#16a34a"},
        warning: {"1":"#faf089","2":"#d69e2e","3":"#b7791f"},
        info: {"1":"#bae6fd","2":"#0ea5e9","3":"#0284c7"},
        
        
        // surface: "#1a202c",
        // surface: "#171818",
        // primary: {"50":"#eff6ff","100":"#dbeafe","200":"#bfdbfe","300":"#93c5fd","400":"#60a5fa","500":"#3b82f6","600":"#2563eb","700":"#1d4ed8","800":"#1e40af","900":"#1e3a8a","950":"#172554"},
        // secondary: {"50":"#f5f3ff","100":"#ede9fe","200":"#ddd6fe","300":"#c4b5fd","400":"#a78bfa","500":"#8b5cf6","600":"#7c3aed","700":"#6d28d9","800":"#5b21b6","900":"#4c1d95","950":"#321569"},
        // accent: {"50":"#fffaf0","100":"#feebc8","200":"#fbd38d","300":"#f6ad55","400":"#ed8936","500":"#dd6b20","600":"#c05621","700":"#9c4221","800":"#7b341e","900":"#652b19","950":"#241c15"},
        // neutral: {"50":"#f9fafb","100":"#f4f5f7","200":"#e5e7eb","300":"#d2d6dc","400":"#9fa6b2","500":"#6b7280","600":"#4b5563","700":"#374151","800":"#252f3f","900":"#161e2e","950":"#0f172a"},
        // base: {"50":"#ffffff","100":"#ffffff","200":"#ffffff","300":"#ffffff","400":"#ffffff","500":"#ffffff","600":"#ffffff","700":"#ffffff","800":"#ffffff","900":"#ffffff","950":"#ffffff"},
        // info: {"50":"#f0f9ff","100":"#e0f2fe","200":"#bae6fd","300":"#7dd3fc","400":"#38bdf8","500":"#0ea5e9","600":"#0284c7","700":"#0369a1","800":"#075985","900":"#0c4a6e","950":"#102a43"},
        // success: {"50":"#f0fdf4","100":"#dcfce7","200":"#bbf7d0","300":"#86efac","400":"#4ade80","500":"#22c55e","600":"#16a34a","700":"#15803d","800":"#166534","900":"#14532d","950":"#0d3328"},
        // warning: {"50":"#fffdf0","100":"#fefcbf","200":"#faf089","300":"#f6e05e","400":"#ecc94b","500":"#d69e2e","600":"#b7791f","700":"#975a16","800":"#744210","900":"#5f370e","950":"#3d2508"},
        // error: {"50":"#fff5f5","100":"#fed7d7","200":"#feb2b2","300":"#fc8181","400":"#f56565","500":"#e53e3e","600":"#c53030","700":"#9b2c2c","800":"#822727","900":"#63171b","950":"#441210"},
        // text: {"primary":"#1a202c","secondary":"#2d3748","tertiary":"#4a5568","quaternary":"#718096","disabled":"#cbd5e0","placeholder":"#a0aec0","on-primary":"#ffffff","on-secondary":"#ffffff","on-tertiary":"#ffffff","on-quaternary":"#ffffff","on-disabled":"#718096","on-placeholder":"#a0aec0"}
      },
      fontFamily: {
        'body': [
          'Inter', 
          'ui-sans-serif', 
          'system-ui', 
          '-apple-system', 
          'system-ui', 
          'Segoe UI', 
          'Roboto', 
          'Helvetica Neue', 
          'Arial', 
          'Noto Sans', 
          'sans-serif', 
          'Apple Color Emoji', 
          'Segoe UI Emoji', 
          'Segoe UI Symbol', 
          'Noto Color Emoji'
        ],
        'sans': [
          'Inter', 
          'ui-sans-serif', 
          'system-ui', 
          '-apple-system', 
          'system-ui', 
          'Segoe UI', 
          'Roboto', 
          'Helvetica Neue', 
          'Arial', 
          'Noto Sans', 
          'sans-serif', 
          'Apple Color Emoji', 
          'Segoe UI Emoji', 
          'Segoe UI Symbol', 
          'Noto Color Emoji'
        ]
      }
    },
  },
  plugins: [
    require('flowbite/plugin')
  ],
}