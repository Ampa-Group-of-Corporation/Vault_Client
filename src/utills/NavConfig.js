import React from "react";
import { TbHomeFilled } from "react-icons/tb";
import { MdOutlineAddBusiness, MdAccountTree } from "react-icons/md";
import { FaUser, FaUsers } from "react-icons/fa";
import { GiReceiveMoney, GiPayMoney, GiThroneKing } from "react-icons/gi";
import { RiSecurePaymentFill, RiDeviceRecoverLine } from "react-icons/ri";
import AccountBalanceIcon from "@mui/icons-material/AccountBalance";
import Cookies from "universal-cookie";
import local from "../utills/LocalDatabase";
import { Support } from "@mui/icons-material";
import AccountBoxIcon from "@mui/icons-material/AccountBox";
import { GrDocumentCloud } from "react-icons/gr";

const cookies = new Cookies();
const role = cookies.get("emp_role");

const adminRoutes = [
  {
    id: 4,
    route: "/ceo",
    name: "CEO Dashboard",
    icon: <MdAccountTree />,
    submenu: [
      { id: 8, route: "/ceo/analytics", text: "Analytics" },
      { id: 9, route: "/ceo/pendings", text: "Pending" },
      { id: 10, route: "/ceo/canvasserperform", text: "Canvasser Peroform" },
      { id: 11, route: "/ceo/payments", text: "Payment" },
      { id: 12, route: "/ceo/collection", text: "Collection" },
      { id: 13, route: "/ceo/defaultrate", text: "Default Rate" },
      { id: 14, route: "/ceo/business", text: "Business" },
      { id: 15, route: "/ceo/legalissue", text: "Legal Issue" },
    ],
  },
];

const developmentRoute = [
  {
    id: 26,
    name: "Development",
    icon: <MdOutlineAddBusiness />,
    submenu: [
      { id: 27, route: "/development/groups", text: "Groups" },
      { id: 28, route: "/development/application", text: "Application" },
      { id: 29, route: "/development/proposed", text: "Proposed" },
    ],
  },
];

const collectionRoute = [
  {
    id: 46,
    name: "Collections",
    icon: <GiReceiveMoney />,
    submenu: [
      { id: 47, route: "/collection/dues", text: "Dues" },
      { id: 48, route: "/collection/paid", text: "Paid" },
      // { id: 49, route: "/collection/editlogs", text: "Edit Logs" },
    ],
  },
];

const individualRoute = [
  {
    id: 70,
    name: "Individual",
    icon: <GiReceiveMoney />,
    submenu: [{ id: 71, route: "/individual/charge", text: "Charge" }],
  },
];

const suitRecoveryRoute = [
  {
    id: 49,
    route: "/suit",
    name: "Suits-Individual",
    icon: <RiDeviceRecoverLine />,
    submenu: [
      { id: 50, route: "/suit/recovery", text: "Suit & Recovery" },
      { id: 51, route: "/suit/removal", text: "Removal" },
      { id: 52, route: "/suit/removal/payment", text: "Removal Payment" },
      { id: 53, route: "/individual/charge", text: "Charge" },
      { id: 54, route: "/individual/dividend", text: "Dividend" },
    ],
  },
];

const bankingRoute = [
  {
    id: 79,
    route: "/banking",
    name: "Banking",
    icon: <RiDeviceRecoverLine />,
    submenu: [
      { id: 80, route: "/banking/banking", text: "Banking" },
      { id: 81, route: "/banking/branchbank", text: "Branch Bank" },
    ],
  },
];

const auctionRoute = [
  {
    id: 58,
    name: "Auction",
    icon: <GiPayMoney />,
    submenu: [
      { id: 59, route: "/auction/future", text: "Future" },
      { id: 60, route: "/auction/completed", text: "Completed" },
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
      // ...(role !== "Assistant Manager-Human Resource"
      //   ? [{ id: 3, route: "/hr", text: "Add Employee" }]
      //   : []),
      { id: 4, route: "/hr/employeelist", text: "Employee List" },
      { id: 5, route: "/hr/attributes", text: "Attributes" },
      { id: 6, route: "/hr/branch", text: "Branch" },
    ],
  },
];

const paymentRoute = [
  {
    id: 65,
    name: "Payment",
    icon: <RiSecurePaymentFill />,
    submenu: [
      { id: 66, route: "/payment/dues", text: "Dues" },
      { id: 67, route: "/payment/paid", text: "Paid" },
      { id: 68, route: "/payment/surety", text: "Surety" },
      { id: 69, route: "/payment/paymentcharge", text: "Payment Charge" },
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
    ],
  },
];

