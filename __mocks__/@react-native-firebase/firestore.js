const mockOnSnapshot = jest.fn((callback) => {
  callback({ docs: [], empty: true });
  return jest.fn(); // unsubscribe function
});

const mockDoc = {
  set: jest.fn(() => Promise.resolve()),
  get: jest.fn(() => Promise.resolve({ exists: true, data: () => ({}) })),
  collection: jest.fn(() => mockCollection),
};

const mockCollection = {
  doc: jest.fn(() => mockDoc),
  get: jest.fn(() => Promise.resolve({ docs: [] })),
  onSnapshot: mockOnSnapshot,
};

const firestore = () => ({
  collection: jest.fn(() => mockCollection),
});

export default firestore;
