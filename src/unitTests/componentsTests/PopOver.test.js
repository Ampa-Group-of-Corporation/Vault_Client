import React from "react";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import PopOver from "../../components/PopOver";

const mockContent = [
    { text: "Item 1", route: "/item1" },
    { text: "Item 2", route: "/item2" },
];

describe("PopOver component", () => {
    test("renders activeIcon prop", () => {
        render(
            <MemoryRouter>
                <PopOver activeIcon={<button>Open Popover</button>} content={mockContent} placement="bottom" />
            </MemoryRouter>
        );
        expect(screen.getByText("Open Popover")).toBeTruthy();
    });

    // test("shows popover content on hover", async () => {
    //     render(
    //         <MemoryRouter>
    //             <PopOver activeIcon={<button>Hover me</button>} content={mockContent} placement="bottom" />
    //         </MemoryRouter>
    //     );

    //     const button = screen.getByText("Hover me");

    //     fireEvent.mouseEnter(button);  // Use mouseEnter for hover simulation

    //     await waitFor(() => {
    //         for (const item of mockContent) {
    //             expect(screen.getByText(item.text)).toBeTruthy();
    //         }
    //     });
    // });

    // test("calls route callback on link click", async () => {
    //     const routeMock = jest.fn();
    //     render(
    //         <MemoryRouter>
    //             <PopOver activeIcon={<button>Click</button>} content={mockContent} placement="bottom" route={routeMock} />
    //         </MemoryRouter>
    //     );
    //     const button = screen.getByText("Click");
    //     fireEvent.mouseEnter(button); // Show popover content if it's on hover

    //     // Wait for the links to be visible before clicking
    //     const link = screen.findByText("Item 1");
    //     fireEvent.click(link);
    //     //expect(routeMock).toHaveBeenCalledWith(mockContent[0]);
    //     expect(routeMock).toHaveBeenCalled();
    //     console.log(routeMock.mock.calls);

    // });
});
