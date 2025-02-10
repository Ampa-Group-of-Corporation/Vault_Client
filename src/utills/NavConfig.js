import React from "react";
import { TbHomeFilled } from "react-icons/tb";
import { MdOutlineAddBusiness} from "react-icons/md";
import { GiReceiveMoney ,GiPayMoney, GiThroneKing } from "react-icons/gi";
import { RiDeviceRecoverLine } from "react-icons/ri";
import Cookies from "universal-cookie";
import local from "../utills/LocalDatabase"

const cookies = new Cookies();
const role = cookies.get("emp_role");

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

const paymentRoute = [
  {
    id: 65,
    name: "Payment",
    icon: <GiReceiveMoney />    ,
    submenu: [
      { id: 66, route: "/payment/dues", text: "Dues" },
      { id: 67, route: "/payment/paid", text: "Paid" },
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

const filterRoutesByRole = (role, roleMap) => {
  return Object.keys(roleMap)
    .filter((key) => roleMap[key].roles.includes(role))
    .flatMap((key) => roleMap[key].routes);
};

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



const roleToRouteMap = {
  development: {
    roles: local.development,
    routes: [
      ...developmentRoute,
      ...collectionRoute,
      ...suitRecoveryRoute,
      ...auctionRoute,
    ],
  },
  collection: {
    roles: local.collection,
    routes: [...developmentRoute, ...collectionRoute],
  },
  auction: {
    roles: local.auction,
    routes: [
      ...developmentRoute,
      ...collectionRoute,
      ...suitRecoveryRoute,
      ...auctionRoute,
      ...paymentRoute
    ],
  },
  suitRecovery: { roles: local.suitRecovery, routes: suitRecoveryRoute },
  hrRoute: { roles: local.humanResource, routes: [...hrRoute] },
  adminRoute: {
    roles: local.adminResource,
    routes: [...adminRoute],
  },
  individualRoute: { roles: local.individual, routes: [] },
  paymentRoute: { roles: local.payment, routes: [...paymentRoute] },
  accountsRoute: { roles: local.accounts, routes: [] },
  bankingsRoute: { roles: local.bankings, routes: [] },
};

export const navItems = [
  {
    id: 1,
    route: "/",
    name: "Home",
    icon: <TbHomeFilled />,
  },
  ...filterRoutesByRole(role, roleToRouteMap),
];
