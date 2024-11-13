import React, { useEffect, useState } from "react";
import { FaUser } from "react-icons/fa";
import { HiOutlineCollection } from "react-icons/hi";
import { IoConstructOutline, IoHomeOutline } from "react-icons/io5";
import { PiUserList } from "react-icons/pi";
import { RiAuctionLine, RiGalleryView2 } from "react-icons/ri";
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
    route: "/development",
    name: "Dashboard",
    icon: <RiGalleryView2 />,
  },
  {
    id: 3,
    route: "/user",
    name: "User",
    icon: <RiAuctionLine />,
  },
  ...(role === "associates" && department === "development"
    ? [ {
      id: 2,
      route: "/development",
      name: "gowtham",
      icon: <RiGalleryView2 />,
    },
       
        {
          id: 1,
          // route: "/development/groups",
          name: "Development",
          icon: <RiGalleryView2 />,
          submenu: [
            { id: 3, route: "/development/groups", text: "Groups" },
            { id: 4, route: "/development/application", text: "Application" },
            { id: 5, route: "/development/proposed", text: "Proposed" },
            { id: 6, route: "/development/reports", text: "Reports" },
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
         
          ]
        : []),

];

