import React, { useEffect, useState } from "react";
import { Popover, ConfigProvider } from "antd";
import { Divider } from "@mui/material";
import "../pages/Dashboard/Dashboard.css";
import { Link, useLocation } from "react-router-dom";

const PopOver = ({
  activeIcon,
  content,
  placeMent,
  popHoverStyle,
  // setSelectedSubMenu,
  scrollTop,
  route,
  dulicateContent,
}) => {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const handleMouseEnter = (e) => {
    if (content?.length) {
      e.currentTarget.style.backgroundColor = "var(--c-bg-elements)";
      e.currentTarget.style.borderRadius = "40px";
      e.currentTarget.style.transition = "all 0.2s ease-in-out";
    }
  };

  const handleMouseLeave = (e) => {
    if (content?.length) {
      e.currentTarget.style.backgroundColor = "";
      e.currentTarget.style.borderRadius = "";
      e.currentTarget.style.transition = "";
    }
  };
  useEffect(() => {
    if (scrollTop > 0 && scrollTop !== undefined) {
      setOpen(false);
    }
  }, [scrollTop > 0]);

  const handleCloseMenu = (e) => {
    if (route) {
      route(e.route);
    }
    if (pathname) {
      setOpen(false);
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
              cursor: "context-menu",
            }}
          >
            <Popover
              placement={placeMent}
              open={open}
              onOpenChange={() => {
                setOpen(!open);
              }}
              // trigger="click"
              trigger={"hover"}
              title={
                <>
                  {contentToRender?.map((e, index) => (
                    <div key={e.text}>
                      <Link
                        to={e.route || e.text.props.to}
                        style={{
                          textDecoration: "none",
                          color: "#b1d0e0",
                          fontFamily: "Cambria",
                        }}
                        onClick={() => handleCloseMenu(e)}
                      >
                        <div
                          style={{
                            padding: "5px",
                            color: "#b1d0e0",
                            textAlign: "left",
                            ...popHoverStyle,
                          }}
                          onMouseEnter={handleMouseEnter}
                          onMouseLeave={handleMouseLeave}
                        >
                          {e.text}
                        </div>
                      </Link>
                        <Divider />
                    </div>
                  ))}
                </>
              }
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

