import React from "react";
import { useRoutes, Redirect, Navigate } from "react-router-dom";
import Login from "../pages/Login/Login";
import DashboardLayout from "../pages/DashboardLayout";
import GroupSeries from "../pages/GroupSeries";
import Home from "../pages/Home";
import Dashboard from "../pages/Development/Dashboard";
import Application from "../pages/Application/Application";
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

const Router = () => {  



  return useRoutes([
    { path: "/login", element: <Login /> },
    { path: "/forgetPassword", element: <ForgetPassword /> },
    
    {
      path: "/",
      element:<ProtectedRoute />,
      children: [
        { path: "groupSeries", element: <GroupSeries /> },
        { path: "/home", element: <Home /> },


              { path: "development", element:<>Development Dashboard</> },
              { path: "development/groups", element: <Groups /> },
              { path: "development/application", element: <Application /> },
              { path: "development/reports", element: <Reports /> },
              { path: "auction/future", element: <Future /> },
              { path: "auction/completed", element: <Completed /> },        
        {
          path: "/hr",
          element: <AddEmployee />,
        },
        {
          path: "/hr/employeelist",
          element: <EmployeeList />,
        },
        {
          path: "/collection/dues",
          element: <Dues/>,
        },
        {
          path: "/collection/paid",
          element: <Paid/>,
        },
        { path: "development/application", element: <Application /> },
      ],
    },
    { path: "/404", element: <NotFoundPage /> },
    { path: "*", element: <Navigate to="/404" replace /> },
  ]);
};

export default Router;
