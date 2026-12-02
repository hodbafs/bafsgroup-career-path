/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './src/**/*.{js,ts,jsx,tsx,mdx}',
    './index.html',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          blue: {
            DEFAULT: '#0B25B7',  // Primary Royal Blue (Hero ribbon, primary CTAs)
            dark: '#071D59',     // Deep Navy (Headings, dark cards)
            deep: '#061668',     // Midnight Accent (Login visual wall)
            hover: '#123DA6',    // Interactive Hover State
            light: '#175CE5',    // Active / Selected State
          },
          cyan: {
            DEFAULT: '#00E5FF',  // Neon Cyan (Milestone pins, glows)
            muted: '#16B8E6',    // Secondary route emphasis
          },
          teal: {
            DEFAULT: '#22A89A',  // Growth & progression accent
          },
          slate: {
            DEFAULT: '#0F172A',  // Primary architectural dark text
            muted: '#52617B',    // Secondary readable text
            border: '#DFE6F0',   // Subdued grid & card border
          },
          canvas: '#F8FAFD',     // Off-white architectural backdrop
          card: '#FFFFFF',       // Pure white elevated surfaces
        }
      },
      fontFamily: {
        sans: ['Prompt', 'Plus Jakarta Sans', 'sans-serif'],
        display: ['Plus Jakarta Sans', 'Prompt', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      boxShadow: {
        'portal': '0 25px 60px -15px rgba(11, 37, 183, 0.35)',
        'cyan-glow': '0 0 25px rgba(0, 229, 255, 0.5)',
        'card-elevated': '0 10px 30px -5px rgba(15, 23, 42, 0.05), 0 0 1px 1px rgba(223, 230, 240, 0.8)',
      }
    }
  },
  plugins: [],
};
