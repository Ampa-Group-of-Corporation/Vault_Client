import { Box, Grid, useTheme } from "@mui/material";
import ChartComponent from "../../components/Chart/clusterBChart";
import TableComponent from "../../components/TableComponent";
import DropDown from "../../components/DropDown";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { fetchDynamicResource } from "../../redux/resourceSlice";

const dummyData = [
  {
    user_id: 1,
    full_name: "Aarav Mehta",
    age: 29,
    email: "aarav.mehta@example.com",
    designation: "Software Engineer",
    gender: "Male",
  },
  {
    user_id: 2,
    full_name: "Sanya Kapoor",
    age: 34,
    email: "sanya.kapoor@example.com",
    designation: "Product Manager",
    gender: "Female",
  },
  {
    user_id: 3,
    full_name: "Rohan Iyer",
    age: 27,
    email: "rohan.iyer@example.com",
    designation: "Data Analyst",
    gender: "Male",
  },
  {
    user_id: 4,
    full_name: "Neha Verma",
    age: 31,
    email: "neha.verma@example.com",
    designation: "UX Designer",
    gender: "Female",
  },
  {
    user_id: 5,
    full_name: "Vikram Rao",
    age: 40,
    email: "vikram.rao@example.com",
    designation: "CTO",
    gender: "Male",
  },
];

const dummyDataHeading = [
  { id: 1, head: "user_id" },
  { id: 2, head: "full_name" },
  { id: 3, head: "age" },
  { id: 4, head: "email" },
  { id: 5, head: "designation" },
  { id: 6, head: "gender" },
];

export default function CanvasserPerform() {
  const theme = useTheme();
  const dispatch = useDispatch();
  const getAllBranch = useSelector(
    (state) => state.resource.globalStore.getAllBranches
  );

  useEffect(() => {
    if (!getAllBranch) {
      dispatch(
        fetchDynamicResource({
          resourceType: "getAllBranches",
        })
      );
    }

  }, [dispatch,getAllBranch]);

  const branchList = getAllBranch?.branches?.map((item) => ({
    id: `${item.id}`,
    name: `${item.branch}`,
  }));

  return (
    <Grid
      className="ceo-background"
      sx={{
        [theme.breakpoints.down("md")]: {
          height: "auto",
        },
        [theme.breakpoints.up("md")]: {
          height: "85vh",
        },
      }}
    >
      <Box p={2}>
        <h1>Canvasser Performance</h1>
      </Box>
      <Grid container spacing={1} p={2} margin={"auto 0"}>
        <Grid
          item
          xl={6}
          lg={6}
          md={6}
          sm={12}
          xs={12}
          sx={{
            background: "#000a49",
            borderRadius: "12px",
            boxShadow: "0px 4px 6px 0px rgb(196 199 215 / 63%)",
            height: "70vh",
          }}
          p={2}
        >
          {" "}
          <ChartComponent />
        </Grid>
        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
          <Box
            sx={{
              display: "flex",
              gap: "0.5rem",
              flexDirection: "column",
              [theme.breakpoints.down("md")]: {
                marginTop: 0,
              },
              [theme.breakpoints.up("md")]: {
                marginTop: "-3rem",
              },
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                paddingInline: "2rem",
              }}
            >
              <DropDown isLabel label={"Branch"} data={branchList} />
              <p>Year : 2025</p>
            </div>
            <div style={{ transform: "scale(0.9)" }}>
              <TableComponent heading={dummyDataHeading} rows={dummyData} />
            </div>
          </Box>
        </Grid>
      </Grid>
    </Grid>
  );
}
