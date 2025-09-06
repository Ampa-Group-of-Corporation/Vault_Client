import React from "react";
import { render, screen, fireEvent, act } from "@testing-library/react";
import Spinner from "../../components/Spinner";

// Mocks
jest.mock("../../components/InputComponent", () => (props) => (
  <input
    data-testid={`input-${props.name}`}
    value={props.value}
    onChange={props.onChange}
    readOnly={!props.onChange}
  />
));
jest.mock("../../components/Buttons/SubmitButton", () => (props) => (
  <button data-testid={`submit-btn-${props.text}`} onClick={props.onClick}>
    {props.text}
  </button>
));
jest.mock("../../components/assets/Images/logo.png", () => "mock-logo.png");
jest.mock("react-custom-roulette", () => ({
  Wheel: (props) => (
    <div data-testid="wheel" onClick={() => props.onStopSpinning && props.onStopSpinning()}>
      Wheel
    </div>
  ),
}));
jest.mock("sweetalert2", () => ({
  fire: jest.fn(),
}));
jest.mock("canvas-confetti", () => jest.fn());
jest.mock("../../middleware/FlashContext", () => ({
  useFlash: () => ({
    isFlashing: false,
    triggerFlash: jest.fn(),
  }),
}));

const mockUserList = [
  {
    applicant_id: 1,
    full_name: "John Doe",
    chit_id: "CHIT123",
    auction_no: "A1",
    bid_amount: 1000,
    prize_amount: 5000,
  },
  {
    applicant_id: 2,
    full_name: "Jane Smith",
    chit_id: "CHIT456",
    auction_no: "A2",
    bid_amount: 2000,
    prize_amount: 6000,
  },
];

describe("Spinner Component", () => {
  test("renders without crashing", () => {
    render(<Spinner userList={mockUserList} onSubmit={jest.fn()} />);
    expect(screen.getByText(/Spin Wheel For Winner/i)).toBeTruthy();
    expect(screen.getByTestId("wheel")).toBeTruthy();
    expect(screen.getByText(/Winner Announcement/i)).toBeTruthy();
  });

  test("calls handleSpinClick when SPIN button is clicked", () => {
    render(<Spinner userList={mockUserList} onSubmit={jest.fn()} />);
    const spinBtn = screen.getByTestId("submit-btn-S P I N");
    fireEvent.click(spinBtn);
    expect(screen.getByTestId("wheel")).toBeTruthy();
  });

  test("shows winner info after spinning", async () => {
    const onSubmit = jest.fn();
    render(<Spinner userList={mockUserList} onSubmit={onSubmit} />);
    const spinBtn = screen.getByTestId("submit-btn-S P I N");
    fireEvent.click(spinBtn);

    // Simulate the wheel finishing spinning
    await act(async () => {
      fireEvent.click(screen.getByTestId("wheel"));
    });

    // Winner fields should be filled
    expect(screen.getByTestId("input-memberName").value).not.toBe("");
    expect(onSubmit).toHaveBeenCalled();
  });

  test("calls onClick when Submited button is clicked", () => {
    const onClick = jest.fn();
    render(<Spinner userList={mockUserList} onSubmit={jest.fn()} onClick={onClick} />);
    const submitBtn = screen.getByTestId("submit-btn-Submited");
    fireEvent.click(submitBtn);
    expect(onClick).toHaveBeenCalled();
  });

  test("shows error alert if no members to spin", () => {
    const Swal = require("sweetalert2");
    render(<Spinner userList={[]} onSubmit={jest.fn()} />);
    const spinBtn = screen.getByTestId("submit-btn-S P I N");
    fireEvent.click(spinBtn);
    expect(Swal.fire).toHaveBeenCalledWith("Error", "No members available to spin!", "error");
  });
});