/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/services/**/*.{js,ts,jsx,tsx,mdx}", // Por si agregas estilos aquí
    "./src/**/*.{js,ts,jsx,tsx,mdx}", // Comodín para todo lo que esté en src
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}