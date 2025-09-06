import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import TabComponent from "../../components/Tabs/TabComponent";
import Cookies from "universal-cookie";

jest.mock("universal-cookie");

describe("TabComponent", () => {
  let cookiesMock;
  const setSelectedMock = jest.fn();
  const dummyData = [
    { name: "Tab 1" },
    { name: "Tab 2", transform: jest.fn() },
    { name: "Tab 3" },
  ];
  beforeEach(() => {
    jest.clearAllMocks();
    cookiesMock = {
      get: jest.fn(),
      set: jest.fn(),
    };
    Cookies.mockImplementation(() => cookiesMock);
  });

  test("renders tabs with correct labels", () => {
    render(<TabComponent data={dummyData} setSelected={setSelectedMock} />);
    expect(screen.getByText("Tab 1")).toBeTruthy();
    expect(screen.getByText("Tab 2")).toBeTruthy();
    expect(screen.getByText("Tab 3")).toBeTruthy();
  });

  test("uses cached value from cookies as initial selected tab", () => {
    cookiesMock.get.mockReturnValue("1"); // second tab selected
    render(<TabComponent data={dummyData} setSelected={setSelectedMock} selected={null} />);
    expect(cookiesMock.get).toHaveBeenCalledWith("selectedValue");
    expect(setSelectedMock).toHaveBeenCalledWith(1);

    // The tab with label "Tab 2" should be selected (index 1)
    const tab2 = screen.getByText("Tab 2");
    expect(tab2.className).toMatch(/Mui-selected/);
  });

  test("clicking a tab sets selected and calls cookies.set", () => {
    render(<TabComponent data={dummyData} setSelected={setSelectedMock} selected={null} />);
    const tab3 = screen.getByText("Tab 3");
    fireEvent.click(tab3);
    expect(setSelectedMock).toHaveBeenCalledWith(2);
    expect(cookiesMock.set).toHaveBeenCalledWith("selectedValue", 2, { maxAge: 3600 });
  });

  test("clicking a tab with transform calls transform function", () => {
    render(<TabComponent data={dummyData} setSelected={setSelectedMock} selected={null} />);
    const tab2 = screen.getByText("Tab 2");
    fireEvent.click(tab2);
    expect(dummyData[1].transform).toHaveBeenCalled();
  });

  test("updates value when selected prop changes", () => {
    const { rerender } = render(<TabComponent data={dummyData} setSelected={setSelectedMock} selected={0} />);
    const tab1 = screen.getByText("Tab 1");
    expect(tab1.className).toMatch(/Mui-selected/);
    rerender(<TabComponent data={dummyData} setSelected={setSelectedMock} selected={2} />);
    const tab3 = screen.getByText("Tab 3");
    expect(tab3.className).toMatch(/Mui-selected/);
    expect(setSelectedMock).toHaveBeenCalledWith(2);
    expect(cookiesMock.set).toHaveBeenCalledWith("selectedValue", 2, { maxAge: 3600 });
  });
});