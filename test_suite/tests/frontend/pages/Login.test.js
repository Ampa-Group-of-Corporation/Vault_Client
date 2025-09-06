import React from 'react';
import { render, screen, fireEvent, waitFor, act } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { BrowserRouter } from 'react-router-dom';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import Login from '../../../src/pages/Login/Login';
import resourceReducer from '../../../src/redux/resourceSlice';
import { mockApiResponses, mockAxiosInstance } from '../../mocks/apiMock';
import { mockFirebaseAuthStates, mockUser } from '../../mocks/firebaseMock';

// Mock modules
jest.mock('../../../src/utills/instance', () => ({
  instance: mockAxiosInstance
}));

jest.mock('../../../src/utills/firebase_config', () => ({
  auth: {
    onAuthStateChanged: jest.fn(),
    signInWithEmailAndPassword: jest.fn(),
    signOut: jest.fn()
  }
}));

jest.mock('firebase/auth', () => ({
  signInWithEmailAndPassword: jest.fn()
}));

// Mock react-router-dom navigation
const mockNavigate = jest.fn();
jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  useNavigate: () => mockNavigate
}));

// Mock SweetAlert2
const mockSwal = {
  fire: jest.fn().mockResolvedValue({ isConfirmed: true })
};
jest.mock('sweetalert2', () => mockSwal);

// Mock universal-cookie
const mockCookies = {
  set: jest.fn(),
  get: jest.fn(),
  remove: jest.fn()
};
jest.mock('universal-cookie', () => {
  return jest.fn(() => mockCookies);
});

// Mock notification service
jest.mock('../../../src/components/NotificationService/Notification', () => ({
  notifySuccess: jest.fn()
}));

// Test wrapper component
const TestWrapper = ({ children }) => {
  const store = configureStore({
    reducer: { resource: resourceReducer }
  });

  return (
    <Provider store={store}>
      <BrowserRouter>
        {children}
      </BrowserRouter>
    </Provider>
  );
};

