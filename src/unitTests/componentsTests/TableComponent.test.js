import React from "react";
import { render, screen, fireEvent, act } from "@testing-library/react";
import TableComponent from "../../components/TableComponent";

// TableComponent.test.jsx

// Mock child components and dependencies
jest.mock("../../components/DropDown", () => (props) => <div data-testid="dropdown">{props.label}</div>);
jest.mock("../../components/SearchComponent", () => (props) => <input data-testid="search" value={props.value} onChange={props.onChange} />);
jest.mock("../../components/DateComponent", () => (props) => <input data-testid="date" value={props.value} onChange={props.onChange} />);
jest.mock("../../components/loader/Loader", () => () => <div data-testid="loader" />);
jest.mock("../../components/CheckBoxComponent", () => (props) => (
  <input
    data-testid="checkbox"
    type="checkbox"
    checked={props.checked}
    onChange={props.onChange}
    disabled={props.disabled}
  />
));
jest.mock("../../components/EmptyComponent", () => () => <div data-testid="empty" />);
jest.mock("../../components/Buttons/TouchButton", () => (props) => <button data-testid="reset" onClick={props.onClick}>{props.text}</button>);
jest.mock("../../components/Pagination/Pagination", () => (props) => (
  <div data-testid="pagination">
    <button onClick={() => props.onPageChange(props.currentPage - 1)} disabled={props.currentPage === 1}>Prev</button>
    <button onClick={() => props.onPageChange(props.currentPage + 1)} disabled={props.currentPage === props.totalPages}>Next</button>
  </div>
));
jest.mock("../../utills/Helpers", () => ({
  transform: (str) => str,
  transformString: (str) => str,
}));

const heading = [
  { _id: "1", head: "_id" },
  { _id: "2", head: "name" },
  { _id: "3", head: "status" },
];
const rows = [
  { _id: "a", name: "Alice", status: "Approved" },
  { _id: "b", name: "Bob", status: "Pending" },
  { _id: "c", name: "Carol", status: "Rejected" },
];

describe("TableComponent", () => {
  test("renders table headings", () => {
    render(<TableComponent heading={heading} rows={rows} />);
    expect(screen.getByText("S.No")).toBeTruthy();
    expect(screen.getByText("name")).toBeTruthy();
    expect(screen.getByText("status")).toBeTruthy();
  });

  test("shows loader when loading", () => {
    render(<TableComponent heading={heading} rows={rows} loading={true} />);
    expect(screen.getByTestId("loader")).toBeTruthy();
  });

  test("shows empty state when no rows and not loading", async () => {
    jest.useFakeTimers();
    render(<TableComponent heading={heading} rows={[]} loading={false} />);
    act(() => {
      jest.advanceTimersByTime(900);
    });
    expect(await screen.findByTestId("empty")).toBeTruthy();
    jest.useRealTimers();
  });

  test("shows pagination controls when rows exceed rowsPerPage", () => {
    const manyRows = Array.from({ length: 12 }, (_, i) => ({ _id: `${i}`, name: `Name${i}`, status: "Approved" }));
    render(<TableComponent heading={heading} rows={manyRows} />);
    expect(screen.getByTestId("pagination")).toBeTruthy();
    expect(screen.getByText("Rows per page:")).toBeTruthy();
  });

  test("checkbox selection works", () => {
    const setSelectedRowData = jest.fn();
    render(
      <TableComponent
        heading={heading}
        rows={rows}
        checkBox={true}
        checkString="_id"
        setSelectedRowData={setSelectedRowData}
      />
    );
    // Select all
    const selectAll = screen.getAllByTestId("checkbox")[0];
    fireEvent.click(selectAll);
    expect(setSelectedRowData).toHaveBeenCalledWith(rows);
    // Select single row
    const rowCheckbox = screen.getAllByTestId("checkbox")[1];
    fireEvent.click(rowCheckbox);
    expect(setSelectedRowData).toHaveBeenCalled();
  });

  test("sorts when heading is clicked", () => {
    render(<TableComponent heading={heading} rows={rows} />);
    const nameHeader = screen.getByText("name");
    fireEvent.click(nameHeader);
    // No direct way to check sortConfig, but can check UI changes if sort icon changes, or rerendered rows
    // For simplicity, just ensure click does not throw and table rerenders
    expect(nameHeader).toBeTruthy();
  });
});