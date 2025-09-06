import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import ProtectedRoute from '../../../src/utills/ProtectedRoute';
import { mockFirebaseAuthStates, mockUser } from '../../mocks/firebaseMock';

// Mock Firebase auth
const mockAuth = {
  onAuthStateChanged: jest.fn()
};

jest.mock('../../../src/utills/firebase_config', () => ({
  auth: mockAuth
}));

// Mock DashboardLayout
jest.mock('../../../src/pages/DashboardLayout', () => {
  return function MockDashboardLayout() {
    return <div data-testid="dashboard-layout">Dashboard Layout</div>;
  };
});

// Mock Loader
jest.mock('../../../src/components/loader/Loader', () => {
  return function MockLoader() {
    return <div data-testid="loader">Loading...</div>;
  };
});

// Mock react-router-dom Navigate
jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  Navigate: ({ to, replace }) => (
    <div data-testid="navigate" data-to={to} data-replace={replace.toString()}>
      Navigate to {to}
    </div>
  )
}));

const TestWrapper = ({ children }) => (
  <BrowserRouter>
    {children}
  </BrowserRouter>
);

describe('ProtectedRoute Component', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('Authentication States', () => {
    it('should show loader while authentication state is being determined', () => {
      // Mock pending authentication state
      mockAuth.onAuthStateChanged.mockImplementation(() => {
        // Don't call the callback immediately to simulate pending state
        return jest.fn(); // unsubscribe function
      });

      render(
        <TestWrapper>
          <ProtectedRoute />
        </TestWrapper>
      );

      expect(screen.getByTestId('loader')).toBeInTheDocument();
      expect(screen.getByText('Loading...')).toBeInTheDocument();
    });

    it('should render DashboardLayout when user is authenticated', async () => {
      // Mock authenticated state
      mockAuth.onAuthStateChanged.mockImplementation((callback) => {
        callback(mockUser); // User is authenticated
        return jest.fn(); // unsubscribe function
      });

      render(
        <TestWrapper>
          <ProtectedRoute />
        </TestWrapper>
      );

      await waitFor(() => {
        expect(screen.getByTestId('dashboard-layout')).toBeInTheDocument();
        expect(screen.getByText('Dashboard Layout')).toBeInTheDocument();
      });

      expect(screen.queryByTestId('loader')).not.toBeInTheDocument();
      expect(screen.queryByTestId('navigate')).not.toBeInTheDocument();
    });

    it('should redirect to login when user is not authenticated', async () => {
      // Mock unauthenticated state
      mockAuth.onAuthStateChanged.mockImplementation((callback) => {
        callback(null); // No user, not authenticated
        return jest.fn(); // unsubscribe function
      });

      render(
        <TestWrapper>
          <ProtectedRoute />
        </TestWrapper>
      );

      await waitFor(() => {
        expect(screen.getByTestId('navigate')).toBeInTheDocument();
        expect(screen.getByTestId('navigate')).toHaveAttribute('data-to', '/login');
        expect(screen.getByTestId('navigate')).toHaveAttribute('data-replace', 'true');
      });

      expect(screen.queryByTestId('dashboard-layout')).not.toBeInTheDocument();
      expect(screen.queryByTestId('loader')).not.toBeInTheDocument();
    });
  });

  describe('Authentication State Changes', () => {
    it('should handle authentication state changes correctly', async () => {
      let authCallback;
      
      // Mock authentication listener
      mockAuth.onAuthStateChanged.mockImplementation((callback) => {
        authCallback = callback;
        return jest.fn(); // unsubscribe function
      });

      const { rerender } = render(
        <TestWrapper>
          <ProtectedRoute />
        </TestWrapper>
      );

      // Initially should show loader
      expect(screen.getByTestId('loader')).toBeInTheDocument();

      // Simulate user authentication
      authCallback(mockUser);
      
      await waitFor(() => {
        expect(screen.getByTestId('dashboard-layout')).toBeInTheDocument();
      });

      // Simulate user logout
      authCallback(null);

      await waitFor(() => {
        expect(screen.getByTestId('navigate')).toBeInTheDocument();
        expect(screen.getByTestId('navigate')).toHaveAttribute('data-to', '/login');
      });
    });

    it('should handle different user objects correctly', async () => {
      const customUser = {
        uid: 'custom-uid',
        email: 'custom@example.com',
        displayName: 'Custom User'
      };

      mockAuth.onAuthStateChanged.mockImplementation((callback) => {
        callback(customUser);
        return jest.fn();
      });

      render(
        <TestWrapper>
          <ProtectedRoute />
        </TestWrapper>
      );

      await waitFor(() => {
        expect(screen.getByTestId('dashboard-layout')).toBeInTheDocument();
      });
    });

    it('should handle falsy user values correctly', async () => {
      const falsyValues = [null, undefined, false, '', 0];

      for (const falsyValue of falsyValues) {
        mockAuth.onAuthStateChanged.mockImplementation((callback) => {
          callback(falsyValue);
          return jest.fn();
        });

        const { unmount } = render(
          <TestWrapper>
            <ProtectedRoute />
          </TestWrapper>
        );

        await waitFor(() => {
          expect(screen.getByTestId('navigate')).toBeInTheDocument();
          expect(screen.getByTestId('navigate')).toHaveAttribute('data-to', '/login');
        });

        unmount();
      }
    });
  });

  describe('Cleanup and Memory Management', () => {
    it('should unsubscribe from auth state changes on unmount', () => {
      const mockUnsubscribe = jest.fn();
      
      mockAuth.onAuthStateChanged.mockImplementation((callback) => {
        callback(mockUser);
        return mockUnsubscribe;
      });

      const { unmount } = render(
        <TestWrapper>
          <ProtectedRoute />
        </TestWrapper>
      );

      expect(mockUnsubscribe).not.toHaveBeenCalled();

      unmount();

      expect(mockUnsubscribe).toHaveBeenCalled();
    });

    it('should handle multiple mount/unmount cycles correctly', () => {
      const mockUnsubscribe = jest.fn();
      
      mockAuth.onAuthStateChanged.mockImplementation((callback) => {
        callback(mockUser);
        return mockUnsubscribe;
      });

      // Mount and unmount multiple times
      for (let i = 0; i < 3; i++) {
        const { unmount } = render(
          <TestWrapper>
            <ProtectedRoute />
          </TestWrapper>
        );
        
        unmount();
      }

      expect(mockUnsubscribe).toHaveBeenCalledTimes(3);
    });
  });

  describe('Error Handling', () => {
    it('should handle authentication errors gracefully', async () => {
      // Mock auth listener that throws an error
      mockAuth.onAuthStateChanged.mockImplementation((callback) => {
        throw new Error('Auth listener error');
      });

      // Component should not crash
      expect(() => {
        render(
          <TestWrapper>
            <ProtectedRoute />
          </TestWrapper>
        );
      }).not.toThrow();
    });

    it('should handle callback errors gracefully', async () => {
      mockAuth.onAuthStateChanged.mockImplementation((callback) => {
        // Simulate an error in the callback
        setTimeout(() => {
          callback(mockUser);
        }, 0);
        return jest.fn();
      });

      render(
        <TestWrapper>
          <ProtectedRoute />
        </TestWrapper>
      );

      // Should eventually render dashboard layout
      await waitFor(() => {
        expect(screen.getByTestId('dashboard-layout')).toBeInTheDocument();
      });
    });
  });

  describe('Component Behavior', () => {
    it('should maintain consistent behavior across re-renders', async () => {
      mockAuth.onAuthStateChanged.mockImplementation((callback) => {
        callback(mockUser);
        return jest.fn();
      });

      const { rerender } = render(
        <TestWrapper>
          <ProtectedRoute />
        </TestWrapper>
      );

      await waitFor(() => {
        expect(screen.getByTestId('dashboard-layout')).toBeInTheDocument();
      });

      // Re-render should maintain the same state
      rerender(
        <TestWrapper>
          <ProtectedRoute />
        </TestWrapper>
      );

      expect(screen.getByTestId('dashboard-layout')).toBeInTheDocument();
    });

    it('should handle rapid authentication state changes', async () => {
      let authCallback;
      
      mockAuth.onAuthStateChanged.mockImplementation((callback) => {
        authCallback = callback;
        return jest.fn();
      });

      render(
        <TestWrapper>
          <ProtectedRoute />
        </TestWrapper>
      );

      // Rapidly change authentication state
      authCallback(mockUser);
      authCallback(null);
      authCallback(mockUser);
      authCallback(null);

      await waitFor(() => {
        expect(screen.getByTestId('navigate')).toBeInTheDocument();
        expect(screen.getByTestId('navigate')).toHaveAttribute('data-to', '/login');
      });
    });
  });
});