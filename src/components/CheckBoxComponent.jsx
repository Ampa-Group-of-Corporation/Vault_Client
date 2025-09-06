import { Box, Checkbox, FormControlLabel } from "@mui/material";

const CheckBoxComponent = ({
  name,
  checkLabel,
  checked,
  onChange,
  size,
  onClick,
  disabled,
  row,
  index,
}) => {
  const handleCheckboxChange = (row) => {
    const value = checkLabel === "Yes" ? "yes" : "no";
    onChange({ target: { name, value, row } });
  };

  const flatDisabled = Array.isArray(disabled) ? disabled.flat() : [];
  console.log(index, flatDisabled, "checkbox disabled array");

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <FormControlLabel
        control={
          <Checkbox
            checked={checked}
            disableRipple
            disabled={!flatDisabled[index]}
            onChange={handleCheckboxChange}
            sx={{
              color: "#ffff",
              "&.Mui-checked": {
                color: "#ffff",
              },

              padding: "0px !important",
              "& .MuiSvgIcon-root": {
                fontSize: "1.5rem",
              },
            }}
            size={size}
            onClick={onClick}
          />
        }
        label={checkLabel}
        sx={{
          color: "#ffff",
          fontSize: 1,
          "& .css-1aoddnl-MuiButtonBase-root-MuiCheckbox-root": {
            padding: 0,
          },
          "& .MuiFormControlLabel-label": {
            fontSize: "13px",
            padding: "1px",
            marginLeft: "5px",
            fontFamily: "Garet",
            fontFamily: "Garet",
            color: "#b1d0e0",
            fontWeight: 600,
          },
          "& .css-1gvi2va-MuiGrid-root": {
            fontFamily: "Garet",
          },
        }}
      />
    </Box>
  );
};

export default CheckBoxComponent;
