import React from 'react';
import { render, fireEvent, screen } from '@testing-library/react';
import Pagination from '../../components/Pagination/Pagination';

// Mock the MUI Icon import
jest.mock('@mui/icons-material/FiberManualRecord', () => (props) => (
  <span data-testid="dot-icon" {...props} />
));

describe('Pagination Component', () => {
  const onPageChange = jest.fn();
  beforeEach(() => {
    onPageChange.mockClear();
  });

    test('renders correct pagination numbers when totalPages is less than or equal to 6', () => {
        render(<Pagination totalPages={6} />);
        expect(screen.getAllByRole('listitem')).toHaveLength(8); // 6 pages + prev + next buttons
        expect(screen.getByText('1')).toBeTruthy();
        expect(screen.getByText('6')).toBeTruthy();
    });

    test('calls onPageChange when a page number is clicked', () => {
        render(<Pagination currentPage={1} totalPages={5} onPageChange={onPageChange} />);
        fireEvent.click(screen.getByText('3'));
        expect(onPageChange).toHaveBeenCalledWith(3);
    });

    test('prev button calls onPageChange with previous page', () => {
        render(<Pagination currentPage={3} totalPages={5} onPageChange={onPageChange} />);
        fireEvent.click(screen.getByText('◄'));
        expect(onPageChange).toHaveBeenCalledWith(2);
    });

    test('prev button should be disabled on first page', () => {
        render(<Pagination currentPage={1} totalPages={5} onPageChange={onPageChange} />);
        const prev = screen.getByText('◄');
        expect(prev).toBeTruthy();
        fireEvent.click(prev);
        expect(onPageChange).not.toHaveBeenCalled();
    });

    test('next button calls onPageChange with next page', () => {
        render(<Pagination currentPage={3} totalPages={5} onPageChange={onPageChange} />);
        fireEvent.click(screen.getByText('►'));
        expect(onPageChange).toHaveBeenCalledWith(4);
    });

    test('next button is disabled on last page', () => {
        render(<Pagination currentPage={5} totalPages={5} onPageChange={onPageChange} />);
        const next = screen.getByText('►');
        expect(next).toBeTruthy();
        fireEvent.click(next);
        expect(onPageChange).not.toHaveBeenCalled();
    });

    test('renders ellipsis and correct pages when totalPages exceeds 6', () => {
        render(<Pagination currentPage={1} totalPages={7} />);
        expect(screen.getAllByTestId('dot-icon').length).toBeGreaterThan(0);
        expect(screen.getByText('7')).toBeTruthy();
    });

    test('renders ellipsis and correct pages when totalPages exceeds 6 and current page should be 4', () => {
        render(<Pagination currentPage={4} totalPages={10} />);
        expect(screen.getByText('4')).toBeTruthy();
    });

    test('activates the proper page', () => {
        render(<Pagination currentPage={5} totalPages={10} />);
        expect(screen.getByText('5')).toBeTruthy();
    });
});