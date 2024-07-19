import React, { useState, useEffect } from "react";
import "./dashboard.css";
import { Outlet } from "react-router-dom";

const Dashboard = () => {
  const [currentMenuItem, setCurrentMenuItem] = useState("Dashboard");

  const [isSearchActive, setIsSearchActive] = useState(false);

  return (
    <main className={`container ${isSearchActive ? "search" : ""}`}>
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
          {[
            "Dashboard",
            "Reports",
            "Stats",
            "Cart",
            "Clients",
            "Analytics",
            "Settings",
          ].map((item) => (
            <a
              href="#"
              key={item}
              className={`menu-item ${
                currentMenuItem === item ? "active" : ""
              }`}
              onClick={() => setCurrentMenuItem(item)}
            >
              <span className={`iconoir-${item.toLowerCase()}`}></span>
              <span className="desc">{item}</span>
            </a>
          ))}
        </nav>
        <span className="expander iconoir-arrow-right"></span>
      </div>
      <div className="topbar">
        <h1 className="current">{currentMenuItem}</h1>
        <span
          className="search"
          onClick={() => setIsSearchActive(!isSearchActive)}
        >
          <label>
            <span className="iconoir-search"></span>
          </label>
          <input className="bar" type="text" placeholder="Search..." />
        </span>
        <nav>
          {["Orders", "Clients", "Sections", "Products"].map((item) => (
            <a href="#" key={item} className="menu-item">
              {item}
            </a>
          ))}
        </nav>
      </div>
      <div className="dashboard">
        <Outlet />
      </div>
    </main>
  );
};

export default Dashboard;
