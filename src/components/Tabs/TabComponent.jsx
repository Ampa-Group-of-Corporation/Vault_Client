import React, { useEffect, useRef, useState } from "react";
import { styled } from "@mui/material/styles";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import { Box, useTheme } from "@mui/material";
import { background_color, btn_color } from "../../utills/style";
import Cookies from "universal-cookie";
import { useLocation } from "react-router-dom";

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

const TabComponent = ({ data, setSelected }) => {
  const cookies = new Cookies();
  const [value, setValue] = useState(() => {
    const cachedValue = cookies.get("selectedValue");
    return cachedValue ? parseInt(cachedValue, 10) : 0;
  });
  const { pathname } = useLocation();

  const handleChange = (event, newValue) => {
    setValue(newValue);
    setSelected(newValue);
    cookies.set("selectedValue", newValue, { maxAge: 3600 });
  };
  useEffect(() => {
    const cachedValue = cookies.get("selectedValue");
    if (cachedValue) {
      setSelected(parseInt(cachedValue, 10));
    }
  }, [value]);
  // console.log(pathname, "pathame before useeffect");
  // useEffect(() => {
  //   if (pathname) {
  //     cookies.remove("selectedValue");
  //     setValue(0);
  //     console.log(pathname, "pathame after useeffect");
  //   }
  // }, [pathname]);
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    cookies.remove("selectedValue");
    setValue(0);
    console.log(pathname, "pathname after useeffect");
  }, [pathname]);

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
      <AntTabs value={value} onChange={handleChange} aria-label="ant example">
        {data?.map((e, i) =>
          e.transform ? (
            <AntTab label={e.name} onClick={() => e?.transform()} />
          ) : (
            <AntTab label={e.name} />
          )
        )}
      </AntTabs>
    </Box>
  );
};
export default TabComponent;
