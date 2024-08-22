import React, { useState, useEffect, useRef } from "react";
import "./dashboard.css";
import { Link, Outlet } from "react-router-dom";
import NavConfig from "../../utills/NavConfig";
import {
  Box,
  Button,
  Divider,
  Grid,
  IconButton,
  Menu,
  MenuItem,
} from "@mui/material";
import PopOver from "../PopOver";
import Badge from "@mui/material/Badge";
import NotificationsIcon from "@mui/icons-material/Notifications";
import Avatar from "@mui/material/Avatar";
// import BreadCrumbs from "../BreadCrumbs";
import MenuOutlinedIcon from "@mui/icons-material/MenuOutlined";
import SideBar from "../SideBarComponent";
import { width } from "@fortawesome/free-solid-svg-icons/fa0";
// import Loader from "../loader/Loader";
import primary_logo from "../assets/primary_Logo.png";
// import Loader from "../loader/Loader";
import { styled, useTheme } from "@mui/material/styles";
import MfcIcon from "../assets/Images/login-img.png";
import { Settings } from "@mui/icons-material";

const Dashboard = () => {
  const [currentMenuItem, setCurrentMenuItem] = useState("");
  const [openSubmenu, setOpenSubmenu] = useState([]);
  const [isSearchActive, setIsSearchActive] = useState(true);
  const [isOpen, setIsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [selectedSubMenu, setSelectedSubMenu] = useState([]);
  const [menu, setMenu] = useState([]);

  const arr = [
    { text: "gowtham@ampa.co.in" },
    { text: "7904244346" },
    { text: <Button>signout</Button> },
  ];
  const arr1 = [
    {
      text: (
        <div>
          <div style={{ display: "flex", justifyContent: "space-around" }}>
            <h3 style={{ color: "#fff", fontSize: 15 }}>Message(1)</h3>
            <Settings style={{ color: "#fff" }} />
          </div>
          {/* <div>
            <h2 style={{color:'#fff',fontSize:13}}>Today</h2>
          </div> */}
        </div>
      ),
    },
  ];

  const wrapperRef = useRef(null);

  const handleClickOutside = (event) => {
    if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
      setIsVisible(false);
      setOpenSubmenu(null);
      setIsOpen(false);
    }
  };

  const popoverContentStyle = {
    height: 40,
    color: "#b1d0e0",
    cursor: "pointer",
  };
  // const theme = useTheme();
  const DrawerHeader = styled("div")(({ theme }) => ({
    display: "flex",
    alignItems: "center",
    justifyContent: "flex-end",
    padding: theme.spacing(0, 1),
    // necessary for content to be below app bar
    ...theme.mixins.toolbar,
  }));
  // console.log("selected menu", selectedSubMenu);
  return (
    <main className={`dashboard-container ${isSearchActive ? "search" : ""}`}>
      {isVisible && (
        <div ref={wrapperRef}>
          <SideBar />
        </div>
      )}

      <div
        className="menu"
        style={{
          borderRadius: selectedSubMenu?.length ? "0 10px 10px 0" : "",
          width: selectedSubMenu?.length ? "200px" : "",
          color: menu?.length ? "#fff" : "",
        }}
      >
        <div style={{ position: "sticky", top: "0" }}>
          {" "}
          <div className="avatar">
            <img
              className="thumb"
              src={MfcIcon}
              // src={primary_logo}
              // style={{ minWidth: selectedSubMenu?.length ? "200px" : "",}}
              style={{ width: 120, height: 50, marginLeft: 10 }}
              alt="Avatar"
            />
            <span className="name" style={{ paddingLeft: "10px" }}>
              @MFC
            </span>
          </div>
        </div>
        <div
          className="sideBar-scroll"
          style={{
            height: "80vh",
            overflow: "auto",
          }}
        >
          {NavConfig?.map((item) => (
            <div
              key={item.id}
              onClick={() => {
                if (!item.submenu) {
                  setSelectedSubMenu([]);
                } else {
                  setSelectedSubMenu(item.submenu);
                }
              }}
            >
              <nav className="primary">
                {item.submenu ? (
                  <PopOver
                    placeMent={"right"}
                    content={selectedSubMenu}
                    contentStyle={popoverContentStyle}
                    popHoverStyle={{ width: 100 }}
                    activeIcon={
                      <Link
                        href={item.route}
                        key={item.id}
                        className={`menu-item ${
                          currentMenuItem === item.name ? "active" : ""
                        }`}
                      >
                        <span style={{ color: "rgb(228, 187, 109" }}>
                          {item.icon}
                        </span>
                        &nbsp;{" "}
                        <span
                          className="desc"
                          style={{
                            opacity: selectedSubMenu?.length ? 1 : 0,
                            visibility: selectedSubMenu?.length
                              ? "visible"
                              : "hidden",
                          }}
                        >
                          {item.name}
                        </span>
                      </Link>
                    }
                  />
                ) : (
                  <Link
                    href={item.route}
                    key={item.id}
                    className={`menu-item ${
                      currentMenuItem === item.name ? "active" : ""
                    }`}
                    style={{ marginInlineStart: "20px" }}
                  >
                    <span style={{ color: "rgb(228, 187, 109" }}>
                      {item.icon}
                    </span>
                    &nbsp;{" "}
                    <span
                      className="desc"
                      style={{
                        opacity: selectedSubMenu?.length ? 1 : 0,
                        visibility: selectedSubMenu?.length
                          ? "visible"
                          : "hidden",
                      }}
                    >
                      {item.name}
                    </span>
                  </Link>
                )}
              </nav>
              <Divider />
            </div>
          ))}
        </div>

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
              {"currentMenuItem"}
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
                  <PopOver
                    placeMent={"bottomRight"}
                    activeIcon={
                      <Badge
                        badgeContent={20}
                        color={!true ? "primary" : "error"}
                        style={{
                          marginTop: "10px",
                          fontSize: "35px",
                          cursor: "pointer",
                        }}
                      >
                        <NotificationsIcon
                          sx={{ color: "white", fontSize: 30 }}
                        />
                      </Badge>
                    }
                    content={arr1}
                  />

                  <PopOver
                    placeMent={"bottomRight"}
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
        <Box sx={{ width: "100%", height: "100vh" }} className="cont_1">
          <Box className="sidebar-content" sx={{ flexGrow: 1, p: 1 }}>
            {/* <Loader/> */}
            <DrawerHeader />
            <Outlet />
          </Box>
        </Box>
      </div>
      <style jsx>{`
        .ant-popover .ant-popover-title {
          min-width: 130px;
        }
      `}</style>
    </main>
  );
};

export default Dashboard;
