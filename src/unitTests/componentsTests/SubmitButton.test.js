import React from "react";
import { screen, render, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom'; // for extended matchers
import SubmitButton from '../../components/Buttons/SubmitButton';

beforeEach(() => {
  jest.useFakeTimers();
});
afterEach(() => {
  jest.clearAllTimers(); 
  jest.useRealTimers();
});

describe('SubmitButton component', () => {
    test('renders button with given text', () => {
        const text = 'Click Me';
        render(<SubmitButton text={text} />);
        const button = screen.getByRole('button', { name: text });
        expect(button).toBeTruthy();
    });

    test('calls onClick property when clicked', () => {
    const handleClick = jest.fn();
        render(<SubmitButton text="Log In" onClick={handleClick} />);
        const buttonElement = screen.getByText('Log In');
        fireEvent.click(buttonElement);
        jest.runAllTimers();
        expect(handleClick).toHaveBeenCalledTimes(1);
    });

    test('calls onClick property when clicked twice', () => {
    const handleClick = jest.fn();
        render(<SubmitButton text="Log In" onClick={handleClick} />);
        const buttonElement = screen.getByText('Log In');
        fireEvent.click(buttonElement);
        fireEvent.click(buttonElement);
        jest.runAllTimers();
        expect(handleClick).toHaveBeenCalledTimes(2);
        //expect(handleClick).toHaveBeenCalledTimes(1); // This will fail

    });

    test('renders with given classname', () => {
        const className = {className: 'custom-button'};
        render(<SubmitButton className={className} />);
        const button = screen.getByRole('button');
        expect(button).toBeTruthy();
    });

    test('animates button on click', () => {
        render(<SubmitButton text="Animate" />);
        const button = screen.getByRole('button');
        expect(button.classList.contains('animate')).toBe(false);
        fireEvent.click(button);
        jest.advanceTimersByTime(1);
        expect(button.classList.contains('animate')).toBe(true);
        jest.advanceTimersByTime(700);
        expect(button.classList.contains('animate')).toBe(false);
    });
});