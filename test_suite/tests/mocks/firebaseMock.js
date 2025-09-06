export const mockAuth = {
  currentUser: null,
  onAuthStateChanged: jest.fn(),
  signInWithEmailAndPassword: jest.fn(),
  signOut: jest.fn(),
  getIdToken: jest.fn().mockResolvedValue('mock-id-token')
};

export const mockFirebaseConfig = {
  apiKey: 'test-api-key',
  authDomain: 'test-auth-domain',
  projectId: 'test-project-id',
  storageBucket: 'test-storage-bucket',
  messagingSenderId: 'test-sender-id',
  appId: 'test-app-id',
  measurementId: 'test-measurement-id'
};

export const mockUser = {
  uid: 'test-uid',
  email: 'test@example.com',
  displayName: 'Test User',
  getIdToken: jest.fn().mockResolvedValue('mock-id-token')
};

export const createMockAuthUser = (overrides = {}) => ({
  ...mockUser,
  ...overrides
});

export const mockFirebaseAuthStates = {
  authenticated: () => mockAuth.onAuthStateChanged.mockImplementation((callback) => {
    callback(mockUser);
    return jest.fn(); // unsubscribe function
  }),
  unauthenticated: () => mockAuth.onAuthStateChanged.mockImplementation((callback) => {
    callback(null);
    return jest.fn(); // unsubscribe function
  })
};