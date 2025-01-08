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
            { id: 5, route: "/hr/attributes", text: "Attributes" },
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
            { id: 9, route: "/development/application", text: "Application" },
            { id: 10, route: "/development/proposed", text: "Proposed" },
            { id: 11, route: "/development/reports", text: "Reports" },
            { id: 12, route: "/development/branch", text: "Branch" },
            { id: 13, route: "/development/spinner", text: "Spinner" },
          ],
        },
        {
          id: 20,
          // route: "/collection",
          name: "Collections",
          icon: <MdCollectionsBookmark />,
          submenu: [
            { id: 21, route: "/collection/dues", text: "Dues" },
            { id: 22, route: "/collection/paid", text: "Paid" },
          ],
        },
        {
          id: 23,
          route: "/suit",
          name: "Suit",
          icon: <RiMoneyRupeeCircleLine />,
          submenu: [
            { id: 24, route: "/suit/recovery", text: "Suit & Recovery" },
            { id: 25, route: "/suit/removal", text: "Removal" },
          ],
        },
        {
          id: 70,
          name: "HR",
          icon: <RiGalleryView2 />,
          submenu: [
            { id: 71, route: "/hr", text: "Add Employee" },
            { id: 72, route: "/hr/employeelist", text: "Employee List" },
            { id: 73, route: "/hr/attributes", text: "Attributes" },
          ],
        },
      ]
    : []),

  ...(role === "associates" && department === "development"
    ? [
        {
          id: 13,
          name: "Development",
          icon: <RiGalleryView2 />,
          submenu: [
            { id: 14, route: "/development/groups", text: "Groups" },
            { id: 15, route: "/development/application", text: "Application" },
            { id: 16, route: "/development/proposed", text: "Proposed" },
            { id: 17, route: "/development/reports", text: "Reports" },
            { id: 13, route: "/development/spinner", text: "Spinner" },

          ],
        },
        {
          id: 19,
          route: "/user",
          name: "User",
          icon: <FaUser />,
        },
        {
          id: 20,
          // route: "/collection",
          name: "Collections",
          icon: <MdCollectionsBookmark />,
          submenu: [
            { id: 21, route: "/collection/dues", text: "Dues" },
            { id: 22, route: "/collection/paid", text: "Paid" },
          ],
        },
        {
          id: 23,
          route: "/suit",
          name: "Suit",
          icon: <RiMoneyRupeeCircleLine />,
          submenu: [
            { id: 24, route: "/suit/recovery", text: "Suit & Recovery" },
            { id: 25, route: "/suit/removal", text: "Removal" },
          ],
        },
      ]
    : []),

  ...(role === "manager" && department === "development"
    ? [
        {
          id: 26,
          // route: "/home",
          name: "Development",
          icon: <IoHomeOutline />,
          submenu: [
            { id: 27, route: "/development/groups", text: "Groups" },
            { id: 28, route: "/development/application", text: "Application" },
            { id: 29, route: "/development/proposed", text: "Proposed" },
            { id: 30, route: "/development/reports", text: "Reports" },
            { id: 13, route: "/development/spinner", text: "Spinner" },
          ],
        },
        {
          id: 32,
          route: "/user",
          name: "User",
          icon: <FaUser />,
        },
        {
          id: 33,
          // route: "/collection",
          name: "Collections",
          icon: <MdCollectionsBookmark />,
          submenu: [
            { id: 34, route: "/collection/dues", text: "Dues" },
            { id: 35, route: "/collection/paid", text: "Paid" },
          ],
        },
        {
          id: 36,
          route: "/suit",
          name: "Suit",
          icon: <RiMoneyRupeeCircleLine />,
          submenu: [
            { id: 37, route: "/suit/recovery", text: "Suit & Recovery" },
            { id: 38, route: "/suit/removal", text: "Removal" },
          ],
        },
      ]
    : []),
  ...(role === "general_manager" && department === "development"
    ? [
        {
          id: 39,
          // route: "/home",
          name: "Development",
          icon: <IoHomeOutline />,
          submenu: [
            { id: 40, route: "/development/groups", text: "Groups" },
            { id: 41, route: "/development/application", text: "Application" },
            { id: 42, route: "/development/proposed", text: "Proposed" },
            { id: 43, route: "/development/reports", text: "Reports" },
            { id: 13, route: "/development/spinner", text: "Spinner" },
          ],
        },
        {
          id: 45,
          route: "/user",
          name: "User",
          icon: <FaUser />,
        },
        {
          id: 46,
          // route: "/collection",
          name: "Collections",
          icon: <MdCollectionsBookmark />,
          submenu: [
            { id: 47, route: "/collection/dues", text: "Dues" },
            { id: 48, route: "/collection/paid", text: "Paid" },
          ],
        },
        {
          id: 49,
          route: "/suit",
          name: "Suit",
          icon: <RiMoneyRupeeCircleLine />,
          submenu: [
            { id: 50, route: "/suit/recovery", text: "Suit & Recovery" },
            { id: 51, route: "/suit/removal", text: "Removal" },
          ],
        },
      ]
    : []),
  ...(role === "senior_manager" && department === "development"
    ? [
        {
          id: 52,
          // route: "/home",
          name: "Development",
          icon: <IoHomeOutline />,
          submenu: [
            { id: 53, route: "/development/groups", text: "Groups" },
            { id: 54, route: "/development/application", text: "Application" },
            { id: 55, route: "/development/proposed", text: "Proposed" },
            { id: 56, route: "/development/reports", text: "Reports" },
            { id: 13, route: "/development/spinner", text: "Spinner" },
          ],
        },
        {
          id: 58,
          route: "/user",
          name: "User",
          icon: <FaUser />,
        },
        {
          id: 59,
          // route: "/collection",
          name: "Collections",
          icon: <MdCollectionsBookmark />,
          submenu: [
            { id: 60, route: "/collection/dues", text: "Dues" },
            { id: 61, route: "/collection/paid", text: "Paid" },
          ],
        },
        {
          id: 62,
          route: "/suit",
          name: "Suit",
          icon: <RiMoneyRupeeCircleLine />,
          submenu: [
            { id: 63, route: "/suit/recovery", text: "Suit & Recovery" },
            { id: 64, route: "/suit/removal", text: "Removal" },
          ],
        },
      ]
    : []),

    ...((role==='associates'||role==='general_manager'||role==='senior_manager')&&department==='auction'?[
      {
        id: 57,
        // route: "/home",
        name: "Development",
        icon: <IoHomeOutline />,
        submenu: [
          { id: 59, route: "/development/groups", text: "Groups" },
          { id: 60, route: "/development/application", text: "Application" },
          { id: 61, route: "/development/proposed", text: "Proposed" },
          { id: 62, route: "/development/reports", text: "Reports" },
        ],
      },
      {
        id: 58,
        // route: "/home",
        name: "Auction",
        icon: <IoHomeOutline />,
        submenu: [
          { id: 63, route: "/auction/future", text: "Future" },
          { id: 64, route: "/auction/completed", text: "Completed" },
         
        ],
      },
      {
        id: 59,
        // route: "/collection",
        name: "Collections",
        icon: <MdCollectionsBookmark />,
        submenu: [
          { id: 60, route: "/collection/dues", text: "Dues" },
          { id: 61, route: "/collection/paid", text: "Paid" },
        ],
      },
    ]:[])
];
