import React from "react";
import { useRoutes } from "react-router-dom";
import Login from "../components/Login/Login";
import DashboardLayout from "../pages/DashboardLayout";
import GroupSeries from "../pages/GroupSeries";

const Router = () => {
  return useRoutes([
    { path: "/", element: <Login /> },
    {
      path: "/dashboard",
      element: <DashboardLayout />,
      children: [{ path: "/dashboard/groupSeries", element: <GroupSeries /> }],
    },
  ]);
};

export default Router;
