import { Box, Grid, useTheme } from "@mui/material";
import TableComponent from "../../components/TableComponent";
import BarChart from "../../components/Chart/clusterCChart";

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

export default function Collection() {
  const theme = useTheme();
  return (
    <Grid
      className="ceo-background"
      sx={{
        [theme.breakpoints.down("md")]: {
          height: "85vh",
        },
        [theme.breakpoints.up("md")]: {
          height: "85vh",
        },
      }}
    >
       <Box p={2}>
        <h1>Collection</h1>
      </Box>
     <Grid container spacing={1} p={2}>
       <Grid item  xs={12} md={12}
        sx={{
          [theme.breakpoints.down("xl")]: {
            height: "275px",
          },
          [theme.breakpoints.up("xl")]: {
            height: "500px",
          },
          background:"#000a49",
          borderRadius:"12px",
          boxShadow: "0px 4px 6px 0px rgb(196 199 215 / 63%)",
        }}
        p={2} 
        >
        <Box  
        sx={{
          [theme.breakpoints.down("xl")]: {
            height: "425px",
          },
          [theme.breakpoints.up("xl")]: {
            height: "650px",
          },
        }}
        >
        <BarChart/>
        </Box>
       </Grid>
     </Grid>
    </Grid>
  );
}
