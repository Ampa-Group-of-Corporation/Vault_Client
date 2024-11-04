import React, { useEffect, useState } from "react";
import { FaUser } from "react-icons/fa";
import { HiOutlineCollection } from "react-icons/hi";
import { IoConstructOutline, IoHomeOutline } from "react-icons/io5";
import { PiUserList } from "react-icons/pi";
import { RiAuctionLine, RiGalleryView2 } from "react-icons/ri";

const NavConfig = () => {
  const [employeeRole, setEmployeeRole] = useState(null);

  useEffect(() => {
    const role = localStorage.getItem("employee_Role");
    if (role) {
      setEmployeeRole(role);
      console.log("Employee Role:", role);
    }
  }, []);
  const navItems = [
    {
      id: 1,
      route: "/home",
      name: "Home",
      icon: <IoHomeOutline />,
    },
    {
      id: 2,
      route: "/ceoDashboard",
      name: "CEO Dashboard",
      icon: <RiGalleryView2 />,
    },
    
    {
      id: 3,
      route: "/development",
      name: "Development",
      icon: <IoConstructOutline />,
      submenu: [
        { id: 3, route: "/development/groups", text: "Groups" },
        { id: 4, route: "/development/application", text: "Application" },
        { id: 5, route: "/development/proposed", text: "Proposed" },
        { id: 6, route: "/development/reports", text: "Reports" },
      ],
    },
    {
      id: 4,
      route: "/hr",
      name: "HR Section",
      icon: <FaUser />,
      submenu: [
        { id: 5, route: "/hr", text: "Add Employee" },
        { id: 6, route: "/hr/employeelist", text: "Employee List" },
      ],
    },
    // ...(employeeRole === "senior manager"||employeeRole ==="general_manager"
    //   ? [
    //       {
    //         id: 3,
    //         route: "/development",
    //         name: "Development",
    //         icon: <IoConstructOutline />,
    //         submenu: [
    //           { id: 3, route: "/development/groups", text: "Groups" },
    //           { id: 4, route: "/development/application", text: "Application" },
    //           { id: 5, route: "/development/proposed", text: "Proposed" },
    //           { id: 6, route: "/development/reports", text: "Reports" },
    //         ],
    //       },
    //       {
    //         id: 4,
    //         route: "/hr",
    //         name: "HR Section",
    //         icon: <FaUser />,
    //         submenu: [
    //           { id: 5, route: "/hr", text: "Add Employee" },
    //           { id: 6, route: "/hr/employeelist", text: "Employee List" },
    //         ],
    //       },
    //     ]
    //   : [
    //     {
    //       id: 7,
    //       route: "/collection",
    //       name: "Collection",
    //       icon: <HiOutlineCollection />,
    //       submenu: [
    //         { id: 39, route: "/collection/dues", text: " Dues List" },
    //         { id: 40, route: "/collection/paid", text: " Paid List" },
    //       ],
    //     },
    //       {
    //         id: 8,
    //         route: "/auction",
    //         name: "Auction",
    //         icon: <RiAuctionLine />,
    //       },
    //       {
    //         id: 9,
    //         route: "/userlist",
    //         name: "User List",
    //         icon: <PiUserList />,
    //       },
    //     ]),
    // ...(employeeRole === "hr"
    //   ? [
    //       {
    //         id: 4,
    //         route: "/hr",
    //         name: "HR Section",
    //         icon: <FaUser />,
    //         submenu: [
    //           { id: 5, route: "/hr", text: "Add Employee" },
    //           { id: 6, route: "/hr/employeelist", text: "Employee List" },
    //         ],
    //       },
    //     ]
    //   : []),
  ];

  return navItems;
};
export default NavConfig;
