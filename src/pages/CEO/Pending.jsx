import { Card, Grid, Typography, Box, Modal } from "@mui/material";
import addIcon from "../../components/assets/Vector.svg";
import shieldIcon from "../../components/assets/Vector (1).svg";
import { useEffect, useState } from "react";
import TableComponent from "../../components/TableComponent";
import { useTheme } from "@mui/material";
import ModalComponent from "../../components/ModalComponent";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchDynamicResource,
  getResourceCode,
} from "../../redux/resourceSlice";

export default function PendingList({ selectedData }) {
  const [selected, setSelected] = useState("Application");
  const [selectedSeries, setSelectedSeries] = useState(null);
  const [selectedRowData, setSelectedRowData] = useState({});
  const loading = useSelector((state) => state.resource.loading);
  const [open, setOpen] = useState(false);
  const theme = useTheme();
  const dispatch = useDispatch();
  const handleSelect = (type) => setSelected(type);
  const getConsentForm = useSelector((state) =>
    getResourceCode(state, "getAllApplicationConsent"),
  );
  const getPaymentForm = useSelector((state) =>
    getResourceCode(state, "getAllPaymentConsent"),
  );
  const applications = useSelector((state) =>
    getResourceCode(state, "getAllApplicationDetails"),
  );

  useEffect(() => {
    if (!applications) {
      dispatch(
        fetchDynamicResource({ resourceType: "getAllApplicationDetails" }),
      );
    }
  }, [dispatch, applications]);

  const dataHeading = [
    { id: 1, head: "applicant_id" },
    {
      id: 2,
      head: "employee_name",
      transform: (e) => (e?.toString().trim() ? e : "—"),
    },
    {
      id: 3,
      head: "agent_name",
      transform: (e) => (e?.toString().trim() ? e : "—"),
    },
    { id: 4, head: "branch" },
    { id: 5, head: "chit_id" },
    ...(selected === "Payment" ? [{ id: 6, head: "lot_no" }] : []),
    { id: 7, head: "consent_letter" },
  ];

  useEffect(() => {
    if (!getConsentForm) {
      dispatch(
        fetchDynamicResource({
          resourceType: "getAllApplicationConsent",
        }),
      );
    }
  }, [dispatch, getConsentForm]);

  useEffect(() => {
    if (!getPaymentForm) {
      dispatch(
        fetchDynamicResource({
          resourceType: "getAllPaymentConsent",
        }),
      );
    }
  }, [dispatch, getPaymentForm]);

  const singleApplication = async (e) => {
    try {
      const response = await dispatch(
        fetchDynamicResource({
          resourceType: `/getApplication/${e?.applicant_id}`,
        }),
      );
      const data = response.payload.data;
      if (data && Object.keys(data).length > 0) {
        setSelectedRowData(data?.data);
        setOpen(true);
      }
    } catch (e) {
      console.log(e, "Something went wrong!");
    }
  };

  const getPaymentFormData = getPaymentForm?.data?.map((e, index) => ({
    ...e?.application,
    consent_letter: e?.payment_consent,
    ...e?.auctionWinner,
  }));

  const handleClose = () => {
    setOpen(false);
  };

  const year = new Date().getFullYear();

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
      <Box p={2}>
        <h1>Pending</h1>
      </Box>
      <Grid container p={2} spacing={2}>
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
          <Box sx={{ display: "flex", gap: "0.5rem", flexDirection: "column" }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                paddingInline: "2rem",
              }}
            >
              <h1>{selected}</h1>
              <p>Year : {year}</p>
            </div>
            <div style={{ transform: "scale(0.9)" }}>
              <TableComponent
                heading={dataHeading}
                rows={
                  selected === "Application"
                    ? getConsentForm?.data
                    : getPaymentFormData
                }
                openModal
                // selectedData={(e) => {
                //   setSelectedSeries(e);
                //   setOpen(true);
                // }}
                selectedData={(e) => {
                  singleApplication(e);
                  setSelectedSeries(e);
                }}
                loading={loading}
              />
            </div>
          </Box>
        </Grid>
        {open && (
          <ModalComponent
            selectedProp="ceo_consent_form"
            title={"MD Approval Form"}
            open={open}
            key={open ? "open" : "closed"}
            onClose={handleClose}
            width={"650px"}
            selectedData={[selectedSeries, selected, selectedRowData]}
          />
        )}
      </Grid>
    </Grid>
  );
}
