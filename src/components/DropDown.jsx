// import React, { useEffect, useState, useMemo } from "react";
// import {
//   Box,
//   Checkbox,
//   Chip,
//   CircularProgress,
//   FormControl,
//   InputLabel,
//   ListSubheader,
//   MenuItem,
//   Select,
//   TextField,
// } from "@mui/material";
// import { background_color } from "../utills/style";
// import Helpers from "../utills/Helpers";

// const DropDown = ({
//   isLabel,
//   label,
//   isSearch,
//   data,
//   name,
//   value,
//   onChange,
//   multiple,
//   disabled,
//   error,
//   onScroll,
//   loading,
//   resetTrigger,
//   itemsToShow,
//   errorTextColor,
//   validationMessage,
//   style,
//   showCheckbox,
//   borderError,
//   valueKey = "name",
// }) => {
//   const [search, setSearch] = useState("");
//   const [open, setOpen] = useState(false);

//   const ITEM_HEIGHT = 48;
//   const ITEM_PADDING_TOP = 8;

//   const MenuProps = {
//     PaperProps: {
//       style: {
//         maxHeight: ITEM_HEIGHT * 4.5 + ITEM_PADDING_TOP,
//         width: 250,
//         background: "rgba(255, 255, 255, 0.13)",
//         backdropFilter: "blur(10px)",
//         color: "#e5e5e5",
//         "&::-webkit-scrollbar": {
//           width: "8px",
//         },
//         "&::-webkit-scrollbar-track": {
//           background: "rgba(0, 0, 0, 0.1)",
//         },
//         "&::-webkit-scrollbar-thumb": {
//           backgroundColor: "#888",
//           borderRadius: "10px",
//           border: "2px solid rgba(0, 0, 0, 0.2)",
//         },
//         "&::-webkit-scrollbar-thumb:hover": {
//           backgroundColor: "#555",
//         },
//         scrollbarWidth: "thin",
//         scrollbarColor: "#888 rgba(0, 0, 0, 0.1)",
//       },
//       onScroll: onScroll,
//     },
//     autoFocus: true,
//     disableAutoFocusItem: true,
//   };

//   const handleChange = (event) => {
//     const selected = event.target.value || null;
//     onChange({ target: { name, value: selected } });
//     setSearch("");
//   };

//   const handleMouseDown = () => {
//     if (resetTrigger) {
//       onChange({ target: { value: null } });
//     }
//   };

//   const handleSearchChange = (e) => {
//     setSearch(e.target.value);
//   };
//   const handleDelete = (val, e) => {
//     e.stopPropagation();
//     const newSelectedValues = value?.filter((v) => v !== val);
//     onChange({ target: { name, value: newSelectedValues } });
//   };

//   const filteredOptions = useMemo(() => {
//     return data?.filter((item) =>
//       item?.name?.toLowerCase().includes(search?.toLowerCase() || ""),
//     );
//   }, [data, search]);

//   let chits;
//   if (itemsToShow) {
//     chits = filteredOptions?.slice(0, itemsToShow)?.map((chit) => ({
//       id: chit.id,
//       name: chit.name,
//     }));
//   } else {
//     chits = filteredOptions?.map((chit) => ({
//       id: chit.id,
//       name: chit.name,
//     }));
//   }

//   const getLabelForValue = (val) => {
//     const found = data?.find((item) => item?.[valueKey] === val);
//     return found ? Helpers.transformString(found.name) : val;
//   };

//   const handleSearchKeyDown = (e) => {
//     e.stopPropagation(); // ----- (dont remove this comment)----- Prevent Select from intercepting key events
//     if (e.key === "Enter" && chits?.length === 1) {
//       // const autoSelected = chits[0].name;
//       const autoSelected = data?.find((d) => d.id === chits[0].id)?.[valueKey];
//       if (multiple) {
//         const current = Array.isArray(value) ? value : [];
//         if (!current.includes(autoSelected)) {
//           onChange({ target: { name, value: [...current, autoSelected] } });
//         }
//       } else {
//         onChange({ target: { name, value: autoSelected } });
//       }
//       setSearch("");
//       setOpen(false);
//     }
//   };

