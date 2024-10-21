import React, { useState, useRef, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Sidebar } from "react-pro-sidebar";
import CloseIcon from '@mui/icons-material/Close';
import '../pages/Dashboard/Dashboard.css'
import NavConfig from "../utills/NavConfig";
import { Divider} from "@mui/material";
import { styled } from "@mui/material/styles";
import MfcIcon from "../components/assets/Images/login-img.png";
import PopOver from "../components/PopOver";

const SideBarComponent = ({ isSidebarVisible, toggleSidebar }) => {
  const [currentMenuItem, setCurrentMenuItem] = useState("");
  const [selectedSubMenu, setSelectedSubMenu] = useState([]);
  const [scrollTop, setScrollTop] = useState(0);
  const { pathname } = useLocation();
  const scrollTopRef = useRef(null);
  const sidebarRef = useRef(null);
  const outSideRef = useRef(null);
  const [dulicateContent, setDulicateContent] = useState([]);
  const [route, setRoute] = useState("");
  const navItems = NavConfig();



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
      background: "#40688260",
      padding:'10px',
      width:'220px',
      minWidth:'200px',
      border: 'none',
      whiteSpace:'nowrap'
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
    <div style={{display:'flex',justifyContent:"space-between",alignItems:'flex-start',padding:'15px'}}>
    <div style={{ position: "sticky", top: "0" }}>
          {" "}
          <div className="avatar" style={{display:'flex',flexDirection:'column',alignItems:'center',gap:'8px'}}>
            <img
              className="thumb"
              src={MfcIcon}
              style={{ width: 120, height: 75, marginLeft: 2 }}
              alt="Avatar"
            />
            <span className="name" style={{ paddingLeft: "10px",color:'#e4bb6d',fontWeight:700 }}>
              @MFC
            </span>
          </div>
        </div>
      <div onClick={toggleSidebar}>
      <CloseIcon sx={{fontSize:'1.5rem',border:'2px solid #ffffff78',borderRadius:'50%',marginRight:'-14px',color:'#ffffff78',padding:'2px',cursor:'pointer'}}/>
      </div>
    </div>
   <div
        ref={sidebarRef}
        className="mobile-menu"
        style={{
          borderRadius:
            selectedSubMenu?.length || dulicateContent.length
              ? "0 10px 10px 0"
              : "",
          width:
            selectedSubMenu?.length || dulicateContent.length ? "200px" : "",
        }}
      >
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
                    popHoverStyle={{textAlign:'center'}}
                    activeIcon={
                      <Link
                        href={item.route}
                        key={item.id}
                        className={`menu-item ${
                          currentMenuItem === item.name ? "active" : ""
                        }`}
                        style={{ marginInlineStart: "-10px" }}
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
                          // style={{
                          //   opacity: selectedSubMenu?.length ? 1 : 0,
                          //   visibility: selectedSubMenu?.length
                          //     ? "visible"
                          //     : "hidden",
                          // }}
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
                    &nbsp;{" "}
                    <span
                      className="desc"
                      // style={{
                      //   opacity: selectedSubMenu?.length ? 1 : 0,
                      //   visibility: selectedSubMenu?.length
                      //     ? "visible"
                      //     : "hidden",
                      // }}
                    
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
  </Sidebar>
  
</div>
 )}
 </div>
  );
};

export default SideBarComponent;
