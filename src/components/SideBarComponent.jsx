import React, { useState, useRef, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Sidebar } from "react-pro-sidebar";
import CloseIcon from '@mui/icons-material/Close';
import '../pages/Dashboard/Dashboard.css';
import { Avatar, Divider } from "@mui/material";
import MfcIcon from "../components/assets/Images/login-img.png";
import PopOver from "../components/PopOver";
import { navItems } from "../utills/NavConfig";
import Cookies from "universal-cookie";
import DriveFileRenameOutlineIcon from "@mui/icons-material/DriveFileRenameOutline";
import LogoutIcon from "@mui/icons-material/Logout";
import { instance } from "../utills/instance";
import { auth } from "../utills/firebase_config";

const SideBarComponent = ({ isSidebarVisible, toggleSidebar }) => {
  const [currentMenuItem, setCurrentMenuItem] = useState("");
  const [selectedSubMenu, setSelectedSubMenu] = useState([]);
  const [scrollTop, setScrollTop] = useState(0);
  const { pathname } = useLocation();
  const scrollTopRef = useRef(null);
  const sidebarRef = useRef(null);
  const outSideRef = useRef(null);
  const [dulicateContent, setDulicateContent] = useState([]);
  const cookies = new Cookies();
  const role = cookies.get("emp_role");
  const navigation = useNavigate();
  const EIGHT_HOURS_IN_MS = 8 * 60 * 60 * 1000;

  let logoutTimer;

  const logout = async () => {
    try {
      const currentUser = auth.currentUser;
      if (!currentUser) {
        console.error("No current user is logged in");
        return;
      }
      const idToken = await currentUser.getIdToken(true);

      const response = await instance.post("/logout", {
        headers: {
          Authorization: `Bearer ${idToken}`,
        },
      });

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
      console.log("App resumed, checking logout timing...");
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
          {role === "admin" || role === "super_admin"
            ? "Admin"
            : role === "associates"
            ? "Associates"
            : role === "manager"
            ? "Manager"
            : role === "general_manager"
            ? "General Manager"
            : role === "senior_manager"
            ? "Senior Manager"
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
              <DriveFileRenameOutlineIcon style={{ color: "#fff" }} />
              <span style={{ color: "#fff", fontSize: 15 }}>Profile</span>
            </div>
          </div>
        </Link>
      ),
    },
    {
      id: 3,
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

  return (
    <div>
      {isSidebarVisible && (
        <div style={{ position: "relative", borderRadius: "20px" }} className="mobile_sideBar">
          <Sidebar
            style={{
              position: "absolute",
              top: "0%",
              left: "0",
              backdropFilter: "blur(1rem)",
              zIndex: 5,
              borderRadius: "0px 10px 10px 0",
              background: "#ffffff21",
              padding: '10px',
              width: '220px',
              minWidth: '200px',
              border: 'none',
              whiteSpace: 'nowrap',
              height: "100vh"
            }}
            rootStyles={{
              [`.css-dip3t8`]: {
                background: "none",
                border: "none",
              },
              [`.css-a6u2eu`]: {
                borderColor: "none",
              },
        
              [`.css-6h09gd`]: {
                borderColor: "red",
              },
            
            }}
            className="pro-sidebar"
          >
            <div style={{ display: 'flex', justifyContent: "space-between", alignItems: 'flex-start', padding: '15px' }}>
              <div style={{ position: "sticky", top: "0" }}>
                <div className="avatar" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
                  <img
                    className="thumb"
                    src={MfcIcon}
                    style={{ width: 120, height: 90, marginLeft: 2 }}
                    alt="Avatar"
                  />
                  <span className="name" style={{ paddingLeft: "10px", color: '#e4bb6d', fontWeight: 700 }}>
                    @MFC
                  </span>
                </div>
              </div>
              <div onClick={toggleSidebar}>
                <CloseIcon sx={{
                  fontSize: '1.5rem',
                  border: '2px solid #ffffff78',
                  borderRadius: '50%',
                  marginRight: '-14px',
                  color: '#ffffff78',
                  padding: '2px',
                  cursor: 'pointer'
                }} />
              </div>
            </div>
            <div className="mobile-menu">
              <div
                className="sideBar-scroll"
                ref={scrollTopRef}
              >
                {navItems?.map((item) => (
                  <div key={item.id} onClick={() => handleMenuClick(item)}>
                    <nav className="primary" ref={outSideRef}>
                      {item.submenu ? (
                        <PopOver
                          placeMent={"right"}
                          content={selectedSubMenu}
                          contentStyle={popoverContentStyle}
                          scrollTop={scrollTop}
                          dulicateContent={dulicateContent}
                          setSelectedSubMenu={setSelectedSubMenu}
                          popHoverStyle={{ textAlign: 'center' }}
                          activeIcon={
                            <Link
                              to={item.route}
                              className={`menu-item ${currentMenuItem === item.name ? "active" : ""}`}
                              style={{ marginInlineStart: "-10px" }}
                              onClick={() => {
                                setCurrentMenuItem(item.route);
                              }}
                            >
                              <span style={{ color: "rgb(228, 187, 109" }}>
                                {item.icon}
                              </span>
                              &nbsp;
                              <span className="desc">
                                {item.name}
                              </span>
                            </Link>
                          }
                        />
                      ) : (
                        <Link
                          to={item.route}
                          className={`menu-item ${currentMenuItem === item.name ? "active" : ""}`}
                          style={{ marginInlineStart: "10px" }}
                          onClick={() => {
                            if (pathname === item.route) {
                              setSelectedSubMenu([]);
                            }
                          }}
                        >
                          <span style={{ color: "rgb(228, 187, 109" }}>
                            {item.icon}
                          </span>
                          &nbsp;
                          <span className="desc">
                            {item.name}
                          </span>
                        </Link>
                      )}
                    </nav>
                    <Divider />
                  </div>
                ))}
              </div>
            </div>
            <div style={{ position: "absolute", bottom: 0, right: 0 }}>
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
                contentStyle={popoverContentStyle}
              />
            </div>
          </Sidebar>
        </div>
      )}
    </div>
  );
};

export default SideBarComponent;
