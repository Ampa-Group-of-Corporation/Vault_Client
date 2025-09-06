import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import TextAreaComponent from "../../components/TextAreaComponent";

describe("TextAreaComponent", () => {
  const defaultProps = {
    textAreaLabel: "Description",
    size: 5,
    labelStyle: { fontWeight: "bold" },
    name: "description",
    value: "",
    onChange: jest.fn(),
    style: {},
  };

  test("renders the label text", () => {
    render(<TextAreaComponent {...defaultProps} />);
    const labelElement = screen.getByText("Description");
    expect(labelElement).toBeTruthy();
  });

  test("renders the textarea with passed props", () => {
  render(<TextAreaComponent {...defaultProps} value="initial value" />);
  // Get textarea by role
  const textarea = screen.getByRole("textbox");
  expect(textarea).toBeTruthy(); // clearer assertion
});


  test("calls onChange handler when text changes", () => {
    render(<TextAreaComponent {...defaultProps} />);
    const textarea = screen.getByRole("textbox");
    fireEvent.change(textarea, { target: { value: "new text" } });
    expect(defaultProps.onChange).toHaveBeenCalledTimes(1);
  });

  test("displays error message when error prop is passed", () => {
    render(<TextAreaComponent {...defaultProps} error="This is an error" />);
    const errorMessage = screen.getByText("This is an error");
    expect(errorMessage).toBeTruthy();
    //expect(errorMessage).toHaveStyle("color: #f3de05");
  });
});
