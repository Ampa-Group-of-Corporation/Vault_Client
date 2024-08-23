import React, { useState } from "react";
import { Popover, ConfigProvider } from "antd";
import { Divider } from "@mui/material";
import "./dashboard/dashboard.css";
import { Link } from "react-router-dom";

const PopOver = ({
  isOpen,
  setIsOpen,
  isDisplay,
  activeIcon,
  content,
  placeMent,
  popHoverStyle,
}) => {
  const [open, setOpen] = useState(false);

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
              onOpenChange={() => setOpen(!open)}
              trigger="click"
              title={content?.map((e) => {
                return (
                  <div
                    style={{
                      padding: "5px",
                      color: "#b1d0e0",
                      cursor: "pointer",
                      // width:100,
                      ...popHoverStyle,
                      textAlign: "center",
                    }}
                    onMouseEnter={handleMouseEnter}
                    onMouseLeave={handleMouseLeave}
                  >
                    <Link to={e.route} style={{ color: "#b1d0e0" }}>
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
