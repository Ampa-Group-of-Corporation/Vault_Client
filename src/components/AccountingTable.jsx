import React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  TextField,
  Box,
  Autocomplete,
  Typography,
  Select,
  MenuItem,
  CircularProgress,
} from "@mui/material";
import TouchButton from "./Buttons/TouchButton";
import DateComponent from "./DateComponent";
import DropDown from "./DropDown";

const commonSx = {
  "& .MuiInputBase-input": { color: "#fff" },
  "& .MuiOutlinedInput-notchedOutline": { border: "none" },
  "& .MuiInputBase-input.Mui-disabled": { WebkitTextFillColor: "#fff" },
  "& .Mui-disabled .MuiOutlinedInput-notchedOutline": {
    borderColor: "rgba(255,255,255,0.4)",
  },
};

const AccountingTable = ({
  rows = [],
  setRows,
  isEditing = true,
  isTotal = true,
  accountOptions = [],
  handleInputChange,
  deleteRow,
  handleSave,
  handleEdit,
  handleCancel,
  addRow,
  columns = [],
  loading = false,
}) => {
  const totals = React.useMemo(() => {
    const t = {};
    columns.forEach((col) => {
      if (col.type === "number" && col.showTotal) {
        t[col.field] = rows.reduce(
          (sum, row) => sum + (parseFloat(row[col.field]) || 0),
          0,
        );
      }
    });
    return t;
  }, [rows, columns]);

  const renderCell = (row, col) => {
    const isDisabled = !isEditing || col.disabled;

    switch (col.type) {
      case "autocomplete": {
        const opts = col.options ?? accountOptions;
        const stringOpts = opts.map((o) =>
          typeof o === "object" ? o.label : o,
        );
        return (
          <Autocomplete
            freeSolo
            options={stringOpts}
            value={row[col.field] ?? ""}
            onChange={(_, newValue) =>
              handleInputChange(row.id, col.field, newValue ?? "")
            }
            onInputChange={(_, newValue) =>
              handleInputChange(row.id, col.field, newValue)
            }
            disabled={isDisabled}
            renderInput={(params) => (
              <TextField
                {...params}
                placeholder={col.placeholder ?? "Type to search…"}
                size="small"
                fullWidth
                sx={commonSx}
              />
            )}
          />
        );
      }

      case "dropdown": {
        const opts = col.options ?? [];
        return (
          <Select
            value={row[col.field] ?? ""}
            onChange={(e) =>
              handleInputChange(row.id, col.field, e.target.value)
            }
            disabled={isDisabled}
            displayEmpty
            size="small"
            fullWidth
            sx={{
              color: "#fff",
              "& .MuiOutlinedInput-notchedOutline": { border: "none" },
              "& .MuiSvgIcon-root": { color: "#fff" },
              "&.Mui-disabled": { WebkitTextFillColor: "#fff" },
            }}
            renderValue={(val) => {
              if (!val)
                return (
                  <span style={{ color: "rgba(255,255,255,0.4)" }}>
                    {col.placeholder ?? "Select…"}
                  </span>
                );
              const found = opts.find((o) =>
                typeof o === "object" ? o.value === val : o === val,
              );
              return typeof found === "object" ? found.label : (found ?? val);
            }}
          >
            {opts.map((opt, i) => {
              const val = typeof opt === "object" ? opt.value : opt;
              const label = typeof opt === "object" ? opt.label : opt;
              return (
                <MenuItem key={i} value={val}>
                  {label}
                </MenuItem>
              );
            })}
          </Select>
        );
      }
      // case "dropdown":
      //   return (
      //     <DropDown
      //       name={col.field}
      //       value={row[col.field] || ""}
      //       data={col.options || []}
      //       onChange={(e) =>
      //         handleInputChange(row.id, col.field, e.target.value)
      //       }
      //       disabled={isDisabled}
      //       isSearch
      //       showCheckbox={col.showCheckbox}
      //       multiple={col.multiple}
      //       {...col.props}
      //       style={{
      //         marginLeft: "8px",
      //       }}
      //     />
      //   );
    
        case "date":
        return (
          <DateComponent
            value={row[col.field] || ""}
            onChange={(e) =>
              handleInputChange(
                row.id,
                col.field,
                e?.target?.value ?? e, // handle both cases safely
              )
            }
            disabled={isDisabled}
            {...col.props}
          />
        );
      case "number":
        const formatNumberValue = (value) => {
          if (value === null || value === undefined || value === "") return "0";
          const num = Number(value);
          return Number.isFinite(num) ? String(num) : value;
        };
        return (
          <TextField
            type="number"
            value={formatNumberValue(row[col.field])}
            onFocus={(e) => {
              if (e.target.value === "0") {
                e.target.select(); // typing will replace 0
              }
            }}
            onChange={(e) => {
              let value = e.target.value;

              value = value.replace(/^0+(?=\d)/, "");

              handleInputChange(row.id, col.field, value);
            }}
            onBlur={(e) => {
              if (e.target.value === "") {
                handleInputChange(row.id, col.field, "0");
              }
            }}
            disabled={isDisabled}
            placeholder={col.placeholder ?? "0"}
            size="small"
            fullWidth
            inputProps={{
              min: 0,
              step: 1,
            }}
            sx={{
              ...commonSx,
              "& input::-webkit-outer-spin-button, & input::-webkit-inner-spin-button":
                {
                  WebkitAppearance: "none",
                  margin: 0,
                },
              "& input[type=number]": {
                MozAppearance: "textfield",
              },
            }}
          />
        );

      case "text":
      default:
        return (
          <TextField
            type="text"
            value={row[col.field] ?? ""}
            onChange={(e) =>
              handleInputChange(row.id, col.field, e.target.value)
            }
            disabled={isDisabled}
            placeholder={col.placeholder ?? ""}
            size="small"
            fullWidth
            sx={commonSx}
          />
        );
    }
  };

  const BORDER = "1px solid rgba(255,255,255,0.18)";
  const HEADER_SX = {
    background: "#000A49", // semi-black header
    width: 64,
    textAlign: "center",
    color: "#e5e5e5",
    fontFamily: "Garet",
    fontSize: "12px",
    fontWeight: 600,
    letterSpacing: "0.06em",
    border: BORDER,
    padding: "10px 14px",
    whiteSpace: "nowrap",
  };
  const BODY_SX = {
    border: BORDER,
    padding: "6px 10px",
    width: 64,
    textAlign: "center",
    color: "#e5e5e5",
    fontFamily: "Garet",
    fontSize: "14px",
    fontWeight: 600,
    verticalAlign: "middle",
  };
  const TOTAL_SX = {
    border: BORDER,
    padding: "8px 14px",
  };

  return (
    <Box sx={{ p: 1 }}>
      <Box sx={{ maxWidth: "1400px", margin: "0 auto" }}>
        <Paper
          elevation={8}
          sx={{ overflow: "hidden", boxShadow: "none", borderRadius: "10px" }}
        >
          <TableContainer
            sx={{
              bgcolor: "#212a61",
              borderRadius: "10px 10px 0 0",
              "&::-webkit-scrollbar": { height: "4px", width: "4px" },
              "&::-webkit-scrollbar-track": { background: "transparent" },
              "&::-webkit-scrollbar-thumb": {
                background: "rgba(255,255,255,0.2)",
                borderRadius: "10px",
              },
            }}
          >
            <Table sx={{ borderCollapse: "collapse" }}>
              <TableHead>
                <TableRow>
                  <TableCell
                    sx={{
                      ...HEADER_SX,
                    }}
                  >
                    S.No
                  </TableCell>

                  {columns.map((col) => (
                    <TableCell
                      key={col.field}
                      sx={{ ...HEADER_SX, minWidth: col.width ?? "auto" }}
                    >
                      {col.label}
                    </TableCell>
                  ))}
                </TableRow>
              </TableHead>

              <TableBody>
                {loading ? (
                  <TableRow>
                    <TableCell
                      colSpan={columns.length + 1}
                      sx={{
                        textAlign: "center",
                        padding: "40px",
                        border: BORDER,
                      }}
                    >
                      <Box
                        sx={{
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "center",
                          gap: 1.5,
                        }}
                      >
                        <CircularProgress size={28} sx={{ color: "#90caf9" }} />
                        <Typography
                          sx={{
                            color: "rgba(255,255,255,0.45)",
                            fontSize: 13,
                            fontFamily: "Garet, sans-serif",
                          }}
                        >
                          Fetching data…
                        </Typography>
                      </Box>
                    </TableCell>
                  </TableRow>
                ) : rows.length === 0 ? (
                  <TableRow>
                    <TableCell
                      colSpan={columns.length + 1}
                      sx={{
                        textAlign: "center",
                        padding: "40px",
                        border: BORDER,
                      }}
                    >
                      <Typography
                        sx={{
                          color: "rgba(255,255,255,0.35)",
                          fontSize: 14,
                          fontFamily: "Garet, sans-serif",
                        }}
                      >
                        No eligible applications found for this Chit ID.
                      </Typography>
                    </TableCell>
                  </TableRow>
                ) : (
                  rows.map((row, rowIndex) => {
                    const isEven = rowIndex % 2 === 0;
                    return (
                      <TableRow
                        key={row.id}
                        sx={{
                          backgroundColor: isEven ? "#31396c" : "#212a61",
                          "&:hover": {
                            backgroundColor: "rgba(255,255,255,0.11)",
                          },
                          transition: "background-color 0.15s ease",
                          fontFamily: "Garet",
                        }}
                      >
                        <TableCell
                          sx={{ ...BODY_SX, textAlign: "center", width: 64 }}
                        >
                          {deleteRow ? (
                            <IconButton
                              onClick={() => deleteRow(row.id)}
                              disabled={!isEditing || rows.length === 1}
                              size="small"
                              title="Remove row"
                              sx={{
                                color: "#ff6b6b",
                                fontSize: 13,
                                fontWeight: "bold",
                                width: 28,
                                height: 28,
                                border: "1px solid rgba(255,107,107,0.45)",
                                borderRadius: "6px",
                                "&:hover": {
                                  background: "rgba(255,107,107,0.15)",
                                },
                                "&.Mui-disabled": {
                                  color: "rgba(255,255,255,0.2)",
                                  border: "1px solid rgba(255,255,255,0.1)",
                                },
                              }}
                            >
                              −
                            </IconButton>
                          ) : (
                            <Typography
                              sx={{
                                color: "rgba(255,255,255,0.5)",
                                fontSize: 14,
                                fontFamily: "Garet",
                                color: "#e5e5e5",
                                fontWeight: 600,
                              }}
                            >
                              {rowIndex + 1}
                            </Typography>
                          )}
                        </TableCell>

                        {columns.map((col) => (
                          <TableCell
                            key={col.field}
                            sx={{
                              ...BODY_SX,
                              fontSize: "14px",
                              fontFamily: "Garet",
                              fontWeight: 600,

                              "& .MuiInputBase-root": {
                                fontSize: "14px",
                                fontFamily: "Garet",
                                fontWeight: 600,
                              },

                              "& .MuiOutlinedInput-root": {
                                color: "#e5e5e5",
                              },

                              "& .MuiInputBase-input": {
                                color: "#e5e5e5",
                              },
                            }}
                          >
                            {renderCell(row, col)}
                          </TableCell>
                        ))}
                      </TableRow>
                    );
                  })
                )}
                {isTotal && (
                  <TableRow>
                    <TableCell sx={TOTAL_SX} />
                    {columns.map((col, idx) => (
                      <TableCell key={col.field} sx={TOTAL_SX}>
                        {idx === 0 ? (
                          <Typography
                            sx={{
                              fontSize: 14,
                              fontFamily: "Garet",
                              color: "#e5e5e5",
                              fontWeight: 600,
                            }}
                          >
                            Total
                          </Typography>
                        ) : col.showTotal && totals[col.field] !== undefined ? (
                          <Typography
                            sx={{
                              fontSize: 14,
                              fontFamily: "Garet",
                              color: "#e5e5e5",
                              fontWeight: 600,
                              paddingInline: "8px",
                            }}
                          >
                            {totals[col.field].toLocaleString()}
                          </Typography>
                        ) : null}
                      </TableCell>
                    ))}
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>

          <Box
            sx={{
              bgcolor: "#212a61",
              paddingBlock: 2,
              px: 1,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: 2,
              borderTop: BORDER,
            }}
          >
            <Box>
              {addRow && isEditing && (
                <TouchButton
                  text="+ Add Row"
                  onClick={addRow}
                  touchStyle={{ width: "100px" }}
                />
              )}
            </Box>

            <Box sx={{ display: "flex", gap: 2 }}>
              <TouchButton
                text="Cancel"
                onClick={handleCancel}
                cancel
                touchStyle={{ width: "75px" }}
              />
              {isEditing ? (
                <TouchButton
                  text="Save"
                  onClick={handleSave}
                  success
                  touchStyle={{ width: "75px" }}
                />
              ) : (
                <TouchButton
                  text="Update"
                  onClick={handleEdit}
                  touchStyle={{ width: "75px" }}
                />
              )}
            </Box>
          </Box>
        </Paper>
      </Box>
    </Box>
  );
};

export default AccountingTable;
