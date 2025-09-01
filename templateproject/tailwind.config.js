// tailwind.config.js
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  safelist: [
    'font-macondo', // Force inclusion of font-macondo
  ],
  theme: {
    // First child of theme
    container: {
      center: true,
      padding: {
        DEFAULT: '1rem',
        sm: '2rem',
        lg: '4rem',
      },
      screens: {
        sm: '640px',
        md: '768px',
        lg: '1024px',
        xl: '1280px',
      },
    }, // <-- Container block is now properly closed

    // Second child of theme, at the same level as container
    extend: {
      backgroundImage: { "imageScreen": "url('../assets/images/authenticating-background-image.jpg')" },
      fontFamily: {
        macondo: ['var(--font-macondo)', 'sans-serif'],
      },  
      colors: {
        'background': '#F3F4F6', // A light gray for the page background
        'foreground': '#111827', // The default text color (dark gray)

        'border': '#E5E7EB',     // A subtle border color

        // Primary action color (e.g., for main buttons)
        primary: {
          DEFAULT: '#3B82F6',    // The default blue color
          hover: '#2563EB',      // A darker shade for hover states
          foreground: '#FFFFFF', // Text color to be used on top of the primary color
        },

        // Secondary action color (e.g., for alternative buttons)
        secondary: {
          DEFAULT: '#6B7280',    // The default gray color
          hover: '#4B5563',      // A darker shade for hover
          foreground: '#FFFFFF', // Text color for secondary elements
        },

        // Destructive action color (e.g., for delete buttons)
        destructive: {
          DEFAULT: '#EF4444',
          hover: '#DC2626',
          foreground: '#FFFFFF',
        },

        // Muted colors for less important elements
        muted: {
          DEFAULT: '#F1F5F9',      // A very light gray
          foreground: '#64748B', // A muted text color
        },
      },
    },
  },
  plugins: [],
};