//   return (
//     <Box sx={{ minWidth: 120 }}>
//       {isLabel && (
//         <InputLabel
//           id="demo-multiple-chip-label"
//           sx={{
//             color: "#b1d0e0",
//             fontFamily: "Garet",
//             fontWeight: 600,
//             fontSize: "14px",
//           }}
//         >
//           {label}
//         </InputLabel>
//       )}
//       <FormControl
//         fullWidth
//         size="small"
//         sx={{
//           m: 1,
//           width: "100%",
//           borderRadius: "4px",
//           "& .MuiOutlinedInput-root": {
//             "& fieldset": {
//               border: borderError
//                 ? "2px solid red !important"
//                 : "1px solid transparent",
//               top: 0,
//             },
//             "& legend": {
//               display: "none",
//             },
//             "&:hover fieldset": {
//               border: borderError
//                 ? "2px solid red !important"
//                 : "1px solid transparent",
//             },
//             "&.Mui-focused fieldset": {
//               border: borderError
//                 ? "2px solid red !important"
//                 : "1px solid transparent",
//             },
//           },
//           margin: "0px",
//           "& .css-hfutr2-MuiSvgIcon-root-MuiSelect-icon": {
//             color: "#b1d0e0",
//           },
//           "& .css-bpeome-MuiSvgIcon-root-MuiSelect-icon": {
//             color: "#b1d0e0",
//           },
//         }}
//       >
//         <Select
//           labelId="demo-simple-select-label"
//           id="demo-simple-select"
//           value={value || "Select an option"}
//           name={name}
//           label="Name"
//           open={open}
//           onOpen={() => setOpen(true)}
//           onClose={() => {
//             setOpen(false);
//             setSearch("");
//           }}
//           onChange={handleChange}
//           onKeyDown={(e) => {
//             if (e.key === "ArrowDown") {
//               e.preventDefault();
//             }
//           }}
//           style={style}
//           multiple={multiple}
//           onMouseDown={handleMouseDown}
//           MenuProps={MenuProps}
//           disabled={disabled}
//           defaultValue={!value && "Select an option"}
//           renderValue={(selected) =>
//             multiple ? (
//               <Box sx={{ display: "flex", flexWrap: "wrap" }}>
//                 {selected?.map((val) => (
//                   <Chip
//                     key={val}
//                     // label={val}
//                     label={getLabelForValue(val)} 
//                     onDelete={(e) => handleDelete(val, e)}
//                     onMouseDown={(e) => e.stopPropagation()}
//                     sx={{ margin: "2px", color: "#b1d0e0" }}
//                   />
//                 ))}
//               </Box>
//             ) : (
//               // selected || "Select an option"
//               selected ? getLabelForValue(selected) : "Select an option"
//             )
//           }
//           sx={{
//             display: "block",
//             background: "rgba(255,255,255,0.07)",
//             borderRadius: "3px",
//             padding: "0 10px",
//             marginTop: "6px",
//             fontSize: "14px",
//             fontWeight: "600",
//             fontFamily: "garet",
//             color: "#ffff",
//             "& .MuiSelect-select": {
//               width: "auto !important",
//               minWidth: "0 !important",
//               display: "flex",
//               alignItems: "center",
//             },
//             "&.Mui-disabled": {
//               color: "#fff !important",
//               WebkitTextFillColor: "#fff !important",
//               opacity: 1,
//               background: "rgba(255,255,255,0.07)",
//             },
//             "& .MuiSelect-icon.Mui-disabled": {
//               color: "#b1d0e0 !important",
//             },
//             "& .Mui-disabled": {
//               WebkitTextFillColor: "#fff !important",
//             },
//             "& .MuiSvgIcon-root": {
//               color: "white",
//             },
//           }}
//         >
//           {isSearch && (
//             <ListSubheader
//               sx={{
//                 background: background_color,
//                 position: "relative",
//                 zIndex: 3,
//               }}
//             >
//               <TextField
//                 sx={{
//                   "& .MuiOutlinedInput-root": {
//                     "& fieldset": {
//                       borderColor: "transparent",
//                     },
//                     "&:hover fieldset": {
//                       borderColor: "transparent",
//                     },
//                     "&.Mui-focused fieldset": {
//                       borderColor: "transparent",
//                     },
//                     "&.css-md26zr-MuiInputBase-root-MuiOutlinedInput-root": {
//                       height: 0,
//                       padding: "14px 14px",
//                     },
//                   },
//                   input: { color: "white" },
//                   fontSize: "14px",
//                   fontWeight: "300",
//                   fontFamily: "Cambria",
//                 }}
//                 size="small"
//                 value={search}
//                 onChange={handleSearchChange}
//                 placeholder="Search..."
//                 fullWidth
//                 autoFocus
//                 onKeyDown={handleSearchKeyDown}
//               />
//             </ListSubheader>
//           )}
//           {chits?.length > 0 ? (
//             chits?.map((item) => {
//               // const isChecked = multiple
//               //   ? value?.includes(item.name)
//               //   : value === item.name;

