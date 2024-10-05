import React from "react";
import { FaUser } from "react-icons/fa";
import { HiOutlineCollection } from "react-icons/hi";
import { IoConstructOutline, IoHomeOutline } from "react-icons/io5";
import { MdOutlinePayment } from "react-icons/md";
import { PiUserList } from "react-icons/pi";
import { RiAuctionLine, RiGalleryView2 } from "react-icons/ri";

const NavConfig = [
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
    submenu:[
      // { id: 28, route: "/ceoDashboard/", text: "Business Chart " },
       { id: 28, route: "/ceoDashboard/", text: "Main Ceodashboard" },
      // { id: 29, route: "/ceoDashboard/defaultRateChart",text: "DefaultRate Chart"},
      // { id: 30, route: "/ceoDashboard/collectionBarChart",text: "CollectionBar Chart"},
      // { id: 31, route: "/ceoDashboard/paymentsDoughnutChart",text: "PaymentsDoughnut Chart"},
      // { id: 32, route: "/ceoDashboard/executivePerformanceChart",text:"ExecutivePerformance Chart"},
    ]
 
  },
  {
    id: 3,
    route: "/development",
    name: "Development",
    icon: <IoConstructOutline />,
    submenu: [
      { id: 33, route: "/development/groups", text: "Groups" },
      { id: 34, route: "/development/application", text: "Application" },
      { id: 35, route: "/development/", text: "Proposed" },
      { id: 36, route: "/development/reports", text: "Reports" },
    ],
  },
  {
    id: 4,
    route: "/hr",
    name: "HR Section",
    icon: <FaUser />,
    submenu: [
      { id: 37, route: "/hr", text: "Add Empolyee" },
      { id: 38, route: "/hr/employeelist", text: "Employee List" },
    ],
  },
  {
    id: 5,
    route: "/collection",
    name: "Collection",
    icon: <HiOutlineCollection />,
  },
  { id: 6, route: "/auction", name: "Auction", icon: <RiAuctionLine /> },
  { id: 7, route: "/payment", name: "Payment", icon: <MdOutlinePayment /> },
  { id: 8, route: "/user List", name: "User List", icon: <PiUserList /> },
  { id: 9, route: "/auction", name: "Auction", icon: <RiAuctionLine /> },
  { id: 10, route: "/paymesnt", name: "Payment", icon: <MdOutlinePayment /> },
];

export default NavConfig;
