import React, { useState, useEffect, useRef } from "react";
import "./dashboard.css";
import { Link, Outlet, useLocation } from "react-router-dom";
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
import { styled, useTheme } from "@mui/material/styles";
import MfcIcon from "../assets/Images/login-img.png";
import { Settings } from "@mui/icons-material";

const Dashboard = () => {
  const [currentMenuItem, setCurrentMenuItem] = useState("");
  const [isSearchActive, setIsSearchActive] = useState(true);
  const [selectedSubMenu, setSelectedSubMenu] = useState([]);
  const [menu, setMenu] = useState([]);
  const [isSidebarVisible, setIsSidebarVisible] = useState(false);
  const [scrollTop, setScrollTop] = useState(0);
  const [popoverRef, setPopoverRef] = useState(null);
  const { pathname } = useLocation();
  const scrollTopRef = useRef(null);
  const sidebarRef = useRef(null);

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

  // console.log("popoverRef...", popoverRef?.current);
  // useEffect(() => {
  //   const handleClickOutside = (event) => {
  //     if (sidebarRef.current && !sidebarRef.current.contains(event.target)) {
  //       setSelectedSubMenu([]);
  //     }
  //   };
  //   document.addEventListener("mousedown", handleClickOutside);
  //   return () => {
  //     document.removeEventListener("mousedown", handleClickOutside);
  //   };
  // }, [sidebarRef]);

  useEffect(() => {
    const handleScroll = () => {
      const scrollToTop = scrollTopRef.current.scrollTop;
      setScrollTop(Math.floor(scrollToTop));
    };
    const sidebarElement = scrollTopRef.current;
    if (sidebarElement) {
      sidebarElement.addEventListener("scroll", handleScroll);
    }
    return () => {
      if (sidebarElement) {
        sidebarElement.removeEventListener("scroll", handleScroll);
      }
    };
  }, []);

  const handleMenuClick = (item) => {
    if (item.submenu) {
      const isAlreadyOpen = selectedSubMenu === item.submenu;
      if (!isAlreadyOpen) {
        setSelectedSubMenu(item.submenu);
      }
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

  return (
    <main className={`dashboard-container ${isSearchActive ? "search" : ""}`}>
      {isSidebarVisible && (
        <div>
          <SideBar />
        </div>
      )}

      <div
        ref={sidebarRef}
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
              style={{ width: 120, height: 50, marginLeft: 2 }}
              alt="Avatar"
            />
            <span className="name" style={{ paddingLeft: "10px" }}>
              @MFC
            </span>
          </div>
        </div>
        <div
          className="sideBar-scroll"
          ref={scrollTopRef}
          style={{
            height: "80vh",
            overflow: "auto",
          }}
        >
          {NavConfig?.map((item, index) => (
            <div key={item.id} onClick={() => handleMenuClick(item)}>
              <nav className="primary">
                {item.submenu ? (
                  <PopOver
                    placeMent={"right"}
                    content={selectedSubMenu}
                    contentStyle={popoverContentStyle}
                    popHoverStyle={{ width: 100 }}
                    pathName={pathname}
                    scrollTop={scrollTop}
                    setPopoverRef={setPopoverRef}
                    // isOpen={close}
                    setSelectedSubMenu={setSelectedSubMenu}
                    activeIcon={
                      <Link
                        href={item.route}
                        key={item.id}
                        className={`menu-item ${
                          currentMenuItem === item.name ? "active" : ""
                        }`}
                        onClick={() => {
                          setCurrentMenuItem(item.route);
                        }}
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
                    onClick={() => {
                      if (pathname === item.route) {
                        setSelectedSubMenu([]);
                      }
                    }}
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
            <IconButton onClick={() => setIsSidebarVisible(!isSidebarVisible)}>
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
                    setPopoverRef={setPopoverRef}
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
                    setPopoverRef={setPopoverRef}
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
