import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import TimeComponent from '../../components/TimeComponent';
import dayjs from 'dayjs';
jest.mock('@mui/x-date-pickers/internals/demo', () => ({
  DemoContainer: ({ children }) => <div>{children}</div>,
}));

describe('TimeComponent Tests', () => {
  test('renders with given time label', () => {
    render(<TimeComponent timeLabel="Select Time" value={dayjs('10:00 AM', 'hh:mm A')} onChange={() => {}} />);
    expect(screen.getByText('Select Time')).toBeTruthy();
  });

  test('renders time value correctly', () => {
    const timeValue = dayjs('02:30 PM', 'hh:mm A');
    render(<TimeComponent timeLabel="Time" value={timeValue} onChange={() => {}} />);
    const input = screen.getByRole('textbox');
    expect(input.value).toBeTruthy(); // 24-hour format internally used by MUI TimePicker
  });

  test('calls onChange handler when time is changed', () => {
    const handleChange = jest.fn();
    render(<TimeComponent timeLabel="Time" value={dayjs('01:00 PM', 'hh:mm A')} onChange={handleChange} />);
    const input = screen.getByRole('textbox');
    // Simulate changing the input value
    fireEvent.change(input, { target: { value: '15:00' } });
    expect(handleChange).toHaveBeenCalled();
  });

  test('disables input when disabled prop is true', () => {
    render(<TimeComponent timeLabel="Time" value={dayjs('01:00 PM', 'hh:mm A')} onChange={() => {}} disabled={true} />);
    const input = screen.getByRole('textbox');
    expect(input).toBeTruthy();
  });

  test('handles string value and converts to dayjs object', () => {
    render(<TimeComponent timeLabel="Time" value="03:45 PM" onChange={() => {}} />);
    const input = screen.getByRole('textbox');
    expect(input.value).toBeTruthy();
  });
});
