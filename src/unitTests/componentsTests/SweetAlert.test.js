import React from 'react';
import { render, act } from '@testing-library/react';
import SweetAlert from '../../components/SweetAlert';
import Swal from 'sweetalert2';

// SweetAlert.test.jsx

jest.mock('sweetalert2', () => ({
  fire: jest.fn(),
  showValidationMessage: jest.fn(),
}));
jest.mock('sweetalert2-react-content', () => jest.fn((Swal) => Swal));


describe('SweetAlert', () => {
  beforeEach(() => {
    Swal.fire.mockClear();
    Swal.showValidationMessage.mockClear();
  });

  test('calls onConfirm when result is confirmed', async () => {
    const onConfirm = jest.fn();
    Swal.fire.mockImplementation(() =>
      Promise.resolve({ isConfirmed: true, value: 'some value' })
    );
    await act(async () => {
      render(
        <SweetAlert
          trigger={true}
          onConfirm={onConfirm}
        />
      );
    });
    expect(onConfirm).toHaveBeenCalledWith('some value');
  });

  test('calls onCancel when result is dismissed', async () => {
    const onCancel = jest.fn();
    Swal.fire.mockImplementation(() =>
      Promise.resolve({ isDismissed: true })
    );
    await act(async () => {
      render(
        <SweetAlert
          trigger={true}
          onCancel={onCancel}
        />
      );
    });
    expect(onCancel).toHaveBeenCalled();
  });

  test('shows validation message if input required and empty', async () => {
    let preConfirm;
    Swal.fire.mockImplementation((opts) => {
      preConfirm = opts.preConfirm;
      return Promise.resolve({ isConfirmed: false });
    });
    await act(async () => {
      render(
        <SweetAlert
          trigger={true}
          input="text"
        />
      );
    });
    act(() => {
      preConfirm('');
    });
    expect(Swal.showValidationMessage).toHaveBeenCalledWith("Please enter a reason");
  });

  test('calls setInputState with input value', async () => {
    const setInputState = jest.fn();
    let preConfirm;
    Swal.fire.mockImplementation((opts) => {
      preConfirm = opts.preConfirm;
      return Promise.resolve({ isConfirmed: false });
    });
    await act(async () => {
      render(
        <SweetAlert
          trigger={true}
          input="text"
          setInputState={setInputState}
        />
      );
    });
    act(() => {
      preConfirm('hello');
    });
    expect(setInputState).toHaveBeenCalledWith('hello');
  });

  test('does not call fire if trigger is false', async () => {
    await act(async () => {
      render(
        <SweetAlert
          trigger={false}
        />
      );
    });
    expect(Swal.fire).not.toHaveBeenCalled();
  });
});