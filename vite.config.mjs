import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import { technicalSeo } from './scripts/technical-seo.mjs';

const root = import.meta.dirname;

export default defineConfig(({ command, mode }) => ({
  base: './',
  // Multi-page app with real HTML entries; unknown URLs stay HTTP 404.
  appType: 'mpa',
  build: {
    rollupOptions: {
      input: {
        main: resolve(root, 'index.html'),
        futurelearn: resolve(root, 'projects/futurelearn/index.html'),
        learnspace: resolve(root, 'projects/learnspace/index.html'),
        quanLySinhVien: resolve(root, 'projects/quan-ly-sinh-vien/index.html'),
        noiDungTuyenSinh: resolve(root, 'projects/noi-dung-tuyen-sinh/index.html'),
        portfolioKhanhht: resolve(root, 'projects/portfolio-khanhht/index.html'),
      },
    },
  },
  plugins: [technicalSeo({ command, mode })],
}));
