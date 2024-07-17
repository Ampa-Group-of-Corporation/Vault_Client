
import React from 'react'
import { useRoutes } from 'react-router-dom'
import Login from '../components/Login/login'
import DashboardLayout from '../pages/DashboardLayout'

const Router = () => {
  return useRoutes([

    {path:'/',element:<Login/>},
    {path:'/dashboard',element:<DashboardLayout/>}
  ])
}

export default Router