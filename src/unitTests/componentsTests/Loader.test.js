import React from "react";
import { render, screen } from "@testing-library/react";
import '@testing-library/jest-dom';
import Loader from "../../components/loader/Loader";

describe("Loader component", () => {
  test("renders the loader, image should appear when open=true", () => {
    render(<Loader open={true} />);
    const image = screen.getByAltText("logo");
    expect(image).toBeInTheDocument();
    expect(image).toHaveAttribute("width", "100");
  });
  
//   test("does not display the image when open=false", () => {
//     render(<Loader open={false} />);
//     const image = screen.screen.getByAltText("logo");
//     expect(image).not.toBeInTheDocument();
//   });
  
  test("renders with default open property as true", () => {
    render(<Loader />);
    
    const dialog = screen.getByAltText("logo");
    expect(dialog).toBeInTheDocument();
  });
});