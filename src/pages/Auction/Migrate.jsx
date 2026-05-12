import { useEffect, useState } from "react";
import DropDown from "../../components/DropDown";
import { useDispatch, useSelector } from "react-redux";
import { Box, Card, Grid } from "@mui/material";
import TouchButton from "../../components/Buttons/TouchButton";
import { background_color } from "../../utills/style";
import {
  createDynamicResource,
  fetchDynamicResource,
  getResourceCode,
} from "../../redux/resourceSlice";
import AccountingTable from "../../components/AccountingTable";
import { toast } from "react-toastify";
import Cookies from "universal-cookie";
import Helpers from "../../utills/Helpers";

export default function MigrateBRS() {
  const [chitId, setChitId] = useState("");
  const [rows, setRows] = useState([]);
  const [isEditing, setIsEditing] = useState(true);
  const [showValidation, setShowValidation] = useState(false);
  const loadingRedux = useSelector((state) => state.resource.loading);
  const dispatch = useDispatch();
  const getAllChits = useSelector((state) =>
    getResourceCode(state, "getAllChits"),
  );
  const cookies = new Cookies();
  const role = cookies.get("emp_role");

  useEffect(() => {
    if (!getAllChits) {
      dispatch(fetchDynamicResource({ resourceType: "getAllChits" }));
    }
  }, [dispatch, getAllChits]);

  const chitColumns = [
    {
      field: "branch",
      label: "Branch",
      type: "text",
      disabled: true,
      width: "150px",
    },
    {
      field: "applicant_id",
      label: "Applicant Id",
      type: "text",
      disabled: true,
      width: "150px",
    },
    {
      field: "full_name",
      label: "Full Name",
      type: "text",
      disabled: true,
      width: "250px",
    },
    {
      field: "lot_no",
      label: "Lot No",
      type: "text",
      disabled: true,
      width: "125px",
    },
    {
      field: "auction_no",
      label: "Auction Number",
      type: "number",
      width: "140px",
      required: true,
    },
    {
      field: "bid_amount",
      label: "Bid Amount",
      type: "number",
      width: "140px",
      required: true,
    },
    {
      field: "prize_amount",
      label: "Prize Amount",
      type: "number",
      width: "140px",
      required: true,
    },
    {
      field: "dividend_per_person",
      label: "Divident Per Person",
      type: "number",
      required: true,
    },
    {
      field: "winner_ss_url",
      headerName: "Upload Document",
      type: "document",
      label: "Winner Document",
      dataKey: "winner_ss_url",
      formType: "employee",
      width: "350px",
      required: true,
    },
  ];

  const handleSelectChit = async (e) => {
    const selectedId = e.target.value;
    setChitId(selectedId);
    setRows([]);
    setShowValidation(false);

    if (!selectedId) return;

    try {
      const response = await dispatch(
        fetchDynamicResource({
          resourceType: `getAllApplicationByChitId?chit_id=${selectedId}`,
        }),
      );

      const applications = response?.payload?.data?.applications ?? [];

      const filtered = applications.filter(
        (app) =>
          app?.app_status !== "Application Transfered" &&
          app?.app_final_approval === true,
      );

      const sortApplication = [...filtered].sort((a, b) => {
        const numA = Number(a.lot_no.split("-")[1]);
        const numB = Number(b.lot_no.split("-")[1]);
        return numA - numB;
      });

      const mapped = sortApplication.map((item) => ({
        ...item,
        id: item.applicant_id || "",
        applicant_id: item.applicant_id || "",
        branch: item.branch || "",
        lot_no: item.lot_no || "",
        full_name: item.full_name || "",
        bid_amount: Number(item.bid_amount) || "",
        prize_amount: Number(item.prize_amount) || "",
        dividend_per_person: Number(item.dividend_per_person) || "",
        winner_ss_url: item.winner_ss_url || "",
      }));

      setRows(mapped);
      setIsEditing(true);
    } catch (e) {
      console.log(e);
    }
  };

  const handleInputChange = (id, field, value) => {
    setRows((prev) =>
      prev.map((row) => (row.id === id ? { ...row, [field]: value } : row)),
    );
  };

  const handleSave = async () => {
    const payload = rows.map((item) => ({
      applicant_id: item.applicant_id || "",
      branch: item.branch || "",
      lot_no: item.lot_no || "",
      full_name: item.full_name || "",
      bid_amount: Number(item.bid_amount) || "",
      prize_amount: Number(item.prize_amount) || "",
      dividend_per_person: Number(item.dividend_per_person) || "",
      winner_ss_url: item.winner_ss_url || "",
    }));
    const updatedPayload = {
      ...payload,
      created_by: role,
      updated_by: role,
    };
    const formData = Helpers.createFormData(updatedPayload);
    try {
      const response = await dispatch(
        createDynamicResource({
          resourceType: "migrateAuctionWinner",
          data: updatedPayload,
          params: {
            chit_id: chitId,
          },
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }),
      );
      if (response.payload.data.status === 200) {
        await dispatch(
          fetchDynamicResource({
            resourceType: "getAllApplications",
          }),
        );
        setIsEditing(true);
        setChitId("");
        setRows([]);
        setShowValidation(false);
      }
    } catch (e) {
      console.log(e, "somthing went wrong");
    }
  };

  const handleEdit = () => setIsEditing(true);

  const handleReset = () => {
    setChitId("");
    setRows([]);
    setIsEditing(true);
    setShowValidation(false);
  };

  return (
    <Card
      sx={{
        background: background_color,
        padding: "12px",
        backdropFilter: "blur(10px)",
      }}
    >
      <Box>
        <Grid
          container
          spacing={2}
          p={1}
          sx={{ display: "flex", alignItems: "center", gap: "1rem" }}
        >
          <Grid item xl={4} lg={4} md={4} sm={6} xs={12}>
            <DropDown
              isLabel
              isSearch
              label="Chit ID"
              name="chitId"
              value={chitId}
              data={getAllChits}
              onChange={handleSelectChit}
            />
          </Grid>
        </Grid>
        <AccountingTable
          rows={rows}
          setRows={setRows}
          columns={chitColumns}
          isEditing={isEditing}
          loading={loadingRedux}
          handleInputChange={handleInputChange}
          handleSave={handleSave}
          handleEdit={handleEdit}
          handleCancel={handleReset}
          isTotal={false}
          showValidation={showValidation}
          setShowValidation={setShowValidation}
        />
      </Box>
    </Card>
  );
}
