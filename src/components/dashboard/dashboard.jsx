import React, { useState, useEffect, useRef } from "react";
import "./dashboard.css";
import { Link, Outlet } from "react-router-dom";
import SearchComponent from "../SearchComponent";
import NavConfig from "../../utills/NavConfig";
import { Box, Button, Divider, Grid, IconButton } from "@mui/material";
import PopOver from "../PopOver";
import Badge from "@mui/material/Badge";
import NotificationsIcon from "@mui/icons-material/Notifications";
import Avatar from "@mui/material/Avatar";
import BreadCrumbs from "../BreadCrumbs";
import MenuOutlinedIcon from "@mui/icons-material/MenuOutlined";
import SideBar from "../SideBarComponent";
import Loader from "../loader/Loader";
import SubmitButton from "../Buttons/SubmitButton";

const Dashboard = () => {
  const [currentMenuItem, setCurrentMenuItem] = useState("Dashboard");

  const [isSearchActive, setIsSearchActive] = useState(true);
  const [isOpen, setIsOpen] = useState(false);
  const [mobileSideBar, setMobileSideBar] = useState(false);
  const arr = [
    { text: "gowtham@ampa.co.in" },
    { text: "7904244346" },
    { text: <Button>signout</Button> },
  ];
  const wrapperRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    document.addEventListener("click", handleClickOutside, !false);
    console.log("callingg.....")
    return () => {
      document.removeEventListener("click", handleClickOutside, false);
    };
  }, []);

  const handleClickOutside = (event) => {
    if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
      setIsVisible(false);
    }
  };
  // console.log("mobile...", isVisible);
  const [test,setTest]=useState(false)
  console.log("width is calling..",test)
  return (
    <main className={`dashboard-container ${isSearchActive ? "search" : ""}`}>
      {isVisible && (
        <div ref={wrapperRef}>
          <SideBar />
        </div>
      )}
      <div className="menu" style={{width:`${test?'200px':''}`}}>
        <div className="avatar">
          <img
            className="thumb"
            src="https://avatars.githubusercontent.com/u/30212452"
            width="60"
            alt="Avatar"
          />
          <span className="name">@georgechond</span>
        </div>
        {NavConfig.map((item) => (
          <nav className="primary" key={item.id} onClick={()=>setTest(true)}>
            <a
              href={item.route}
              key={item}
              className={
                `menu-item 
              `
                // ${
                //   currentMenuItem === item.name ? "active" : ""
                // }
              }
              onClick={() => setCurrentMenuItem(item.name)}
            >
              <span style={{color:'rgb(228, 187, 109'}}>{item.icon}</span>

              <span className="desc">{item.name}</span>
            </a>
            <Divider />
          </nav>
        ))}
        <span className="expander iconoir-arrow-right"></span>
      </div>
      <div className="topbar">
        <Grid container spacing={2} sx={{ paddingTop: "11px" }}>
          <Grid
            item
            xl={4}
            lg={4}
            md={4}
            sm={4}
            xs={4}
            style={{ paddingTop: "19px" }}
            className="menu-icon"
          >
            <IconButton onClick={() => setIsVisible(!isVisible)}>
              <MenuOutlinedIcon style={{ color: "#b1d0e0" }} />
            </IconButton>
          </Grid>
          <Grid item xl={6} lg={6} md={6} sm={4} xs={4}>
            <h1
              className="current"
              style={{ textAlign: "center", paddingTop: "10px" }}
            >
              {currentMenuItem}
            </h1>
          </Grid>
          <Grid
            item
            xl={6}
            lg={6}
            md={6}
            sm={4}
            xs={4}
            sx={{ display: "flex", justifyContent: "flex-end" }}
          >
            <nav>
              <div className="signOut">
                <Box
                  sx={{
                    display: "flex",
                  }}
                >
                  <Badge
                    badgeContent={20}
                    color={!true ? "primary" : "error"}
                    style={{
                      marginTop: "10px",
                      fontSize: "35px",
                      cursor: "pointer",
                    }}
                  >
                    <NotificationsIcon sx={{ color: "white" }} />
                  </Badge>
                  <PopOver
                    placeMent={"bottomRight"}
                    setIsOpen={setIsOpen}
                    isOpen={isOpen}
                    activeIcon={
                      <Avatar
                        alt="Remy Sharp"
                        src="/static/images/avatar/2.jpg"
                        style={{ width: "minContent" }}
                      />
                    }
                    content={arr}
                  />
                </Box>
              </div>
            </nav>
          </Grid>
        </Grid>
      </div>
      <div className="content">
        <Box 
        sx={{ width: "100%", height: "100vh" }}
         className="cont_1">
       
          <Box  className="sidebar-content">
          {/* <Loader/> */}
          {/* <SubmitButton/> */}
            <Outlet />
          </Box>
        </Box>
      </div>
   
    </main>
  );
};

export default Dashboard;
