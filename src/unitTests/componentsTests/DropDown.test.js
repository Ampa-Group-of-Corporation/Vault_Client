import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import DropDown from '../../components/DropDown';

const mockData = [
  { id: 1, name: 'Option 1' },
  { id: 2, name: 'Option 2' },
  { id: 3, name: 'Weekly' },
  { id: 4, name: 'fortnight' },
];

describe('DropDown Component', () => {
  test('renders with label when isLabel is true', () => {
    render(<DropDown isLabel={true} label="Test Label" data={mockData} value={''} onChange={jest.fn()} /> );
    expect(screen.getByText('Test Label')).toBeTruthy();
  });

  jest.setTimeout(10000); // sets timeout to 10 seconds


  test('renders options from data prop', async () => {
    render(
      <DropDown
        data={mockData}
        value={''}
        onChange={jest.fn()}
      />
    );
    fireEvent.mouseDown(screen.getByRole('combobox'));
    expect(await screen.findByText('Option 1')).toBeTruthy();
    expect(await screen.findByText('Option 2')).toBeTruthy();
  });

  test('calls onChange with correct value when an option is selected', async () => {
    const handleChange = jest.fn();
    render(
      <DropDown
        data={mockData}
        value={''}
        onChange={handleChange}
        name="dropdown"
      />
    );
    fireEvent.mouseDown(screen.getByRole('combobox'));
    fireEvent.click(await screen.findByText('Option 1'));
    expect(handleChange).toHaveBeenCalledWith({ target: { name: 'dropdown', value: 'Option 1' } });
  });

  test('shows search input when isSearch is true and filters options', async () => {
    render(
      <DropDown
        data={mockData}
        value={''}
        onChange={jest.fn()}
        isSearch={true}
      />
    );
    fireEvent.mouseDown(screen.getByRole('combobox'));
    const searchInput = await screen.findByPlaceholderText('Search...');
    expect(searchInput).toBeTruthy();
    fireEvent.change(searchInput, { target: { value: 'Option 2' } });
    expect(await screen.findByText('Option 2')).toBeTruthy();
    expect(screen.queryByText('Option 1')).not.toBeTruthy();
  });

  test('displays loading spinner when loading is true', async () => {
    render(
      <DropDown
        data={mockData}
        value={''}
        onChange={jest.fn()}
        loading={true}
      />
    );
    fireEvent.mouseDown(screen.getByRole('combobox'));
    expect(await screen.findByRole('progressbar')).toBeTruthy();
  });

  test('shows error message when error is provided', () => {
    render(
      <DropDown
        data={mockData}
        value={''}
        onChange={jest.fn()}
        error={true}
        validationMessage="Error occurred"
      />
    );
    expect(screen.getByText('Error occurred')).toBeTruthy();
  });

  test('shows "No options found" when search fields no results', async () => {
    render(
      <DropDown
        data={mockData}
        value={''}
        onChange={jest.fn()}
        isSearch={true}
      />
    );
    fireEvent.mouseDown(screen.getByRole('combobox'));
    const searchInput = await screen.findByPlaceholderText('Search...');
    fireEvent.change(searchInput, { target: { value: 'NotExist' } });
    expect(await screen.findByText('No options found')).toBeTruthy();
  });
});