//                  const fullItem = data?.find((d) => d.id === item.id) || item;
//               const itemValue = fullItem?.[valueKey];

//                  const isChecked = multiple
//                 ? value?.includes(itemValue) 
//                 : value === itemValue;

//               return (
//                 <MenuItem
//                   disabled={
//                     disabled &&
//                     (item.name === "Weekly" || item.name === "fortnight")
//                   }
//                   // value={item.name}
//                   value={itemValue}
//                   key={item.id}
//                   sx={{
//                     fontSize: "14px",
//                     fontWeight: "300",
//                     fontFamily: "Cambria",
//                     display: "flex",
//                     gap: "8px",
//                     alignItems: "center",
//                   }}
//                 >
//                   {showCheckbox && (
//                     <Checkbox
//                       size="small"
//                       checked={isChecked}
//                       sx={{ padding: 0, color: "white" }}
//                     />
//                   )}
//                   {item?.change
//                     ? item?.change(item?.change)
//                     : Helpers.transformString(item?.name)}
//                 </MenuItem>
//               );
//             })
//           ) : (
//             <MenuItem disabled>No options found</MenuItem>
//           )}

//           {loading && (
//             <div
//               style={{
//                 position: "absolute",
//                 bottom: "10px",
//                 width: "100%",
//                 textAlign: "center",
//               }}
//             >
//               <CircularProgress size={24} sx={{ color: "white" }} />
//             </div>
//           )}
//         </Select>
//         {error && (
//           <Box
//             sx={{
//               color: errorTextColor ? errorTextColor : "#f3de05",
//               margin: 0,
//               letterSpacing: 1.5,
//               fontSize: 10,
//               fontWeight: 600,
//               fontFamily: "Garet",
//               lineHeight: 1.5,
//             }}
//           >
//             {validationMessage ? validationMessage : error}
//           </Box>
//         )}
//       </FormControl>
//     </Box>
//   );
// };

// export default DropDown;


import React, { useEffect, useState, useMemo } from "react";
import {
  Box,
  Checkbox,
  Chip,
  CircularProgress,
  FormControl,
  InputLabel,
  ListSubheader,
  MenuItem,
  Select,
  TextField,
} from "@mui/material";
import { background_color } from "../utills/style";
import Helpers from "../utills/Helpers";

