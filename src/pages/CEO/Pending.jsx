import { Card, Grid, Typography, Box } from "@mui/material";
import addIcon from "../../components/assets/Vector.svg";
import shieldIcon from "../../components/assets/Vector (1).svg";
import { useState } from "react";
import TableComponent from "../../components/TableComponent";
import { useTheme } from "@mui/material";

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

export default function PendingList() {
  const [selected, setSelected] = useState("Application");
  const theme = useTheme();
  const handleSelect = (type) => setSelected(type);

  return (
    <Grid
      className="ceo-background"
      sx={{
        [theme.breakpoints.down("md")]: {
          height: "auto",
        },
        [theme.breakpoints.up("md")]: {
          height: "90vh",
        },
      }}
    >
        <Box  p={2} >
          <h1>Pending</h1>
        </Box>
        <Grid container p={2} spacing={2} >
        <Grid item xs={12} md={5}>
          <Card
           sx={{
            [theme.breakpoints.down("md")]: {
                height: "400px",
            },
              [theme.breakpoints.up("md")]: {
                height: "275px",
              },
            width: "100%",
            overflow: "visible",
            backgroundColor: "#04195E",
            display: "flex",
            flexDirection: "column",
            borderRadius: 2,
            color: "white",
            boxShadow: "0px 4px 6px 0px rgb(196 199 215 / 63%)",
           
          }}
          >
            <Box sx={{ p: 2 }}>
              <Typography variant="h6">Activity Pending List</Typography>
              <Typography fontSize={"1rem"} lineHeight={1.25} ml={2}>
                Generate a pending activity list for applications and payments,
                displaying all incomplete or pending transactions.
              </Typography>
            </Box>
            <Box
              sx={{
                display: "flex",
                gap: "1rem",
                width: "100%",
                padding: "1rem",
              }}
            >
              {[
                { icon: addIcon, label: "Application" },
                { icon: shieldIcon, label: "Payment" },
              ].map(({ icon, label }) => (
                <Box
                  key={label}
                  sx={{
                    display: "flex",
                    height: "250px",
                    width: "100%",
                    background: "#04195E",
                    flexDirection: "column",
                    gap: "2.5rem",
                    alignItems: "flex-start",
                    boxShadow: "0px 4px 6px 0px rgb(196 199 215 / 63%)",
                    p: 2,
                    cursor: "pointer",
                    transition: "transform 0.3s ease",
                    "&:hover": { transform: "scale(1.05)" },
                  }}
                  onClick={() => handleSelect(label)}
                >
                  <Box
                    sx={{ display: "flex", gap: "1rem", alignItems: "center" }}
                  >
                    <img src={icon} alt={label} />
                    <Typography>{label}</Typography>
                  </Box>
                  <Typography fontSize={"14px"}>
                    Pending activity list for applications, displaying all
                    incomplete or unapproved submissions.
                  </Typography>
                </Box>
              ))}
            </Box>
          </Card>
        </Grid>
        <Grid item xs={12} md={7}>
           <Box sx={{display:"flex",gap:"0.5rem",flexDirection:"column"}}>
          <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",paddingInline:"2rem"}}>
          <h1>{selected}</h1>
          <p>Year : 2025</p>
          </div>
           <div style={{transform:"scale(0.9)"}}>
           <TableComponent heading={dummyDataHeading} rows={dummyData} /> 
           </div>
           </Box>
        </Grid>
      </Grid>
    </Grid>
  );
}
