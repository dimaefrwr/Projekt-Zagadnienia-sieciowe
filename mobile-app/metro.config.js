const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// Workaround dla błędu node:sea na Windows
config.resolver = {
  ...config.resolver,
  unstable_enablePackageExports: false,
};

module.exports = config;