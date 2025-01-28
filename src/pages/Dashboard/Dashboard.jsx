import React, { useState, useRef, useEffect } from "react";
import "./Dashboard.css";
import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";
import { navItems } from "../../utills/NavConfig";
import { Box, Button, Dialog, Divider, Grid, IconButton } from "@mui/material";
import Badge from "@mui/material/Badge";
import NotificationsIcon from "@mui/icons-material/Notifications";
import Avatar from "@mui/material/Avatar";
// import BreadCrumbs from "../BreadCrumbs";
import MenuOutlinedIcon from "@mui/icons-material/MenuOutlined";
import { styled, useTheme } from "@mui/material/styles";
import MfcIcon from "../../../src/components/assets/Images/login-img.png";
import { Settings } from "@mui/icons-material";
import DriveFileRenameOutlineIcon from "@mui/icons-material/DriveFileRenameOutline";
import LogoutIcon from "@mui/icons-material/Logout";
import PopOver from "../../components/PopOver";
import SideBarComponent from "../../components/SideBarComponent";
import { font_color } from "../../utills/style";
import Loader from "../../components/loader/Loader";
import { auth } from "../../utills/firebase_config";
import { instance } from "../../utills/instance";
import Cookies from "universal-cookie";
import { GiSettingsKnobs } from "react-icons/gi";
import { CgProfile } from "react-icons/cg";

