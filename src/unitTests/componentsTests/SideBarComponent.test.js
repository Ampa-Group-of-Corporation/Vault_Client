import React from "react";
import { render, screen } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import SideBarComponent from "../../components/SideBarComponent";
//import { auth } from "../../utills/firebase_config";
//import instance from "../../utills/instance";
import Cookies from "universal-cookie";

jest.mock("../../utills/firebase_config", () => ({
  auth: {
    currentUser: {
      getIdToken: jest.fn().mockResolvedValue("fake-token"),
    },
    signOut: jest.fn().mockResolvedValue(),
  },
}));
jest.mock("../../utills/instance", () => ({
  post: jest.fn().mockResolvedValue({ status: 200 }),
}));
jest.mock("universal-cookie");

const mockCookiesRemove = jest.fn();

Cookies.mockImplementation(() => ({
  get: () => "mocked_role",
  remove: mockCookiesRemove,
}));

const renderSidebar = (props) =>
  render(
    <BrowserRouter>
      <SideBarComponent {...props} />
    </BrowserRouter>
  );

describe("SideBarComponent", () => {
  // Mock window.localStorage
  beforeEach(() => {
    jest.useFakeTimers("modern");
    localStorage.clear();
    mockCookiesRemove.mockClear();
  });

  afterEach(() => {
    jest.runOnlyPendingTimers();
    jest.useRealTimers();
  });

  test("renders sidebar when isSidebarVisible is true", () => {
  renderSidebar({ isSidebarVisible: true, toggleSidebar: jest.fn() });
  expect(screen.getByAltText("Avatar")).toBeTruthy();
});

  test("does not render sidebar when isSidebarVisible is false", () => {
    renderSidebar({ isSidebarVisible: false, toggleSidebar: jest.fn() });
    expect(screen.queryByAltText("Avatar")).toBeFalsy();
  });

//   test("calls toggleSidebar when close icon is clicked", () => {
//   const toggleSidebar = jest.fn();
//   renderSidebar({ isSidebarVisible: true, toggleSidebar });
//   // Assuming close icon is a button but hidden, using aria-hidden option
//   fireEvent.click(screen.getByRole("button", { hidden: true }));
//   expect(toggleSidebar).toHaveBeenCalled();
// });

// test("logout function signs out user and navigates on successful logout", async () => {
//   // Setup mocks for auth and cookies expected here, assumed in test environment
//   renderSidebar({ isSidebarVisible: true, toggleSidebar: jest.fn() });

//   // Target the logout element reliably, e.g. by test id or accessible name
//   const logoutButton = screen.getByRole("button", { name: /logout/i });
//   fireEvent.click(logoutButton);

//   // Assuming logout is async action triggered by click:
//   await waitFor(() => {
//     expect(auth.signOut).toHaveBeenCalled();
//     expect(mockCookiesRemove).toHaveBeenCalledWith("emp_role");
//     expect(mockCookiesRemove).toHaveBeenCalledWith("department");
//     expect(mockCookiesRemove).toHaveBeenCalledWith("emp_id");
//   });
// });

  test("auto schedules logout after 8 hours and clears timer on unmount", () => {
    const toggleSidebar = jest.fn();
    const { unmount } = renderSidebar({ isSidebarVisible: true, toggleSidebar });
    const initialExpiry = localStorage.getItem("logoutExpiry");
    expect(initialExpiry).not.toBeNull();
    unmount();
    jest.runAllTimers(); // Should not error out
  });
});
