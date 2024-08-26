import React from "react";
import { useRoutes } from "react-router-dom";
import Login from "../components/Login/Login";
import DashboardLayout from "../pages/DashboardLayout";
import GroupSeries from "../pages/GroupSeries";
import Home from "../pages/Home";
import Dashboard from "../pages/Development/Dashboard";
import ForgetPassword from "../pages/ForgetPassword";
import Application from "../pages/Application/Application";

const Router = () => {
  return useRoutes([
    { path: "/login", element: <Login /> },
    {
      path: "/forgetPassword",
      element: <ForgetPassword />,
    },
    {
      path: "/",
      element: <DashboardLayout />,
      children: [
        { path: "groupSeries", element: <GroupSeries /> },
        { path: "home", element: <Home /> },
        {
          path: "development",
          element: <Dashboard />,
        
        },
        {
          path: "/development/application",
          element:<Application/>,
        },
      ],
    },
  ]);
};

export default Router;
