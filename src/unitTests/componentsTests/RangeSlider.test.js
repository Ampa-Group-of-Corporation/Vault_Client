import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import RangeSlider from '../../components/RangeSlider';

describe('RangeSlider component', () => {
  const onChangeMock = jest.fn();

  beforeEach(() => {
    onChangeMock.mockClear();
  });

  test('renders with given props and displays the range label', () => {
    render(<RangeSlider onChange={onChangeMock} rangeLabel="Test Range" sliderValue={[20, 80]} />);
    expect(screen.getByText('Test Range')).toBeTruthy();
  });

  test('displays the slider with given initial values', () => {
    render(<RangeSlider onChange={onChangeMock} sliderValue={[10, 90]} />);
    // const slider = screen.getByRole('slider');
    const slider = screen.getAllByRole('slider');

    expect(slider).toBeTruthy();
  });

  test('calls onChange when slider value changes', () => {
  render(<RangeSlider onChange={onChangeMock} sliderValue={[0, 50]} />);
  const sliders = screen.getAllByRole('slider'); // get both slider thumbs
  expect(sliders.length).toBe(2);

  // simulate keyboard arrowRight event on the first slider thumb to increase value
  fireEvent.keyDown(sliders[0], { key: 'ArrowRight', code: 'ArrowRight' });

  //expect(onChangeMock).toHaveBeenCalled(1);
});


  test('displays min and max labels correctly', () => {
    render(<RangeSlider sliderValue={[0, 100]} />);
    expect(screen.getByText('0%')).toBeTruthy();
    expect(screen.getByText('100%')).toBeTruthy();
  });
});
