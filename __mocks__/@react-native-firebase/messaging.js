export default () => ({
  getToken: jest.fn(() => Promise.resolve('mock-fcm-token')),
  onMessage: jest.fn(() => jest.fn()),
  setBackgroundMessageHandler: jest.fn(),
  requestPermission: jest.fn(() => Promise.resolve(true)),
  hasPermission: jest.fn(() => Promise.resolve(true)),
  onTokenRefresh: jest.fn(() => jest.fn()),
});
