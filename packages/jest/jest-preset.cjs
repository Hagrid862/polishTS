module.exports = {
  transform: { '\\.pltsx?$': require.resolve('./dist/transformer.js') },
  moduleFileExtensions: ['js', 'mjs', 'cjs', 'jsx', 'ts', 'tsx', 'json', 'node', 'plts', 'pltsx'],
  testMatch: ['**/__tests__/**/*.{js,jsx,ts,tsx,plts,pltsx}', '**/?(*.)+(spec|test).{js,jsx,ts,tsx,plts,pltsx}'],
};
