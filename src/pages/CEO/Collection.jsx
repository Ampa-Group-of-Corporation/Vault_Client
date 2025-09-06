import { Box, Grid, useTheme } from "@mui/material";
import BarChart from "../../components/Chart/clusterCChart";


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
            height: "290px",
          },
          [theme.breakpoints.up("xl")]: {
            height: "500px",
          },
          background:"#04195E",
          borderRadius:"10px",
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
