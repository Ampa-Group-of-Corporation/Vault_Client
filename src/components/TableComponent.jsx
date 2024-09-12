import * as React from "react";
import "./TableComponent.css";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import { background_color, bg_color } from "../utills/style";
// import { Pagination } from "antd";
import { FaAngleLeft, FaAngleRight } from "react-icons/fa";
import Helpers from "../utills/Helpers";
import Pagination from "./Pagination/Pagination";
import CheckBoxComponent from "./CheckBoxComponent";
import { Typography } from "@mui/material";

const TableComponent = ({
  heading = [],
  rows = [],
  selectedData,
  checkBox,
  openModal,
  size,
  style
}) => {
  const [page, setPage] = React.useState(0);
  const [rowsPerPage, setRowsPerPage] = React.useState(10);

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(+event.target.value);
    setPage(0);
  };

  const itemRender = (_, type, originalElement) => {
    if (type === "prev") {
      return (
        <a>
          <FaAngleLeft />
        </a>
      );
    }
    if (type === "next") {
      return (
        <a>
          <FaAngleRight />
        </a>
      );
    }
    return originalElement;
  };
  const getSelectedData = (data) => {
    if (openModal) selectedData(data);
  };

  return (
    <div style={{ width: "100%" }} className="table-pagenation">
      {" "}
      <TableContainer
        component={Paper}
        className="custom-scrollbar"
        sx={{
          background: "transparent",
          // backdropFilter: "blur(10px)",
          // border: " 2px solid rgba(255, 255, 255, 0.1)",
          // borderRadius: "10px",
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
                  }}
                  align="center"
                >
                  {typeof item.transform === "function" && checkBox
                    ? item?.transform(item.head)
                    : item?.head}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {rows
              .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
              .map((row, i) => (
                <TableRow
                  key={i}
                  sx={{
                    "&:last-child td, &:last-child th": { border: 0 },
                    "&:nth-of-type(odd)": {
                      backgroundColor: "rgba(255,255,255,0.07)",
                    },
                    cursor: "pointer",
                  }}
                  onClick={() => getSelectedData(row)}
                >
                  {heading?.map((e, i) => {
                    return (
                      <TableCell
                        component="th"
                        align="center"
                        scope="row"
                        sx={{
                          color: "#e5e5e5",
                          fontWeight: 600,
                          borderBottom: "none",
                        }}
                        size={size}
                      >
                        {Helpers.transform(e.head) === "s_no" && checkBox ? (
                          <div
                            style={{
                              display: "flex",
                              justifyContent: "center",
                              alignItems: "center",
                              paddingRight: "22px",
                            }}
                          >
                            <CheckBoxComponent />
                            <Typography>
                              {row[Helpers.transform(e.head)]}
                            </Typography>
                          </div>
                        ) : (
                          row[Helpers.transform(e.head)]
                        )}
                      </TableCell>
                    );
                  })}
                </TableRow>
              ))}
          </TableBody>
        </Table>
        
      </TableContainer>
      <div style={{ padding: "12px",display:'flex',alignItems:'center',justifyContent:'flex-end',width:'100%' }}>
          {" "}
          <Pagination />
        </div>
    </div>
  );
};
export default TableComponent;
