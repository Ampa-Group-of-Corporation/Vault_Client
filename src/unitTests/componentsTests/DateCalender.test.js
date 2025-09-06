import { render, screen, fireEvent } from "@testing-library/react";
import DateCalender from "../../components/DateCalender";
import dayjs from "dayjs";

describe("DateCalender Component", () => {
  test("renders without crashing", () => {
    const { container } = render(<DateCalender />);
    expect(container).toBeDefined();
  });

  test("initial header matches current date", () => {
    render(<DateCalender />);
    expect(screen.getByText(dayjs().format("MMMM, DD"))).toBeTruthy();
  });

  test("custom weekend style applied to weekend days", () => {
    render(<DateCalender />);
    const weekends = screen.getAllByRole("gridcell").filter(el => {
      const date = dayjs(el.getAttribute("aria-label"));
      return date.day() === 0 || date.day() === 6;
    });
    weekends.forEach(day => {
      expect(day).toHaveStyle("backgroundColor: #D9D9D98A");
    });
  });

  test("previous month button works", () => {
    render(<DateCalender />);
    const prevButton = screen.getAllByRole("button")[0];
    fireEvent.click(prevButton);
    expect(screen.getByText(dayjs().subtract(1, "month").format("MMMM, DD"))).toBeTruthy();
  });

  test("next month button works", () => {
    render(<DateCalender />);
    const nextButton = screen.getAllByRole("button")[1];
    fireEvent.click(nextButton);
    expect(screen.getByText(dayjs().add(1, "month").format("MMMM, DD"))).toBeTruthy();
  });

  test("disabled past days cannot be selected", () => {
    render(<DateCalender disablePast />);
    const disabledDay = screen.getAllByRole("gridcell").find(cell => cell.getAttribute("aria-disabled") === "true");
    if (disabledDay) {
      fireEvent.click(disabledDay);
      expect(screen.getByText(dayjs().format("MMMM, DD"))).not.toBeEnabled(); // date should not change
    }
  });
});
