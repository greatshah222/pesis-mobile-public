module.exports = {
  presets: ['module:@react-native/babel-preset', 'nativewind/babel'],
  plugins: [
    [
      'module-resolver',
      {
        alias: {
          '@src': './src',
        },
      },
    ],
    'react-native-worklets/plugin',
    // 'react-native-reanimated/plugin',
  ],
};
