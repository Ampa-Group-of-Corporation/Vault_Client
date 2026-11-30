import React, { useState, useEffect, useRef } from "react";
import { styled } from "@mui/material/styles";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import { Box } from "@mui/material";
import { useLocation } from "react-router-dom";
import { background_color, btn_color } from "../../utills/style";

const AntTabs = styled(Tabs)({
  "& .MuiTabs-indicator": {
    backgroundColor: "transparent",
  },
  "& .MuiTabs-flexContainer": {
    width: "auto",
    padding: "10px 7px",
    borderRadius: 4,
    overflow: "auto",
  },
  "& .MuiTabs-flexContainer::-webkit-scrollbar": {
    width: "4px",
    height: "8px",
  },
  "& .MuiTabs-flexContainer::-webkit-scrollbar-thumb": {
    backgroundColor: "rgba(255, 255, 255, 0.13)",
    borderRadius: "10px",
  },
  "& .MuiTabs-flexContainer::-webkit-scrollbar-thumb:hover": {
    backgroundColor: "rgba(255, 255, 255, 0.13)",
  },
});

const AntTab = styled((props) => <Tab disableRipple {...props} />)(
  ({ theme }) => ({
    textTransform: "none",
    minHeight: 32,
    borderRadius: 4,
    padding: "9px",
    [theme.breakpoints.up("sm")]: {
      minWidth: 0,
    },
    fontWeight: 600,
    letterSpacing: "0.5px",
    color: btn_color,
    fontFamily: ["Garet", "BlinkMacSystemFont", '"Segoe UI"'].join(","),
    "&:hover": {
      color: "#fff",
      opacity: 1,
    },
    "&.Mui-selected": {
      color: "white",
      backgroundColor: btn_color,
      fontWeight: theme.typography.fontWeightMedium,
      boxShadow:
        "0 16px 26px -10px rgb(228, 187, 109,0.56), 0 4px 25px 0px rgb(228, 187, 109,0.12), 0 8px 10px -5px rgb(228, 187, 109,0.2)",
    },
    "&.Mui-focusVisible": {
      backgroundColor: "#d1eaff",
    },
  })
);

const TabComponent = ({ data, setSelected, selected }) => {
  const { pathname } = useLocation();
  const previousPath = useRef(localStorage.getItem("PREVIOUS_PATH"));

  useEffect(() => {
    const storedPath = previousPath.current;
    if (storedPath === pathname) return;
    setSelected(0);
    previousPath.current = pathname;

    localStorage.setItem("PREVIOUS_PATH", pathname);
  }, [pathname, setSelected, selected]);

  const handleChange = (event, newValue) => {
    setSelected?.(newValue);
  };

  return (
    <Box
      sx={{
        bgcolor: background_color,
        borderRadius: "5px",
        backdropFilter: "blur(10px)",
        maxWidth: {
          sm: "fit-content",
        },
      }}
    >
      <AntTabs
        value={selected || 0}
        onChange={handleChange}
        aria-label="ant example"
      >
        {data?.map((e, i) =>
          e.transform ? (
            <AntTab key={i} label={e.name} onClick={() => e?.transform()} />
          ) : (
            <AntTab key={i} label={e.name} />
          )
        )}
      </AntTabs>
    </Box>
  );
};

export default TabComponent;
