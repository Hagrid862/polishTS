import { defineConfig } from 'vitest/config';
import polishts from '@polishts/vitest/plugin';

export default defineConfig({ plugins: [polishts()], test: { benchmark: { include: ['**/*.bench.plts'] } } });
