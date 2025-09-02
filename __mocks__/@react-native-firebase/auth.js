export default () => ({
  currentUser: { uid: 'mock-uid' },
  signInWithEmailAndPassword: jest.fn(() => Promise.resolve({ user: { uid: 'mock-uid' } })),
  signOut: jest.fn(() => Promise.resolve()),
  onAuthStateChanged: jest.fn((callback) => {
    callback({ uid: 'mock-uid' });
    return jest.fn(); // unsubscribe mock
  }),
});