const DropDown = ({
  isLabel,
  label,
  isSearch,
  data,
  name,
  value,
  onChange,
  multiple,
  disabled,
  error,
  onScroll,
  loading,
  resetTrigger,
  itemsToShow,
  errorTextColor,
  validationMessage,
  style,
  showCheckbox,
  borderError,
  valueKey = "name",
}) => {
  const [search, setSearch] = useState("");
  const [open, setOpen] = useState(false);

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
      onScroll: onScroll,
    },
    autoFocus: true,
    disableAutoFocusItem: true,
  };

  // Normalize what we hand to MUI: multiple ALWAYS gets an array, single gets a string.
  const selectValue = multiple
    ? Array.isArray(value)
      ? value
      : []
    : value ?? "";

  const handleChange = (event) => {
    const raw = event.target.value;
    const selected = multiple
      ? Array.isArray(raw)
        ? raw
        : []
      : raw || null;
    onChange({ target: { name, value: selected } });
    setSearch("");
  };

  const handleMouseDown = () => {
    if (resetTrigger) {
      onChange({ target: { name, value: multiple ? [] : null } });
    }
  };

  const handleSearchChange = (e) => {
    setSearch(e.target.value);
  };

  const handleDelete = (val, e) => {
    e.stopPropagation();
    const current = Array.isArray(value) ? value : [];
    onChange({
      target: { name, value: current.filter((v) => v !== val) },
    });
  };

  const filteredOptions = useMemo(() => {
    return data?.filter((item) =>
      item?.name?.toLowerCase().includes(search?.toLowerCase() || ""),
    );
  }, [data, search]);

  let chits;
  if (itemsToShow) {
    chits = filteredOptions?.slice(0, itemsToShow)?.map((chit) => ({
      id: chit.id,
      name: chit.name,
    }));
  } else {
    chits = filteredOptions?.map((chit) => ({
      id: chit.id,
      name: chit.name,
    }));
  }

  const getLabelForValue = (val) => {
    const found = data?.find((item) => item?.[valueKey] === val);
    return found ? Helpers.transformString(found.name) : val;
  };

  const handleSearchKeyDown = (e) => {
    e.stopPropagation(); // ----- (dont remove this comment)----- Prevent Select from intercepting key events
    if (e.key === "Enter" && chits?.length === 1) {
      const autoSelected = data?.find((d) => d.id === chits[0].id)?.[valueKey];
      if (multiple) {
        const current = Array.isArray(value) ? value : [];
        if (!current.includes(autoSelected)) {
          onChange({ target: { name, value: [...current, autoSelected] } });
        }
      } else {
        onChange({ target: { name, value: autoSelected } });
      }
      setSearch("");
      setOpen(false);
    }
  };

  return (
    <Box sx={{ minWidth: 120 }}>
      {isLabel && (
        <InputLabel
          id="demo-multiple-chip-label"
          sx={{
            color: "#b1d0e0",
            fontFamily: "Garet",
            fontWeight: 600,
            fontSize: "14px",
          }}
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
          borderRadius: "4px",
          "& .MuiOutlinedInput-root": {
            "& fieldset": {
              border: borderError
                ? "2px solid red !important"
                : "1px solid transparent",
              top: 0,
            },
            "& legend": {
              display: "none",
            },
            "&:hover fieldset": {
              border: borderError
                ? "2px solid red !important"
                : "1px solid transparent",
            },
            "&.Mui-focused fieldset": {
              border: borderError
                ? "2px solid red !important"
                : "1px solid transparent",
            },
          },
          margin: "0px",
          "& .css-hfutr2-MuiSvgIcon-root-MuiSelect-icon": {
            color: "#b1d0e0",
          },
          "& .css-bpeome-MuiSvgIcon-root-MuiSelect-icon": {
            color: "#b1d0e0",
          },
        }}
      >
        <Select
          labelId="demo-simple-select-label"
          id="demo-simple-select"
          value={selectValue}
          name={name}
          label="Name"
          open={open}
          onOpen={() => setOpen(true)}
          onClose={() => {
            setOpen(false);
            setSearch("");
          }}
          onChange={handleChange}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown") {
              e.preventDefault();
            }
          }}
          style={style}
          multiple={multiple}
          onMouseDown={handleMouseDown}
          MenuProps={MenuProps}
          disabled={disabled}
          displayEmpty
          renderValue={(selected) => {
            if (multiple) {
              const list = Array.isArray(selected) ? selected : [];
              if (list.length === 0) return "Select an option";
              return (
                <Box sx={{ display: "flex", flexWrap: "wrap" }}>
                  {list.map((val) => (
                    <Chip
                      key={val}
                      label={getLabelForValue(val)}
                      onDelete={(e) => handleDelete(val, e)}
                      onMouseDown={(e) => e.stopPropagation()}
                      sx={{ margin: "2px", color: "#b1d0e0" }}
                    />
                  ))}
                </Box>
              );
            }
            return selected ? getLabelForValue(selected) : "Select an option";
          }}
          sx={{
            display: "block",
            background: "rgba(255,255,255,0.07)",
            borderRadius: "3px",
            padding: "0 10px",
            marginTop: "6px",
            fontSize: "14px",
            fontWeight: "600",
            fontFamily: "garet",
            color: "#ffff",
            "& .MuiSelect-select": {
              width: "auto !important",
              minWidth: "0 !important",
              display: "flex",
              alignItems: "center",
            },
            "&.Mui-disabled": {
              color: "#fff !important",
              WebkitTextFillColor: "#fff !important",
              opacity: 1,
              background: "rgba(255,255,255,0.07)",
            },
            "& .MuiSelect-icon.Mui-disabled": {
              color: "#b1d0e0 !important",
            },
            "& .Mui-disabled": {
              WebkitTextFillColor: "#fff !important",
            },
            "& .MuiSvgIcon-root": {
              color: "white",
            },
          }}
        >
          {isSearch && (
            <ListSubheader
              sx={{
                background: background_color,
                position: "relative",
                zIndex: 3,
              }}
            >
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
                    "&.css-md26zr-MuiInputBase-root-MuiOutlinedInput-root": {
                      height: 0,
                      padding: "14px 14px",
                    },
                  },
                  input: { color: "white" },
                  fontSize: "14px",
                  fontWeight: "300",
                  fontFamily: "Cambria",
                }}
                size="small"
                value={search}
                onChange={handleSearchChange}
                placeholder="Search..."
                fullWidth
                autoFocus
                onKeyDown={handleSearchKeyDown}
              />
            </ListSubheader>
          )}
          {chits?.length > 0 ? (
            chits?.map((item) => {
              const fullItem = data?.find((d) => d.id === item.id) || item;
              const itemValue = fullItem?.[valueKey];

              const isChecked = multiple
                ? Array.isArray(value) && value.includes(itemValue)
                : value === itemValue;

              return (
                <MenuItem
                  disabled={
                    disabled &&
                    (item.name === "Weekly" || item.name === "fortnight")
                  }
                  value={itemValue}
                  key={item.id}
                  sx={{
                    fontSize: "14px",
                    fontWeight: "300",
                    fontFamily: "Cambria",
                    display: "flex",
                    gap: "8px",
                    alignItems: "center",
                  }}
                >
                  {showCheckbox && (
                    <Checkbox
                      size="small"
                      checked={isChecked}
                      sx={{ padding: 0, color: "white" }}
                    />
                  )}
                  {item?.change
                    ? item?.change(item?.change)
                    : Helpers.transformString(item?.name)}
                </MenuItem>
              );
            })
          ) : (
            <MenuItem disabled>No options found</MenuItem>
          )}

          {loading && (
            <div
              style={{
                position: "absolute",
                bottom: "10px",
                width: "100%",
                textAlign: "center",
              }}
            >
              <CircularProgress size={24} sx={{ color: "white" }} />
            </div>
          )}
        </Select>
        {error && (
          <Box
            sx={{
              color: errorTextColor ? errorTextColor : "#f3de05",
              margin: 0,
              letterSpacing: 1.5,
              fontSize: 10,
              fontWeight: 600,
              fontFamily: "Garet",
              lineHeight: 1.5,
            }}
          >
            {validationMessage ? validationMessage : error}
          </Box>
        )}
      </FormControl>
    </Box>
  );
};

export default DropDown;