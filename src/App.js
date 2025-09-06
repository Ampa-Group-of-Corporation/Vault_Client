import React from "react";
import { BrowserRouter } from "react-router-dom";
import Router from "./utills/Router";
import { ToastContainer } from 'react-toastify';
import "./App.css";
import "react-toastify/dist/ReactToastify.css";
import { FlashProvider } from "./middleware/FlashContext";
function App() {
  return (
    <div>
      <FlashProvider>
      <BrowserRouter>
        <Router />
        <ToastContainer/>
      </BrowserRouter>
      </FlashProvider>
    </div>
  );
}

export default App;
