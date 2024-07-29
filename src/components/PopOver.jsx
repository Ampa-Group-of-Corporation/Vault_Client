import React, { useState } from "react";
import { Popover, ConfigProvider } from "antd";
import { Divider } from "@mui/material";
import './dashboard/dashboard.css'

const PopOver = ({
  isOpen,
  setIsOpen,
  isDisplay,
  activeIcon,
  content,
  placeMent,
}) => {
  const { text } = content;
  const [open, setOpen] = useState(false);
  return (
    <div >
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
        title={content.map((e) => {
          return <div style={{padding:'5px',color:"#b1d0e0"}}>
            {e.text} <Divider  component='li'/></div>;
        })}
        // content={text}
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
