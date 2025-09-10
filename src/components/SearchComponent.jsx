import { TextField } from "@mui/material";

const SearchComponent = ({
  labelSearch,
  labelStyle,
  size = "medium", // "small" | "medium"
  placeholder,
  onChange,
  value,
}) => {
  return (
    <div>
      <label>
        <span style={{ color: "#b1d0e0", ...labelStyle }}>{labelSearch}</span>
      </label>
      <TextField
        variant="outlined"
        fullWidth
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        sx={{
          mt: 0.7,
          "& .MuiOutlinedInput-root": {
            background: "rgba(255, 255, 255, 0.07)",
            borderRadius: "3px",
            height: size === "small" ? 36 : 38,
            color: "#fff",
            fontFamily: "Garet",
            fontWeight: 600,
            fontSize: 16,
            px: "10px",
            "& .MuiOutlinedInput-notchedOutline": { border: "none" },
          },
          "& .MuiInputBase-input": {
            p: 0,
            "&::placeholder": {
              color: "#b1d0e0",
              opacity: 1,
              fontSize: size === "small" ? 12 : 15,
              fontWeight: 600,
              fontFamily: "Garet",
            },
          },
        }}
        inputProps={{ "aria-label": labelSearch }}
      />
    </div>
  );
};

export default SearchComponent;
