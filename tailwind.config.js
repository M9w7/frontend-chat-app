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
      screens: {
        '2xl': '1536px',
        '3xl': '1920px',
        'h-lg': { 'raw': '(min-height: 900px)' },
        'h-xl': { 'raw': '(min-height: 1080px)' },
        'h-sm': { 'raw': '(max-height: 730px)' }, 
      },
      colors: {
        primary: {"1":"#b9ddff","2":"#50aaff","3":"#085fff"},
        secondary: {"1":"#c0c1f7","2":"#736ae8","3":"#5038c9"},
        background: "#000000",
        surface: "#1c2020",
        onSurface: "#c8c8c8",
        onBackground: "#ffffff",
        onPrimary: "#bde0ff",
        onSecondary: "#ebecfc",
        
        // color: {"1": "#FFFFFF", "2": "#B1AFB1", "3": "#635F5F", "4": "#292C2C", "5": "#0e1010"},
        color: {"1": "#FFFFFF", "2": "#B1AFB1", "3": "#918686", "4": "#232626", "5": "#141717"},

        
        // error: {"1":"#feb2b2","2":"#e53e3e","3":"#9b2c2c"},
        error: {"1":"#fcccd0","2":"#f3767f","3":"#e63946"},
        success: {"1":"#bbf7d0","2":"#22c55e","3":"#16a34a"},
        warning: {"1":"#faf089","2":"#d69e2e","3":"#b7791f"},
        info: {"1":"#bae6fd","2":"#0ea5e9","3":"#0284c7"},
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
