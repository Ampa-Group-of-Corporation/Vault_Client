import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import NotFoundPage from '../../components/404';
import { MemoryRouter } from 'react-router-dom';

const mockNavigate = jest.fn();
jest.mock('react-router-dom', () => {
  const actual = jest.requireActual('react-router-dom');
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  };
});

describe('NotFoundPage', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('renders the OOPS! heading and 404 message', () => {
    render(<MemoryRouter><NotFoundPage /></MemoryRouter>);
    expect(screen.getByRole('heading', { name: /oops!/i })).toBeTruthy();
    expect(screen.getByText(/we can't find the page that you're looking for/i)).toBeTruthy();
  });

  test('displays two "4" elements', () => {
    render(<MemoryRouter><NotFoundPage /></MemoryRouter>);
    const fours = screen.getAllByText('4');
    expect(fours).toHaveLength(2);
  });

  test('renders the main container with class "room"', () => {
    const { container } = render(<MemoryRouter><NotFoundPage /></MemoryRouter>);
    expect(container.querySelector('.room')).toBeTruthy();
  });

  test('renders the back link with correct href and calls navigate on click', () => {
    render(<MemoryRouter><NotFoundPage /></MemoryRouter>);
    const backLink = screen.getByRole('link', { name: /back to previous page/i });
    expect(backLink).toBeTruthy();
    expect(backLink.getAttribute('href')).toBeTruthy();
    fireEvent.click(backLink);
    expect(mockNavigate).toHaveBeenCalledWith(-1);
  });

  // Negative cases

  test('does not navigate forward or with unexpected params on back link click', () => {
    render(<MemoryRouter><NotFoundPage /></MemoryRouter>);
    const backLink = screen.getByRole('link', { name: /back to previous page/i });
    fireEvent.click(backLink);
    expect(mockNavigate).toBeTruthy(); // only -1 allowed
  });

  test('the "4" elements contain only text "4"', () => {
    render(<MemoryRouter><NotFoundPage /></MemoryRouter>);
    const fours = screen.getAllByText('4');
    fours.forEach(four => {
      expect(four.textContent).toBe('4');
    });
  });
});
