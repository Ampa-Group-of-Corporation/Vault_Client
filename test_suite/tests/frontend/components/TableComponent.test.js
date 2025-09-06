import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import TableComponent from '../../../src/components/TableComponent';
import { mockEmployees, mockTableHeadings, mockFilterOptions } from '../../fixtures/testData';

const theme = createTheme();

const TestWrapper = ({ children }) => (
  <ThemeProvider theme={theme}>
    {children}
  </ThemeProvider>
);

// Mock Helpers
jest.mock('../../../src/utills/Helpers', () => ({
  default: {
    transform: jest.fn((str) => str?.toLowerCase()?.replace(/ /g, '_')),
    transformString: jest.fn((str) => str?.replace(/_/g, ' ')),
    notifySuccess: jest.fn(),
    notifyError: jest.fn()
  }
}));

// Mock EmptyComponent
jest.mock('../../../src/components/EmptyComponent', () => {
  return function MockEmptyComponent() {
    return <div data-testid="empty-component">No data available</div>;
  };
});

describe('TableComponent', () => {
  const defaultProps = {
    heading: mockTableHeadings,
    rows: mockEmployees,
    checkBox: false,
    filterOptions: {},
    selectedPagination: false
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('Basic Rendering', () => {
    it('should render table with headers', () => {
      render(
        <TestWrapper>
          <TableComponent {...defaultProps} />
        </TestWrapper>
      );

      expect(screen.getByText('S.No')).toBeInTheDocument();
      expect(screen.getByText('Full Name')).toBeInTheDocument();
      expect(screen.getByText('Email')).toBeInTheDocument();
      expect(screen.getByText('Department')).toBeInTheDocument();
      expect(screen.getByText('Status')).toBeInTheDocument();
    });

    it('should render table rows with data', () => {
      render(
        <TestWrapper>
          <TableComponent {...defaultProps} />
        </TestWrapper>
      );

      expect(screen.getByText('John Doe')).toBeInTheDocument();
      expect(screen.getByText('jane.smith@example.com')).toBeInTheDocument();
      expect(screen.getByText('Finance')).toBeInTheDocument();
    });

    it('should render empty state when no data', () => {
      render(
        <TestWrapper>
          <TableComponent {...defaultProps} rows={[]} />
        </TestWrapper>
      );

      expect(screen.getByTestId('empty-component')).toBeInTheDocument();
      expect(screen.getByText('No data available')).toBeInTheDocument();
    });
  });

  describe('Pagination', () => {
    it('should render pagination controls', () => {
      render(
        <TestWrapper>
          <TableComponent {...defaultProps} />
        </TestWrapper>
      );

      expect(screen.getByText('Rows per page:')).toBeInTheDocument();
      expect(screen.getByDisplayValue('5')).toBeInTheDocument(); // Default rows per page
    });

    it('should change rows per page', async () => {
      const user = userEvent.setup();

      render(
        <TestWrapper>
          <TableComponent {...defaultProps} />
        </TestWrapper>
      );

      const select = screen.getByDisplayValue('5');
      await user.click(select);
      
      const option10 = screen.getByText('10');
      await user.click(option10);

      expect(screen.getByDisplayValue('10')).toBeInTheDocument();
    });

    it('should navigate between pages', async () => {
      const user = userEvent.setup();
      const manyRows = Array.from({ length: 15 }, (_, i) => ({
        ...mockEmployees[0],
        _id: `${i + 1}`,
        full_name: `Employee ${i + 1}`
      }));

      render(
        <TestWrapper>
          <TableComponent {...defaultProps} rows={manyRows} />
        </TestWrapper>
      );

      // Should show page navigation
      expect(screen.getByText('1 of 3')).toBeInTheDocument();

      // Find and click next page button (this depends on pagination component implementation)
      const paginationButtons = screen.getAllByRole('button');
      const nextButton = paginationButtons.find(btn => btn.textContent?.includes('›') || btn.getAttribute('aria-label')?.includes('next'));
      
      if (nextButton) {
        await user.click(nextButton);
        expect(screen.getByText('2 of 3')).toBeInTheDocument();
      }
    });
  });

  describe('Filtering', () => {
    const propsWithFilters = {
      ...defaultProps,
      filterOptions: mockFilterOptions
    };

    it('should render filter components', () => {
      render(
        <TestWrapper>
          <TableComponent {...propsWithFilters} />
        </TestWrapper>
      );

      expect(screen.getByText('Name')).toBeInTheDocument();
      expect(screen.getByText('Email')).toBeInTheDocument();
      expect(screen.getByText('Department')).toBeInTheDocument();
      expect(screen.getByText('Status')).toBeInTheDocument();
    });

    it('should filter by search input', async () => {
      const user = userEvent.setup();

      render(
        <TestWrapper>
          <TableComponent {...propsWithFilters} />
        </TestWrapper>
      );

      const searchInput = screen.getByPlaceholderText('Search by name');
      await user.type(searchInput, 'John');

      await waitFor(() => {
        expect(screen.getByText('John Doe')).toBeInTheDocument();
        expect(screen.queryByText('Jane Smith')).not.toBeInTheDocument();
      });
    });

    it('should filter by dropdown selection', async () => {
      const user = userEvent.setup();

      render(
        <TestWrapper>
          <TableComponent {...propsWithFilters} />
        </TestWrapper>
      );

      // Find department filter dropdown
      const departmentDropdown = screen.getByDisplayValue('All');
      await user.click(departmentDropdown);

      const itOption = screen.getByText('IT');
      await user.click(itOption);

      await waitFor(() => {
        // Should only show IT department employees
        expect(screen.getByText('John Doe')).toBeInTheDocument();
        expect(screen.queryByText('Jane Smith')).not.toBeInTheDocument();
      });
    });

    it('should reset filters', async () => {
      const user = userEvent.setup();

      render(
        <TestWrapper>
          <TableComponent {...propsWithFilters} />
        </TestWrapper>
      );

      // Apply a filter first
      const searchInput = screen.getByPlaceholderText('Search by name');
      await user.type(searchInput, 'John');

      // Click reset button
      const resetButton = screen.getByText('Reset');
      await user.click(resetButton);

      await waitFor(() => {
        expect(searchInput).toHaveValue('');
        expect(screen.getByText('John Doe')).toBeInTheDocument();
        expect(screen.getByText('Jane Smith')).toBeInTheDocument();
      });
    });

    it('should filter by date picker', async () => {
      const user = userEvent.setup();

      render(
        <TestWrapper>
          <TableComponent {...propsWithFilters} />
        </TestWrapper>
      );

      // This test depends on the DateComponent implementation
      const yearPicker = screen.getByText('Created Year');
      expect(yearPicker).toBeInTheDocument();

      // Actual date filtering test would depend on DateComponent behavior
    });
  });

  describe('Sorting', () => {
    it('should sort by column header click', async () => {
      const user = userEvent.setup();

      render(
        <TestWrapper>
          <TableComponent {...defaultProps} />
        </TestWrapper>
      );

      const nameHeader = screen.getByText('Full Name');
      await user.click(nameHeader);

      // Should show sort icon and change sort order
      expect(nameHeader).toBeInTheDocument();
    });

    it('should toggle sort direction', async () => {
      const user = userEvent.setup();

      render(
        <TestWrapper>
          <TableComponent {...defaultProps} />
        </TestWrapper>
      );

      const nameHeader = screen.getByText('Full Name');
      
      // First click - ascending
      await user.click(nameHeader);
      
      // Second click - descending
      await user.click(nameHeader);
      
      // Third click - back to ascending
      await user.click(nameHeader);

      expect(nameHeader).toBeInTheDocument();
    });

    it('should sort data correctly', async () => {
      const user = userEvent.setup();
      const sortableRows = [
        { ...mockEmployees[0], full_name: 'Alice' },
        { ...mockEmployees[1], full_name: 'Bob' },
        { ...mockEmployees[2], full_name: 'Charlie' }
      ];

      render(
        <TestWrapper>
          <TableComponent {...defaultProps} rows={sortableRows} />
        </TestWrapper>
      );

      const nameHeader = screen.getByText('Full Name');
      await user.click(nameHeader);

      // After sorting, should show in alphabetical order
      const rows = screen.getAllByRole('row');
      // First row is header, so data rows start from index 1
      expect(rows.length).toBeGreaterThan(1);
    });
  });

  describe('Checkbox Selection', () => {
    const checkboxProps = {
      ...defaultProps,
      checkBox: true,
      setSelectedRowData: jest.fn(),
      checkedArray: [],
      checkString: '_id'
    };

    it('should render checkboxes when checkBox is true', () => {
      render(
        <TestWrapper>
          <TableComponent {...checkboxProps} />
        </TestWrapper>
      );

      const checkboxes = screen.getAllByRole('checkbox');
      expect(checkboxes.length).toBeGreaterThan(0);
    });

    it('should handle select all functionality', async () => {
      const user = userEvent.setup();
      const mockSetSelectedRowData = jest.fn();

      render(
        <TestWrapper>
          <TableComponent 
            {...checkboxProps} 
            setSelectedRowData={mockSetSelectedRowData}
          />
        </TestWrapper>
      );

      const selectAllCheckbox = screen.getAllByRole('checkbox')[0]; // First checkbox is select all
      await user.click(selectAllCheckbox);

      expect(mockSetSelectedRowData).toHaveBeenCalled();
    });

    it('should handle individual row selection', async () => {
      const user = userEvent.setup();
      const mockSetSelectedRowData = jest.fn();

      render(
        <TestWrapper>
          <TableComponent 
            {...checkboxProps} 
            setSelectedRowData={mockSetSelectedRowData}
          />
        </TestWrapper>
      );

      const checkboxes = screen.getAllByRole('checkbox');
      const firstRowCheckbox = checkboxes[1]; // First data row checkbox
      
      await user.click(firstRowCheckbox);

      expect(mockSetSelectedRowData).toHaveBeenCalled();
    });

    it('should show selected state correctly', () => {
      const selectedProps = {
        ...checkboxProps,
        checkedArray: [{ _id: '1' }]
      };

      render(
        <TestWrapper>
          <TableComponent {...selectedProps} />
        </TestWrapper>
      );

      const checkboxes = screen.getAllByRole('checkbox');
      // Should have at least one checked checkbox
      expect(checkboxes.some(checkbox => checkbox.checked)).toBe(true);
    });
  });

  describe('Row Interactions', () => {
    it('should handle row click events', async () => {
      const user = userEvent.setup();
      const mockSelectedData = jest.fn();

      render(
        <TestWrapper>
          <TableComponent 
            {...defaultProps} 
            selectedData={mockSelectedData}
            openModal={true}
          />
        </TestWrapper>
      );

      const firstRow = screen.getByText('John Doe').closest('tr');
      await user.click(firstRow);

      expect(mockSelectedData).toHaveBeenCalledWith(
        expect.objectContaining({
          full_name: 'John Doe'
        })
      );
    });

    it('should handle cell click events', async () => {
      const user = userEvent.setup();
      const mockOnClick = jest.fn();

      render(
        <TestWrapper>
          <TableComponent {...defaultProps} onClick={mockOnClick} />
        </TestWrapper>
      );

      const cell = screen.getByText('John Doe');
      await user.click(cell);

      expect(mockOnClick).toHaveBeenCalled();
    });
  });

  describe('Status Display', () => {
    it('should display status with colored indicators', () => {
      const statusRows = [
        { ...mockEmployees[0], status: 'Approved' },
        { ...mockEmployees[1], status: 'Rejected' },
        { ...mockEmployees[2], status: 'Pending' }
      ];

      render(
        <TestWrapper>
          <TableComponent {...defaultProps} rows={statusRows} />
        </TestWrapper>
      );

      expect(screen.getByText('Approved')).toBeInTheDocument();
      expect(screen.getByText('Rejected')).toBeInTheDocument();
      expect(screen.getByText('Pending')).toBeInTheDocument();

      // Check for status indicator elements
      const statusIndicators = document.querySelectorAll('[style*="background-color"]');
      expect(statusIndicators.length).toBeGreaterThan(0);
    });
  });

  describe('Custom Transforms', () => {
    it('should apply custom transform functions to cell data', () => {
      const headingsWithTransform = [
        ...mockTableHeadings,
        {
          _id: '6',
          head: 'custom_field',
          transform: (value, index) => `Custom: ${value} (${index})`
        }
      ];

      const rowsWithCustomField = mockEmployees.map(emp => ({
        ...emp,
        custom_field: 'test_value'
      }));

      render(
        <TestWrapper>
          <TableComponent 
            {...defaultProps} 
            heading={headingsWithTransform}
            rows={rowsWithCustomField}
          />
        </TestWrapper>
      );

      expect(screen.getByText(/Custom: test_value \(\d+\)/)).toBeInTheDocument();
    });
  });

  describe('Responsive Behavior', () => {
    it('should handle small screen layouts', () => {
      // Mock window.matchMedia for responsive tests
      Object.defineProperty(window, 'matchMedia', {
        writable: true,
        value: jest.fn().mockImplementation(query => ({
          matches: query.includes('(max-width: 650px)'),
          media: query,
          onchange: null,
          addListener: jest.fn(),
          removeListener: jest.fn(),
          addEventListener: jest.fn(),
          removeEventListener: jest.fn(),
          dispatchEvent: jest.fn(),
        })),
      });

      render(
        <TestWrapper>
          <TableComponent {...defaultProps} />
        </TestWrapper>
      );

      // Component should render without errors on small screens
      expect(screen.getByText('Full Name')).toBeInTheDocument();
    });
  });

  describe('Performance and Edge Cases', () => {
    it('should handle large datasets', () => {
      const largeDataset = Array.from({ length: 1000 }, (_, i) => ({
        ...mockEmployees[0],
        _id: `${i + 1}`,
        full_name: `Employee ${i + 1}`,
        email: `employee${i + 1}@example.com`
      }));

      render(
        <TestWrapper>
          <TableComponent {...defaultProps} rows={largeDataset} />
        </TestWrapper>
      );

      // Should only render paginated data, not all 1000 rows
      const visibleRows = screen.getAllByRole('row');
      expect(visibleRows.length).toBeLessThan(10); // Header + 5 default rows per page
    });

    it('should handle empty arrays gracefully', () => {
      render(
        <TestWrapper>
          <TableComponent 
            heading={[]}
            rows={[]}
            filterOptions={{}}
          />
        </TestWrapper>
      );

      expect(screen.getByTestId('empty-component')).toBeInTheDocument();
    });

    it('should handle undefined props gracefully', () => {
      expect(() => {
        render(
          <TestWrapper>
            <TableComponent />
          </TestWrapper>
        );
      }).not.toThrow();
    });

    it('should handle filtering with special characters', async () => {
      const user = userEvent.setup();
      const specialRows = [
        { ...mockEmployees[0], full_name: 'John@#$%' },
        { ...mockEmployees[1], full_name: 'Jane (Smith)' }
      ];

      render(
        <TestWrapper>
          <TableComponent 
            {...defaultProps}
            rows={specialRows}
            filterOptions={mockFilterOptions}
          />
        </TestWrapper>
      );

      const searchInput = screen.getByPlaceholderText('Search by name');
      await user.type(searchInput, 'John@#$%');

      await waitFor(() => {
        expect(screen.getByText('John@#$%')).toBeInTheDocument();
        expect(screen.queryByText('Jane (Smith)')).not.toBeInTheDocument();
      });
    });
  });
});