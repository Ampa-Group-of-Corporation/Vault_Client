import React from "react";
import { useRoutes, Navigate } from "react-router-dom";
import Login from "../pages/Login/Login";
import Home from "../pages/Home";
import Application from "../pages/Development/Application";
import NotFoundPage from "../components/404";
import Reports from "../components/Reports";
import Groups from "../components/Groups";
import AddEmployee from "../components/AddEmployee";
import EmployeeList from "../components/EmployeeList";
import ForgetPassword from "../pages/Login/ForgetPassword";
import Dues from "../pages/Collection/Dues";
import Paid from "../pages/Collection/Paid";
import Future from "../pages/Auction/Future";
import Completed from "../pages/Auction/Completed";
import ProtectedRoute from "./ProtectedRoute";
import PrivateRoute from "./PrivateRoute";
import UserList from "../pages/User/UserList";
import Proposed from "../components/Proposed";
import EmployeeProfile from "../components/EmployeeProfile";
import Branch from "../components/Branch";
import Attributes from "../components/Attributes";
import Spinner from "../components/Spinner";
import GetSingleChit from "../pages/Development/GetSingleChit";
import ChangePassword from "../components/ChangePassword";
// import DashboardLayout from "../pages/DashboardLayout";

const Router = () => {
  const development = [
    "Senior Manager-Development",
    "General Manager-Development",
    "Assistant Manager-Development",
    "Associates-Development",
    "general_manager",
    "senior_manager",
    "manager",
  ];

  const collection = ["Branch Manager-Collection", "Cashier-Collection"];

  const auction = [
    "Senior Manager-Auction",
    "General Manager-Auction",
    "Assistant Manager-Auction",
    "Associates-Auction",
  ];

  const individual = [
    "Senior Manager-Individual",
    "General Manager-Individual",
  ];

  const humanResource = [
    "Senior Manager-Human Resource",
    "General Manager-Human Resource",
    "Assistant Manager-Human Resource",
    "Associates-Human Resource",
    "hr",
  ];

  const adminRoute = ["Admin", "Super Admin","admin"];

  return useRoutes([
    { path: "/login", element: <Login /> },
    { path: "/forgetPassword", element: <ForgetPassword /> },

    {
      path: "/",
      // element: <ProtectedRoute />,
      element:<DashboardLayout/>,
      children: [
        // { path: "groupSeries", element: <GroupSeries /> },
        { path: "/home", element: <Home /> },
        { path: "/changePassword", element: <ChangePassword /> },
        // { path: "development", element: <>Development Dashboard</> },
        // { path: "development/groups", element: <Groups /> },
        // { path: "development/application", element: <Application /> },
        // { path: "development/reports", element: <Reports /> },
        // { path: "auction/future", element: <Future /> },
        // { path: "auction/completed", element: <Completed /> },
        {
          path: "development/application",
          element: (
            <PrivateRoute
              allowedRoles={[
                ...development,
                ...individual[1],
                ...collection,
                ...auction,
                ...adminRoute,
              ]}
            >
              <Application />
            </PrivateRoute>
          ),
        },
        {
          path: "development/groups/:id",
          element: (
            <PrivateRoute
              allowedRoles={[
                ...development,
                ...individual[1],
                ...collection,
                ...auction,
                ...adminRoute,
              ]}
            >
              <GetSingleChit />
            </PrivateRoute>
          ),
        },
        {
          path: "development/groups",
          element: (
            <PrivateRoute
              allowedRoles={[
                ...development,
                ...individual[1],
                ...collection,
                ...auction,
                ...adminRoute,
              ]}
            >
              <Groups />
            </PrivateRoute>
          ),
        },
        {
          path: "development/proposed",
          element: (
            <PrivateRoute
              allowedRoles={[
                ...development,
                ...individual[1],
                ...collection,
                ...auction,
                ...adminRoute,
              ]}
            >
              <Proposed />
            </PrivateRoute>
          ),
        },
        {
          path: "development/reports",
          element: (
            <PrivateRoute
              allowedRoles={[
                ...development,
                ...individual[1],
                ...collection,
                ...auction,
                ...adminRoute,
              ]}
            >
              <Reports />
            </PrivateRoute>
          ),
        },
        {
          path: "development/branch",
          element: (
            <PrivateRoute allowedRoles={[...adminRoute]}>
              <Branch />
            </PrivateRoute>
          ),
        },

        {
          path: "/collection/dues",
          element: (
            <PrivateRoute
              allowedRoles={[...collection, ...development, ...auction]}
            >
              <Dues />
            </PrivateRoute>
          ),
        },
        {
          path: "/collection/paid",
          element: (
            <PrivateRoute
              allowedRoles={[...collection, ...development, ...auction]}
            >
              <Paid />
            </PrivateRoute>
          ),
        },
        {
          path: "auction/future",
          element: (
            <PrivateRoute
              allowedRoles={[...auction, ...collection, ...development]}
            >
              <Future />
            </PrivateRoute>
          ),
        },
        {
          path: "auction/completed",
          element: (
            <PrivateRoute
              allowedRoles={[...auction, ...collection, ...development]}
            >
              <Completed />
            </PrivateRoute>
          ),
        },
        {
          path: "/hr/employeeprofile",
          element: (
            <PrivateRoute
              allowedRoles={[
                ...humanResource,
                ...development,
                ...individual[1],
                ...collection,
                ...auction,
                ...adminRoute,
              ]}
            >
              <EmployeeProfile />
            </PrivateRoute>
          ),
        },
        {
          path: "/hr/employeelist",
          element: (
            <PrivateRoute allowedRoles={[...humanResource, ...adminRoute]}>
              <EmployeeList />
            </PrivateRoute>
          ),
        },
        {
          path: "/hr",
          element: (
            <PrivateRoute allowedRoles={[...humanResource, ...adminRoute]}>
              <AddEmployee />
            </PrivateRoute>
          ),
        },
        {
          path: "/hr/attributes",
          element: (
            <PrivateRoute allowedRoles={[...adminRoute, ...humanResource]}>
              <Attributes />
            </PrivateRoute>
          ),
        },
        {
          path: "development/spinner",
          element: (
            <PrivateRoute
              allowedRoles={[...development, ...individual[1], ...collection]}
            >
              <Spinner />
            </PrivateRoute>
          ),
        },
        { path: "/user", element: <UserList /> },
      ],
    },
    { path: "/404", element: <NotFoundPage /> },
    { path: "*", element: <Navigate to="/404" replace /> },
  ]);
};

export default Router;
