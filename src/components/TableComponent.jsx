import React from "react";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import { bg_color } from "../utills/style";
import Helpers from "../utills/Helpers";
import SyncAltIcon from "@mui/icons-material/SyncAlt";
import Pagination from "./Pagination/Pagination";
import {
  Typography,
  Select,
  MenuItem,
  Box,
  Grid,
  useTheme,
  Checkbox,
} from "@mui/material";
import Loader from "./loader/Loader";
import DropDown from "./DropDown";
import SearchComponent from "./SearchComponent";
import DateComponent from "./DateComponent";
import SubmitButton from "./Buttons/SubmitButton";
import dayjs from "dayjs";
import CheckBoxComponent from "./CheckBoxComponent";
import EmptyComponent from "./EmptyComponent";
import TouchButton from "./Buttons/TouchButton";
import moment from "moment";

const TableComponent = ({
  heading = [],
  rows = [],
  selectedData,
  checkBox,
  openModal,
  style,
  filterOptions = {},
  selectedPagination,
  setSelectedRowData,
  checkedArray = [],
  checkString,
  onClick,
  checkBoxDisabled,
  loading,
  getTotalPage = null,
  getTotalRowPage = null,
  initialCurrentPage = 1,
  initialRowsPerPage = 5,
  onPageChange: externalPageChange,
  onRowsPerPageChange: externalRowsPerPageChange,
  getCheckboxProps = null,
  sort,
  // currentPage,
  // limit,
  // totalPages,
  // onPageChange,
  // onLimitChange
}) => {
  const [currentPage, setCurrentPage] = React.useState(1);
  const [rowsPerPage, setRowsPerPage] = React.useState(5);
  const [sortConfig, setSortConfig] = React.useState({
    key: "",
    direction: sort ? sort : "asc",
  });
  const arr = Array.isArray(checkedArray) ? checkedArray : [];
  const result = arr?.map((e) => e[checkString]);

  const [selected, setSelected] = React.useState([]);
  const [showEmptyState, setShowEmptyState] = React.useState(false);
  const [filters, setFilters] = React.useState({
    search: "",
    dropdown: {},
    date: {},
  });
  const theme = useTheme();
  React.useEffect(() => {
    setCurrentPage(initialCurrentPage);
  }, [initialCurrentPage]);

  React.useEffect(() => {
    setRowsPerPage(initialRowsPerPage);
  }, [initialRowsPerPage]);

  React.useEffect(() => {
    if (heading?.length && !sortConfig.key) {
      setSortConfig((prev) => ({
        ...prev,
        key: heading[0].head,
      }));
    }
  }, [heading, sortConfig.key]);

  React.useEffect(() => {
    let timer;
    if (!loading) {
      timer = setTimeout(() => {
        setShowEmptyState(true);
      }, 3000);
    } else {
      setShowEmptyState(false);
    }

    return () => {
      if (timer) clearTimeout(timer);
    };
  }, [loading]);

  // React.useEffect(() => {
  //   setSelected(Array.isArray(arr) ? arr : []);
  // }, [JSON.stringify(arr)]);

  React.useEffect(() => {
    if (result) {
      setSelected(result);
    }
  }, [result.length > 0]);

  const handleSearchChange = (field, value) => {
    setFilters((prev) => ({
      ...prev,
      search: { ...prev.search, [field]: value },
    }));
  };
  const handleDropdownChange = (field, value) => {
    setFilters((prev) => ({
      ...prev,
      dropdown: { ...prev.dropdown, [field]: value },
    }));
  };
  const handleDateChange = (key, value) => {
    setFilters((prev) => ({
      ...prev,
      date: { ...prev.date, [key]: value },
    }));
  };

  const filteredRows =
    rows?.filter((row) => {
      const searchFilters =
        filterOptions?.searchFields?.every(({ key }) => {
          if (!filters?.search?.[key]) return true;
          return row[key]
            ?.toLowerCase()
            .includes(filters.search[key].toLowerCase());
        }) ?? true;
      const dropdownFilters =
        filterOptions?.dropdownFields?.every(({ key }) => {
          if (!filters?.dropdown?.[key] || filters.dropdown[key] === "All")
            return true;
          return row[key] === filters.dropdown[key];
        }) ?? true;
      const dateFilters =
        filterOptions?.datePickerFields?.every(({ key, type }) => {
          if (!filters?.date?.[key]) return true;
          const filterYear = filters.date[key];
          const rowYear = dayjs(row[key]).format("YYYY");
          return rowYear === filterYear;
        }) ?? true;

      return searchFilters && dropdownFilters && dateFilters;
    }) || [];

  const handleReset = () => {
    setFilters({
      search: "",
      dropdown: {},
      date: {},
    });
  };

  const totalPages = Math.ceil(filteredRows?.length / rowsPerPage);

  const handlePageChange = (newPage) => {
    if (
      typeof getTotalRowPage == "function" &&
      typeof getTotalPage == "function"
    ) {
      getTotalPage(newPage);
    }
    setCurrentPage(newPage);
    if (externalPageChange) {
      externalPageChange(newPage);
    }
  };
  React.useEffect(() => {
    setCurrentPage(initialCurrentPage);
  }, [initialCurrentPage]);

  const handleSort = (key) => {
    let direction = "asc";
    if (sortConfig.key === key && sortConfig.direction === "asc") {
      direction = "desc";
    } else if (sortConfig.key === key && sortConfig.direction === "desc") {
      direction = "asc";
    }
    setSortConfig({ key, direction });
  };

  const sortedFilteredRows = React.useMemo(() => {
    if (!sortConfig.key) return filteredRows;

    const parseChitId = (value) => {
      if (!value) return 0;
      const match = String(value).match(/([0-9.]+)\s*([klc])?/i);
      if (!match) return 0;
      let [, numberPart, suffix] = match;
      let num = parseFloat(numberPart);
      if (isNaN(num)) return 0;
      switch (suffix?.toLowerCase()) {
        case "k":
          num *= 1_000;
          break;
        case "l":
          num *= 100_000;
          break;
        case "c":
          num *= 10_000_000;
          break;
        default:
          break;
      }
      return num;
    };

    return [...filteredRows].sort((a, b) => {
      const key =
        sortConfig.key.toLowerCase() === "updatedat"
          ? "updatedAt"
          : sortConfig.key.toLowerCase() === "createdat"
            ? "createdAt"
            : sortConfig.key;

      const valA = a[key];
      const valB = b[key];

      if (key === "chit_id") {
        const numA = parseChitId(valA);
        const numB = parseChitId(valB);
        return sortConfig.direction === "asc" ? numA - numB : numB - numA;
      }
      if (key === "updatedAt") {
        const dateA = valA ? moment(valA) : null;
        const dateB = valB ? moment(valB) : null;

        if (!dateA && !dateB) return 0;
        if (!dateA) return sortConfig.direction === "asc" ? -1 : 1;
        if (!dateB) return sortConfig.direction === "asc" ? 1 : -1;

        if (sortConfig.direction === "asc") {
          return dateA.isBefore(dateB) ? -1 : dateA.isAfter(dateB) ? 1 : 0;
        } else {
          return dateA.isAfter(dateB) ? -1 : dateA.isBefore(dateB) ? 1 : 0;
        }
      }
      const aVal = valA ?? "";
      const bVal = valB ?? "";
      const isNumeric = !isNaN(aVal) && !isNaN(bVal);
      if (isNumeric) {
        // return;
        return sortConfig.direction === "asc"
          ? Number(aVal) - Number(bVal)
          : Number(bVal) - Number(aVal);
      }

      return sortConfig.direction === "asc"
        ? String(aVal).localeCompare(String(bVal))
        : String(bVal).localeCompare(String(aVal));
    });
  }, [filteredRows, sortConfig]);

  const paginatedRows = sortedFilteredRows.slice(
    (currentPage - 1) * rowsPerPage,
    currentPage * rowsPerPage,
  );

  const handleRowsPerPageChange = (event) => {
    const newRowsPerPage = parseInt(event.target.value, 10);
    // coming from kalai_dev
    // setSelected([]);
    setRowsPerPage(newRowsPerPage);
    if (
      typeof getTotalRowPage == "function" &&
      typeof getTotalPage == "function"
    ) {
      getTotalRowPage(parseInt(event.target.value, 10));
      getTotalPage(1);
    }
    setCurrentPage(1);
    if (externalRowsPerPageChange) {
      externalRowsPerPageChange(newRowsPerPage);
    }

    if (externalPageChange) {
      externalPageChange(1);
    }
  };

  const getSelectedData = (data) => {
    if (openModal) selectedData(data);
  };

  const handleSelectAll = () => {
    const isAllSelected = selected.length === paginatedRows.length;
    if (!isAllSelected) {
      setSelectedRowData(paginatedRows);
      setSelected(paginatedRows.map((row) => row[checkString]));
    } else {
      setSelectedRowData([]);
      setSelected([]);
    }
  };
  const handleSelectRow = (data, rowSNo) => {
    setSelected((prevSelected) => {
      if (prevSelected?.includes(rowSNo)) {
        const updatedSelected = prevSelected?.filter((_id) => {
          return _id !== rowSNo;
        });
        setSelectedRowData((prevRowData) =>
          prevRowData?.filter((row) => row[checkString] !== rowSNo),
        );
        return updatedSelected;
      } else {
        setSelectedRowData((prevRowData) => [...prevRowData, data]);
        return [...prevSelected, rowSNo];
      }
    });
  };

  const allFinalApprovals = checkBoxDisabled?.map((row) => {
    return row.installment_dues?.map((due) => due.ins_final_approval);
  });

  return (
    <div style={{ width: "100%" }} className="table-pagenation">
      <Box
        sx={{
          borderRadius: "1px",
        }}
      >
        <Grid container spacing={2} sx={{ width: "100%" }} p={1} mt={-2}>
          {/* Dropdown Fields */}{" "}
          {filterOptions?.dropdownFields?.length > 0 &&
            filterOptions.dropdownFields.map(({ key, label, options }) => (
              <Grid item xl={3} lg={3} md={3} sm={12} xs={12} key={key}>
                <DropDown
                  isSearch
                  isLabel
                  label={label}
                  data={options}
                  value={filters?.[key] || "All"}
                  onChange={(e) => handleDropdownChange(key, e.target.value)}
                />
              </Grid>
            ))}
          {filterOptions?.searchFields?.length > 0 &&
            filterOptions.searchFields.map(({ key, placeholder, label }) => (
              <Grid item xl={3} lg={3} md={3} sm={12} xs={12} key={key}>
                <SearchComponent
                  labelSearch={label}
                  placeholder={placeholder}
                  value={filters?.[key] || ""}
                  onChange={(e) => handleSearchChange(key, e.target.value)}
                />
              </Grid>
            ))}
          {filterOptions?.datePickerFields?.length > 0 &&
            filterOptions.datePickerFields.map(({ key, label, type }) => (
              <Grid item xl={3} lg={3} md={3} sm={12} xs={12} key={key}>
                <DateComponent
                  label={label}
                  picker={type || "year"}
                  value={filters?.[key] || null}
                  onChange={(date) => handleDateChange(key, date.target.value)}
                />
              </Grid>
            ))}
          {(filterOptions?.dropdownFields?.length ||
            filterOptions?.searchFields?.length ||
            filterOptions?.datePickerFields?.length) > 0 && (
            <Grid item xl={3} lg={3} md={3} sm={12} xs={12} mt={3}>
              <TouchButton error text={"Reset"} onClick={handleReset} />
            </Grid>
          )}
        </Grid>
      </Box>
      <TableContainer
        sx={{
          "&::-webkit-scrollbar": {
            width: "4px",
            zIndex: -1,
          },
          "&::-webkit-scrollbar-track": {
            background: "rgba(255, 255, 255, 0.1)",
            backdropFilter: "blur(10px)",
            borderRadius: "10px",
            zIndex: -1,
          },
          "&::-webkit-scrollbar-thumb": {
            backgroundColor: "rgba(255, 255, 255, 0.1)",
            backdropFilter: "blur(10px)",
            borderRadius: "10px",
          },
          "&::-webkit-scrollbar-thumb:hover": {
            backgroundColor: "rgba(255, 255, 255, 0.2)", // Slightly different for hover effect
          },
        }}
      >
        <Box
          sx={{
            borderRadius: "1px",
          }}
        >
          <Grid container spacing={2} sx={{ width: "100%" }} p={1} mt={-2}>
            {filterOptions?.dropdownFields?.length > 0 &&
              filterOptions.dropdownFields.map(({ key, label, options }) => (
                <Grid item xl={3} lg={3} md={3} sm={12} xs={12} key={key}>
                  <DropDown
                    isLabel
                    label={label}
                    data={options}
                    value={filters.dropdown[key] || "All"}
                    onChange={(e) => handleDropdownChange(key, e.target.value)}
                  />
                </Grid>
              ))}
            {filterOptions?.searchFields?.length > 0 &&
              filterOptions.searchFields.map(({ key, placeholder, label }) => (
                <Grid item xl={3} lg={3} md={3} sm={12} xs={12} key={key}>
                  <SearchComponent
                    labelSearch={label}
                    placeholder={placeholder}
                    value={filters.search[key] || ""}
                    onChange={(e) => handleSearchChange(key, e.target.value)}
                  />
                </Grid>
              ))}
            {filterOptions?.datePickerFields?.length > 0 &&
              filterOptions.datePickerFields.map(({ key, label, type }) => (
                <Grid item xl={3} lg={3} md={3} sm={12} xs={12} key={key}>
                  <DateComponent
                    label={label}
                    picker="year"
                    value={filters?.date?.[key] || null}
                    onChange={(date) =>
                      handleDateChange(key, date.target.value)
                    }
                  />
                </Grid>
              ))}
            {(filterOptions?.dropdownFields?.length ||
              filterOptions?.searchFields?.length ||
              filterOptions?.datePickerFields?.length) > 0 && (
              <Grid item xl={3} lg={3} md={3} sm={12} xs={12} mt={3}>
                <TouchButton error text={"Reset"} onClick={handleReset} />
              </Grid>
            )}
          </Grid>
        </Box>
        <>
          {loading ? (
            <Loader />
          ) : (
            <Table stickyHeader aria-label="sticky table">
              <TableHead>
                <TableRow>
                  {heading?.map((item, index) => {
                    return (
                      <TableCell
                        size="small"
                        key={item._id}
                        sx={{
                          color: "#e5e5e5",
                          fontWeight: 600,
                          borderBottom: "none",
                          background: bg_color,
                          cursor: "pointer",
                          fontFamily: "Garet",
                          fontSize: 12,
                          borderRight:
                            index === item.length - 1
                              ? "none"
                              : "0.5px solid rgb(255 255 255 / 50%)",
                          "&:last-child": {
                            borderRight: 0,
                          },
                        }}
                        align="left"
                      >
                        {Helpers.transform(item.head) === "id" ? (
                          <div
                            style={{
                              display: "flex",
                              alignItems: "center",
                              gap: "4px",
                            }}
                          >
                            <div
                              onClick={() =>
                                handleSort(Helpers.transform(item.head))
                              }
                              style={{
                                display: "flex",
                                gap: "4px",
                                alignItems: "center",
                              }}
                            >
                              {checkBox && (
                                <CheckBoxComponent
                                  style={{
                                    color:
                                      theme.palette.mode === "#f0f8ff"
                                        ? "#f0f8ff"
                                        : "#f0f8ff",
                                  }}
                                  checked={
                                    selected.length === paginatedRows.length
                                  }
                                  onChange={handleSelectAll}
                                  onClick={(e) => e.stopPropagation()}
                                  // disabled={false}
                                />
                              )}
                              S.No
                              {sortConfig.key ===
                              Helpers.transform(item.head) ? (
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
                            style={{
                              display: "flex",
                              alignItems: "center",
                              gap: "4px",
                              minWidth: "120px",
                            }}
                            onClick={() =>
                              handleSort(Helpers.transform(item.head))
                            }
                          >
                            {item?.change
                              ? item?.change(item?.change)
                              : Helpers.transformString(item?.head)}
                            <>
                              {sortConfig.key ===
                              Helpers.transform(item.head) ? (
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
                            </>
                          </div>
                        )}
                      </TableCell>
                    );
                  })}
                </TableRow>
              </TableHead>
              <TableBody>
                {paginatedRows?.length > 0 ? (
                  paginatedRows?.map((row, rowIndex) => {
                    const isDisabled = row?.customer_type === "Management";
                    const isDisabledAuction =
                      row.installment_dues?.[0]?.ins_final_approval === false ||
                      !row.installment_dues?.length ||
                      getCheckboxProps?.(row)?.disabled;
                    const participantKey = row?.participant_id;
                    const rowKey = row?.participant_id || row?._id || rowIndex;
                    return (
                      <TableRow
                        key={rowKey}
                        sx={{
                          "&:last-child td, &:last-child th": {
                            borderBottom: "0.5px solid rgb(255 255 255 / 50%)",
                          },
                          "&:nth-of-type(odd)": {
                            backgroundColor: "rgba(255,255,255,0.07)",
                          },
                          cursor: isDisabled ? "not-allowed" : "pointer",
                          opacity: isDisabled ? 0.5 : 1,
                        }}
                        onClick={() => {
                          if (!isDisabled) {
                            getSelectedData(row);
                          }
                        }}
                      >
                        {heading?.map((e, cellIndex) => (
                          <TableCell
                            key={
                              e?.transform && participantKey
                                ? `${rowKey}-${e.head}`
                                : cellIndex
                            }
                            size="small"
                            align="left"
                            onClick={onClick}
                            sx={{
                              color: "#e5e5e5",
                              fontWeight: 600,
                              borderBottom: "none",
                              verticalAlign: "middle",
                              padding: "16px",
                              fontSize: "14px",
                              fontFamily: "Garet",
                              cursor: "pointer",
                              borderRight:
                                cellIndex === heading.length - 1
                                  ? "none"
                                  : "0.5px solid rgb(255 255 255 / 50%)",
                            }}
                          >
                            {Helpers.transform(e.head) === "_id" ? (
                              <div
                                style={{
                                  display: "flex",
                                  justifyContent: "flex-start",
                                  alignItems: "center",
                                }}
                              >
                                {checkBox && (
                                  <Checkbox
                                    sx={{
                                      color: "#fff",
                                      "&.Mui-checked": {
                                        color: "#fff",
                                      },
                                    }}
                                    checked={
                                      getCheckboxProps?.(row)?.checked !==
                                      undefined
                                        ? getCheckboxProps(row).checked
                                        : arr.includes(row[checkString]) ||
                                          selected.includes(row[checkString])
                                    }
                                    onChange={() => {
                                      if (!arr.includes(row[checkString])) {
                                        handleSelectRow(row, row[checkString]);
                                      }
                                    }}
                                    onClick={(e) => e.stopPropagation()}
                                    disabled={isDisabledAuction}
                                    disableRipple
                                  />
                                )}
                              </div>
                            ) : Helpers.transform(e.head) === "status" ? (
                              <div
                                style={{
                                  display: "flex",
                                  alignItems: "center",
                                  textAlign: "center",
                                  gap: "10px",
                                  position: "relative",
                                  zIndex: 5,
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
                                    position: "relative",
                                    zIndex: 5,
                                    backgroundColor:
                                      row?.status === "Approved"
                                        ? "green"
                                        : row?.status === "Rejected"
                                          ? "#cc0000"
                                          : row?.status === "Pending"
                                            ? "rgb(228, 187, 109)"
                                            : null, // default color for undefined status
                                  }}
                                />
                                <Typography
                                  variant="body2"
                                  sx={{
                                    verticalAlign: "middle",
                                    fontSize: "14px",
                                    fontFamily: "Garet",
                                    fontWeight: 600,
                                  }}
                                >
                                  {row?.status ?? null}{" "}
                                </Typography>
                              </div>
                            ) : e?.transform && participantKey ? (
                              e.transform(row, rowIndex)
                            ) : e?.transform ? (
                              e?.transform(row[e.head], rowIndex)
                            ) : (
                              row?.[Helpers.transform(e.head)]
                            )}
                          </TableCell>
                        ))}
                      </TableRow>
                    );
                  })
                ) : showEmptyState ? (
                  <TableRow
                    sx={{
                      "&:last-child td, &:last-child th": {
                        borderBottom: "0.5px solid rgb(255 255 255 / 50%)",
                      },
                      "&:nth-of-type(odd)": {
                        backgroundColor: "rgba(255,255,255,0.07)",
                      },
                      cursor: "pointer",
                    }}
                  >
                    <TableCell
                      colSpan={heading?.length}
                      style={{
                        textAlign: "center",
                        padding: "16px",
                        color: "#e5e5e5",
                        fontWeight: 600,
                        borderBottom: "none",
                        verticalAlign: "middle",
                        fontSize: "14px",
                        fontFamily: "Garet",
                      }}
                    >
                      <EmptyComponent />
                    </TableCell>
                  </TableRow>
                ) : (
                  <TableRow
                    sx={{
                      "&:last-child td, &:last-child th": {
                        borderBottom: "0.5px solid rgb(255 255 255 / 50%)",
                      },
                      "&:nth-of-type(odd)": {
                        backgroundColor: "rgba(255,255,255,0.07)",
                      },
                    }}
                  >
                    <TableCell
                      colSpan={heading?.length}
                      style={{
                        textAlign: "center",
                        padding: "16px",
                        color: "#e5e5e5",
                        fontSize: "14px",
                        fontFamily: "Garet",
                        minHeight: "200px",
                        verticalAlign: "middle",
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "center",
                          alignItems: "center",
                          minHeight: "150px",
                          opacity: 0.7,
                          flexDirection: "column",
                          gap: "10px",
                        }}
                      >
                        <div>Fetching data...</div>
                        <div
                          style={{
                            width: "20px",
                            height: "20px",
                            border: "2px solid #e5e5e5",
                            borderTop: "2px solid transparent",
                            borderRadius: "50%",
                            animation: "spin 1s linear infinite",
                          }}
                        ></div>
                      </div>
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          )}
        </>
      </TableContainer>
      {!selectedPagination && (
        <Box
          sx={{
            display: "flex",
            justifyContent: "flex-end",
            alignItems: "center",
            padding: "12px",
            fontFamily: "Garet",
            fontSize: "14px",
            fontWeight: 400,
            color: "whitesmoke",
            gap: "0.5rem",
            width: "auto",
            [theme.breakpoints.down(650)]: {
              flexDirection: "column",
              marginTop: "1rem",
              gap: "1rem",
            },
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <Typography variant="body2">Rows per page:</Typography>
            <Select
              // value={limit} onChange={(e) => onLimitChange(Number(e.target.value))}
              onChange={handleRowsPerPageChange}
              value={rowsPerPage}
              variant="outlined"
              size="small"
              sx={{
                "& .css-jedpe8-MuiSelect-select-MuiInputBase-input-MuiOutlinedInput-input":
                  {
                    padding: "3.5px 9px",
                    border: "1px solid whitesmoke",
                    color: "whitesmoke",
                  },
                "& .css-hfutr2-MuiSvgIcon-root-MuiSelect-icon": {
                  color: "whitesmoke",
                },
              }}
            >
              <MenuItem value={5}>5</MenuItem>
              <MenuItem value={10}>10</MenuItem>
              <MenuItem value={100}>100</MenuItem>
              <MenuItem value={500}>500</MenuItem>
            </Select>
            <Typography variant="body2">
              {currentPage} of {totalPages}
            </Typography>
          </div>
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        </Box>
      )}
    </div>
  );
};

export default TableComponent;

// import React from "react";
// import Table from "@mui/material/Table";
// import TableBody from "@mui/material/TableBody";
// import TableCell from "@mui/material/TableCell";
// import TableContainer from "@mui/material/TableContainer";
// import TableHead from "@mui/material/TableHead";
// import TableRow from "@mui/material/TableRow";
// import { bg_color } from "../utills/style";
// import Helpers from "../utills/Helpers";
// import SyncAltIcon from "@mui/icons-material/SyncAlt";
// import Pagination from "./Pagination/Pagination";
// import {
//   Typography,
//   Select,
//   MenuItem,
//   Box,
//   Grid,
//   useTheme,
//   Checkbox,
// } from "@mui/material";
// import Loader from "./loader/Loader";
// import DropDown from "./DropDown";
// import SearchComponent from "./SearchComponent";
// import DateComponent from "./DateComponent";
// import dayjs from "dayjs";
// import CheckBoxComponent from "./CheckBoxComponent";
// import EmptyComponent from "./EmptyComponent";
// import TouchButton from "./Buttons/TouchButton";
// import moment from "moment";

// const TableComponent = ({
//   heading = [],
//   rows = [],
//   selectedData,
//   checkBox,
//   openModal,
//   style,
//   filterOptions = {},
//   selectedPagination,
//   setSelectedRowData,
//   checkedArray = [],
//   checkString,
//   onClick,
//   checkBoxDisabled,
//   loading,
//   getTotalPage = null,
//   getTotalRowPage = null,
//   initialCurrentPage = 1,
//   initialRowsPerPage = 5,
//   onPageChange: externalPageChange,
//   onRowsPerPageChange: externalRowsPerPageChange,
//   isPagination = false, // toggle between the two modes
//   activePage, // current page (controlled by parent)
//   limit, // rows per page (controlled by parent)
//   pageCount, // total pages  (controlled by parent)
//   updateCurrentPage, // (page: number) => void
//   handlePaginationPageChange,
//   handlePaginationRowsPerPageChange,
//   getCheckboxProps = null,
//   sort,
// }) => {
//   const [currentPage, setCurrentPage] = React.useState(initialCurrentPage);
//   const [rowsPerPage, setRowsPerPage] = React.useState(initialRowsPerPage);

//   const [sortConfig, setSortConfig] = React.useState({
//     key: "",
//     direction: sort ?? "asc",
//   });
//   const [selected, setSelected] = React.useState([]);
//   const [showEmptyState, setShowEmptyState] = React.useState(false);
//   const [filters, setFilters] = React.useState({
//     search: {},
//     dropdown: {},
//     date: {},
//   });

//   const theme = useTheme();
//   const arr = Array.isArray(checkedArray) ? checkedArray : [];
//   const result = arr.map((e) => e[checkString]);

//   React.useEffect(() => {
//     if (!isPagination) setCurrentPage(initialCurrentPage);
//   }, [initialCurrentPage, isPagination]);

//   React.useEffect(() => {
//     if (!isPagination) setRowsPerPage(initialRowsPerPage);
//   }, [initialRowsPerPage, isPagination]);

//   React.useEffect(() => {
//     if (heading?.length && !sortConfig.key) {
//       setSortConfig((prev) => ({ ...prev, key: heading[0].head }));
//     }
//   }, [heading, sortConfig.key]);

//   React.useEffect(() => {
//     let timer;
//     if (!loading) {
//       timer = setTimeout(() => setShowEmptyState(true), 3000);
//     } else {
//       setShowEmptyState(false);
//     }
//     return () => clearTimeout(timer);
//   }, [loading]);

//   React.useEffect(() => {
//     if (result.length > 0) setSelected(result);
//   }, [result.length]);

//   const handleSearchChange = (field, value) =>
//     setFilters((prev) => ({
//       ...prev,
//       search: { ...prev.search, [field]: value },
//     }));

//   const handleDropdownChange = (field, value) =>
//     setFilters((prev) => ({
//       ...prev,
//       dropdown: { ...prev.dropdown, [field]: value },
//     }));

//   const handleDateChange = (key, value) =>
//     setFilters((prev) => ({ ...prev, date: { ...prev.date, [key]: value } }));

//   const handleReset = () => setFilters({ search: {}, dropdown: {}, date: {} });

//   const filteredRows = (rows ?? []).filter((row) => {
//     const searchOk =
//       filterOptions?.searchFields?.every(({ key }) => {
//         if (!filters.search[key]) return true;
//         return row[key]
//           ?.toLowerCase()
//           .includes(filters.search[key].toLowerCase());
//       }) ?? true;
//     const dropdownOk =
//       filterOptions?.dropdownFields?.every(({ key }) => {
//         if (!filters.dropdown[key] || filters.dropdown[key] === "All")
//           return true;
//         return row[key] === filters.dropdown[key];
//       }) ?? true;
//     const dateOk =
//       filterOptions?.datePickerFields?.every(({ key }) => {
//         if (!filters.date[key]) return true;
//         return dayjs(row[key]).format("YYYY") === filters.date[key];
//       }) ?? true;
//     return searchOk && dropdownOk && dateOk;
//   });

//   const handleSort = (key) => {
//     setSortConfig((prev) => ({
//       key,
//       direction: prev.key === key && prev.direction === "asc" ? "desc" : "asc",
//     }));
//   };

//   const sortedFilteredRows = React.useMemo(() => {
//     if (!sortConfig.key) return filteredRows;

//     const parseChitId = (value) => {
//       if (!value) return 0;
//       const match = String(value).match(/([0-9.]+)\s*([klc])?/i);
//       if (!match) return 0;
//       let [, num, suffix] = match;
//       let n = parseFloat(num);
//       if (isNaN(n)) return 0;
//       if (suffix?.toLowerCase() === "k") n *= 1_000;
//       if (suffix?.toLowerCase() === "l") n *= 100_000;
//       if (suffix?.toLowerCase() === "c") n *= 10_000_000;
//       return n;
//     };

//     return [...filteredRows].sort((a, b) => {
//       const key =
//         sortConfig.key.toLowerCase() === "updatedat"
//           ? "updatedAt"
//           : sortConfig.key.toLowerCase() === "createdat"
//             ? "createdAt"
//             : sortConfig.key;

//       const valA = a[key];
//       const valB = b[key];
//       const dir = sortConfig.direction === "asc" ? 1 : -1;

//       if (key === "chit_id") {
//         return (parseChitId(valA) - parseChitId(valB)) * dir;
//       }
//       if (key === "updatedAt") {
//         const dA = valA ? moment(valA) : null;
//         const dB = valB ? moment(valB) : null;
//         if (!dA && !dB) return 0;
//         if (!dA) return -1 * dir;
//         if (!dB) return 1 * dir;
//         return (dA.isBefore(dB) ? -1 : dA.isAfter(dB) ? 1 : 0) * dir;
//       }

//       const aVal = valA ?? "";
//       const bVal = valB ?? "";
//       if (!isNaN(aVal) && !isNaN(bVal)) {
//         return (Number(aVal) - Number(bVal)) * dir;
//       }
//       return String(aVal).localeCompare(String(bVal)) * dir;
//     });
//   }, [filteredRows, sortConfig]);

//   const internalTotalPages = Math.ceil(sortedFilteredRows.length / rowsPerPage);

//   const paginatedRows = isPagination
//     ? sortedFilteredRows // server already paginated
//     : sortedFilteredRows.slice(
//         // client-side slice
//         (currentPage - 1) * rowsPerPage,
//         currentPage * rowsPerPage,
//       );

//   const handlePageChange = (newPage) => {
//     if (
//       typeof getTotalRowPage == "function" &&
//       typeof getTotalPage == "function"
//     ) {
//       getTotalPage(newPage);
//     }
//     setCurrentPage(newPage);
//     if (externalPageChange) {
//       externalPageChange(newPage);
//     }
//   };

//   const handleRowsPer = (event) => {
//     const newLimit = Number(event.target.value);
//     getTotalRowPage?.(newLimit);
//     getTotalPage?.(1);
//     setRowsPerPage(newLimit);
//     setCurrentPage(1);
//     externalRowsPerPageChange?.(newLimit);
//     externalPageChange?.(1);
//   };

//   const displayPage = isPagination ? activePage : currentPage;
//   const displayTotalPages = isPagination ? pageCount : internalTotalPages;
//   const displayLimit = isPagination ? limit : rowsPerPage;
//   const displayPageChange = isPagination
//     ? handlePaginationPageChange
//     : handlePageChange;
//   const displayRowPerPage = isPagination
//     ? handlePaginationRowsPerPageChange
//     : handleRowsPer;

//   const getSelectedData = (data) => {
//     if (openModal) selectedData(data);
//   };

//   const handleSelectAll = () => {
//     const isAllSelected = selected.length === paginatedRows.length;
//     if (!isAllSelected) {
//       setSelectedRowData(paginatedRows);
//       setSelected(paginatedRows.map((row) => row[checkString]));
//     } else {
//       setSelectedRowData([]);
//       setSelected([]);
//     }
//   };

//   const handleSelectRow = (data, rowSNo) => {
//     setSelected((prevSelected) => {
//       if (prevSelected.includes(rowSNo)) {
//         setSelectedRowData((prev) =>
//           prev.filter((row) => row[checkString] !== rowSNo),
//         );
//         return prevSelected.filter((id) => id !== rowSNo);
//       }
//       setSelectedRowData((prev) => [...prev, data]);
//       return [...prevSelected, rowSNo];
//     });
//   };

//   const FilterUI = () => (
//     <Grid container spacing={2} sx={{ width: "100%" }} p={1} mt={-2}>
//       {filterOptions?.dropdownFields?.map(({ key, label, options }) => (
//         <Grid item xl={3} lg={3} md={3} sm={12} xs={12} key={key}>
//           <DropDown
//             isSearch
//             isLabel
//             label={label}
//             data={options}
//             value={filters.dropdown[key] || "All"}
//             onChange={(e) => handleDropdownChange(key, e.target.value)}
//           />
//         </Grid>
//       ))}
//       {filterOptions?.searchFields?.map(({ key, placeholder, label }) => (
//         <Grid item xl={3} lg={3} md={3} sm={12} xs={12} key={key}>
//           <SearchComponent
//             labelSearch={label}
//             placeholder={placeholder}
//             value={filters.search[key] || ""}
//             onChange={(e) => handleSearchChange(key, e.target.value)}
//           />
//         </Grid>
//       ))}
//       {filterOptions?.datePickerFields?.map(({ key, label, type }) => (
//         <Grid item xl={3} lg={3} md={3} sm={12} xs={12} key={key}>
//           <DateComponent
//             label={label}
//             picker={type || "year"}
//             value={filters.date[key] || null}
//             onChange={(date) => handleDateChange(key, date.target.value)}
//           />
//         </Grid>
//       ))}
//       {(filterOptions?.dropdownFields?.length ||
//         filterOptions?.searchFields?.length ||
//         filterOptions?.datePickerFields?.length) > 0 && (
//         <Grid item xl={3} lg={3} md={3} sm={12} xs={12} mt={3}>
//           <TouchButton error text="Reset" onClick={handleReset} />
//         </Grid>
//       )}
//     </Grid>
//   );

//   return (
//     <div style={{ width: "100%" }} className="table-pagenation">
//       <Box sx={{ borderRadius: "1px" }}>
//         <FilterUI />
//       </Box>

//       <TableContainer
//         sx={{
//           "&::-webkit-scrollbar": { width: "4px", zIndex: -1 },
//           "&::-webkit-scrollbar-track": {
//             background: "rgba(255,255,255,0.1)",
//             backdropFilter: "blur(10px)",
//             borderRadius: "10px",
//             zIndex: -1,
//           },
//           "&::-webkit-scrollbar-thumb": {
//             backgroundColor: "rgba(255,255,255,0.1)",
//             backdropFilter: "blur(10px)",
//             borderRadius: "10px",
//           },
//           "&::-webkit-scrollbar-thumb:hover": {
//             backgroundColor: "rgba(255,255,255,0.2)",
//           },
//         }}
//       >
//         {loading ? (
//           <Loader />
//         ) : (
//           <Table stickyHeader aria-label="sticky table">
//             <TableHead>
//               <TableRow>
//                 {heading.map((item, index) => (
//                   <TableCell
//                     key={item._id ?? index}
//                     size="small"
//                     align="left"
//                     sx={{
//                       color: "#e5e5e5",
//                       fontWeight: 600,
//                       borderBottom: "none",
//                       background: bg_color,
//                       cursor: "pointer",
//                       fontFamily: "Garet",
//                       fontSize: 12,
//                       borderRight:
//                         index === heading.length - 1
//                           ? "none"
//                           : "0.5px solid rgb(255 255 255 / 50%)",
//                       "&:last-child": { borderRight: 0 },
//                     }}
//                   >
//                     {Helpers.transform(item.head) === "id" ? (
//                       <div
//                         style={{
//                           display: "flex",
//                           alignItems: "center",
//                           gap: "4px",
//                         }}
//                         onClick={() => handleSort(Helpers.transform(item.head))}
//                       >
//                         {checkBox && (
//                           <CheckBoxComponent
//                             style={{ color: "#f0f8ff" }}
//                             checked={selected.length === paginatedRows.length}
//                             onChange={handleSelectAll}
//                             onClick={(e) => e.stopPropagation()}
//                           />
//                         )}
//                         S.No
//                         <SyncAltIcon
//                           style={{
//                             marginLeft: "5px",
//                             transform: "rotate(90deg)",
//                             fontSize:
//                               sortConfig.key === Helpers.transform(item.head)
//                                 ? "18px"
//                                 : "16px",
//                             opacity:
//                               sortConfig.key === Helpers.transform(item.head)
//                                 ? 1
//                                 : 0.5,
//                           }}
//                         />
//                       </div>
//                     ) : (
//                       <div
//                         style={{
//                           display: "flex",
//                           alignItems: "center",
//                           gap: "4px",
//                           minWidth: "120px",
//                         }}
//                         onClick={() => handleSort(Helpers.transform(item.head))}
//                       >
//                         {item?.change
//                           ? item.change(item.change)
//                           : Helpers.transformString(item.head)}
//                         <SyncAltIcon
//                           style={{
//                             marginLeft: "5px",
//                             transform: "rotate(90deg)",
//                             fontSize:
//                               sortConfig.key === Helpers.transform(item.head)
//                                 ? "18px"
//                                 : "16px",
//                             opacity:
//                               sortConfig.key === Helpers.transform(item.head)
//                                 ? 1
//                                 : 0.5,
//                           }}
//                         />
//                       </div>
//                     )}
//                   </TableCell>
//                 ))}
//               </TableRow>
//             </TableHead>

//             <TableBody>
//               {paginatedRows.length > 0 ? (
//                 paginatedRows.map((row, rowIndex) => {
//                   const isDisabled = row?.customer_type === "Management";
//                   const isDisabledAuction =
//                     row.installment_dues?.[0]?.ins_final_approval === false ||
//                     !row.installment_dues?.length ||
//                     getCheckboxProps?.(row)?.disabled;
//                   const participantKey = row?.participant_id;
//                   const rowKey = row?.participant_id || row?._id || rowIndex;

//                   return (
//                     <TableRow
//                       key={rowKey}
//                       sx={{
//                         "&:last-child td, &:last-child th": {
//                           borderBottom: "0.5px solid rgb(255 255 255 / 50%)",
//                         },
//                         "&:nth-of-type(odd)": {
//                           backgroundColor: "rgba(255,255,255,0.07)",
//                         },
//                         cursor: isDisabled ? "not-allowed" : "pointer",
//                         opacity: isDisabled ? 0.5 : 1,
//                       }}
//                       onClick={() => {
//                         if (!isDisabled) getSelectedData(row);
//                       }}
//                     >
//                       {heading.map((e, cellIndex) => (
//                         <TableCell
//                           key={
//                             e?.transform && participantKey
//                               ? `${rowKey}-${e.head}`
//                               : cellIndex
//                           }
//                           size="small"
//                           align="left"
//                           onClick={onClick}
//                           sx={{
//                             color: "#e5e5e5",
//                             fontWeight: 600,
//                             borderBottom: "none",
//                             verticalAlign: "middle",
//                             padding: "16px",
//                             fontSize: "14px",
//                             fontFamily: "Garet",
//                             cursor: "pointer",
//                             borderRight:
//                               cellIndex === heading.length - 1
//                                 ? "none"
//                                 : "0.5px solid rgb(255 255 255 / 50%)",
//                           }}
//                         >
//                           {Helpers.transform(e.head) === "_id" ? (
//                             <div
//                               style={{
//                                 display: "flex",
//                                 justifyContent: "flex-start",
//                                 alignItems: "center",
//                               }}
//                             >
//                               {checkBox && (
//                                 <Checkbox
//                                   sx={{
//                                     color: "#fff",
//                                     "&.Mui-checked": { color: "#fff" },
//                                   }}
//                                   checked={
//                                     getCheckboxProps?.(row)?.checked !==
//                                     undefined
//                                       ? getCheckboxProps(row).checked
//                                       : arr.includes(row[checkString]) ||
//                                         selected.includes(row[checkString])
//                                   }
//                                   onChange={() => {
//                                     if (!arr.includes(row[checkString])) {
//                                       handleSelectRow(row, row[checkString]);
//                                     }
//                                   }}
//                                   onClick={(e) => e.stopPropagation()}
//                                   disabled={isDisabledAuction}
//                                   disableRipple
//                                 />
//                               )}
//                             </div>
//                           ) : Helpers.transform(e.head) === "status" ? (
//                             <div
//                               style={{
//                                 display: "flex",
//                                 alignItems: "center",
//                                 gap: "10px",
//                                 position: "relative",
//                                 zIndex: 5,
//                               }}
//                             >
//                               <span
//                                 style={{
//                                   height: "8px",
//                                   width: "8px",
//                                   borderRadius: "50%",
//                                   display: "inline-block",
//                                   marginRight: "12px",
//                                   backgroundColor:
//                                     row?.status === "Approved"
//                                       ? "green"
//                                       : row?.status === "Rejected"
//                                         ? "#cc0000"
//                                         : row?.status === "Pending"
//                                           ? "rgb(228,187,109)"
//                                           : undefined,
//                                 }}
//                               />
//                               <Typography
//                                 variant="body2"
//                                 sx={{
//                                   fontSize: "14px",
//                                   fontFamily: "Garet",
//                                   fontWeight: 600,
//                                 }}
//                               >
//                                 {row?.status ?? null}
//                               </Typography>
//                             </div>
//                           ) : e?.transform && participantKey ? (
//                             e.transform(row, rowIndex)
//                           ) : e?.transform ? (
//                             e.transform(row[e.head], rowIndex)
//                           ) : (
//                             row?.[Helpers.transform(e.head)]
//                           )}
//                         </TableCell>
//                       ))}
//                     </TableRow>
//                   );
//                 })
//               ) : showEmptyState ? (
//                 <TableRow>
//                   <TableCell
//                     colSpan={heading.length}
//                     style={{
//                       textAlign: "center",
//                       padding: "16px",
//                       color: "#e5e5e5",
//                       fontFamily: "Garet",
//                     }}
//                   >
//                     <EmptyComponent />
//                   </TableCell>
//                 </TableRow>
//               ) : (
//                 <TableRow>
//                   <TableCell
//                     colSpan={heading.length}
//                     style={{
//                       textAlign: "center",
//                       padding: "16px",
//                       color: "#e5e5e5",
//                       fontFamily: "Garet",
//                       minHeight: "200px",
//                     }}
//                   >
//                     <div
//                       style={{
//                         display: "flex",
//                         justifyContent: "center",
//                         alignItems: "center",
//                         minHeight: "150px",
//                         opacity: 0.7,
//                         flexDirection: "column",
//                         gap: "10px",
//                       }}
//                     >
//                       <div>Fetching data...</div>
//                       <div
//                         style={{
//                           width: "20px",
//                           height: "20px",
//                           border: "2px solid #e5e5e5",
//                           borderTop: "2px solid transparent",
//                           borderRadius: "50%",
//                           animation: "spin 1s linear infinite",
//                         }}
//                       />
//                     </div>
//                   </TableCell>
//                 </TableRow>
//               )}
//             </TableBody>
//           </Table>
//         )}
//       </TableContainer>

//       {!selectedPagination && (
//         <Box
//           sx={{
//             display: "flex",
//             justifyContent: "flex-end",
//             alignItems: "center",
//             padding: "12px",
//             fontFamily: "Garet",
//             fontSize: "14px",
//             fontWeight: 400,
//             color: "whitesmoke",
//             gap: "0.5rem",
//             [theme.breakpoints.down(650)]: {
//               flexDirection: "column",
//               marginTop: "1rem",
//               gap: "1rem",
//             },
//           }}
//         >
//           <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
//             <Typography variant="body2">Rows per page:</Typography>
//             <Select
//               value={displayLimit}
//               onChange={displayRowPerPage}
//               variant="outlined"
//               size="small"
//               sx={{
//                 "& .css-jedpe8-MuiSelect-select-MuiInputBase-input-MuiOutlinedInput-input":
//                   {
//                     padding: "3.5px 9px",
//                     border: "1px solid whitesmoke",
//                     color: "whitesmoke",
//                   },
//                 "& .css-hfutr2-MuiSvgIcon-root-MuiSelect-icon": {
//                   color: "whitesmoke",
//                 },
//               }}
//             >
//               <MenuItem value={5}>5</MenuItem>
//               <MenuItem value={10}>10</MenuItem>
//               <MenuItem value={100}>100</MenuItem>
//               <MenuItem value={500}>500</MenuItem>
//             </Select>
//             <Typography variant="body2">
//               {displayPage} of {displayTotalPages}
//             </Typography>
//           </div>
//           <Pagination
//             currentPage={displayPage}
//             totalPages={displayTotalPages}
//             onPageChange={displayPageChange}
//           />
//         </Box>
//       )}
//     </div>
//   );
// };

// export default TableComponent;
