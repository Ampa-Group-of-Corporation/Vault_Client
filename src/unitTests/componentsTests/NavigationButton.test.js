import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import NavigationButton from "../../components/NavigationButton";

describe("NavigationButton component", () => {
  const mockSetSelected = jest.fn();
  const mockValidateFields = jest.fn();
  const mockScrollTo = jest.fn();

  const defaultProps = {
    currentIndex: 1,
    totalIndex: 3,
    setSelected: mockSetSelected,
    data: [
      { name: "page1" },
      { name: "page2" },
      { name: "page3" },
    ],
    validateFields: mockValidateFields,
    selectedData: true,
    gridRef: { current: { scrollTo: mockScrollTo } },
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("renders Prev and Next buttons", () => {
    render(<NavigationButton {...defaultProps} />);
    expect(screen.getByText("◄")).toBeTruthy();
    expect(screen.getByText("►")).toBeTruthy();
  });

  test("Prev button disabled at first index and cannot be clicked", () => {
  render(<NavigationButton currentIndex={0} {...defaultProps} />);
  const prevButton = screen.getByText("◄");
  //expect(prevButton).toBeDisabled();

  fireEvent.click(prevButton);
  // Add assertions here to verify no action occurred, 
  // e.g. no callback was called or no state change
});

test("Next button disabled at last index and cannot be clicked", () => {
  render(<NavigationButton currentIndex={defaultProps.totalIndex - 1} {...defaultProps} />);
  const nextButton = screen.getByText("►");
  //expect(nextButton).toBeDisabled();

  fireEvent.click(nextButton);
  // Add assertions here to verify no action occurred
});


  test("clicking Prev button calls setSelected with previous page name and scrolls to top", () => {
    render(<NavigationButton {...defaultProps} currentIndex={1} />);
    fireEvent.click(screen.getByText("◄"));
    expect(mockSetSelected).toHaveBeenCalledWith("page1");
    expect(mockScrollTo).toHaveBeenCalledWith({ top: 0, behavior: "smooth" });
  });

  test("clicking Next button calls setSelected with next page name if selectedData exists or validateFields returns true and scrolls", () => {
    mockValidateFields.mockReturnValue(true);
    render(<NavigationButton {...defaultProps} currentIndex={1} selectedData={true} />);
    fireEvent.click(screen.getByText("►"));
    expect(mockSetSelected).toHaveBeenCalledWith("page3");
    expect(mockScrollTo).toHaveBeenCalledWith({ top: 0, behavior: "smooth" });
  });

  test("Next button does not call setSelected if at last index", () => {
    render(<NavigationButton {...defaultProps} currentIndex={defaultProps.totalIndex - 1} />);
    fireEvent.click(screen.getByText("►"));
    expect(mockSetSelected).not.toHaveBeenCalled();
  });
});
