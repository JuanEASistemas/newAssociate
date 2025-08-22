module.exports = {
  presets: ['module:@react-native/babel-preset', 'nativewind/babel'],
  plugins: [
    [
      'module-resolver',
      {
        root: ['./src'],
        alias: {
          '@': './src',
          '@routes': './src/routes',
          '@screens': './src/screens',
          '@assets': './src/shared/assets',
          '@components': './src/shared/components',
          '@config': './src/shared/config',
          '@constants': './src/shared/constants',
          '@contexts': './src/shared/contexts',
          '@forms': './src/shared/forms',
          '@hooks': './src/shared/hooks',
          '@layouts': './src/shared/layouts',
          '@services': './src/shared/services',
          '@stores': './src/shared/stores',
          '@themes': './src/shared/themes',
          '@types': './src/shared/types',
          '@utils': './src/shared/utils',
        },
        extensions: ['.js', '.jsx', '.ts', '.tsx', '.json'],
      },
    ],
    'react-native-worklets/plugin',
    'react-native-worklets-core/plugin',
  ],
};
