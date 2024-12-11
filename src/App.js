import React from "react";
import { BrowserRouter } from "react-router-dom";
import Router from "./utills/Router";
import { ToastContainer } from 'react-toastify';
import "./App.css";
import "react-toastify/dist/ReactToastify.css";
import { GlobalDataProvider } from "./redux/GlobalDataContext"
function App() {
  return (
    <div>
      <BrowserRouter>
       <GlobalDataProvider>
        <Router />
        <ToastContainer/>
        </GlobalDataProvider>
      </BrowserRouter>
    </div>
  );
}

export default App;
