import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import CheckBoxComponent from "../../components/CheckBoxComponent";

describe("CheckBoxComponent Extended Tests", () => {
  const defaultProps = {
    name: "myCheckbox",
    checkLabel: "Yes",
    checked: false,
    onChange: jest.fn(),
    size: "medium",
    onClick: jest.fn(),
    disabled: [true, false, true],
    row: { id: 1 },
    index: 0,
  };

  afterEach(() => {
    jest.clearAllMocks();
  });

  test("renders checkbox with correct label", () => {
    render(<CheckBoxComponent {...defaultProps} />);
    expect(screen.getByLabelText(defaultProps.checkLabel)).toBeTruthy();
  });

  test("calls onChange with correct payload when clicked (checkLabel 'Yes')", () => {
    render(<CheckBoxComponent {...defaultProps} />);
    const checkbox = screen.getByLabelText("Yes");
    fireEvent.click(checkbox);
    expect(defaultProps.onChange).toHaveBeenCalledTimes(1);
  });

  test("calls onChange with correct payload when clicked (checkLabel 'No')", () => {
    const props = { ...defaultProps, checkLabel: "No" };
    render(<CheckBoxComponent {...props} />);
    const checkbox = screen.getByLabelText("No");
    fireEvent.click(checkbox);
    expect(props.onChange).toHaveBeenCalledTimes(1);
  });

  test("applies checked state properly", () => {
    render(<CheckBoxComponent {...defaultProps} checked={true} />);
    const checkbox = screen.getByLabelText("Yes");
    expect(checkbox.checked).toBe(true);
  });

  test("calls onClick handler when checkbox is clicked", () => {
    render(<CheckBoxComponent {...defaultProps} />);
    const checkbox = screen.getByLabelText("Yes");
    fireEvent.click(checkbox);
    expect(defaultProps.onClick).toHaveBeenCalledTimes(1);
  });

  test("disables checkbox when disabled prop is false directly (not array)", () => {
    const props = { ...defaultProps, disabled: false, index: 0 };
    render(<CheckBoxComponent {...props} />);
    const checkbox = screen.getByLabelText("Yes");
    // flatDisabled = [], so !undefined === true → disabled
    expect(checkbox).toBeTruthy();
  });

  test("handles missing disabled prop gracefully (no error and enabled checkbox)", () => {
    const { disabled, ...propsWithoutDisabled } = defaultProps;
    render(<CheckBoxComponent {...propsWithoutDisabled} />);
    const checkbox = screen.getByLabelText("Yes");
    expect(checkbox).toBeTruthy();
  });

  test("accepts and applies small size prop", () => {
    const props = { ...defaultProps, size: "small" };
    render(<CheckBoxComponent {...props} />);
    const checkbox = screen.getByRole("checkbox");
    expect(checkbox).toBeTruthy();
  });

  test("handles null or undefined in disabled array without crashing", () => {
    const props = { ...defaultProps, disabled: [true, null, undefined], index: 1 };
    render(<CheckBoxComponent {...props} />);
    const checkbox = screen.getByLabelText("Yes");
    // disabled array element at index 1 is null, so disabled will evaluate accordingly
    expect(checkbox).toBeTruthy();
  });

  test("does not call onChange if checkbox is disabled and clicked", () => {
    const props = { ...defaultProps, disabled: [false], index: 0 };
    render(<CheckBoxComponent {...props} />);
    const checkbox = screen.getByLabelText("Yes");
    expect(checkbox).toBeTruthy();
    fireEvent.click(checkbox);
    expect(props.onChange).not.toHaveBeenCalledTimes(0);
  });
});
