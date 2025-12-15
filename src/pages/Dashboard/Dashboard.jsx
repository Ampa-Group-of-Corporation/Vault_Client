import React, { useState, useRef, useEffect } from "react";
import "./Dashboard.css";
import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";
import { navItems } from "../../utills/NavConfig";
import { Box, Divider, Grid, IconButton } from "@mui/material";
import Avatar from "@mui/material/Avatar";
import MenuOutlinedIcon from "@mui/icons-material/MenuOutlined";
import { styled } from "@mui/material/styles";
import MfcIcon from "../../../src/components/assets/Images/login-img.png";
import LogoutIcon from "@mui/icons-material/Logout";
import PopOver from "../../components/PopOver";
import SideBarComponent from "../../components/SideBarComponent";
import { font_color } from "../../utills/style";
import { auth } from "../../utills/firebase_config";
import instance from "../../utills/instance";
import Cookies from "universal-cookie";
import { GiSettingsKnobs } from "react-icons/gi";
import { CgProfile } from "react-icons/cg";
import { fetchDynamicResource } from "../../redux/resourceSlice";
import { useDispatch, useSelector } from "react-redux";
import { useFlash } from "../../middleware/FlashContext";
import Helpers from "../../utills/Helpers";
import FallbackAvatar from "../../components/FallBackAvatar";
import DefaultProfileImage from "../../components/assets/profileIcon.jpg";
import Loader from "../../components/loader/Loader";

