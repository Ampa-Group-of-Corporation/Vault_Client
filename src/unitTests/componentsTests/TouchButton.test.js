import React from "react";
import { screen, render, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom'; // for extended matchers
import TouchButton from '../../components/Buttons/TouchButton';

beforeEach(() => {
  jest.useFakeTimers();
});
afterEach(() => {
  jest.clearAllTimers(); 
  jest.useRealTimers();
});
 
describe('TouchButton component', () => {
    test('calls onClick property when clicked', () => {
        const handleClick = jest.fn();
        render(<TouchButton text="Log In" onClick={handleClick} />);
        const buttonElement = screen.getByText('Log In');
        fireEvent.click(buttonElement);
        jest.runAllTimers();
        expect(handleClick).toHaveBeenCalledTimes(1);
    });

    test('disables button if disable property is true', () => {
        render(<TouchButton text="Disabled" disable={true} />);
        const button = screen.getByRole('button');
        expect(button).toBeDisabled();
    });

    test('calls onClick when button is clicked', () => {
        const onClick = jest.fn();
        render(
        <TouchButton text="Click" onClick={onClick} disable={false} />
        );
        const button = screen.getByRole('button');
        fireEvent.click(button);
        expect(onClick).toHaveBeenCalledTimes(1);
    });

    test('calls onClick when button is clicked twice', () => {
        const onClickMock = jest.fn();
        render(
        <TouchButton text="Click" onClick={onClickMock} disable={false} />
        );
        const button = screen.getByRole('button');
        fireEvent.click(button);
        fireEvent.click(button);
        expect(onClickMock).toHaveBeenCalledTimes(2);
        //expect(onClickMock).toHaveBeenCalledTimes(1); // This will fail

    });

    test('does not call onClick when button is disabled', () => {
        const onClickMock = jest.fn();
        render(
        <TouchButton text="Click" onClick={onClickMock} disable={true} />
        );
        const button = screen.getByRole('button');
        fireEvent.click(button);
        expect(onClickMock).not.toHaveBeenCalled();
    });

    test('applies correct background gradient style for error', () => {
        render(<TouchButton text="Error" error />);
        const button = screen.getByRole('button');
        expect(button).toHaveStyle(
        'background-image: linear-gradient(180deg, #e42d34 0%, rgb(172, 6, 6) 50%)');
    });

    test('applies correct background gradient style for success', () => {
        render(<TouchButton text="Success" success />);
        const button = screen.getByRole('button');
        expect(button).toHaveStyle(
        'background-image: linear-gradient(180deg, #32a852 0%, #1e7a39 50%)');
    });

    test('applies correct background gradient style for warning', () => {
        render(<TouchButton text="Warning" warning />);
        const button = screen.getByRole('button');
        expect(button).toHaveStyle(
        'background-image: linear-gradient(180deg, #B2BEB5 0%, rgb(99, 98, 98) 50%)');
    });

    test('uses default background image if no error, success, or warning is true', () => {
        render(<TouchButton text="Default" />);
        const button = screen.getByRole('button');
        expect(button).toHaveStyle(
        'background-image: linear-gradient(180deg, rgb(243 178 53) 0%, #cd7e03 50%)');
    });

    test('applies custom touchStyle property to the MUI Button', () => {
        const touchStyle = { borderRadius: '50px' };
        render(<TouchButton text="Radius" touchStyle={touchStyle} />);
        const button = screen.getByRole('button');
        expect(button).toHaveStyle('border-radius: 50px');
    });

    test('applies size property correctly', () => {
        render(<TouchButton text="Small" size="small" />);
        const button = screen.getByRole('button');
        expect(button.className).toContain('MuiButton-sizeSmall'); // for small size
    });
});