export const GoogleSignin = {
  hasPlayServices: jest.fn(() => Promise.resolve(true)),
  configure: jest.fn(),
  signIn: jest.fn(() => Promise.resolve({ idToken: 'mock-id-token' })),
  signOut: jest.fn(() => Promise.resolve()),
  isSignedIn: jest.fn(() => Promise.resolve(false)),
};
