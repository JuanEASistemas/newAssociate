const { getDefaultConfig, mergeConfig } = require('@react-native/metro-config');
const { withNativeWind } = require('nativewind/metro');
const path = require('path');

const defaultConfig = getDefaultConfig(__dirname);

const config = mergeConfig(defaultConfig, {
  resolver: {
    extraNodeModules: {
      'react-dom': path.resolve(__dirname, 'emptyModule.js'),
    },
  },
});

module.exports = withNativeWind(config, { input: './global.css' });
