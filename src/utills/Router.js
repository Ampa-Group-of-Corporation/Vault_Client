import React from "react";
import { useRoutes, Navigate } from "react-router-dom";
import Login from "../pages/Login/Login";
import GroupSeries from "../pages/GroupSeries";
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
import ChangePassword from "../components/ChangePassword";
import Attributes from "../components/Attributes";
import Spinner from "../components/Spinner";
import GetSingleChit from "../pages/Development/GetSingleChit";

const Router = () => {
  return useRoutes([
    { path: "/login", element: <Login /> },
    { path: "/forgetPassword", element: <ForgetPassword /> },

    {
      path: "/",
      element: <ProtectedRoute />,
      children: [
        { path: "groupSeries", element: <GroupSeries /> },
        { path: "/home", element: <Home /> },
        { path: "/changePassword", element: <ChangePassword /> },
        { path: "development", element: <>Development Dashboard</> },
        { path: "development/groups", element: <Groups /> },
        { path: "development/groups/:id", element: <GetSingleChit /> },
        { path: "development/application", element: <Application /> },
        { path: "development/reports", element: <Reports /> },
        { path: "auction/future", element: <Future /> },
        { path: "auction/completed", element: <Completed /> },
        {
          path: "development/application",
          element: (
            <PrivateRoute
              allowedRoles={[
                "admin",
                "super_admin",
                "associates",
                "manager",
                "general_manager",
                "senior_manager",
              ]}
            >
              <Application />
            </PrivateRoute>
          ),
        },
        {
          path: "development/groups",
          element: (
            <PrivateRoute
              allowedRoles={[
                "admin",
                "super_admin",
                "associates",
                "manager",
                "general_manager",
                "senior_manager",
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
                "admin",
                "super_admin",
                "associates",
                "manager",
                "general_manager",
                "senior_manager",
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
                "admin",
                "super_admin",
                "associates",
                "manager",
                "general_manager",
                "senior_manager",
              ]}
            >
              <Reports />
            </PrivateRoute>
          ),
        },
        {
          path: "development/branch",
          element: (
            <PrivateRoute allowedRoles={["admin"]}>
              <Branch />
            </PrivateRoute>
          ),
        },

        {
          path: "/collection/dues",
          element: (
            <PrivateRoute
              allowedRoles={[
                "admin",
                "super_admin",
                "associates",
                "manager",
                "general_manager",
                "senior_manager",
              ]}
            >
              <Dues />
            </PrivateRoute>
          ),
        },
        {
          path: "/collection/paid",
          element: (
            <PrivateRoute
              allowedRoles={[
                "admin",
                "super_admin",
                "associates",
                "manager",
                "general_manager",
                "senior_manager",
              ]}
            >
              <Paid />
            </PrivateRoute>
          ),
        },
        {
          path: "/hr/employeeprofile",
          element: (
            <PrivateRoute
              allowedRoles={[
                "hr",
                "admin",
                "super_admin",
                "associates",
                "manager",
                "general_manager",
                "senior_manager",
              ]}
            >
              <EmployeeProfile />
            </PrivateRoute>
          ),
        },
        {
          path: "/hr/employeelist",
          element: (
            <PrivateRoute allowedRoles={["hr", "admin", "super_admin"]}>
              <EmployeeList />
            </PrivateRoute>
          ),
        },
        {
          path: "/hr",
          element: (
            <PrivateRoute allowedRoles={["hr", "admin", "super_admin"]}>
              <AddEmployee />
            </PrivateRoute>
          ),
        },
        {
          path: "/hr/attributes",
          element: (
            <PrivateRoute allowedRoles={["hr", "admin", "super_admin"]}>
              <Attributes />
            </PrivateRoute>
          ),
        },
        {
          path: "development/spinner",
          element: (
            <PrivateRoute
              allowedRoles={[
                "hr",
                "admin",
                "super_admin",
                "associates",
                "manager",
                "general_manager",
                "senior_manager",
              ]}
            >
              <Spinner />
            </PrivateRoute>
          ),
        },
        { path: "/user", element: <UserList /> },
      ],
    },
    // { path: "/404", element: <NotFoundPage /> },
    // { path: "*", element: <Navigate to="/404" replace /> },
  ]);
};

export default Router;
