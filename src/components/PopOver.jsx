import React from "react";
import { Popover } from "antd";
import Box from "@mui/material/Box";
import Avatar from "@mui/material/Avatar";
import Badge from "@mui/material/Badge";
import NotificationsIcon from "@mui/icons-material/Notifications";

const PopOver = () => {
  const text = <span>Title</span>;
  const content = (
    <div>
      <p>Content</p>
      <p>Content</p>
    </div>
  );
  return (
    <div>
      <Box sx={{ flexGrow: 0, display: "flex", gap: "25px" }}>
        <Badge
          badgeContent={20}
          color="error"
          style={{ marginTop: "10px", fontSize: "35px", cursor: "pointer" }}
        >
          <NotificationsIcon />
        </Badge>
        <Popover
          placement="bottom"
          title={text}
          content={content}
          trigger="click"
        >
          <Avatar
            alt="Remy Sharp"
            src="/static/images/avatar/2.jpg"
            style={{ cursor: "pointer" }}
          />
        </Popover>
      </Box>
    </div>
  );
};

export default PopOver;
