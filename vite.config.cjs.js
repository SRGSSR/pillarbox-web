import { defineConfig } from 'vite';
import babel from '@rolldown/plugin-babel';
import babelConfig from './babel.config.json' with { type: 'json' };

export default defineConfig({
  plugins: [
    babel({
      presets: babelConfig.presets
    })
  ],
  oxc: false,
  build: {
    sourcemap: true,
    emptyOutDir: false,
    minify: false,
    lib: {
      formats: ['cjs'],
      name: 'pillarbox',
      entry: './build.js'
    },
    rolldownOptions: {
      external: ['video.js', 'videojs-contrib-eme'],
      output: {
        entryFileNames: 'pillarbox.cjs',
        exports: 'named'
      }
    }
  }
});
