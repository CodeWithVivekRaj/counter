const { getDefaultConfig } = require('expo/metro-config');
const path = require('path');

const config = getDefaultConfig(__dirname);

// Zustand v5 ships ESM that uses import.meta, which Metro doesn't support.
// Redirect all zustand/* imports to the pre-built CJS files in the package root.
const _resolveRequest = config.resolver.resolveRequest;
config.resolver.resolveRequest = (context, moduleName, platform) => {
  if (moduleName === 'zustand' || moduleName.startsWith('zustand/')) {
    const subpath = moduleName === 'zustand' ? 'index' : moduleName.slice('zustand/'.length);
    const cjsPath = path.resolve(__dirname, 'node_modules/zustand', subpath + '.js');
    return { filePath: cjsPath, type: 'sourceFile' };
  }
  return _resolveRequest
    ? _resolveRequest(context, moduleName, platform)
    : context.resolveRequest(context, moduleName, platform);
};

module.exports = config;
