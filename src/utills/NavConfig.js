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
    id: 1,
    route: "/development",
    name: "Dashboard",
    icon: <RiGalleryView2 />,
  },
  ...(role === "admin" || role === "super_admin"
    ? [
        {
          id: 2,
          route: "/development",
          name: "CEO Dashboard",
          icon: <RiGalleryView2 />,
        },
        {
          id: 3,
          name: "Development",
          icon: <RiGalleryView2 />,
          submenu: [
            { id: 4, route: "/development/groups", text: "Groups" },
            { id: 5, route: "/development/application", text: "Application" },
            { id: 6, route: "/development/proposed", text: "Proposed" },
            { id: 7, route: "/development/reports", text: "Reports" },
          ],
        },
      ]
    : []),

  ...(role === "associates" && department === "development"
    ? [
        {
          id: 1,
          // route: "/development/groups",
          name: "route 1",
          icon: <RiGalleryView2 />,
        },
        {
          id: 2,
          name: "Development",
          icon: <RiGalleryView2 />,
          submenu: [
            { id: 4, route: "/development/groups", text: "Groups" },
            { id: 5, route: "/development/application", text: "Application" },
            { id: 6, route: "/development/proposed", text: "Proposed" },
            { id: 7, route: "/development/reports", text: "Reports" },
          ],
        },
        {
          id: 3,
          route: "/user",
          name: "User",
          icon: <FaUser />,
        },
        {
          id: 4,
          // route: "/collection",
          name: "Collections",
          icon: <MdCollectionsBookmark />,
          submenu: [
            { id: 3, route: "/collection/dues", text: "Dues" },
            { id: 4, route: "/collection/paid", text: "Paid" },
          ],
        },
        {
          id: 5,
          route: "/suit",
          name: "Suit",
          icon: <RiMoneyRupeeCircleLine />,
          submenu: [
            { id: 3, route: "/suit/recovery", text: "Suit & Recovery" },
            { id: 4, route: "/suit/removal", text: "Removal" },
          ],
        },
      ]
    : []),

  ...(role === "manager" && department === "development"
    ? [
        {
          id: 1,
          // route: "/home",
          name: "Development",
          icon: <IoHomeOutline />,
          submenu: [
            { id: 2, route: "/development/groups", text: "Groups" },
            { id: 3, route: "/development/application", text: "Application" },
            { id: 4, route: "/development/proposed", text: "Proposed" },
            { id: 5, route: "/development/reports", text: "Reports" },
          ],
        },
        {
          id: 2,
          route: "/user",
          name: "User",
          icon: <FaUser />,
        },
        {
          id: 3,
          // route: "/collection",
          name: "Collections",
          icon: <MdCollectionsBookmark />,
          submenu: [
            { id: 3, route: "/collection/dues", text: "Dues" },
            { id: 4, route: "/collection/paid", text: "Paid" },
          ],
        },
        {
          id: 4,
          route: "/suit",
          name: "Suit",
          icon: <RiMoneyRupeeCircleLine />,
          submenu: [
            { id: 3, route: "/suit/recovery", text: "Suit & Recovery" },
            { id: 4, route: "/suit/removal", text: "Removal" },
          ],
        },
        {
          id: 5,
          // route: "/development/groups",
          name: "route 2",
          icon: <RiGalleryView />,
        },
      ]
    : []),
  ...(role === "general_manager" && department === "development"
    ? [
        {
          id: 1,
          // route: "/home",
          name: "Development",
          icon: <IoHomeOutline />,
          submenu: [
            { id: 2, route: "/development/groups", text: "Groups" },
            { id: 3, route: "/development/application", text: "Application" },
            { id: 4, route: "/development/proposed", text: "Proposed" },
            { id: 5, route: "/development/reports", text: "Reports" },
          ],
        },
        {
          id: 2,
          route: "/user",
          name: "User",
          icon: <FaUser />,
        },
        {
          id: 3,
          // route: "/collection",
          name: "Collections",
          icon: <MdCollectionsBookmark />,
          submenu: [
            { id: 3, route: "/collection/dues", text: "Dues" },
            { id: 4, route: "/collection/paid", text: "Paid" },
          ],
        },
        {
          id: 4,
          route: "/suit",
          name: "Suit",
          icon: <RiMoneyRupeeCircleLine />,
          submenu: [
            { id: 3, route: "/suit/recovery", text: "Suit & Recovery" },
            { id: 4, route: "/suit/removal", text: "Removal" },
          ],
        },
        {
          id: 5,
          // route: "/development/groups",
          name: "route 3",
          icon: <RiGalleryView />,
        },
      ]
    : []),
  ...(role === "senior_manager" && department === "development"
    ? [
        {
          id: 1,
          // route: "/home",
          name: "Development",
          icon: <IoHomeOutline />,
          submenu: [
            { id: 2, route: "/development/groups", text: "Groups" },
            { id: 3, route: "/development/application", text: "Application" },
            { id: 4, route: "/development/proposed", text: "Proposed" },
            { id: 5, route: "/development/reports", text: "Reports" },
          ],
        },
        {
          id: 2,
          route: "/user",
          name: "User",
          icon: <FaUser />,
        },
        {
          id: 3,
          // route: "/collection",
          name: "Collections",
          icon: <MdCollectionsBookmark />,
          submenu: [
            { id: 3, route: "/collection/dues", text: "Dues" },
            { id: 4, route: "/collection/paid", text: "Paid" },
          ],
        },
        {
          id: 4,
          route: "/suit",
          name: "Suit",
          icon: <RiMoneyRupeeCircleLine />,
          submenu: [
            { id: 3, route: "/suit/recovery", text: "Suit & Recovery" },
            { id: 4, route: "/suit/removal", text: "Removal" },
          ],
        },
        {
          id: 5,
          // route: "/development/groups",
          name: "route 4",
          icon: <RiGalleryView />,
        },
      ]
    : []),
];
