import React from "react";
import { BrowserRouter } from "react-router-dom";
import Router from "./utills/Router";
import { ToastContainer } from 'react-toastify';
import "./App.css";
import "react-toastify/dist/ReactToastify.css";
function App() {
  return (
    <div>
      <BrowserRouter>
    
        <Router />
        <ToastContainer/>
       
      </BrowserRouter>
    </div>
  );
}

export default App;
