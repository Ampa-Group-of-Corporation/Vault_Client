import React, { useEffect, useState } from "react";
import { Popover, ConfigProvider } from "antd";
import { Divider } from "@mui/material";
import "../pages/Dashboard/Dashboard.css";
import { Link, useLocation } from "react-router-dom";

const PopOver = ({
  isOpen,
  setIsOpen,
  isDisplay,
  activeIcon,
  content,
  placeMent,
  popHoverStyle,
  setSelectedSubMenu,
  scrollTop,
  route,
  dulicateContent,
}) => {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const handleMouseEnter = (e) => {
    if (content?.length) {
      e.currentTarget.style.backgroundColor = "var(--c-bg-elements)";
      e.currentTarget.style.borderRadius = "16px";
    }
  };

  const handleMouseLeave = (e) => {
    if (content?.length) {
      e.currentTarget.style.backgroundColor = "";
      e.currentTarget.style.borderRadius = "";
    }
  };
  useEffect(() => {
    if (scrollTop > 0 && scrollTop !== undefined) {
      setOpen(false);
    }
  }, [scrollTop > 0]);

  const handleCloseMenu = (e) => {
    route(e.route);
    if (pathname) {
      setOpen(false);
      setSelectedSubMenu([]);
    }
  };
  const contentToRender = content?.length ? content : dulicateContent;

  return (
    <div>
      <ConfigProvider>
        <div className="demo">
          <div
            style={{
              marginInlineStart: 20,
              clear: "both",
              whiteSpace: "nowrap",
              cursor: "pointer",
            }}
          >
            <Popover
              placement={placeMent}
              open={open}
              onOpenChange={() => {
                setOpen(!open);
              }}
              trigger="click"
              title={contentToRender?.map((e) => {
                return (
                  <div
                    style={{
                      padding: "5px",
                      color: "#b1d0e0",
                      cursor: "pointer",
                      // width:100,
                      ...popHoverStyle,
                      textAlign:'left'
                    }}
                    onMouseEnter={handleMouseEnter}
                    onMouseLeave={handleMouseLeave}
                  >
                    <Link
                      to={e.route}
                      style={{ color: "#b1d0e0" ,fontFamily:'Cambria'}}
                      onClick={() => handleCloseMenu(e)}
                    
                    >
                      {e.text}
                    </Link>
                    <Divider component="li" />
                  </div>
                );
              })}
            >
              {activeIcon}
            </Popover>
          </div>
        </div>
      </ConfigProvider>
    </div>
  );
};

export default PopOver;
