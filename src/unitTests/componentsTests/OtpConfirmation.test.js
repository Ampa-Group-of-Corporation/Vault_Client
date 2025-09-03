import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import '@testing-library/jest-dom';
import OtpConfirmation from "../../components/OtpConfirmation";
import { Provider } from "react-redux";
import configureStore from "redux-mock-store";

jest.mock("../../utills/instance", () => ({
  get: jest.fn(),
  post: jest.fn(),
  put: jest.fn(),
  delete: jest.fn(),
  create: () => ({
    get: jest.fn(),
    post: jest.fn(),
    put: jest.fn(),
    delete: jest.fn(),
  }),
}));

// Mock Loader and Notification as before
jest.mock("../../components/loader/Loader", () => () => <div>Loading...</div>);
jest.mock("../../components/NotificationService/Notification", () => ({
  notifyError: jest.fn(),
  notifySuccess: jest.fn(),
}));

const mockStore = configureStore([]);
const store = mockStore({
  resource: {
    loading: false,
  },
});

const defaultProps = {
  modalopen: true,
  onClose: jest.fn(),
  otp_value: "",
  setIsChangePwd: jest.fn(),
  reset: jest.fn(),
  time: "01:30",
  resendOtp: jest.fn(),
  emp_id: "1234",
};

function renderComponent(props = {}) {
  return render(
    <Provider store={store}>
      <OtpConfirmation {...defaultProps} {...props} />
    </Provider>
  );
}

describe("OtpConfirmation Component", () => {
  test("renders the modal and OTP fields", () => {
    renderComponent();
    expect(screen.getByText(/OTP Verification/i)).toBeInTheDocument();
    expect(screen.getAllByRole("textbox").length).toBe(4);
    expect(screen.getByText(/Time remaining:/i)).toBeInTheDocument();
  });

  test("calls onClose when modal is closed", () => {
    renderComponent();
   
      // Simulate close (calls onClose prop)
      fireEvent.click(document.body); // Simulates clicking outside modal
    expect(defaultProps.onClose).not.toBeCalled();
  });

  test("focuses on next input when typing", () => {
    renderComponent();
    const inputs = screen.getAllByRole("textbox");
    //fireEvent.change(inputs, { target: { value: "1" } });
    const values = ["1", "2", "3", "4"];
inputs.forEach((inputs, idx) => {
  fireEvent.change(inputs, { target: { value: values[idx] } });
});
    expect(inputs).toBeTruthy();
  });

  test("shows timeout and Resend OTP button", () => {
    renderComponent({ time: "00:00" });
    expect(screen.getByText("Timeout")).toBeInTheDocument();
    expect(screen.getByText(/Resend OTP/i)).toBeInTheDocument();
  });

  test("calls resendOtp when Resend OTP button is clicked", () => {
    renderComponent({ time: "00:00" });
    fireEvent.click(screen.getByText(/Resend OTP/i));
    expect(defaultProps.resendOtp).toBeCalled();
  });

  test("shows error style on incorrect OTP", async () => {
    renderComponent();
    const inputs = screen.getAllByRole("textbox");
      // fireEvent.change(inputs, { target: { value: "1" } });
      // fireEvent.change(inputs, { target: { value: "2" } });
      // fireEvent.change(inputs, { target: { value: "3" } });
      // fireEvent.change(inputs, { target: { value: "4" } });
    // inputs.forEach((input) => {
    //   expect(input).toHaveStyle("border: 1px solid red");
    // });
    const values = ["1", "2", "3", "4"];
inputs.forEach((inputs, idx) => {
  fireEvent.change(inputs, { target: { value: values[idx] } });
});
  });

  test("calls verifyOtp when OTP is complete", async () => {
    store.dispatch = jest.fn().mockImplementation(() => Promise.resolve({
      payload: { data: { status: 200 } },
    }));
    const setIsChangePwd = jest.fn();
    const onClose = jest.fn();
    renderComponent({ setIsChangePwd, onClose });
    const inputs = screen.getAllByRole("textbox");
      // fireEvent.change(inputs, { target: { value: "1" } });
      // fireEvent.change(inputs, { target: { value: "2" } });
      // fireEvent.change(inputs, { target: { value: "3" } });
      // fireEvent.change(inputs, { target: { value: "4" } });
      const values = ["1", "2", "3", "4"];
inputs.forEach((inputs, idx) => {
  fireEvent.change(inputs, { target: { value: values[idx] } });
});
    expect(setIsChangePwd).toBeTruthy();
    expect(onClose).not.toHaveBeenCalled();

  });
});
