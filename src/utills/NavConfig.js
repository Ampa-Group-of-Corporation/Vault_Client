import React from "react";
import { FaUser } from "react-icons/fa";
import { IoHomeOutline } from "react-icons/io5";
import {
  RiGalleryView,
  RiGalleryView2,
  RiMoneyRupeeCircleLine,
} from "react-icons/ri";
import { MdCollectionsBookmark } from "react-icons/md";
import Cookies from "universal-cookie";

const cookies = new Cookies();
const role = cookies.get("emp_role");
const department = cookies.get("department");

export const navItems = [
  {
    id: 1,
    route: "/home",
    name: "Home",
    icon: <IoHomeOutline />,
  },
  ...(role === "hr"
    ? [
        {
          id: 2,
          name: "HR",
          icon: <RiGalleryView2 />,
          submenu: [
            { id: 3, route: "/hr", text: "Add Employee" },
            { id: 4, route: "/hr/employeelist", text: "Employee List" },
            // { id: 5, route: "/hr/employeeprofile", text: "Employee Profile" },
          ],
        },
      ]
    : []),
  ...(role === "admin" || role === "super_admin"
    ? [
        {
          id: 6,
          route: "/development",
          name: "CEO Dashboard",
          icon: <RiGalleryView2 />,
        },
        {
          id: 7,
          name: "Development",
          icon: <RiGalleryView2 />,
          submenu: [
            { id: 8, route: "/development/groups", text: "Groups" },
            { id: 9, route: "/development/application/admin", text: "Application" },
            { id: 10, route: "/development/proposed", text: "Proposed" },
            { id: 11, route: "/development/reports", text: "Reports" },
          ],
        },
      ]
    : []),

  ...(role === "associates" && department === "development"
    ? [
        {
          id: 12,
          name: "Development",
          icon: <RiGalleryView2 />,
          submenu: [
            { id: 13, route: "/development/groups", text: "Groups" },
            { id: 14, route: "/development/application", text: "Application" },
            { id: 15, route: "/development/proposed", text: "Proposed" },
            { id: 16, route: "/development/reports", text: "Reports" },
          ],
        },
        {
          id: 17,
          route: "/user",
          name: "User",
          icon: <FaUser />,
        },
        {
          id: 18,
          // route: "/collection",
          name: "Collections",
          icon: <MdCollectionsBookmark />,
          submenu: [
            { id: 19, route: "/collection/dues", text: "Dues" },
            { id: 20, route: "/collection/paid", text: "Paid" },
          ],
        },
        {
          id: 21,
          route: "/suit",
          name: "Suit",
          icon: <RiMoneyRupeeCircleLine />,
          submenu: [
            { id: 22, route: "/suit/recovery", text: "Suit & Recovery" },
            { id: 23, route: "/suit/removal", text: "Removal" },
          ],
        },
      ]
    : []),

  ...(role === "manager" && department === "development"
    ? [
        {
          id: 24,
          // route: "/home",
          name: "Development",
          icon: <IoHomeOutline />,
          submenu: [
            { id: 25, route: "/development/groups", text: "Groups" },
            { id: 26, route: "/development/application", text: "Application" },
            { id: 27, route: "/development/proposed", text: "Proposed" },
            { id: 28, route: "/development/reports", text: "Reports" },
          ],
        },
        {
          id: 29,
          route: "/user",
          name: "User",
          icon: <FaUser />,
        },
        {
          id: 30,
          // route: "/collection",
          name: "Collections",
          icon: <MdCollectionsBookmark />,
          submenu: [
            { id: 31, route: "/collection/dues", text: "Dues" },
            { id: 32, route: "/collection/paid", text: "Paid" },
          ],
        },
        {
          id: 33,
          route: "/suit",
          name: "Suit",
          icon: <RiMoneyRupeeCircleLine />,
          submenu: [
            { id: 34, route: "/suit/recovery", text: "Suit & Recovery" },
            { id: 35, route: "/suit/removal", text: "Removal" },
          ],
        },
      ]
    : []),
  ...(role === "general_manager" && department === "development"
    ? [
        {
          id: 36,
          // route: "/home",
          name: "Development",
          icon: <IoHomeOutline />,
          submenu: [
            { id: 37, route: "/development/groups", text: "Groups" },
            { id: 38, route: "/development/application", text: "Application" },
            { id: 39, route: "/development/proposed", text: "Proposed" },
            { id: 40, route: "/development/reports", text: "Reports" },
          ],
        },
        {
          id: 41,
          route: "/user",
          name: "User",
          icon: <FaUser />,
        },
        {
          id: 42,
          // route: "/collection",
          name: "Collections",
          icon: <MdCollectionsBookmark />,
          submenu: [
            { id: 43, route: "/collection/dues", text: "Dues" },
            { id: 44, route: "/collection/paid", text: "Paid" },
          ],
        },
        {
          id: 45,
          route: "/suit",
          name: "Suit",
          icon: <RiMoneyRupeeCircleLine />,
          submenu: [
            { id: 46, route: "/suit/recovery", text: "Suit & Recovery" },
            { id: 47, route: "/suit/removal", text: "Removal" },
          ],
        },
      ]
    : []),
  ...(role === "senior_manager" && department === "development"
    ? [
        {
          id: 48,
          // route: "/home",
          name: "Development",
          icon: <IoHomeOutline />,
          submenu: [
            { id: 49, route: "/development/groups", text: "Groups" },
            { id: 50, route: "/development/application", text: "Application" },
            { id: 51, route: "/development/proposed", text: "Proposed" },
            { id: 52, route: "/development/reports", text: "Reports" },
          ],
        },
        {
          id: 53,
          route: "/user",
          name: "User",
          icon: <FaUser />,
        },
        {
          id: 54,
          // route: "/collection",
          name: "Collections",
          icon: <MdCollectionsBookmark />,
          submenu: [
            { id: 55, route: "/collection/dues", text: "Dues" },
            { id: 56, route: "/collection/paid", text: "Paid" },
          ],
        },
        {
          id: 57,
          route: "/suit",
          name: "Suit",
          icon: <RiMoneyRupeeCircleLine />,
          submenu: [
            { id: 58, route: "/suit/recovery", text: "Suit & Recovery" },
            { id: 59, route: "/suit/removal", text: "Removal" },
          ],
        },
      ]
    : []),
];
