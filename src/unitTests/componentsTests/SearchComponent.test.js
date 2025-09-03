import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
//import SearchComponent from "../../components/SearchComponent";
import SearchComponent from "../../components/SearchComponent";


describe("SearchComponent", () => {
  test("renders the label with correct text", () => {
    render(
      <SearchComponent
        labelSearch="Search Here"
        labelStyle={{ fontWeight: "bold" }}
        size="small"
        placeholder="Type something..."
        onChange={() => {}}
        value=""
      />
    );
    const labelElement = screen.getByText("Search Here");
    expect(labelElement).toBeTruthy();
  });

  test("renders the input with correct placeholder", () => {
    render(
      <SearchComponent
        labelSearch="Search"
        size="large"
        placeholder="Find..."
        onChange={() => {}}
        value="hello"
      />
    );
    const inputElement = screen.getByPlaceholderText("Find...");
    expect(inputElement).toBeTruthy();
  });

  test("calls onChange handler when input value changes", () => {
    const handleChange = jest.fn();
    render(
      <SearchComponent
        labelSearch="Search"
        size="small"
        placeholder="Search..."
        onChange={handleChange}
        value=""
      />
    );
    const inputElement = screen.getByPlaceholderText("Search...");
    fireEvent.change(inputElement, { target: { value: "new value" } });
    expect(handleChange).toHaveBeenCalledTimes(1);
  });
});
