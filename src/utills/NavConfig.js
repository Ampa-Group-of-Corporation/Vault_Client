import React from "react";
import { TbHomeFilled } from "react-icons/tb";
import { MdOutlineAddBusiness, MdAccountTree, MdAccountBalance } from "react-icons/md";
import { GiReceiveMoney ,GiPayMoney, GiTakeMyMoney, GiThroneKing } from "react-icons/gi";
import { RiSecurePaymentFill,RiDeviceRecoverLine } from "react-icons/ri";
import Cookies from "universal-cookie";

const cookies = new Cookies();
const role = cookies.get("emp_role");

const development = [
  "Senior Manager-Development",
  "General Manager-Development",
  "Assistant Manager-Development",
  "Associates-Development",
  "general_manager",
  "senior_manager",
  "manager",
];

const individual = ["Senior Manager-Individual", "General Manager-Individual"];
const collection = ["Branch Manager-Collection", "Cashier-Collection"];

const auction = [
  "Senior Manager-Auction",
  "General Manager-Auction",
  "Assistant Manager-Auction",
  "Associates-Auction",
];

const payment = [
  "Senior Manager-Payment",
  "General Manager-Payment",
  "Assistant Manager-Payment",
  "Associates-Payment",
];
const suitRecovery = [
  "Senior Manager-Suit Recovery",
  "General Manager-Suit Recovery",
  "Assistant Manager-Suit Recovery",
  "Associates-Suit Recovery",
];
const accounts = [
  "Senior Manager-Accounts",
  "General Manager-Accounts",
  "Assistant Manager-Accounts",
  "Associates-Accounts",
];

const bankings = [
  "Senior Manager-Banking",
  "General Manager-Banking",
  "Assistant Manager-Banking",
  "Associates-Banking",
];

const humanResource = [
  "Senior Manager-Human Resource",
  "General Manager-Human Resource",
  "Assistant Manager-Human Resource",
  "Associates-Human Resource",
  "hr",
];

const adminResource = ["Admin", "Super Admin","admin"];

const developmentRoute = [
  {
    id: 26,
    name: "Development",
    icon: <MdOutlineAddBusiness />,
    submenu: [
      { id: 27, route: "/development/groups", text: "Groups" },
      { id: 28, route: "/development/application", text: "Application" },
      { id: 29, route: "/development/proposed", text: "Proposed" },
      { id: 30, route: "/development/reports", text: "Reports" },
      { id: 13, route: "/development/spinner", text: "Spinner" },
    ],
  },
];
const collectionRoute = [
  {
    id: 46,
    name: "Collections",
    icon: <GiReceiveMoney />    ,
    submenu: [
      { id: 47, route: "/collection/dues", text: "Dues" },
      { id: 48, route: "/collection/paid", text: "Paid" },
    ],
  },
];

const suitRecoveryRoute = [
  {
    id: 49,
    route: "/suit",
    name: "Suit",
    icon: <RiDeviceRecoverLine />,
    submenu: [
      { id: 50, route: "/suit/recovery", text: "Suit & Recovery" },
      { id: 51, route: "/suit/removal", text: "Removal" },
    ],
  },
];

const auctionRoute = [
  {
    id: 58,
    name: "Auction",
    icon: <GiPayMoney />    ,
    submenu: [
      { id: 63, route: "/auction/future", text: "Future" },
      { id: 64, route: "/auction/completed", text: "Completed" },
    ],
  },
];

const hrRoute = [
  {
    id: 2,
    name: "HR",
    icon: <GiThroneKing />,
    submenu: [
      { id: 3, route: "/hr", text: "Add Employee" },
      { id: 4, route: "/hr/employeelist", text: "Employee List" },
      { id: 5, route: "/hr/attributes", text: "Attributes" },
    ],
  },
];

const adminRoute = [
  {
    id: 7,
    name: "Development",
    icon: <MdOutlineAddBusiness />,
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
    id: 2,
    name: "HR",
    icon: <GiThroneKing />,
    submenu: [
      { id: 3, route: "/hr", text: "Add Employee" },
      { id: 4, route: "/hr/employeelist", text: "Employee List" },
      { id: 5, route: "/hr/attributes", text: "Attributes" },
    ],
  },
];

// const filterRoutesByRole = (role, roleMap) => {
//   return Object.keys(roleMap)
//     .filter((key) => roleMap[key].roles.includes(role))
//     .flatMap((key) => roleMap[key].routes);
// };

// const filterRoutesByRole = (role, roleMap) => {
//   const matchedRoutes = [];
//   for (const key in roleMap) {
//     const roles = roleMap[key].roles;
//     for (let i = 0; i < roles.length; i++) {
//       if (roles[i] === role) {
//         matchedRoutes.push(...roleMap[key].routes);
//         break;
//       }
//     }
//   }
//   return matchedRoutes;
// };

const filterRoutesByRole = (role, roleMap) => {
  // If the user is Admin or Super Admin, return all available routes
  if (adminResource.includes(role)) {
    return Object.values(roleMap).flatMap((item) => item.routes);
  }

  // Otherwise, filter routes based on the role
  return Object.keys(roleMap)
    .filter((key) => roleMap[key].roles.includes(role))
    .flatMap((key) => roleMap[key].routes);
};

const roleToRouteMap = {
  development: {
    roles: development,
    routes: [
      ...developmentRoute,
      ...collectionRoute,
      ...suitRecoveryRoute,
      ...auctionRoute,
    ],
  },
  collection: {
    roles: collection,
    routes: [...developmentRoute, ...collectionRoute],
  },
  auction: {
    roles: auction,
    routes: [
      ...developmentRoute,
      ...collectionRoute,
      ...suitRecoveryRoute,
      ...auctionRoute,
    ],
  },
  suitRecovery: { roles: suitRecovery, routes: suitRecoveryRoute },
  hrRoute: { roles: humanResource, routes: [...hrRoute] },
  adminRoute: {
    roles: adminResource,
    routes: [...adminRoute],
  },
  individualRoute: { roles: individual, routes: [] },
  paymentRoute: { roles: payment, routes: [] },
  accountsRoute: { roles: accounts, routes: [] },
  bankingsRoute: { roles: bankings, routes: [] },
};

export const navItems = [
  {
    id: 1,
    route: "/home",
    name: "Home",
    icon: <TbHomeFilled />,
  },
  ...filterRoutesByRole(role, roleToRouteMap),
];
