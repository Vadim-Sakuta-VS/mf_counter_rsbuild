import { defineConfig } from '@rsbuild/core';
import { pluginReact } from '@rsbuild/plugin-react';
import { pluginModuleFederation } from '@module-federation/rsbuild-plugin';
import moduleFederationConfig from './module-federation.config';
// @ts-ignore
import pkgJson from './package.json' with { type: 'json' };
import { withZephyr } from "zephyr-rsbuild-plugin";

export default defineConfig({
  plugins: [pluginReact(), pluginModuleFederation(moduleFederationConfig), withZephyr()],
  server: {
    port: 3001,
  },
  output: {
    cssModules: {
      localIdentName: `${pkgJson.name}_[folder]__[local]__[hash:base64:4]`,
    }
  }
});
