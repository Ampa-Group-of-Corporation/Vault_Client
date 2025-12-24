import React from "react";
import { BrowserRouter } from "react-router-dom";
import Router from "./utills/Router";
import { ToastContainer } from "react-toastify";
import "./App.css";
import "react-toastify/dist/ReactToastify.css";
import { FlashProvider } from "./middleware/FlashContext";
function App() {
  console.log("App Rendered");
  return (
    <div>
      <FlashProvider>
        {/* <HashRouter> */}
        <BrowserRouter>
          <Router />
          <ToastContainer />
        </BrowserRouter>
        {/* </HashRouter> */}
      </FlashProvider>
    </div>
  );
}

export default App;