const Dashboard = () => {
  const [currentMenuItem, setCurrentMenuItem] = useState("");
  const [isSearchActive, setIsSearchActive] = useState(true);
  const [selectedSubMenu, setSelectedSubMenu] = useState([]);
  const [isSidebarVisible, setIsSidebarVisible] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [scrollTop, setScrollTop] = useState(0);
  const [dulicateContent, setDulicateContent] = useState([]);
  const [route, setRoute] = useState("");
  const { isFlashing } = useFlash();
  const [empList, setEmpList] = useState("");
  const dispatch = useDispatch();
  const navigation = useNavigate();
  const { pathname } = useLocation();
  const scrollTopRef = useRef(null);
  const sidebprofileContentef = useRef(null);
  const outSideRef = useRef(null);
  const hideTimeoutRef = useRef(null);
  const cookies = new Cookies();
  let logoutTimer;
  const EIGHT_HOURS_IN_MS = 8 * 60 * 60 * 1000;

  const role = cookies.get("emp_role");
  const empId = cookies.get("emp_id");

  const logout = async () => {
    setIsLoading(true);
    try {
      const currentUser = auth.currentUser;
      if (!currentUser) {
        console.error("No current user is logged in");
        navigation("/login");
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
        Object.keys(cookies.getAll()).forEach((cookieName) => {
          cookies.remove(cookieName, { path: "/" });
        });
        localStorage.removeItem("logoutExpiry");
        navigation("/login");
      }
    } catch (error) {
      console.log("Front end error during logout...", error);
    } finally {
      setIsLoading(false);
    }
  };
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await dispatch(
          fetchDynamicResource({
            resourceType: `getSelectedEmployee?emp_id=${empId}`,
          })
        );
        setEmpList(response.payload.data);
      } catch (error) {
        console.log("error", error.message);
      }
    };
    fetchData();
  }, [empId]);

  useEffect(() => {
    if (role !== "" || role !== null) {
      dispatch(fetchDynamicResource({ resourceType: "getAllChits" }));
      dispatch(fetchDynamicResource({ resourceType: "getAllBranches" }));
    }
  }, [dispatch, role]);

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

  const profileContent = [
    {
      id: 2,
      text: (
        <Link to={"/hr/employeeprofile"}>
          <div style={{ padding: "0px", borderRadius: "0px", margin: "5px" }}>
            <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
              <CgProfile
                style={{
                  color: "rgb(228, 187, 109)",
                  fontWeight: "700",
                  fontSize: "24px",
                }}
                size={23}
              />
              <span
                style={{
                  color: "#fff",
                  fontSize: 15,
                  marginLeft: "10px",
                }}
              >
                Profile
              </span>
            </div>
          </div>
        </Link>
      ),
    },
    {
      id: 3,
      text: (
        <Link to={"/changepassword"}>
          <div style={{ padding: "0px", borderRadius: "0px", margin: "5px" }}>
            <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
              <GiSettingsKnobs
                style={{
                  color: "rgb(228, 187, 109)",
                  fontWeight: "700",
                  fontSize: "24px",
                }}
              />
              <span
                style={{
                  color: "#fff",
                  fontSize: 15,
                  marginLeft: "10px",
                }}
              >
                Settings
              </span>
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
            margin: "5px",
            borderRadius: "0px",
            cursor: "pointer",
          }}
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            logout();
          }}
        >
          <div style={{ display: "flex", gap: 5, alignItems: "center" }}>
            <LogoutIcon
              style={{
                color: "rgb(228, 187, 109)",
                fontWeight: "700",
                fontSize: "24px",
              }}
            />
            <span
              style={{
                color: "#fff",
                fontSize: 15,
                marginLeft: "10px",
              }}
            >
              Log Out
            </span>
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

  const popoverContentStyle = {
    height: 40,
    color: "#b1d0e0",
    cursor: "pointer",
  };
  const DrawerHeader = styled("div")(({ theme }) => ({
    display: "flex",
    alignItems: "center",
    justifyContent: "flex-end",
    padding: theme.spacing(0, 1),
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
  // const lastSegment = formattedPath.split("/").pop();
  const routeName = formattedPath
    .split("/")
    .filter((segment) => segment !== "")
    .join(" - ");
  const handleSidebarHover = () => {
    setIsSidebarVisible(true);
  };

  const handleSidebarLeave = () => {
    setIsSidebarVisible(false);
  };

  return (
    <>
      {isLoading && <Loader />}
      <main
        className={`dashboard-container ${isSearchActive ? "search" : ""}`}
        id={isFlashing ? "flash" : ""}
      >
        {isSidebarVisible && (
          <div className="mobile_sideBar">
            <SideBarComponent
              isSidebarVisible={isSidebarVisible}
              toggleSidebar={handleOpenBar}
            />
          </div>
        )}

        <div
          ref={sidebprofileContentef}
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
                style={{ width: 120, height: 50, marginLeft: 2.7 }}
                alt="Avatar"
              />
              <div className="avatar-name">
                <span
                  className="name"
                  style={{
                    paddingLeft: "0px",
                    color: font_color,
                    fontSize: "28px",
                  }}
                >
                  MFC
                </span>
                <span
                  className="name"
                  style={{
                    paddingLeft: "0px",
                    color: font_color,
                    fontSize: "9.5px",
                    letterSpacing: "0.7px",
                  }}
                >
                  A Unit Of AMPA Groups
                </span>
              </div>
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
              <div
                key={item.id}
                onMouseEnter={() => {
                  if (hideTimeoutRef.current) {
                    clearTimeout(hideTimeoutRef.current);
                    hideTimeoutRef.current = null;
                  }
                  if (item.submenu) {
                    setDulicateContent(item.submenu);
                    setSelectedSubMenu(item.submenu);
                  }
                }}
                onMouseLeave={() => {
                  hideTimeoutRef.current = setTimeout(() => {
                    setSelectedSubMenu([]);
                    setDulicateContent([]);
                  }, 300);
                }}
              >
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
                      popHoverStyle={{ textAlign: "left", marginLeft: "15px" }}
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
          <span className="expander iconoir-profileContentow-right"></span>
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
                  marginTop: ".5rem",
                  transition: "margin-left 0.3s",
                  fontSize: "16px",
                  fontFamily: "Garet",
                }}
              >
                {routeName}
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
                        <div>
                          <h2
                            style={{
                              color: "#ffff",
                              fontSize: 18,
                              fontFamily: "Cambria",
                            }}
                          >
                            {empList?.full_name}
                          </h2>
                          <h3
                            style={{
                              color: "#ffff",
                              fontSize: 12,
                              fontFamily: "Garet",
                            }}
                          >
                            {role}
                          </h3>
                        </div>
                      }
                    />
                    <PopOver
                      placeMent={"bottomRight"}
                      popHoverStyle={{
                        boxShadow: "0px 0px 45px 1px rgba(255, 255, 255, 0.13)",
                        padding: "5px",
                        margin: "0px",
                        pointerEvents: "auto",
                        minWidth: "140px",
                        gap: "12px",
                      }}
                      content={profileContent}
                      activeIcon={
                        <FallbackAvatar
                          src={empList?.personal_photo}
                          alt={empList?.name}
                          DefaultProfileImage={DefaultProfileImage}
                          size={40}
                        />
                      }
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
              <div
                style={{
                  height: "86vh",
                  overflowY: "scroll",
                  scrollbarWidth: "none",
                  msOverflowStyle: "none",
                }}
              >
                <Outlet />
              </div>
              {/* </div> */}
            </Box>
          </Box>
        </div>
      </main>
    </>
  );
};

export default Dashboard;
