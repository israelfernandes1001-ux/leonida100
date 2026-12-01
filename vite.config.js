import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './' faz o site funcionar no GitHub Pages com qualquer nome de repositório.
export default defineConfig({ base: './', plugins: [react()] });