const Dashboard = () => {
  const [currentMenuItem, setCurrentMenuItem] = useState("");
  const [isSearchActive, setIsSearchActive] = useState(true);
  const [selectedSubMenu, setSelectedSubMenu] = useState([]);
  const [isSidebarVisible, setIsSidebarVisible] = useState(false);
  const [scrollTop, setScrollTop] = useState(0);
  const [dulicateContent, setDulicateContent] = useState([]);
  const [route, setRoute] = useState("");
  const navigation = useNavigate();
  const { pathname } = useLocation();
  const scrollTopRef = useRef(null);
  const sidebarRef = useRef(null);
  const outSideRef = useRef(null);

  const cookies = new Cookies();

  let logoutTimer;

  const EIGHT_HOURS_IN_MS = 8 * 60 * 60 * 1000;

  const role = cookies.get("emp_role");

  const logout = async () => {
    try {
      const currentUser = auth.currentUser;
      if (!currentUser) {
        console.error("No current user is logged in");
        return;
      }
      const idToken = await currentUser.getIdToken(true);

      const response = await instance.post(
        "/logout",

        {
          headers: {
            Authorization: `Bearer ${idToken}`,
          },
        }
      );

      if (response.status === 200) {
        await auth.signOut();
        cookies.remove("emp_role");
        cookies.remove("department");
        cookies.remove("emp_id");
        localStorage.removeItem("logoutExpiry");
        navigation("/login");
      }
    } catch (error) {
      console.log("Front end error during logout...", error);
    }
  };

  //   const accessCookieAndScheduleLogout = () => {
  //     if (logoutTimer) {
  //       clearTimeout(logoutTimer);
  //     }
  //     logoutTimer = setTimeout(() => {
  //       logout();
  //     }, EIGHT_HOURS_IN_MS);
  //   };

  //  accessCookieAndScheduleLogout();

  const scheduleLogout = () => {
    const expiryTime = Date.now() + EIGHT_HOURS_IN_MS;
    localStorage.setItem("logoutExpiry", expiryTime);

    if (logoutTimer) {
      clearTimeout(logoutTimer);
    }

    logoutTimer = setTimeout(() => {
      logout();
    }, EIGHT_HOURS_IN_MS);
  };

  const checkAndAdjustLogout = () => {
    const storedExpiry = localStorage.getItem("logoutExpiry");
    if (storedExpiry) {
      const remainingTime = parseInt(storedExpiry, 10) - Date.now();

      if (remainingTime <= 0) {
        logout();
      } else {
        if (logoutTimer) {
          clearTimeout(logoutTimer);
        }

        logoutTimer = setTimeout(() => {
          logout();
        }, remainingTime);
      }
    } else {
      scheduleLogout();
    }
  };

  useEffect(() => {
    scheduleLogout();
    const handleResume = () => {
      checkAndAdjustLogout();
    };

    window.addEventListener("focus", handleResume);

    return () => {
      if (logoutTimer) {
        clearTimeout(logoutTimer);
      }
      window.removeEventListener("focus", handleResume);
    };
  }, []);

  const arr = [
    {
      id: 1,
      text: (
        <div
          style={{
            padding: "10px",
            borderRadius: "5px",
            backgroundColor: "#3e4675",
            color: "#fff",
            fontFamily: "garet",
          }}
        >
          {role === "Admin" && "Super Admin"
            ? "Admin"
            : role === "Senior Manager-Development"
            ? "Senior Manager"
            : role === "General Manager-Development"
            ? "General Manager"
            : role === "Assistant Manager-Development"
            ? "Assistant Manager"
            : role === "Associates-Development"
            ? "Associates"
            : role === "Branch Manager-Collection"
            ? "Branch Manager"
            : role === "Cashier-Collection"
            ? "Cashier-Collection"
            : role === "Senior Manager-Individual"
            ? "Senior Manager-Individual"
            : role === "General Manager-Individual"
            ? "General Manager-Individual"
            : role === "Senior Manager-Auction"
            ? "Senior Manager-Auction"
            : role === "General Manager-Auction"
            ? "General Manager-Auction"
            : role === "Assistant Manager-Auction"
            ? "Assistant Manager-Auction"
            : role === "Associates-Auction"
            ? "Associates-Auction"
            : role === "Senior Manager-Payment"
            ? "Senior Manager-Payment"
            : role === "General Manager-Payment"
            ? "General Manager-Payment"
            : role === "Assistant Manager-Payment"
            ? "Assistant Manager-Payment"
            : role === "Associates-Payment"
            ? "Associates-Payment"
            : role === "Senior Manager-Suit & Recovery"
            ? "Senior Manager-Suit & Recovery"
            : role === "General Manager-Suit & Recovery"
            ? "General Manager-Suit & Recovery"
            : role === "Assistant Manager-Suit & Recovery"
            ? "Assistant Manager-Suit & Recovery"
            : role === "Associates-Suit & Recovery"
            ? "Associates-Suit & Recovery"
            : role === "Senior Manager-Accounts"
            ? "Senior Manager-Accounts"
            : role === "General Manager-Accounts"
            ? "General Manager-Accounts"
            : role === "Assistant Manager-Accounts"
            ? "Assistant Manager-Accounts"
            : role === "Associates-Accounts"
            ? "Associates-Accounts"
            : role === "Senior Manager-Banking"
            ? "Senior Manager-Banking"
            : role === "General Manager-Banking"
            ? "General Manager-Banking"
            : role === "Assistant Manager-Banking"
            ? "Assistant Manager-Banking"
            : role === "Associates-Banking"
            ? "Associates-Banking"
            : role === "Senior Manager-Human Resource"
            ? "Senior Manager-Human Resource"
            : role === "General Manager-Human Resource"
            ? "General Manager-Human Resource"
            : role === "Assistant Manager-Human Resource"
            ? "Assistant Manager-Human Resource"
            : role === "Associates-Human Resource"
            ? "Associates-Human Resource"
            : role === "Trainee"
            ? "Trainee"
            : role === "Executives"
            ? "Executives"
            : "User"}
        </div>
      ),
    },
    {
      id: 2,
      text: (
        <Link to={"/hr/employeeprofile"}>
          <div style={{ padding: "1px", borderRadius: "5px" }}>
            <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
              <CgProfile
                style={{ color: "#fff", fontWeight: "700" }}
                size={23}
              />
              <span style={{ color: "#fff", fontSize: 15 }}>Profile</span>
            </div>
          </div>
        </Link>
      ),
    },
    {
      id: 3,
      text: (
        <Link to={"/changepassword"}>
          <div style={{ padding: "1px", borderRadius: "5px" }}>
            <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
              <GiSettingsKnobs
                style={{ color: "#fff", fontWeight: "700" }}
                size={23}
              />
              <span style={{ color: "#fff", fontSize: 15 }}>Settings</span>
            </div>
          </div>
        </Link>
      ),
    },
    {
      id: 4,
      text: (
        <div
          style={{
            backgroundColor: "#eb1515",
            padding: "8px",
            borderRadius: "5px",
            cursor: "pointer",
          }}
          onClick={logout}
        >
          <div style={{ display: "flex", gap: 5 }}>
            <LogoutIcon style={{ color: "#fff" }} />
            <h3 style={{ color: "#fff", fontSize: 15 }}>Log Out</h3>
          </div>
        </div>
      ),
    },
  ];

  const arr1 = [
    {
      text: (
        <div>
          <div style={{ display: "flex", justifyContent: "space-around" }}>
            <h3 style={{ color: "#fff", fontSize: 15 }}>Message(1)</h3>
            <Settings style={{ color: "#fff" }} />
          </div>
        </div>
      ),
    },
  ];

  // const [isBlurred, setIsBlurred] = useState(false);
  // const location = useLocation();

  // const handleIconClick = () => {
  //   setIsBlurred(!isBlurred);
  // };

  // useEffect(() => {
  //   setIsBlurred(false);
  // }, [location.pathname]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (outSideRef.current && !outSideRef.current.contains(event.target)) {
        if (pathname === route) {
          setDulicateContent([]);
          setRoute("");
        }
        setSelectedSubMenu([]);
      }
    };

    document.addEventListener("mouseover", handleClickOutside);
    return () => {
      document.removeEventListener("mouseover", handleClickOutside);
    };
  }, [route]);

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
      setDulicateContent(item.submenu);
      const isAlreadyOpen = selectedSubMenu.length === item.submenu.length;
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
  const handleClickOutside = () => {
    if (dulicateContent.length && route === "") {
      setDulicateContent([]);
    }
  };
  const handleOpenBar = () => {
    setIsSidebarVisible(!isSidebarVisible);
  };
  const path = pathname;
  const segments = path.split("/").filter(Boolean);

  const formattedSegments = segments.map(
    (seg) => seg.charAt(0).toUpperCase() + seg.slice(1).toLowerCase()
  );

  const formattedPath = formattedSegments.some((segment) =>
    segment.includes("%")
  )
    ? decodeURIComponent(formattedSegments.join(" / "))
    : formattedSegments.join(" / ");

  const handleSidebarHover = () => {
    setIsSidebarVisible(true);
  };

  const handleSidebarLeave = () => {
    setIsSidebarVisible(false);
  };

  return (
    <main className={`dashboard-container ${isSearchActive ? "search" : ""}`}>
      {isSidebarVisible && (
        <div className="mobile_sideBar">
          <SideBarComponent
            isSidebarVisible={isSidebarVisible}
            toggleSidebar={handleOpenBar}
          />
        </div>
      )}

      <div
        ref={sidebarRef}
        className="menu"
        onMouseEnter={handleSidebarHover}
        onMouseLeave={handleSidebarLeave}
        style={{
          borderRadius:
            selectedSubMenu?.length || dulicateContent.length
              ? "0 10px 10px 0"
              : "",
          width:
            selectedSubMenu?.length || dulicateContent.length ? "200px" : "",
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
             <span
              className="name"
              style={{ paddingLeft: "10px", color: font_color }}
            >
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
          {navItems?.map((item, index) => (
            <div key={item.id} onClick={() => handleMenuClick(item)}>
              <nav className="primary" ref={outSideRef}>
                {item.submenu ? (
                  <PopOver
                    placeMent={"right"}
                    content={selectedSubMenu}
                    contentStyle={popoverContentStyle}
                    scrollTop={scrollTop}
                    dulicateContent={dulicateContent}
                    route={setRoute}
                    setSelectedSubMenu={setSelectedSubMenu}
                    popHoverStyle={{ textAlign: "center" }}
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
                        &nbsp; <span className="desc">{item.name}</span>
                      </Link>
                    }
                  />
                ) : (
                  <Link
                    to={item.route}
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
                    &nbsp; <span className="desc">{item.name}</span>
                  </Link>
                )}
              </nav>
              <Divider />
            </div>
          ))}
        </div>
        <span className="expander iconoir-arrow-right"></span>
      </div>
      <div className="topbar" onMouseDown={handleClickOutside}>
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
            <IconButton onClick={handleOpenBar}>
              <MenuOutlinedIcon style={{ color: "#b1d0e0" }} />
            </IconButton>
          </Grid>
          <Grid item xl={6} lg={6} md={6} sm={4} xs={4}>
            <h1
              className={`current`}
              style={{
                textAlign: "center",
                marginLeft: isSidebarVisible ? "12rem" : "4rem", 
                marginTop:".5rem",
                transition: "margin-left 0.3s",
                fontSize:"16px",
                fontFamily:"Garet"
              }}
            >
              {formattedPath}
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
                        style={{ width: "minContent", cursor: "pointer" }}
                        onClick={(e) => {
                          e.stopPropagation();
                        }}
                      />
                    }
                    content={arr}
                    sx={{
                      "& .MuiPopover-paper": {
                        zIndex: 1500,
                      },
                    }}
                  />
                </Box>
              </div>
            </nav>
          </Grid>
        </Grid>
      </div>
      <div className="content" onMouseDown={handleClickOutside}>
        <Box sx={{ width: "100%", height: "100vh" }} className="cont_1">
          <Box className="sidebar-content" sx={{ flexGrow: 1, p: 1 }}>
            <DrawerHeader />
            {/* <div
              style={{
                filter: isBlurred ? "blur(4px)" : "none",
                transition: "filter 0.3s ease-in-out",
                position: "relative",
              }}
              onClick={() => setIsBlurred(false)}
            > */}
              <Outlet />
            {/* </div> */}
          </Box>
        </Box>
      </div>
    </main>
  );
};

export default Dashboard;
