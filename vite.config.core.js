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
      name: 'pillarbox',
      entry: './src/pillarbox.js'
    },
    rolldownOptions: {
      external: ['video.js', 'videojs-contrib-eme'],
      output: [
        {
          format: 'es',
          entryFileNames: '[name]-core.es.js'
        },
        {
          format: 'cjs',
          entryFileNames: '[name]-core.cjs'
        }
      ]
    }
  }
});
