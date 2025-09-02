module.exports = {
  preset: 'react-native',
  setupFilesAfterEnv: ['@testing-library/jest-native/extend-expect'],
transformIgnorePatterns: [
  'node_modules/(?!(@react-native|react-native|@react-native-firebase|@react-navigation|react-redux|redux|@reduxjs|axios|react-native-vector-icons|react-native-tab-view|@react-native-google-signin|react-native-calendars|react-native-swipe-gestures)/)',
],

  testPathIgnorePatterns: ['/node_modules/', '/android/', '/ios/'],
  moduleFileExtensions: ['ts', 'tsx', 'js', 'jsx', 'json', 'node'],
moduleNameMapper: {
  '^@react-native-firebase/app$': '<rootDir>/__mocks__/@react-native-firebase/app.js',
  '^@react-native-firebase/firestore$': '<rootDir>/__mocks__/@react-native-firebase/firestore.js',
  '^@react-native-firebase/auth$': '<rootDir>/__mocks__/@react-native-firebase/auth.js',
  '^@react-native-firebase/messaging$': '<rootDir>/__mocks__/@react-native-firebase/messaging.js',
  '^@react-native-google-signin/google-signin$': '<rootDir>/__mocks__/@react-native-google-signin/google-signin.js',
},

};
