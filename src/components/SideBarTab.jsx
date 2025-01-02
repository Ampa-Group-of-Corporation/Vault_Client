import { Box, Card } from "@mui/material";
import React, { useState } from "react";
import { FaUser } from "react-icons/fa";
const SideBarTab = ({
  tabs,
  hoverIndex,
  setHoverIndex,
  setSelectedtab,
  sidebarStyle,
  gridRef,
}) => {
  const mouseEnter = (index, e) => {
    setHoverIndex(index);
    e.currentTarget.style.boxShadow =
      //   "0 3px 6px rgba(0,0,0,0.16), 0 3px 6px rgba(0,0,0,0.23)";
      // " rgba(0, 0, 0, 0.25) 0px 54px 55px, rgba(0, 0, 0, 0.12) 0px -12px 30px, rgba(0, 0, 0, 0.12) 0px 4px 6px, rgba(0, 0, 0, 0.17) 0px 12px 13px, rgba(0, 0, 0, 0.09) 0px -3px 5px";
      "0 3px 6px  rgb(228, 187, 109, 0.25)  ";
  };
  const mouseLeave = (e) => {
    setHoverIndex(null);
    e.currentTarget.style.boxShadow = "none";
  };

  const selectedForm = (even) => {
    setSelectedtab(even);
  };
  // console.log("tabs in sidebar --=>", tabs);
  return (
    <div>
      <Box>
        <Card
          sx={{
            width: "100px",
            background: "rgba(255, 255, 255, 0.13)",
            backdropFilter: "blur(10px)",
            marginTop: 1,
            height: "110vh",
            ...sidebarStyle,
          }}
        >
          {tabs?.map((e, i) => (
            <Box
              key={i}
              sx={{
                width: "100%",
                minHeight: "100px",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <span
                style={{
                  padding: "10px",
                  borderRadius: "50%",
                  cursor: "pointer",
                  transition: "transform 0.3s ease, box-shadow 0.3s ease",
                  transform: hoverIndex === i ? "scale(1.2)" : "scale(1)",
                  boxShadow: hoverIndex === i ? "" : "none",
                }}
                onMouseEnter={(event) => mouseEnter(i, event)}
                onMouseLeave={mouseLeave}
                onClick={() => {
                  if (e.transform) {
                    e.transform();
                  }
                  if (gridRef?.current) {
                    gridRef.current.scrollTo({ top: 0, behavior: "smooth" });
                  }
                  selectedForm(e.name);
                }}
              >
                {e.icon}
              </span>
            </Box>
          ))}
        </Card>
      </Box>
    </div>
  );
};

export default SideBarTab;
