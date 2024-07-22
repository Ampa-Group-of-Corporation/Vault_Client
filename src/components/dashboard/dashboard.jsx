import React, { useState, useEffect } from "react";
import "./dashboard.css";
import { Outlet } from "react-router-dom";
import SearchComponent from "../SearchComponent";
import NavConfig from "../../utills/NavConfig";
import { Box } from "@mui/material";

const Dashboard = () => {
  const [currentMenuItem, setCurrentMenuItem] = useState("Dashboard");

  const [isSearchActive, setIsSearchActive] = useState(true);

  return (
    <main className={`dashboard-container ${isSearchActive ? "search" : ""}`}>
      <div className="menu">
        <div className="avatar">
          <img
            className="thumb"
            src="https://avatars.githubusercontent.com/u/30212452"
            width="60"
            alt="Avatar"
          />
          <span className="name">@georgechond</span>
        </div>
        <nav className="primary">
          {NavConfig.map((item) => (
            <a
              href="#"
              key={item}
              className={
                `menu-item 
              `
                // ${
                //   currentMenuItem === item.name ? "active" : ""
                // }
              }
              onClick={() => setCurrentMenuItem(item)}
            >
              <span>{item.icon}</span>
              {/* className={`iconoir-${item.name.toLowerCase()}`} */}
              <span className="desc">{item.name}</span>
            </a>
          ))}
        </nav>
        <span className="expander iconoir-arrow-right"></span>
      </div>
      <div className="topbar">
        <SearchComponent setIsActive={setIsSearchActive} />
        <h1 className="current">{currentMenuItem}</h1>

        <nav>
          {["Orders", "Clients", "Sections", "Products"].map((item) => (
            <a href="#" key={item} className="menu-item">
              {item}
            </a>
          ))}
        </nav>
      </div>
      <div className="content">
        <Box sx={{ width: "100%", height: "100vh" }}>
          <Outlet />
        </Box>
      </div>
    </main>
  );
};

export default Dashboard;
