import type { Config } from 'tailwindcss'

export default <Partial<Config>>{
  theme: {
    extend: {
      fontFamily: {
        poppins: ['Poppins', 'sans-serif'],
        anton: ['Anton', 'sans-serif'],
      },
      colors: {
        primary: ['#0000C8'],
        semantic: ['#F1D500'],
        secondary: ['#242526'],
        neutral: ['#F8F8F8'],
      },
    },
  },
}
