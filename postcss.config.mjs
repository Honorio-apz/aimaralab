// Tailwind CSS (configured in tailwind.config.cjs) runs as a PostCSS plugin through Vite.
import tailwindcss from 'tailwindcss';
import autoprefixer from 'autoprefixer';

export default {
  plugins: [tailwindcss(), autoprefixer()],
};
