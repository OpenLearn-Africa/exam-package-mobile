const { getDefaultConfig, mergeConfig } = require('@react-native/metro-config');
const { withNativeWind } = require('nativewind/metro');

const defaultConfig = getDefaultConfig(__dirname);

// Filter out `.svg` from assetExts and add to sourceExts
defaultConfig.resolver.assetExts = defaultConfig.resolver.assetExts.filter((ext) => ext !== 'svg');
defaultConfig.resolver.sourceExts = [...defaultConfig.resolver.sourceExts, 'svg'];

// Set the transformer for SVG
defaultConfig.transformer.babelTransformerPath = require.resolve('react-native-svg-transformer');

// Add any other custom config here if needed
const config = mergeConfig(defaultConfig, {
  /* other custom options */
});

module.exports = withNativeWind(config, { input: './global.css' });
