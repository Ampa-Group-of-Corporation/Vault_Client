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

const Router = () => {  

  const getEmployeeRole = localStorage.getItem("employee_Role");
  console.log("getEmployee", getEmployeeRole);

  return useRoutes([
    { path: "/login", element: <Login /> },
    { path: "/forgetPassword", element: <ForgetPassword /> },
    
    {
      path: "/",
      element: <DashboardLayout />,
      children: [
        // { path: "groupSeries", element: <GroupSeries /> },
        { path: "home", element: <Home /> },


        ...(getEmployeeRole === "senior manager" || getEmployeeRole === "general_manager"
          ? [
              { path: "development", element: <Dashboard /> },
              { path: "development/groups", element: <Groups /> },
              { path: "development/application", element: <Application /> },
              { path: "development/reports", element: <Reports /> },
            ]
          : []),
        // {
        //   path: "development",
        //   element: <Dashboard />,
        // },
        // {
        //   path: "/development/groups",
        //   element: <Groups />,
        // },
        // {
        //   path: "/development/application",
        //   element: <Application />,
        // },
        // {
        //   path: "/development/reports",
        //   element: <Reports />,
        // },
        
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
        { path: "*", element: <Navigate to="/404" replace /> },
      ],
    },
    { path: "/404", element: <NotFoundPage /> },
    { path: "*", element: <Navigate to="/404" replace /> },
  ]);
};

export default Router;
