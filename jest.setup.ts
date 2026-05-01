// Mock AsyncStorage so Zustand persist doesn't require a native module
jest.mock('@react-native-async-storage/async-storage', () =>
  require('@react-native-async-storage/async-storage/jest/async-storage-mock')
);

// Mock Reanimated — worklets don't run in Jest
jest.mock('react-native-reanimated', () =>
  require('react-native-reanimated/mock')
);

// Mock Expo vector icons — no native renderer in tests
jest.mock('@expo/vector-icons', () => ({
  Ionicons: () => null,
}));
