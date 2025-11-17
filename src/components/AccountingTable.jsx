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
  Button,
  Box,
  Autocomplete,
  Typography,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import SaveIcon from "@mui/icons-material/Save";
import CancelIcon from "@mui/icons-material/Cancel";
import TouchButton from "./Buttons/TouchButton";

const AccountingTable = ({
  rows,
  setRows,
  isEditing,
  accountOptions,
  handleInputChange,
  deleteRow,
  handleSave,
  handleEdit,
  handleCancel,
  columns,
}) => {
  // Calculate totals
  const calculateTotals = () => {
    const totals = {};
    columns.forEach((col) => {
      if (col.type === "number" && col.showTotal) {
        totals[col.field] = rows.reduce(
          (sum, row) => sum + (parseFloat(row[col.field]) || 0),
          0
        );
      }
    });
    return totals;
  };

  const totals = calculateTotals();

  const renderInputField = (row, column) => {
    const commonSx = {
      "& .MuiInputBase-input": { color: "white" },
      "& .MuiOutlinedInput-notchedOutline": { border: "none" },
      "& .MuiInputBase-input.Mui-disabled": {
        WebkitTextFillColor: "#fff",
      },
      "& .Mui-disabled .MuiOutlinedInput-notchedOutline": {
        borderColor: "rgba(255,255,255,0.4)",
      },
      "& .MuiInputBase-input": {
        color: "#fff",
      },
    };

    switch (column.type) {
      case "autocomplete":
        return (
          <Autocomplete
            freeSolo
            options={column.options || accountOptions}
            value={row[column.field] || ""}
            onChange={(e, newValue) =>
              handleInputChange(row.id, column.field, newValue || "")
            }
            onInputChange={(e, newValue) =>
              handleInputChange(row.id, column.field, newValue)
            }
            disabled={!isEditing}
            renderInput={(params) => (
              <TextField
                {...params}
                placeholder={column.placeholder || "Type to search..."}
                size="small"
                fullWidth
                sx={commonSx}
              />
            )}
          />
        );

      case "number":
        return (
          <TextField
            type="number"
            value={row[column.field] || ""}
            onChange={(e) =>
              handleInputChange(row.id, column.field, e.target.value)
            }
            disabled={!isEditing}
            placeholder={column.placeholder || "0"}
            size="small"
            fullWidth
            InputProps={{
              inputProps: { min: 0 }, 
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
            value={row[column.field] || ""}
            onChange={(e) =>
              handleInputChange(row.id, column.field, e.target.value)
            }
            disabled={!isEditing}
            placeholder={column.placeholder || ""}
            size="small"
            fullWidth
            sx={commonSx}
          />
        );
    }
  };

  return (
    <Box
      sx={{
        p: 1,
      }}
    >
      <Box sx={{ maxWidth: "1400px", margin: "0 auto" }}>
        <Paper elevation={8} sx={{ overflow: "hidden", boxShadow: "none" }}>
          <TableContainer sx={{ bgcolor: "#212a61" }}>
            <Table sx={{ border: "1.5px solid white" }}>
              <TableHead>
                <TableRow>
                  <TableCell
                    sx={{
                      color: "white",
                      fontWeight: "bold",
                      border: "1.5px solid white",
                    }}
                  ></TableCell>
                  {columns.map((column) => (
                    <TableCell
                      key={column.field}
                      sx={{
                        color: "white",
                        fontWeight: "bold",
                        width: column.width || "auto",
                        border: "1.5px solid white",
                      }}
                    >
                      {column.label}
                    </TableCell>
                  ))}
                </TableRow>
              </TableHead>
              <TableBody>
                {rows.map((row) => (
                  <TableRow key={row.id}>
                    <TableCell
                      sx={{
                        color: "white",
                        fontWeight: "bold",
                        border: "1.5px solid white",
                      }}
                    >
                      <IconButton
                        onClick={() => deleteRow(row.id)}
                        disabled={!isEditing || rows.length === 1}
                        color="error"
                        size="small"
                        style={{
                          color: "white",
                        }}
                      >
                        (-)
                      </IconButton>
                    </TableCell>
                    {columns.map((column) => (
                      <TableCell
                        key={column.field}
                        sx={{ border: "1.5px solid white" }}
                      >
                        {renderInputField(row, column)}
                      </TableCell>
                    ))}
                  </TableRow>
                ))}
                <TableRow>
                  <TableCell />
                  <TableCell sx={{ border: "1.5px solid white" }}>
                    <Typography sx={{ color: "white", fontWeight: "bold" }}>
                      Total
                    </Typography>
                  </TableCell>
                  {columns.slice(1).map((column) => (
                    <TableCell
                      key={column.field}
                      sx={{ border: "1.5px solid white" }}
                    >
                      {column.showTotal &&
                      totals[column.field] !== undefined ? (
                        <Typography sx={{ color: "white", fontWeight: "bold" }}>
                          {totals[column.field].toLocaleString()}
                        </Typography>
                      ) : null}
                    </TableCell>
                  ))}
                </TableRow>
              </TableBody>
            </Table>
          </TableContainer>
          <Box
            sx={{
              bgcolor: "#212a61",
              paddingBlock:2,
              display: "flex",
              justifyContent: "flex-end",
              gap: 2,
            }}
          >
            <TouchButton
              text={"Cancel"}
              onClick={handleCancel}
              touchStyle={{
                width: "75px",
              }}
              cancel
            />
            {isEditing ? (
              <TouchButton
                text={"Save"}
                onClick={handleSave}
                success
                touchStyle={{
                  width: "75px",
                }}
              />
            ) : (
              <TouchButton
                text={"Update"}
                onClick={handleEdit}
                touchStyle={{
                  width: "75px",
                }}
              />
            )}
          </Box>
        </Paper>
      </Box>
    </Box>
  );
};

export default AccountingTable;
