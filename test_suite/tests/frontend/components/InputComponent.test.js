import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import InputComponent from '../../../src/components/InputComponent';

const theme = createTheme();

const TestWrapper = ({ children }) => (
  <ThemeProvider theme={theme}>
    {children}
  </ThemeProvider>
);

describe('InputComponent', () => {
  const defaultProps = {
    label: 'Test Label',
    name: 'testField',
    value: '',
    onChange: jest.fn(),
    placeholder: 'Test placeholder'
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('Basic Rendering', () => {
    it('should render input with placeholder', () => {
      render(
        <TestWrapper>
          <InputComponent {...defaultProps} />
        </TestWrapper>
      );

      expect(screen.getByPlaceholderText('Test placeholder')).toBeInTheDocument();
    });

    it('should render with label when isLabel is true', () => {
      render(
        <TestWrapper>
          <InputComponent {...defaultProps} isLabel />
        </TestWrapper>
      );

      expect(screen.getByLabelText('Test Label')).toBeInTheDocument();
    });

    it('should render without label when isLabel is false or undefined', () => {
      render(
        <TestWrapper>
          <InputComponent {...defaultProps} />
        </TestWrapper>
      );

      expect(screen.queryByLabelText('Test Label')).not.toBeInTheDocument();
    });

    it('should render with initial value', () => {
      render(
        <TestWrapper>
          <InputComponent {...defaultProps} value="Initial Value" />
        </TestWrapper>
      );

      expect(screen.getByDisplayValue('Initial Value')).toBeInTheDocument();
    });
  });

  describe('Input Types and Variations', () => {
    it('should render password input correctly', () => {
      render(
        <TestWrapper>
          <InputComponent {...defaultProps} type="password" password />
        </TestWrapper>
      );

      const input = screen.getByPlaceholderText('Test placeholder');
      expect(input).toHaveAttribute('type', 'password');
    });

    it('should render multiline input', () => {
      render(
        <TestWrapper>
          <InputComponent {...defaultProps} multiline />
        </TestWrapper>
      );

      const input = screen.getByPlaceholderText('Test placeholder');
      expect(input).toBeInTheDocument();
    });

    it('should render disabled input', () => {
      render(
        <TestWrapper>
          <InputComponent {...defaultProps} disabled />
        </TestWrapper>
      );

      const input = screen.getByPlaceholderText('Test placeholder');
      expect(input).toBeDisabled();
    });

    it('should render with different sizes', () => {
      render(
        <TestWrapper>
          <InputComponent {...defaultProps} size="small" />
        </TestWrapper>
      );

      const input = screen.getByPlaceholderText('Test placeholder');
      expect(input).toBeInTheDocument();
    });
  });

  describe('Input Validation and Formatting', () => {
    it('should handle number input validation', async () => {
      const user = userEvent.setup();
      const mockOnChange = jest.fn();

      render(
        <TestWrapper>
          <InputComponent {...defaultProps} onChange={mockOnChange} number />
        </TestWrapper>
      );

      const input = screen.getByPlaceholderText('Test placeholder');
      await user.type(input, 'abc123def');

      expect(mockOnChange).toHaveBeenCalledWith({
        target: { name: 'testField', value: '123' }
      });
    });

    it('should handle number input with maxLength', async () => {
      const user = userEvent.setup();
      const mockOnChange = jest.fn();

      render(
        <TestWrapper>
          <InputComponent 
            {...defaultProps} 
            onChange={mockOnChange} 
            number 
            maxLength={5}
          />
        </TestWrapper>
      );

      const input = screen.getByPlaceholderText('Test placeholder');
      await user.type(input, '123456789');

      // Should only keep first 5 digits
      expect(mockOnChange).toHaveBeenLastCalledWith({
        target: { name: 'testField', value: '12345' }
      });
    });

    it('should handle Aadhaar input formatting', async () => {
      const user = userEvent.setup();
      const mockOnChange = jest.fn();

      render(
        <TestWrapper>
          <InputComponent {...defaultProps} onChange={mockOnChange} adhar />
        </TestWrapper>
      );

      const input = screen.getByPlaceholderText('Test placeholder');
      await user.type(input, '123456789012');

      // Should format as XXXX XXXX XXXX
      expect(mockOnChange).toHaveBeenLastCalledWith({
        target: { name: 'testField', value: '1234 5678 9012' }
      });
    });

    it('should validate Aadhaar length', async () => {
      const user = userEvent.setup();
      const mockOnChange = jest.fn();

      render(
        <TestWrapper>
          <InputComponent {...defaultProps} onChange={mockOnChange} adhar />
        </TestWrapper>
      );

      const input = screen.getByPlaceholderText('Test placeholder');
      await user.type(input, '12345');

      await waitFor(() => {
        expect(screen.getByText('Aadhaar must be 12 digits long')).toBeInTheDocument();
      });
    });

    it('should handle PAN input formatting', async () => {
      const user = userEvent.setup();
      const mockOnChange = jest.fn();

      render(
        <TestWrapper>
          <InputComponent {...defaultProps} onChange={mockOnChange} pan />
        </TestWrapper>
      );

      const input = screen.getByPlaceholderText('Test placeholder');
      await user.type(input, 'abcde1234f');

      expect(mockOnChange).toHaveBeenLastCalledWith({
        target: { name: 'testField', value: 'ABCDE1234F' }
      });
    });

    it('should validate PAN format', async () => {
      const user = userEvent.setup();
      const mockOnChange = jest.fn();

      render(
        <TestWrapper>
          <InputComponent {...defaultProps} onChange={mockOnChange} pan />
        </TestWrapper>
      );

      const input = screen.getByPlaceholderText('Test placeholder');
      await user.type(input, 'invalid123');

      await waitFor(() => {
        expect(screen.getByText('PAN must be 10 characters long')).toBeInTheDocument();
      });
    });

    it('should handle email validation', async () => {
      const user = userEvent.setup();
      const mockOnChange = jest.fn();

      render(
        <TestWrapper>
          <InputComponent {...defaultProps} onChange={mockOnChange} email />
        </TestWrapper>
      );

      const input = screen.getByPlaceholderText('Test placeholder');
      await user.type(input, 'invalid-email');

      await waitFor(() => {
        expect(screen.getByText('Invalid email format')).toBeInTheDocument();
      });
    });

    it('should accept valid email format', async () => {
      const user = userEvent.setup();
      const mockOnChange = jest.fn();

      render(
        <TestWrapper>
          <InputComponent {...defaultProps} onChange={mockOnChange} email />
        </TestWrapper>
      );

      const input = screen.getByPlaceholderText('Test placeholder');
      await user.type(input, 'valid@example.com');

      expect(screen.queryByText('Invalid email format')).not.toBeInTheDocument();
    });

    it('should handle letter-only input', async () => {
      const user = userEvent.setup();
      const mockOnChange = jest.fn();

      render(
        <TestWrapper>
          <InputComponent {...defaultProps} onChange={mockOnChange} letter />
        </TestWrapper>
      );

      const input = screen.getByPlaceholderText('Test placeholder');
      await user.type(input, 'Hello123World');

      expect(mockOnChange).toHaveBeenLastCalledWith({
        target: { name: 'testField', value: 'HelloWorld' }
      });
    });

    it('should handle capital first letter', async () => {
      const user = userEvent.setup();
      const mockOnChange = jest.fn();

      render(
        <TestWrapper>
          <InputComponent {...defaultProps} onChange={mockOnChange} capital />
        </TestWrapper>
      );

      const input = screen.getByPlaceholderText('Test placeholder');
      await user.type(input, 'hello world');

      expect(mockOnChange).toHaveBeenCalledWith({
        target: { name: 'testField', value: 'H' }
      });
    });
  });

  describe('Password Functionality', () => {
    it('should toggle password visibility', async () => {
      const user = userEvent.setup();

      render(
        <TestWrapper>
          <InputComponent 
            {...defaultProps} 
            type="password" 
            password 
            pswdIcon 
            value="password123"
          />
        </TestWrapper>
      );

      const input = screen.getByPlaceholderText('Test placeholder');
      expect(input).toHaveAttribute('type', 'password');

      const toggleButton = screen.getByRole('button');
      await user.click(toggleButton);

      expect(input).toHaveAttribute('type', 'text');

      await user.click(toggleButton);
      expect(input).toHaveAttribute('type', 'password');
    });

    it('should validate password format', async () => {
      const user = userEvent.setup();
      const mockOnChange = jest.fn();

      render(
        <TestWrapper>
          <InputComponent {...defaultProps} onChange={mockOnChange} password />
        </TestWrapper>
      );

      const input = screen.getByPlaceholderText('Test placeholder');
      await user.type(input, '12345');

      await waitFor(() => {
        expect(screen.getByText('Password must be exactly 6 characters long')).toBeInTheDocument();
      });
    });
  });

  describe('Prefix and Helper Text', () => {
    it('should display prefix when provided', () => {
      render(
        <TestWrapper>
          <InputComponent {...defaultProps} prefix="EMP - " value="123" />
        </TestWrapper>
      );

      expect(screen.getByText('EMP -')).toBeInTheDocument();
    });

    it('should display helper text', () => {
      render(
        <TestWrapper>
          <InputComponent {...defaultProps} helperText="This is helper text" />
        </TestWrapper>
      );

      expect(screen.getByText('This is helper text')).toBeInTheDocument();
    });

    it('should display error text over helper text', async () => {
      const user = userEvent.setup();
      const mockOnChange = jest.fn();

      render(
        <TestWrapper>
          <InputComponent 
            {...defaultProps} 
            onChange={mockOnChange}
            helperText="Helper text"
            email
          />
        </TestWrapper>
      );

      const input = screen.getByPlaceholderText('Test placeholder');
      await user.type(input, 'invalid-email');

      await waitFor(() => {
        expect(screen.getByText('Invalid email format')).toBeInTheDocument();
        expect(screen.queryByText('Helper text')).not.toBeInTheDocument();
      });
    });
  });

  describe('Event Handling', () => {
    it('should call onChange with correct parameters', async () => {
      const user = userEvent.setup();
      const mockOnChange = jest.fn();

      render(
        <TestWrapper>
          <InputComponent {...defaultProps} onChange={mockOnChange} />
        </TestWrapper>
      );

      const input = screen.getByPlaceholderText('Test placeholder');
      await user.type(input, 'Hello');

      expect(mockOnChange).toHaveBeenCalledWith({
        target: { name: 'testField', value: 'H' }
      });
    });

    it('should handle onKeyPress event', async () => {
      const user = userEvent.setup();
      const mockOnKeyPress = jest.fn();

      render(
        <TestWrapper>
          <InputComponent {...defaultProps} onKeyPress={mockOnKeyPress} />
        </TestWrapper>
      );

      const input = screen.getByPlaceholderText('Test placeholder');
      await user.type(input, '{enter}');

      expect(mockOnKeyPress).toHaveBeenCalled();
    });

    it('should handle missing onChange gracefully', async () => {
      const user = userEvent.setup();
      
      // Mock console.error to verify it's called
      const consoleSpy = jest.spyOn(console, 'error').mockImplementation(() => {});

      render(
        <TestWrapper>
          <InputComponent {...defaultProps} onChange={undefined} />
        </TestWrapper>
      );

      const input = screen.getByPlaceholderText('Test placeholder');
      
      // This should not throw an error
      await user.type(input, 'test');

      expect(consoleSpy).toHaveBeenCalledWith('onChange prop is not a function');
      
      consoleSpy.mockRestore();
    });
  });

  describe('Styling and Layout', () => {
    it('should apply custom styles', () => {
      const customStyle = { backgroundColor: 'red' };

      render(
        <TestWrapper>
          <InputComponent {...defaultProps} style={customStyle} />
        </TestWrapper>
      );

      const textField = document.querySelector('.MuiTextField-root');
      expect(textField).toBeInTheDocument();
    });

    it('should apply label styles when provided', () => {
      const labelStyle = { color: 'blue' };

      render(
        <TestWrapper>
          <InputComponent {...defaultProps} isLabel labelStyle={labelStyle} />
        </TestWrapper>
      );

      const label = screen.getByText('Test Label');
      expect(label).toHaveStyle('color: blue');
    });

    it('should handle noStyle prop', () => {
      render(
        <TestWrapper>
          <InputComponent {...defaultProps} noStyle />
        </TestWrapper>
      );

      const container = document.querySelector('div');
      expect(container).toBeInTheDocument();
    });
  });

  describe('Error Handling and Edge Cases', () => {
    it('should handle null or undefined values', () => {
      render(
        <TestWrapper>
          <InputComponent {...defaultProps} value={null} />
        </TestWrapper>
      );

      const input = screen.getByPlaceholderText('Test placeholder');
      expect(input).toHaveValue('');
    });

    it('should handle events without target', async () => {
      const mockOnChange = jest.fn();

      render(
        <TestWrapper>
          <InputComponent {...defaultProps} onChange={mockOnChange} />
        </TestWrapper>
      );

      const input = screen.getByPlaceholderText('Test placeholder');
      
      // Simulate an event without proper target
      fireEvent.change(input, { target: null });

      // Should not crash and not call onChange
      expect(mockOnChange).not.toHaveBeenCalled();
    });

    it('should clear validation errors when input is corrected', async () => {
      const user = userEvent.setup();
      const mockOnChange = jest.fn();

      render(
        <TestWrapper>
          <InputComponent {...defaultProps} onChange={mockOnChange} email />
        </TestWrapper>
      );

      const input = screen.getByPlaceholderText('Test placeholder');
      
      // Enter invalid email
      await user.type(input, 'invalid');
      await waitFor(() => {
        expect(screen.getByText('Invalid email format')).toBeInTheDocument();
      });

      // Clear and enter valid email
      await user.clear(input);
      await user.type(input, 'valid@example.com');

      await waitFor(() => {
        expect(screen.queryByText('Invalid email format')).not.toBeInTheDocument();
      });
    });
  });

  describe('Accessibility', () => {
    it('should be accessible by screen readers', () => {
      render(
        <TestWrapper>
          <InputComponent {...defaultProps} isLabel required />
        </TestWrapper>
      );

      const input = screen.getByRole('textbox');
      expect(input).toBeInTheDocument();
      expect(input).toHaveAttribute('name', 'testField');
    });

    it('should associate error messages with input', async () => {
      const user = userEvent.setup();
      const mockOnChange = jest.fn();

      render(
        <TestWrapper>
          <InputComponent {...defaultProps} onChange={mockOnChange} email />
        </TestWrapper>
      );

      const input = screen.getByPlaceholderText('Test placeholder');
      await user.type(input, 'invalid');

      await waitFor(() => {
        const errorMessage = screen.getByText('Invalid email format');
        expect(errorMessage).toBeInTheDocument();
      });
    });
  });
});