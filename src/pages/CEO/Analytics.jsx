import { Avatar, Grid, Typography } from "@mui/material";
import { Box } from "@mui/material";
import DateCalender from "../../components/DateCalender";
import CircularProgress from "../../components/Chart/circularProgress";


const duesData = [
  { id: 1, amount: "$25000", hasProgress: true, title: "Payment Dues" },
  { id: 2, amount: "$25000", hasProgress: true, title: "Future Dues" },
  { id: 3, amount: "$25000023", hasProgress: false, title: "Total Collection" },
  { id: 4, amount: "$25000023", hasProgress: false, title: "Commission Dues" },
  { id: 5, amount: "$25000023", hasProgress: false, title: "Outstanding" },
  {
    id: 6,
    amount: "$25000023",
    hasProgress: false,
    title: "Dividend Distributor",
  },
];

const users = [
  {
    id: 1,
    name: "John Doe",
    designation: "Software Engineer",
    image: "https://cdn-icons-png.flaticon.com/512/1802/1802979.png",
  },
  {
    id: 2,
    name: "Emma Smith",
    designation: "Product Manager",
    image: "https://cdn-icons-png.flaticon.com/512/1802/1802979.png",
  },
  {
    id: 5,
    name: "Noah Wilson",
    designation: "Marketing Specialist",
    image: "https://cdn-icons-png.flaticon.com/512/7124/7124675.png",
  },
];

const PaymentDuesCard = ({ title, amount, hasProgress }) => (
  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
    <Box sx={styles.card}>
      <h1>{title}</h1>
      <Box sx={styles.center}>
        {hasProgress ? <CircularProgress amount={amount} /> : <h1>{amount}</h1>}
      </Box>
    </Box>
  </Grid>
);

const UserCard = ({ name, designation, image }) => (
    <Box sx={{ p: 1, borderBlock: "1px solid #31437B" }}>
    <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, ml: 1 }}>
      <Avatar src={image} alt={name} sx={{ width: 35, height: 35 }} />
      <Box>
        <Typography sx={{ fontSize: 13 }}>{name}</Typography>
        <Typography variant="body2" color="white">{designation}</Typography>
      </Box>
    </Box>
  </Box>
  
);

export default function Analytics() {
  return (
    <Grid container >
      <Grid item xl={9} lg={9} md={9} sm={12} xs={12}>
        <div className="ceo-background">
          <Grid container p={2} spacing={4} >
            <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
              <Box
                display="flex"
                alignItems="center"
                justifyContent="space-between"
              >
                <h1>Analytics</h1>
                <p>Year: 2024</p>
              </Box>
            </Grid>
            {duesData.map((item) => (
              <PaymentDuesCard
                key={item.id}
                title={item.title}
                amount={item.amount}
                hasProgress={item.hasProgress}
              />
            ))}
          </Grid>
        </div>
      </Grid>
      <Grid item xl={3} lg={3} md={3} sm={12} xs={12}>
        <Box sx={{ display: "flex", flexDirection: "column" }}>
          <h1 style={{ textAlign: "center", padding: "1.5rem" }}>New Joinee</h1>
          {users.map((user) => (
            <UserCard key={user.id} {...user} />
          ))}
         <div style={{transform:"scale(0.9)"}}>
         <DateCalender />
         </div>
        </Box>
      </Grid>
    </Grid>
  );
}

const styles = {
  card: {
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-around",
    backgroundColor: "#04195E5E",
    padding: "1rem",
    gap: "1rem",
    height: "100%",
    boxShadow: "0px 4px 6px 0px rgb(196 199 215 / 63%)",
  },
  center: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    paddingBottom: "1.25rem",
  },
};
