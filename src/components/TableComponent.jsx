import * as React from "react";
import styled from "styled-components";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import { bg_color } from "../utills/style";
import Helpers from "../utills/Helpers";
import SyncAltIcon from "@mui/icons-material/SyncAlt";
import Pagination from "./Pagination/Pagination";
import { Tooltip, Typography, Select, MenuItem } from "@mui/material";
import Loader from "./loader/Loader";

const StyledTableContainer = styled(TableContainer)`
  &::-webkit-scrollbar {
    width: 4px;
    z-index: -1;
  }
  &::-webkit-scrollbar-track {
    background: rgba(255, 255, 255, 0.1);
    backdrop-filter: blur(10px);
    border-radius: 10px;
    z-index: -1;
  }
  &::-webkit-scrollbar-thumb {
    background-color: rgba(255, 255, 255, 0.1);
    backdrop-filter: blur(10px);
    border-radius: 10px;
  }
  &::-webkit-scrollbar-thumb:hover {
    background-color: rgba(255, 255, 255, 0.1);
  }
`;

const TableComponent = ({
  heading = [],
  rows = [],
  selectedData,
  checkBox,
  openModal,
  size,
  style,
  data,
  onChange,
  value,
}) => {
  const [currentPage, setCurrentPage] = React.useState(1);
  const [rowsPerPage, setRowsPerPage] = React.useState(5);
  const [sortConfig, setSortConfig] = React.useState({
    key: "s_no",
    direction: "asc",
  });
  const [selected, setSelected] = React.useState([]);
  const isSelectedAll = selected.length === rows.length;

  const totalPages = Math.ceil(rows.length / rowsPerPage);

  const handlePageChange = (newPage) => {
    setCurrentPage(newPage);
  };

  const handleSort = (key) => {
    let direction = "asc";
    if (sortConfig.key === key && sortConfig.direction === "asc") {
      direction = "desc";
    }
    setSortConfig({ key, direction });
  };

  const sortedRows = React.useMemo(() => {
    if (sortConfig.key) {
      return [...rows].sort((a, b) => {
        if (a[sortConfig.key] < b[sortConfig.key]) return sortConfig.direction === "asc" ? -1 : 1;
        if (a[sortConfig.key] > b[sortConfig.key]) return sortConfig.direction === "asc" ? 1 : -1;
        return 0;
      });
    }
    return rows;
  }, [rows, sortConfig]);

  const paginatedRows = sortedRows.slice(
    (currentPage - 1) * rowsPerPage,
    currentPage * rowsPerPage
  );

  const handleRowsPerPageChange = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setCurrentPage(1); // Reset to first page when changing rows per page
  };

  const getSelectedData = (data) => {
    if (openModal) selectedData(data);
  };
 
  return (
      <div style={{ width: "100%" }} className="table-pagenation">
      <StyledTableContainer
        component={Paper}
        className="custom-scrollbar"
        sx={{
          background: "transparent",
          boxShadow: "none",
          maxHeight: 440,
          ...style,
        }}
      >
        <Table stickyHeader aria-label="sticky table">
          <TableHead>
            <TableRow>
              {heading?.map((item, index) => (
                <TableCell
                  key={item.id}
                  sx={{
                    color: "#e5e5e5",
                    fontWeight: 600,
                    borderBottom: "none",
                    background: bg_color,
                    cursor: "pointer",
                    fontFamily: 'Garet',
                    borderRight: (index === item.length - 1) ? 'none' : '0.5px solid rgb(255 255 255 / 50%)',
                    "&:last-child": {
                      borderRight: 0,
                    },
                  }}
                  align="left"
                >
                  {Helpers.transform(item.head) === "s_no" ? (
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "4px",
                      }}
                    >
                      {/* <Checkbox
                        sx={{ color: "#fff" }}
                        checked={isSelectedAll}
                        onChange={handleSelectAll}
                        inputProps={{ "aria-label": "select all rows" }}
                        onClick={(e) => e.stopPropagation()}
                      /> */}

                      <div
                        onClick={() => handleSort(Helpers.transform(item.head))}
                        style={{
                          display: "flex",
                          gap: "4px",
                        }}
                      >
                        S.No
                        {sortConfig.key === Helpers.transform(item.head) ? (
                          sortConfig.direction === "asc" ? (
                            <SyncAltIcon
                              style={{
                                marginLeft: "5px",
                                transform: "rotate(90deg)",
                                fontSize: "18px",
                              }}
                            />
                          ) : (
                            <SyncAltIcon
                              style={{
                                marginLeft: "5px",
                                transform: "rotate(90deg)",
                                fontSize: "18px",
                              }}
                            />
                          )
                        ) : (
                          <SyncAltIcon
                            style={{
                              opacity: 0.5,
                              marginLeft: "5px",
                              transform: "rotate(90deg)",
                              fontSize: "16px",
                            }}
                          />
                        )}
                      </div>
                    </div>
                  ) : (
                    <div
                      onClick={() => handleSort(Helpers.transform(item.head))}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "4px",
                        minWidth: "120px",
                      }}
                    >
                      {Helpers.transformString(item?.head)}
                      {sortConfig.key === Helpers.transform(item.head) ? (
                        sortConfig.direction === "asc" ? (
                          <SyncAltIcon
                            style={{
                              marginLeft: "5px",
                              transform: "rotate(90deg)",
                              fontSize: "18px",
                            }}
                          />
                        ) : (
                          <SyncAltIcon
                            style={{
                              marginLeft: "5px",
                              transform: "rotate(90deg)",
                              fontSize: "18px",
                            }}
                          />
                        )
                      ) : (
                        <SyncAltIcon
                          style={{
                            opacity: 0.5,
                            marginLeft: "5px",
                            transform: "rotate(90deg)",
                            fontSize: "16px",
                          }}
                        />
                      )}
                    </div>
                  )}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {paginatedRows.map((row, i) => (
              <TableRow
                key={i}
                sx={{
                  "&:last-child td, &:last-child th": { borderBottom: '0.5px solid rgb(255 255 255 / 50%)' },
                  "&:nth-of-type(odd)": {
                    backgroundColor: "rgba(255,255,255,0.07)",
                  },
                  cursor: "pointer",

                }}
                onClick={() => getSelectedData(row)}
              >
                {heading?.map((e, i) => (
                  <TableCell
                    component="th"
                    align="left"
                    scope="row"
                    key={i}
                    sx={{
                      color: "#e5e5e5",
                      fontWeight: 600,
                      borderBottom: "none",
                      verticalAlign: "middle",
                      fontSize: "14px",
                      fontFamily: 'Garet',
                      cursor: "pointer",
                      borderRight: (i === e.length - 1) ? 'none' : '0.5px solid rgb(255 255 255 / 50%)',
                      "&:last-child": {
                        borderRight: 0,
                      }
                    }}
                    size={size}
                    data={data}
                    onChange={onChange}
                    value={value}
                  >
                    {Helpers.transform(e.head) === "s_no" ? (
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "flex-start",
                          alignItems: "center",
                        }}
                      >
                        {/* <Checkbox
                            sx={{ color: "#fff" }}
                            checked={selected.includes(row.s_no)}
                            onChange={() => handleSelectRow(row.s_no)}
                            inputProps={{ 'aria-label': `select row ${i}` }}
                            // sx={{color:'white'}}
                          /> */}
                        <Typography >
                          {row?.[Helpers.transform(e.head)] ?? null}
                        </Typography>
                      </div>
                    ) : Helpers.transform(e.head) === "status" ? (
                      row?.approved_status ? (
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            textAlign: "center",
                            gap: "10px",
                            position: 'relative',
                            zIndex: 5
                          }}
                        >
                          <span
                            style={{
                              height: "8px",
                              width: "8px",
                              borderRadius: "50%",
                              display: "inline-block",
                              marginRight: "12px",
                              verticalAlign: "middle",
                              position: 'relative',
                              zIndex: 5,
                              backgroundColor:
                                row?.approved_status === "Approved"
                                  ? "green"
                                  : row?.approved_status === "Rejected"
                                    ? "#cc0000"
                                    : row?.approved_status === "Pending"
                                      ? "rgb(228, 187, 109)"
                                      : null
                            }}
                          />
                          <Typography
                            variant="body2"
                            sx={{
                              verticalAlign: "middle",
                              fontSize: "14px",
                              fontFamily: 'Garet',
                              fontWeight: 600,
                            }}
                          >
                            {row?.approved_status}
                          </Typography>
                        </div>
                      ) : null  // Render nothing if approved_status is null or undefined
                    ) : e?.transform ? (
                      e?.transform(row[e.head])
                    ) : (
                      row?.[Helpers.transform(e.head)]
                    )}
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </StyledTableContainer>
      <div style={{ display: "flex", justifyContent: "flex-end", alignItems: "center", padding: "12px", fontFamily: 'Garet', fontSize: '14px', fontWeight: 400, color: 'whitesmoke', gap: '0.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Typography variant="body2" >Rows per page:</Typography>
          <Select
            value={rowsPerPage}
            onChange={handleRowsPerPageChange}
            variant="outlined"
            size="small"
            sx={{
              '& .css-jedpe8-MuiSelect-select-MuiInputBase-input-MuiOutlinedInput-input': {
                padding: "3.5px 9px",
                border: "1px solid whitesmoke",
                color: "whitesmoke"
              },
              '& .css-hfutr2-MuiSvgIcon-root-MuiSelect-icon':{
                color: "whitesmoke"
              }
            }}
          >
            <MenuItem value={5}>5</MenuItem>
            <MenuItem value={10}>10</MenuItem>
            <MenuItem value={100}>100</MenuItem>
            <MenuItem value={500}>500</MenuItem>
          </Select>
          <Typography variant="body2">{currentPage} of {totalPages}</Typography>
        </div>
        <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={handlePageChange} />
      </div>
     </div>
  );
};

export default TableComponent;