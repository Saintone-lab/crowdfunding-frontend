export default {
  content: [
    './app/**/*.{vue,js,ts}',
    './components/**/*.{vue,js,ts}',
    './layouts/**/*.{vue,js,ts}',
    './pages/**/*.{vue,js,ts}',
    './plugins/**/*.js',
    './app.vue',
    './nuxt.config.ts'
  ],
  theme: {
    extend: {
      colors: {
        'orange-button': '#FF872E',
        'green-button': '#1ABC9C',
        'purple-hover': '#4C52F8',
        'purple-hover-stroke': '#82B6FF',
        'purple-progress': '#3B41E3'
      },
      borderRadius: {
        20: '20px',
        '4xl': '2rem'
      },
      boxShadow: {
        outline: '0 0 0 1px rgba(66, 153, 225, 0.5)',
      }
    },
    fontFamily: {
      sans: ['Poppins', 'sans-serif'],
      serif: ['Merriweather', 'serif']
    }
  },
  plugins: [],
}