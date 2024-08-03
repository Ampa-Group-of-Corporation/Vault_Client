import React from "react";
import { HiOutlineCollection } from "react-icons/hi";
import { IoConstructOutline, IoHomeOutline } from "react-icons/io5";
import { MdOutlinePayment } from "react-icons/md";
import { PiUserList } from "react-icons/pi";
// import { MdOutlineAirlineSeatIndividualSuite } from "react-icons/md";
// import { AiOutlineBank } from "react-icons/ai";
import { RiAuctionLine, RiGalleryView2,RiBankCardLine } from "react-icons/ri";
// import { GrResources } from "react-icons/gr";

const NavConfig = [
  { id: 1, route: "home", name: "Home", icon: <IoHomeOutline /> },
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
      { id: 31, route: "/development/groups", text: "Groups" },
      // { id: 32, route: "/development/application", text: "Application" },
      // { id: 33, route: "/development/transfer", text: "Transfer" },
      // { id: 34, route: "/development/proposed", text: "Proposed" },
      // { id: 35, route: "/development/removel", text: "Removel" },
      // { id: 36, route: "/development/report", text: "Report" },
    ],
  },
  {
    id: 4,
    route: "/Collections",
    name: "Collection",
    icon: <HiOutlineCollection />,
  },
  { id: 5, route: "Auctions", name: "Auction", icon: <RiAuctionLine /> },
  {
    id: 6,
    route: "PaymentSection",
    name: "Payment",
    icon: <MdOutlinePayment />,
  },
  { id: 7, route: "UserList", name: "UserList", icon: <PiUserList /> },
  // {route:'/accounts',name:"Accounts",icon:<RiBankCardLine />},
  // {route:'/suit',name:"Suit",icon:<MdOutlineAirlineSeatIndividualSuite />},

  // {route:'/bank',name:"Bank",icon:<AiOutlineBank />},
  // {route:'/hr',name:"Hr",icon:<GrResources />},
  // {route:'/bank',name:"one",icon:<AiOutlineBank />},
  // {route:'/hr',name:"two",icon:<GrResources />},
];

export default NavConfig;
