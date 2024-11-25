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
  {
    id: 2,
    name: "HR",
    icon: <RiGalleryView2 />,
    submenu: [
      { id: 4, route: "/hr", text: "Add Employee" },
      { id: 5, route: "/hr/employeelist", text: "Employee List" },
      { id: 6, route: "/hr/employeeprofile", text: "Employee Profile" },
    ],
  },
  ...(role === "admin" || role === "super_admin"
    ? [
        {
          id: 5,
          route: "/development",
          name: "CEO Dashboard",
          icon: <RiGalleryView2 />,
        },
        {
          id: 6,
          name: "Development",
          icon: <RiGalleryView2 />,
          submenu: [
            { id: 7, route: "/development/groups", text: "Groups" },
            { id: 8, route: "/development/application", text: "Application" },
            { id: 9, route: "/development/proposed", text: "Proposed" },
            { id: 10, route: "/development/reports", text: "Reports" },
          ],
        },
      ]
    : []),

  ...(role === "associates" && department === "development"
    ? [
        {
          id: 11,
          name: "Development",
          icon: <RiGalleryView2 />,
          submenu: [
            { id: 12, route: "/development/groups", text: "Groups" },
            { id: 13, route: "/development/application", text: "Application" },
            { id: 14, route: "/development/proposed", text: "Proposed" },
            { id: 15, route: "/development/reports", text: "Reports" },
          ],
        },
        {
          id: 16,
          route: "/user",
          name: "User",
          icon: <FaUser />,
        },
        {
          id: 17,
          // route: "/collection",
          name: "Collections",
          icon: <MdCollectionsBookmark />,
          submenu: [
            { id: 18, route: "/collection/dues", text: "Dues" },
            { id: 19, route: "/collection/paid", text: "Paid" },
          ],
        },
        {
          id: 20,
          route: "/suit",
          name: "Suit",
          icon: <RiMoneyRupeeCircleLine />,
          submenu: [
            { id: 21, route: "/suit/recovery", text: "Suit & Recovery" },
            { id: 22, route: "/suit/removal", text: "Removal" },
          ],
        },
      ]
    : []),

  ...(role === "manager" && department === "development"
    ? [
        {
          id: 23,
          // route: "/home",
          name: "Development",
          icon: <IoHomeOutline />,
          submenu: [
            { id: 24, route: "/development/groups", text: "Groups" },
            { id: 25, route: "/development/application", text: "Application" },
            { id: 26, route: "/development/proposed", text: "Proposed" },
            { id: 27, route: "/development/reports", text: "Reports" },
          ],
        },
        {
          id: 28,
          route: "/user",
          name: "User",
          icon: <FaUser />,
        },
        {
          id: 29,
          // route: "/collection",
          name: "Collections",
          icon: <MdCollectionsBookmark />,
          submenu: [
            { id: 30, route: "/collection/dues", text: "Dues" },
            { id: 31, route: "/collection/paid", text: "Paid" },
          ],
        },
        {
          id: 32,
          route: "/suit",
          name: "Suit",
          icon: <RiMoneyRupeeCircleLine />,
          submenu: [
            { id: 33, route: "/suit/recovery", text: "Suit & Recovery" },
            { id: 34, route: "/suit/removal", text: "Removal" },
          ],
        },
      ]
    : []),
  ...(role === "general_manager" && department === "development"
    ? [
        {
          id: 35,
          // route: "/home",
          name: "Development",
          icon: <IoHomeOutline />,
          submenu: [
            { id: 36, route: "/development/groups", text: "Groups" },
            { id: 37, route: "/development/application", text: "Application" },
            { id: 38, route: "/development/proposed", text: "Proposed" },
            { id: 39, route: "/development/reports", text: "Reports" },
          ],
        },
        {
          id: 40,
          route: "/user",
          name: "User",
          icon: <FaUser />,
        },
        {
          id: 41,
          // route: "/collection",
          name: "Collections",
          icon: <MdCollectionsBookmark />,
          submenu: [
            { id: 42, route: "/collection/dues", text: "Dues" },
            { id: 43, route: "/collection/paid", text: "Paid" },
          ],
        },
        {
          id: 44,
          route: "/suit",
          name: "Suit",
          icon: <RiMoneyRupeeCircleLine />,
          submenu: [
            { id: 45, route: "/suit/recovery", text: "Suit & Recovery" },
            { id: 46, route: "/suit/removal", text: "Removal" },
          ],
        },
      ]
    : []),
  ...(role === "senior_manager" && department === "development"
    ? [
        {
          id: 47,
          // route: "/home",
          name: "Development",
          icon: <IoHomeOutline />,
          submenu: [
            { id: 48, route: "/development/groups", text: "Groups" },
            { id: 49, route: "/development/application", text: "Application" },
            { id: 50, route: "/development/proposed", text: "Proposed" },
            { id: 51, route: "/development/reports", text: "Reports" },
          ],
        },
        {
          id: 52,
          route: "/user",
          name: "User",
          icon: <FaUser />,
        },
        {
          id: 53,
          // route: "/collection",
          name: "Collections",
          icon: <MdCollectionsBookmark />,
          submenu: [
            { id: 54, route: "/collection/dues", text: "Dues" },
            { id: 55, route: "/collection/paid", text: "Paid" },
          ],
        },
        {
          id: 56,
          route: "/suit",
          name: "Suit",
          icon: <RiMoneyRupeeCircleLine />,
          submenu: [
            { id: 57, route: "/suit/recovery", text: "Suit & Recovery" },
            { id: 58, route: "/suit/removal", text: "Removal" },
          ],
        },
      ]
    : []),
];
