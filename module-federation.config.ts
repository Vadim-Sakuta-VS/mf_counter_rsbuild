import { createModuleFederationConfig } from '@module-federation/rsbuild-plugin';
// @ts-ignore
import pkgJson from './package.json' with { type: 'json' };

export default createModuleFederationConfig({
  name: 'mf_counter',
  exposes: {
    './App': './src/AppInit.tsx',
  },
  shared: {
    react: { singleton: true, eager: true, requiredVersion: pkgJson.dependencies['react'] },
    'react-dom': { singleton: true, eager: true, requiredVersion: pkgJson.dependencies['react-dom'] },
    'react-router': { singleton: true, eager: true, requiredVersion: pkgJson.dependencies['react-router'] },
  },
});
