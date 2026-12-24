import { plikiReacta, polishts } from '@polishts/react/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [polishts(), react({ include: plikiReacta })],
});
