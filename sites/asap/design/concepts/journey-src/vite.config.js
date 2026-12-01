import { defineConfig } from 'vite';

// One ES module next to the page. three is not bundled: the page's import map points it at the copy the other
// 3D parts of the site already load, so the visitor downloads three once.
export default defineConfig({
  esbuild: { jsx: 'automatic' },
  define: { 'process.env.NODE_ENV': '"production"' },
  build: {
    lib: { entry: 'src/main.jsx', formats: ['es'], fileName: () => 'journey.js' },
    outDir: '../site/journey', emptyOutDir: false, copyPublicDir: false, target: 'es2022',
    rollupOptions: { external: ['three'] },
  },
});
