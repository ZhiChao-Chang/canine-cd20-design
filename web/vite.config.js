import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import { viteSingleFile } from 'vite-plugin-singlefile';

const root = fileURLToPath(new URL('.', import.meta.url));
const pages = { design: 'index.html', numbering: 'numbering/index.html', review: 'review/index.html' };

export default defineConfig(({ mode }) => {
  const selected = Object.hasOwn(pages, mode) ? mode : 'design';
  return {
    base: './',
    plugins: [{
      name: 'antibody-module-navigation',
      transformIndexHtml: {
        order: 'pre',
        handler(html, context) {
          const current = Object.keys(pages).find(key => resolve(root, pages[key]) === context.filename);
          if (!current) return html;
          const header = readFileSync(resolve(root, 'src/module-nav.html'), 'utf8')
            .replaceAll('{{home}}', current === 'design' ? './' : '../')
            .replace('data-module="' + current + '"', 'aria-current="page" data-module="' + current + '"');
          return html.replace('<!-- module navigation -->', header);
        }
      }
    }, viteSingleFile()],
    build: {
      outDir: selected === 'design' ? 'dist' : 'dist/' + selected,
      emptyOutDir: true, copyPublicDir: false, chunkSizeWarningLimit: 50000,
      rollupOptions: { input: resolve(root, pages[selected]) },
    }
  };
});
