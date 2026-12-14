import { defineConfig } from 'vite';
import babel from '@rolldown/plugin-babel';
import babelConfig from './babel.config.json' with { type: 'json' };

const outroScript = `
window.pillarbox = pillarbox;
window.videojs = window.pillarbox;
`.trim();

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
      entry: './build.js'
    },
    rolldownOptions: {
      output: [
        {
          name: 'srgssr',
          entryFileNames: 'pillarbox.umd.min.js',
          exports: 'named',
          format: 'umd',
          outro: outroScript,
          // The minifier targets esnext by default and would otherwise emit
          // syntax (`??`, `||=`, ...) unsupported by the oldest babel targets.
          minify: {
            compress: { target: 'es2015' },
            mangle: true
          },
          comments: false
        },
        {
          name: 'srgssr',
          entryFileNames: 'pillarbox.umd.js',
          exports: 'named',
          format: 'umd',
          outro: outroScript,
        }
      ]
    }
  }
});
