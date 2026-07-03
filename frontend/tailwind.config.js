/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          bg: '#0A0E1A',        // Premium deep dark blue-grey background
          card: '#121B2E',      // Card background
          border: '#1E2E4A',    // Border color
          primary: '#6366F1',   // Indigo accent color
          secondary: '#3B82F6', // Blue accent
          success: '#10B981',   // Emerald success
          warning: '#F59E0B',   // Amber warning
          error: '#EF4444',     // Red error
          text: '#F3F4F6',      // Light text
          textMuted: '#9CA3AF'  // Muted text
        }
      },
      fontFamily: {
        sans: ['Outfit', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'glass': '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
        'glass-hover': '0 8px 32px 0 rgba(99, 102, 241, 0.15)',
      }
    },
  },
  plugins: [],
}