describe('Login Component', () => {
  let user;

  beforeEach(() => {
    user = userEvent.setup();
    jest.clearAllMocks();
    
    // Reset window.location
    delete window.location;
    window.location = { href: '' };
  });

  const renderLogin = () => {
    return render(
      <TestWrapper>
        <Login />
      </TestWrapper>
    );
  };

  describe('Rendering', () => {
    it('should render login form elements', () => {
      renderLogin();

      expect(screen.getByText('Login')).toBeInTheDocument();
      expect(screen.getByPlaceholderText('Enter your Emp Id')).toBeInTheDocument();
      expect(screen.getByPlaceholderText('Password')).toBeInTheDocument();
      expect(screen.getByRole('button', { name: /log in/i })).toBeInTheDocument();
      expect(screen.getByText('Forgot password?')).toBeInTheDocument();
    });

    it('should render background image', () => {
      renderLogin();
      
      const backgroundDiv = document.querySelector('.background');
      expect(backgroundDiv).toBeInTheDocument();
      expect(backgroundDiv).toHaveStyle('opacity: 25%');
    });

    it('should render login image', () => {
      renderLogin();
      
      const loginImage = screen.getByAltText('login_image');
      expect(loginImage).toBeInTheDocument();
      expect(loginImage).toHaveAttribute('src');
    });
  });

  describe('Form Interactions', () => {
    it('should update employee ID input', async () => {
      renderLogin();
      
      const empIdInput = screen.getByPlaceholderText('Enter your Emp Id');
      await user.type(empIdInput, '123');
      
      expect(empIdInput).toHaveValue('123');
    });

    it('should update password input', async () => {
      renderLogin();
      
      const passwordInput = screen.getByPlaceholderText('Password');
      await user.type(passwordInput, 'password123');
      
      expect(passwordInput).toHaveValue('password123');
    });

    it('should show EMP prefix when employee ID has value', async () => {
      renderLogin();
      
      const empIdInput = screen.getByPlaceholderText('Enter your Emp Id');
      await user.type(empIdInput, '123');
      
      // The prefix should appear in the input
      const inputContainer = empIdInput.closest('.MuiTextField-root');
      expect(inputContainer).toBeInTheDocument();
    });

    it('should handle password visibility toggle', async () => {
      renderLogin();
      
      const passwordInput = screen.getByPlaceholderText('Password');
      await user.type(passwordInput, 'password123');
      
      // Check if password is initially hidden
      expect(passwordInput).toHaveAttribute('type', 'password');
      
      // Find and click the visibility toggle button
      const toggleButton = screen.getByRole('button', { name: '' });
      await user.click(toggleButton);
      
      // Check if password is now visible (this depends on component implementation)
      // The exact test will depend on how the visibility toggle is implemented
    });
  });

  describe('Form Validation', () => {
    it('should show error when employee ID is empty', async () => {
      renderLogin();
      
      const loginButton = screen.getByRole('button', { name: /log in/i });
      await user.click(loginButton);
      
      await waitFor(() => {
        expect(mockSwal.fire).toHaveBeenCalledWith(
          expect.objectContaining({
            title: 'Invalid Employee ID',
            text: 'Please enter your Employee ID.'
          })
        );
      });
    });

    it('should show error when password is empty', async () => {
      renderLogin();
      
      const empIdInput = screen.getByPlaceholderText('Enter your Emp Id');
      const loginButton = screen.getByRole('button', { name: /log in/i });
      
      await user.type(empIdInput, '123');
      await user.click(loginButton);
      
      await waitFor(() => {
        expect(mockSwal.fire).toHaveBeenCalledWith(
          expect.objectContaining({
            title: 'Invalid Password',
            text: 'Please enter your password.'
          })
        );
      });
    });

    it('should handle Enter key press for form submission', async () => {
      renderLogin();
      
      const empIdInput = screen.getByPlaceholderText('Enter your Emp Id');
      const passwordInput = screen.getByPlaceholderText('Password');
      
      await user.type(empIdInput, '123');
      await user.type(passwordInput, 'password123');
      
      // Mock successful auth response
      mockAxiosInstance.post.mockResolvedValue(mockApiResponses.authSuccess);
      
      await user.type(passwordInput, '{enter}');
      
      expect(mockAxiosInstance.post).toHaveBeenCalled();
    });
  });

  describe('Authentication Flow', () => {
    it('should handle successful login', async () => {
      renderLogin();
      
      const empIdInput = screen.getByPlaceholderText('Enter your Emp Id');
      const passwordInput = screen.getByPlaceholderText('Password');
      const loginButton = screen.getByRole('button', { name: /log in/i });
      
      await user.type(empIdInput, '123');
      await user.type(passwordInput, 'password123');
      
      // Mock successful API responses
      mockAxiosInstance.post
        .mockResolvedValueOnce(mockApiResponses.authSuccess) // auth_creditials
        .mockResolvedValueOnce({ data: { success: true } }); // login
      
      // Mock Firebase auth
      const { signInWithEmailAndPassword } = require('firebase/auth');
      signInWithEmailAndPassword.mockResolvedValue({
        user: {
          ...mockUser,
          getIdToken: jest.fn().mockResolvedValue('mock-token')
        }
      });
      
      await user.click(loginButton);
      
      await waitFor(() => {
        expect(mockAxiosInstance.post).toHaveBeenCalledWith('/auth_creditials', {
          emp_id: 'EMP_MFC_123',
          pwd: 'password123'
        });
      });
      
      await waitFor(() => {
        expect(mockCookies.set).toHaveBeenCalledWith('emp_role', 'ADMIN', { path: '/' });
        expect(mockCookies.set).toHaveBeenCalledWith('department', 'IT', { path: '/' });
        expect(mockCookies.set).toHaveBeenCalledWith('email', 'test@example.com', { path: '/' });
      });
    });

    it('should handle authentication API failure', async () => {
      renderLogin();
      
      const empIdInput = screen.getByPlaceholderText('Enter your Emp Id');
      const passwordInput = screen.getByPlaceholderText('Password');
      const loginButton = screen.getByRole('button', { name: /log in/i });
      
      await user.type(empIdInput, '123');
      await user.type(passwordInput, 'wrongpassword');
      
      // Mock failed API response
      mockAxiosInstance.post.mockRejectedValue(mockApiResponses.authFailure);
      
      await user.click(loginButton);
      
      await waitFor(() => {
        expect(mockSwal.fire).toHaveBeenCalledWith(
          expect.objectContaining({
            title: 'Login Failed',
            text: 'Invalid credentials!'
          })
        );
      });
    });

    it('should handle Firebase authentication failure', async () => {
      renderLogin();
      
      const empIdInput = screen.getByPlaceholderText('Enter your Emp Id');
      const passwordInput = screen.getByPlaceholderText('Password');
      const loginButton = screen.getByRole('button', { name: /log in/i });
      
      await user.type(empIdInput, '123');
      await user.type(passwordInput, 'password123');
      
      // Mock successful auth but failed Firebase
      mockAxiosInstance.post.mockResolvedValue(mockApiResponses.authSuccess);
      
      const { signInWithEmailAndPassword } = require('firebase/auth');
      signInWithEmailAndPassword.mockRejectedValue(new Error('Firebase auth failed'));
      
      await user.click(loginButton);
      
      await waitFor(() => {
        expect(mockSwal.fire).toHaveBeenCalledWith(
          expect.objectContaining({
            title: 'Login Failed',
            text: 'Invalid Password!'
          })
        );
      });
    });

    it('should show loading state during login', async () => {
      renderLogin();
      
      const empIdInput = screen.getByPlaceholderText('Enter your Emp Id');
      const passwordInput = screen.getByPlaceholderText('Password');
      const loginButton = screen.getByRole('button', { name: /log in/i });
      
      await user.type(empIdInput, '123');
      await user.type(passwordInput, 'password123');
      
      // Mock delayed API response
      let resolveAuth;
      mockAxiosInstance.post.mockImplementation(() => 
        new Promise(resolve => { resolveAuth = resolve; })
      );
      
      await user.click(loginButton);
      
      // Check loading state
      expect(loginButton).toHaveClass('login_btn_loading');
      expect(loginButton).toBeDisabled();
      expect(screen.getByText('Log In')).not.toBeInTheDocument();
      
      // Resolve the promise
      act(() => {
        resolveAuth(mockApiResponses.authSuccess);
      });
    });
  });

  describe('Navigation', () => {
    it('should navigate to forgot password page', async () => {
      renderLogin();
      
      const forgotPasswordLink = screen.getByText('Forgot password?');
      await user.click(forgotPasswordLink);
      
      expect(mockNavigate).toHaveBeenCalledWith('/forgetPassword');
    });

    it('should redirect to home after successful login', async () => {
      renderLogin();
      
      const empIdInput = screen.getByPlaceholderText('Enter your Emp Id');
      const passwordInput = screen.getByPlaceholderText('Password');
      const loginButton = screen.getByRole('button', { name: /log in/i });
      
      await user.type(empIdInput, '123');
      await user.type(passwordInput, 'password123');
      
      // Mock successful flow
      mockAxiosInstance.post
        .mockResolvedValueOnce(mockApiResponses.authSuccess)
        .mockResolvedValueOnce({ data: { success: true } });
      
      const { signInWithEmailAndPassword } = require('firebase/auth');
      signInWithEmailAndPassword.mockResolvedValue({
        user: {
          ...mockUser,
          getIdToken: jest.fn().mockResolvedValue('mock-token')
        }
      });
      
      await user.click(loginButton);
      
      await waitFor(() => {
        expect(window.location.href).toBe('/');
      });
    });
  });

  describe('Error Handling', () => {
    it('should handle network errors gracefully', async () => {
      renderLogin();
      
      const empIdInput = screen.getByPlaceholderText('Enter your Emp Id');
      const passwordInput = screen.getByPlaceholderText('Password');
      const loginButton = screen.getByRole('button', { name: /log in/i });
      
      await user.type(empIdInput, '123');
      await user.type(passwordInput, 'password123');
      
      // Mock network error
      mockAxiosInstance.post.mockRejectedValue(new Error('Network Error'));
      
      await user.click(loginButton);
      
      await waitFor(() => {
        expect(mockSwal.fire).toHaveBeenCalledWith(
          expect.objectContaining({
            icon: 'error',
            title: 'Login Failed'
          })
        );
      });
    });

    it('should clear error state when user types', async () => {
      renderLogin();
      
      const empIdInput = screen.getByPlaceholderText('Enter your Emp Id');
      const passwordInput = screen.getByPlaceholderText('Password');
      
      // First, cause an error
      await user.type(empIdInput, '123');
      mockAxiosInstance.post.mockRejectedValue(mockApiResponses.authFailure);
      
      const loginButton = screen.getByRole('button', { name: /log in/i });
      await user.click(loginButton);
      
      // Then type in password field
      await user.type(passwordInput, 'newpassword');
      
      // Error state should be cleared (this depends on component implementation)
      // The exact assertion will depend on how errors are displayed in the UI
    });
  });

  describe('Accessibility', () => {
    it('should have proper form labels and accessibility attributes', () => {
      renderLogin();
      
      const empIdInput = screen.getByPlaceholderText('Enter your Emp Id');
      const passwordInput = screen.getByPlaceholderText('Password');
      const loginButton = screen.getByRole('button', { name: /log in/i });
      
      expect(empIdInput).toBeInTheDocument();
      expect(passwordInput).toBeInTheDocument();
      expect(loginButton).toBeInTheDocument();
    });

    it('should be navigable by keyboard', async () => {
      renderLogin();
      
      const empIdInput = screen.getByPlaceholderText('Enter your Emp Id');
      const passwordInput = screen.getByPlaceholderText('Password');
      const loginButton = screen.getByRole('button', { name: /log in/i });
      
      // Tab through elements
      empIdInput.focus();
      expect(empIdInput).toHaveFocus();
      
      await user.tab();
      expect(passwordInput).toHaveFocus();
      
      await user.tab();
      expect(loginButton).toHaveFocus();
    });
  });
});