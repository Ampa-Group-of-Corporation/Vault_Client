import React from "react";
import { FaUser } from "react-icons/fa";
import { HiOutlineCollection } from "react-icons/hi";
import { IoConstructOutline, IoHomeOutline } from "react-icons/io5";
import { MdOutlinePayment } from "react-icons/md";
import { PiUserList } from "react-icons/pi";
// import { MdOutlineAirlineSeatIndividualSuite } from "react-icons/md";
// import { AiOutlineBank } from "react-icons/ai";
import { RiAuctionLine, RiGalleryView2, RiBankCardLine } from "react-icons/ri";
// import { GrResources } from "react-icons/gr";

const NavConfig = [
  {
    id: 1,
    route: "/home",
    name: "Home",
    icon: <IoHomeOutline />,
    submenu: [
      { id: 31, route: "/development/groups", text: "Groups" },
      { id: 32, route: "/development/application", text: "Application" },
    ],
  },
  {
    id: 2,
    route: "/ceoDashboard",
    name: "Ceo Dashboard",
    icon: <RiGalleryView2 />,
  },
  {
    id: 3,
    route: "/development",
    name: "Development",
    icon: <IoConstructOutline />,
    submenu: [
      { id: 33, route: "/development/groups", text: "Groups" },
      { id: 34, route: "/development/application", text: "Application" },
      { id: 35, route: "/development/proposed", text: "Proposed" },
      { id: 36, route: "/development/reports", text: "Reports" },
    ],
  },
  {
    id: 4,
    route: "/hr",
    name: "HR Section",
    icon: <FaUser />,
    submenu: [{ id: 37, route: "/hr", text: "Empolyee Details" }],
  },
  {
    id: 5,
    route: "/collection",
    name: "Collection",
    icon: <HiOutlineCollection />,
  },
  { id: 6, route: "/auction", name: "Auction", icon: <RiAuctionLine /> },
  { id: 7, route: "/payment", name: "Payment", icon: <MdOutlinePayment /> },
  { id: 8, route: "/userList", name: "UserList", icon: <PiUserList /> },

  { id: 9, route: "/auction", name: "Auction", icon: <RiAuctionLine /> },
  { id: 10, route: "/paymesnt", name: "Payment", icon: <MdOutlinePayment /> },
];

export default NavConfig;
