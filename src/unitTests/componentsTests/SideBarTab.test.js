import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import SideBarTab from "../../components/SideBarTab"; // Adjust path if needed

describe("SideBarTab Component", () => {
  const mockTabs = [
    { name: "tab1", icon: <span>Icon1</span> },
    { name: "tab2", icon: <span>Icon2</span>, transform: jest.fn() },
  ];

  let hoverIndex = null;
  const setHoverIndex = jest.fn((index) => {
    hoverIndex = index;
  });
  let selectedTab = null;
  const setSelectedtab = jest.fn((tab) => {
    selectedTab = tab;
  });

  const gridRef = { current: { scrollTo: jest.fn() } };

  beforeEach(() => {
    hoverIndex = null;
    selectedTab = null;
    jest.clearAllMocks();
  });

  test("renders all tabs with icons", () => {
    render(
      <SideBarTab
        tabs={mockTabs}
        hoverIndex={hoverIndex}
        setHoverIndex={setHoverIndex}
        setSelectedtab={setSelectedtab}
        sidebarStyle={{}}
        gridRef={gridRef}
      />
    );
    mockTabs.forEach((tab) => {
      expect(screen.getByText(new RegExp(tab.icon.props.children, "i"))).toBeTruthy();
    });
  });

  test("calls setHoverIndex on mouse enter and leave", () => {
    render(
      <SideBarTab
        tabs={mockTabs}
        hoverIndex={hoverIndex}
        setHoverIndex={setHoverIndex}
        setSelectedtab={setSelectedtab}
        sidebarStyle={{}}
        gridRef={gridRef}
      />
    );
    const firstTab = screen.getByText(/Icon1/i);
    fireEvent.mouseEnter(firstTab);
    expect(setHoverIndex).toHaveBeenCalledWith(0);

    fireEvent.mouseLeave(firstTab);
    expect(setHoverIndex).toHaveBeenCalledWith(null);
  });

  test("calls transform and scrollTo and sets selected tab on click", () => {
    render(
      <SideBarTab
        tabs={mockTabs}
        hoverIndex={hoverIndex}
        setHoverIndex={setHoverIndex}
        setSelectedtab={setSelectedtab}
        sidebarStyle={{}}
        gridRef={gridRef}
      />
    );
    const secondTab = screen.getByText(/Icon2/i);
    fireEvent.click(secondTab);

    expect(mockTabs[1].transform).toHaveBeenCalled();
    expect(gridRef.current.scrollTo).toHaveBeenCalledWith({ top: 0, behavior: "smooth" });
    expect(setSelectedtab).toHaveBeenCalledWith("tab2");
  });

//   test("applies scale and boxShadow style on hover", () => {
//     const { rerender } = render(
//       <SideBarTab
//         tabs={mockTabs}
//         hoverIndex={null}
//         setHoverIndex={setHoverIndex}
//         setSelectedtab={setSelectedtab}
//         sidebarStyle={{}}
//         gridRef={gridRef}
//       />
//     );
//     const firstTabSpan = screen.getByText(/Icon1/i);
//     expect(firstTabSpan).toHaveStyle("transform: scale(1)");
//     expect(firstTabSpan).toHaveStyle("box-shadow: none");

//     rerender(
//       <SideBarTab
//         tabs={mockTabs}
//         hoverIndex={0}
//         setHoverIndex={setHoverIndex}
//         setSelectedtab={setSelectedtab}
//         sidebarStyle={{}}
//         gridRef={gridRef}
//       />
//     );
//     expect(firstTabSpan).toHaveStyle("transform: scale(1.2)");
//   });
});