const accountsRoute = [
  {
    id: 5,
    name: "Accounts",
    icon: <AccountBoxIcon />,
    submenu: [
      { id: 16, route: "/account/headers", text: "Headers" },
      { id: 17, route: "/account/transaction", text: "Transactions" },
      { id: 18, route: "/account/generalledger", text: "General Ledger" },
      { id: 19, route: "/account/foremanprofit", text: "Foreman Profit" },
      { id: 20, route: "/account/trialbalance", text: "Trial Balance" },
      { id: 21, route: "/account/profit", text: "Profit & Loss" },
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
      ...suitRecoveryRoute.map((route) => ({
        ...route,
        submenu: route.submenu?.filter((item) => item.id === 51),
      })),
      ...paymentRoute.map((route) => ({
        ...route,
        submenu: route.submenu?.filter((item) => item.id === 68),
      })),
      ...auctionRoute.map((route) => ({
        ...route,
        submenu: route.submenu?.filter((item) => item.id === 60),
      })),
      ...accountsRoute,
    ],
  },
  collection: {
    roles: local.collection,
    routes: [
      ...developmentRoute,
      ...collectionRoute,
      ...paymentRoute.map((route) => ({
        ...route,
        submenu: route.submenu?.filter((item) =>
          [66, 67, 68].includes(item.id),
        ),
      })),
      ...suitRecoveryRoute.map((route) => ({
        ...route,
        submenu: route.submenu?.filter((item) => item.id == 52),
      })),
      // ...individualRoute,
      ...auctionRoute.map((route) => ({
        ...route,
        submenu: route.submenu?.filter((item) => item.id === 60),
      })),
    ],
  },
  individual: {
    roles: local.individual,
    routes: [
      ...developmentRoute,
      ...collectionRoute,
      ...suitRecoveryRoute,
      ...paymentRoute,
      ...auctionRoute.map((route) => ({
        ...route,
        submenu: route.submenu?.filter((item) => [60].includes(item.id)),
      })),
    ],
  },
  auction: {
    roles: local.auction,
    routes: [
      ...developmentRoute,
      ...collectionRoute,
      // ...suitRecoveryRoute,
      ...auctionRoute,
      // ...paymentRoute,
      // ...individualRoute
    ],
  },
  suitRecoveryRoute: {
    roles: local.suitRecovery,
    routes: [
      ...developmentRoute,
      ...collectionRoute,
      ...suitRecoveryRoute,
      // ...individualRoute,
      ...paymentRoute,
      ...auctionRoute.map((route) => ({
        ...route,
        submenu: route.submenu?.filter((item) => [60].includes(item.id)),
      })),
    ],
  },
  hrRoute: {
    roles: local.humanResource,
    routes: [...hrRoute, ...bankingRoute, ...collectionRoute, ...adminRoute],
  },
  adminRoute: {
    roles: local.adminResource,
    routes: [
      ...developmentRoute,
      ...collectionRoute,
      ...suitRecoveryRoute,
      ...auctionRoute,
      ...bankingRoute,
      ...paymentRoute,
      ...hrRoute,
      ...adminRoutes,
      ...accountsRoute,
    ],
  },
  // individualRoute: { roles: local.individual, routes: [...individualRoute] },
  paymentRoute: {
    roles: local.payment,
    routes: [
      ...developmentRoute,
      ...paymentRoute,
      // ...suitRecoveryRoute,
      ...suitRecoveryRoute.map((route) => ({
        ...route,
        submenu: route.submenu?.filter((item) => [51, 52].includes(item.id)),
      })),
      ...collectionRoute,
      ...auctionRoute.map((route) => ({
        ...route,
        submenu: route.submenu?.filter((item) => [60].includes(item.id)),
      })),
    ],
  },
  accountsRoute: {
    roles: local.accounts,
    routes: [
      ...accountsRoute,
      ...developmentRoute,
      ...collectionRoute,
      ...suitRecoveryRoute,
      ...auctionRoute.map((route) => ({
        ...route,
        submenu: route.submenu?.filter((item) => [60].includes(item.id)),
      })),
      ...bankingRoute,
      ...paymentRoute,
    ],
  },
  bankingsRoute: {
    roles: local.bankings,
    routes: [
      ...developmentRoute.map((route) => ({
        ...route,
        submenu: route.submenu?.filter((item) => item.id == 27),
      })),
      ...bankingRoute,
      ...paymentRoute,
      ...suitRecoveryRoute.map((route) => ({
        ...route,
        submenu: route.submenu?.filter((item) => item.id == 52),
      })),
    ],
  },
};

export const navItems = [
  {
    id: 1,
    route: "/",
    name: "Home",
    icon: <TbHomeFilled />,
  },
  ...filterRoutesByRole(role, roleToRouteMap),
  {
    id: 2,
    route: "/user",
    name: "User",
    icon: <FaUsers />,
  },
  {
    id: 3,
    route: "/reports",
    name: "Reports",
    icon: <GrDocumentCloud />,
  },
  {
    id: 4,
    route: "/canvasser",
    name: "Canvasser",
    icon: <FaUser />,
  },
  // {
  //   id: 5,
  //   route: "/banking",
  //   name: "Banking",
  //   icon: <AccountBalanceIcon />,
  // },
  // {
  //   id: 6,
  //   route: "/technical",
  //   name: "Technical Support",
  //   icon: <Support />,
  // },
];
