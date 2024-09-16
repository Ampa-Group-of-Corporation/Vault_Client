import React from "react";
import { useRoutes,Redirect,Navigate } from "react-router-dom";
import Login from "../components/Login/Login";
import DashboardLayout from "../pages/DashboardLayout";
import GroupSeries from "../pages/GroupSeries";
import Home from "../pages/Home";
import Dashboard from "../pages/Development/Dashboard";
// import ForgetPassword from "../pages/ForgetPassword";
import Application from "../pages/Application/Application";
// import Development from "../components/Development";
// import Collections from "../components/Collections";
// import Auctions from "../components/Auctions";
// import PaymentSection from "../components/PaymentSection";
// import UserList from "../components/UserList";
// import Application from "../components/Application";
import NotFoundPage from "../components/404";
import Reports from "../components/Reports";
import EmployeeDetails from "../components/EmployeeDetails";
import Groups from "../components/Groups";


const Router = () => {
  return useRoutes([
    { path: "/login", element: <Login /> },
    
    // {
    //   path: "/forgetPassword",
    //   element: <ForgetPassword />,
    // },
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
          path: "/development/groups",
          element:<Groups/>,
        },
        {
          path: "/development/application",
          element:<Application/>,
        },
        {
          path: "/development/reports",
          element:<Reports/>,
        },
        {
          path: "/hr",
          element:<EmployeeDetails/>,
        },
        // {
        //   element: <Development />,
        // },
        { path: "development/application", element: <Application />  },
        // { path: "Collections", element: <Collections /> },
        // { path: "Auctions", element: <Auctions /> },
        // { path: "PaymentSection", element: <PaymentSection /> },
        // { path: "UserList", element: <UserList /> },
        { path: "*", element: <Navigate to="/404" replace /> },
      ],
    },
    { path: "/404", element: <NotFoundPage /> },
    { path: "*", element: <Navigate to="/404" replace /> },
  ]);
};

export default Router;
