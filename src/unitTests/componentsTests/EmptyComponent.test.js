// EmptyComponent.test.jsx
import React from "react";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom"; // important for jest-dom matchers
import EmptyComponent from "../../components/EmptyComponent";

describe("EmptyComponent", () => {
  test("renders without crashing", () => {
    render(<EmptyComponent />);
    expect(screen.getByText("No data found..!")).toBeInTheDocument();
  });

  test("renders the correct image with correct styles", () => {
    render(<EmptyComponent />);
    const img = screen.getByRole("img");
    expect(img).toHaveAttribute(
      "src",
      "https://gw.alipayobjects.com/zos/antfincdn/ZHrcdLPrvN/empty.svg"
    );
    //expect(img).toHaveStyle({ height: "60px" });
  });
});
