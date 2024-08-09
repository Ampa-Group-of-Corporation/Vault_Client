import React, { useState } from "react";
import {
  Box,
  FormControl,
  InputLabel,
  ListSubheader,
  MenuItem,
  Select,
  TextField,
} from "@mui/material";

const DropDown = ({ isLabel, label,isSearch }) => {
  const [state, setState] = useState("");
  const [search, setSearch] = useState("");
  const ITEM_HEIGHT = 48;
  const ITEM_PADDING_TOP = 8;
  const MenuProps = {
    PaperProps: {
      style: {
        maxHeight: ITEM_HEIGHT * 4.5 + ITEM_PADDING_TOP,
        width: 250,
        background: "rgba(255, 255, 255, 0.13)",
        backdropFilter: "blur(10px)",
        color: "#e5e5e5",
        "&::-webkit-scrollbar": {
          width: "8px",
        },
        "&::-webkit-scrollbar-track": {
          background: "rgba(0, 0, 0, 0.1)",
        },
        "&::-webkit-scrollbar-thumb": {
          backgroundColor: "#888",
          borderRadius: "10px",
          border: "2px solid rgba(0, 0, 0, 0.2)",
        },
        "&::-webkit-scrollbar-thumb:hover": {
          backgroundColor: "#555",
        },
        scrollbarWidth: "thin",
        scrollbarColor: "#888 rgba(0, 0, 0, 0.1)",
      },
    },
    autoFocus: false,
    disableAutoFocusItem: true,
  };
  const arr = [
    { id: 1, name: "gowtham" },
    { id: 2, name: "raj" },
    { id: 3, name: "kalai" },
    { id: 4, name: "nija" },
    { id: 5, name: "nijara" },
    { id: 6, name: "gowtham" },
    { id: 7, name: "raj" },
    { id: 8, name: "kalai" },
    { id: 9, name: "nija" },
    { id: 10, name: "nijara" },
    { id: 11, name: "raj" },
    { id: 12, name: "kalai" },
    { id: 13, name: "nija" },
    { id: 14, name: "nijara" },
    { id: 15, name: "raj" },
    { id: 16, name: "kalai" },
    { id: 17, name: "nija" },
    { id: 18, name: "nijara" },
  ];

  const handleChange = (event) => {
    setState(event.target.value);
    setSearch("");
  };

  const handleSearchChange = (e) => {
    setSearch(e.target.value);
  };

  const filteredOptions = arr.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <Box sx={{ minWidth: 120 }}>
      {isLabel && (
        <InputLabel
          id="demo-multiple-chip-label"
          sx={{ color: "#b1d0e0", fontFamily: "" }}
        >
          {label}
        </InputLabel>
      )}
      <FormControl
        fullWidth
        size="small"
        sx={{
          m: 1,
          width: "100%",
          "& .MuiOutlinedInput-root": {
            "& fieldset": {
              borderColor: "transparent",
            },
            "&:hover fieldset": {
              borderColor: "transparent",
            },
            "&.Mui-focused fieldset": {
              borderColor: "transparent",
            },
          },
          margin: "0px",
          "& .css-hfutr2-MuiSvgIcon-root-MuiSelect-icon":{
            color:"#b1d0e0"
          },
          "& .css-bpeome-MuiSvgIcon-root-MuiSelect-icon":{
             color:"#b1d0e0"
          }
        }}
      >
        <Select
          labelId="demo-simple-select-label"
          id="demo-simple-select"
          value={state}
          label="Name"
          onChange={handleChange}
          MenuProps={MenuProps}
          renderValue={(selected) => selected || "Select an option"}
          sx={{
            display: "block",
            background: "rgba(255,255,255,0.07)",
            borderRadius: "3px",
            padding: "0 10px",
            marginTop: "8px",
            fontSize: "14px",
            fontWeight: "300",
            color: "#b1d0e0",
          }}
        >
         {isSearch&& <ListSubheader sx={{ background: "#888" }}>
            <TextField
              sx={{
                "& .MuiOutlinedInput-root": {
                  "& fieldset": {
                    borderColor: "transparent",
                  },
                  "&:hover fieldset": {
                    borderColor: "transparent",
                  },
                  "&.Mui-focused fieldset": {
                    borderColor: "transparent",
                  },
                },
                input: { color: "white" },
              }}
              size="small"
              value={search}
              onChange={handleSearchChange}
              placeholder="Search..."
              fullWidth
              autoFocus
              onKeyDown={(e) => e.stopPropagation()} //----- (dont remove this commant)----- Prevent Select from intercepting key events
            />
          </ListSubheader>}
          {filteredOptions.length > 0 ? (
            filteredOptions.map((item) => (
              <MenuItem value={item.name} key={item.id}>
                {item.name}
              </MenuItem>
            ))
          ) : (
            <MenuItem disabled>No options found</MenuItem>
          )}
        </Select>
      </FormControl>
    </Box>
  );
};

export default DropDown;
