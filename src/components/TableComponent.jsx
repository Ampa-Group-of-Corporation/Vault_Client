import * as React from "react";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import { background_color, bg_color } from "../utills/style";
import { TablePagination } from "@mui/material";
import { Pagination } from "antd";
import { FaAngleLeft, FaAngleRight } from "react-icons/fa";

function createData(name, calories, fat, carbs, protein) {
  return { name, calories, fat, carbs, protein };
}

const rows = [
  createData("Frozen yoghurt", 159, 6.0, 24, 4.0),
  createData("Ice cream sandwich", 237, 9.0, 37, 4.3),
  createData("Eclair", 262, 16.0, 24, 6.0),
  createData("Cupcake", 305, 3.7, 67, 4.3),
  createData("Gingerbread", 356, 16.0, 49, 3.9),
];

const TableComponent = () => {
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

  return (
    <div style={{ width: "100%" }}>
      {" "}
      <TableContainer
        component={Paper}
        sx={{
          background: background_color,
          backdropFilter: "blur(10px)",
          border: " 2px solid rgba(255, 255, 255, 0.1)",
          borderRadius: "10px",
          boxShadow: " 0 0 40px rgba(8, 7, 16, 0.6)",
          maxHeight: 440,
        }}
      >
        <Table stickyHeader aria-label="sticky table">
          <TableHead>
            <TableRow>
              <TableCell
                sx={{
                  color: "#e5e5e5",
                  fontWeight: 600,
                  borderBottom: "none",
                  background: bg_color,
                }}
              >
                Dessert (100g serving)
              </TableCell>
              <TableCell
                align="center"
                sx={{
                  color: "#e5e5e5",
                  fontWeight: 600,
                  borderBottom: "none",
                  background: bg_color,
                }}
              >
                Calories
              </TableCell>
              <TableCell
                align="center"
                sx={{
                  color: "#e5e5e5",
                  fontWeight: 600,
                  borderBottom: "none",
                  background: bg_color,
                }}
              >
                Fat&nbsp;(g)
              </TableCell>
              <TableCell
                align="center"
                sx={{
                  color: "#e5e5e5",
                  fontWeight: 600,
                  borderBottom: "none",
                  background: bg_color,
                }}
              >
                Carbs&nbsp;(g)
              </TableCell>
              <TableCell
                align="center"
                sx={{
                  color: "#e5e5e5",
                  fontWeight: 600,
                  borderBottom: "none",
                  background: bg_color,
                }}
              >
                Protein&nbsp;(g)
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {rows
              .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
              .map((row) => (
                <TableRow
                  key={row.name}
                  sx={{
                    "&:last-child td, &:last-child th": { border: 0 },
                    "&:nth-of-type(odd)": {
                      backgroundColor: "rgba(255,255,255,0.07)",
                    },
                  }}
                >
                  <TableCell
                    component="th"
                    scope="row"
                    sx={{
                      color: "#e5e5e5",
                      fontWeight: 600,
                      borderBottom: "none",
                    }}
                  >
                    {row.name}
                  </TableCell>
                  <TableCell
                    align="center"
                    sx={{
                      color: "#e5e5e5",
                      fontWeight: 600,
                      borderBottom: "none",
                    }}
                  >
                    {row.calories}
                  </TableCell>
                  <TableCell
                    align="center"
                    sx={{
                      color: "#e5e5e5",
                      fontWeight: 600,
                      borderBottom: "none",
                    }}
                  >
                    {row.fat}
                  </TableCell>
                  <TableCell
                    align="center"
                    sx={{
                      color: "#e5e5e5",
                      fontWeight: 600,
                      borderBottom: "none",
                    }}
                  >
                    {row.carbs}
                  </TableCell>
                  <TableCell
                    align="center"
                    sx={{
                      color: "#e5e5e5",
                      fontWeight: 600,
                      borderBottom: "none",
                    }}
                  >
                    {row.protein}
                  </TableCell>
                </TableRow>
              ))}
          </TableBody>
        </Table>
        {/* <TablePagination

   rowsPerPageOptions={[10, 25, 100]}
   component="div"
   count={rows.length}
   rowsPerPage={rowsPerPage}
   page={page}
   onPageChange={handleChangePage}
   onRowsPerPageChange={handleChangeRowsPerPage}
 /> */}
        <div style={{ padding: "12px", float: "right" }}>
          {" "}
          <Pagination total={100} itemRender={itemRender} style={{}} />
        </div>
      </TableContainer>
    </div>
  );
};
export default TableComponent;
