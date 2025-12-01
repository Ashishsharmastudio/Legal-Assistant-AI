/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      // Professional Legal Color Palette (refined for legal professionals)
      colors: {
        // Sophisticated neutrals - premium legal branding
        legal: {
          50: '#F8F6F3',   // Lightest cream - backgrounds
          100: '#F0EBE3',  // Soft cream - elevated surfaces
          200: '#E4D7C6',  // Warm beige - subtle accents
          300: '#D4C2A8',  // Medium beige - borders
          400: '#B8A58A',  // Taupe - secondary elements
          500: '#9D8B73',  // Medium taupe - text, icons
          600: '#7D6B56',  // Rich brown - primary buttons, accents
          700: '#5D4E3E',  // Deep brown - headings, emphasis
          800: '#453829',  // Darker brown - strong text
          900: '#2E2419',  // Almost black - body text
        },
        // Accent colors - professional blue-gray for trust
        accent: {
          50: '#F0F4F8',
          100: '#D9E2EC',
          200: '#BCCCDC',
          300: '#9FB3C8',
          400: '#829AB1',
          500: '#627D98',  // Professional blue-gray
          600: '#486581',
          700: '#334E68',
          800: '#243B53',
          900: '#102A43',
        },
        // Status colors - refined for legal context
        success: '#059669',  // Darker green - more professional
        warning: '#D97706',  // Darker amber - more serious
        error: '#DC2626',    // Darker red - more authoritative
        info: '#2563EB',     // Deeper blue - more trustworthy
      },

      // Typography - Elegant serif for headings, clean sans-serif for body
      fontFamily: {
        serif: ['Cormorant Garamond', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },

      // Typography scale
      fontSize: {
        'xs': ['0.75rem', { lineHeight: '1rem' }],
        'sm': ['0.875rem', { lineHeight: '1.25rem' }],
        'base': ['1rem', { lineHeight: '1.5rem' }],
        'lg': ['1.125rem', { lineHeight: '1.75rem' }],
        'xl': ['1.25rem', { lineHeight: '1.75rem' }],
        '2xl': ['1.5rem', { lineHeight: '2rem' }],
        '3xl': ['1.875rem', { lineHeight: '2.25rem' }],
        '4xl': ['2.25rem', { lineHeight: '2.5rem' }],
        '5xl': ['3rem', { lineHeight: '1.16' }],
        '6xl': ['3.75rem', { lineHeight: '1.1' }],
        '7xl': ['4.5rem', { lineHeight: '1.05' }],
      },

      // Spacing for elegant layouts
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
      },

      // Border radius for subtle rounded corners
      borderRadius: {
        'xl': '1rem',
        '2xl': '1.5rem',
        '3xl': '2rem',
      },

      // Box shadows for depth
      boxShadow: {
        'soft': '0 2px 15px -3px rgba(0, 0, 0, 0.07), 0 10px 20px -2px rgba(0, 0, 0, 0.04)',
        'elegant': '0 4px 20px -2px rgba(139, 115, 85, 0.1), 0 2px 10px -2px rgba(139, 115, 85, 0.06)',
        'strong': '0 10px 40px -5px rgba(0, 0, 0, 0.15), 0 5px 20px -5px rgba(0, 0, 0, 0.1)',
      },

      // Animation
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.4s ease-out',
        'slide-down': 'slideDown 0.4s ease-out',
      },

      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        slideDown: {
          '0%': { transform: 'translateY(-10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
};
