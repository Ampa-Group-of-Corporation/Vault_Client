import { useState } from "react";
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

const chitColumns = [
  {
    field: "lot_no",
    label: "Lot No",
    type: "text",
    disabled: true,
    width: "125px",
  },
  {
    field: "full_name",
    label: "Full Name",
    type: "text",
    disabled: true,
    width: "230px",
  },
  {
    field: "payment_amount",
    label: "Payment Amount",
    type: "number",
    width: "150px",
    required: true,
  },
  {
    field: "cheque_issued_date",
    label: "Cheque Issued Date",
    type: "date",
    required: true,
  },
  {
    field: "withdrawan_date",
    label: "Withdrawan Date",
    type: "date",
    required: true,
  },
];

export default function PaymentInstallment() {
  const [chitId, setChitId] = useState("");
  const [rows, setRows] = useState([]);
  const [isEditing, setIsEditing] = useState(true);
  const [showValidation, setShowValidation] = useState(false);

  const loadingRedux = useSelector((state) => state.resource.loading);
  const dispatch = useDispatch();
  const getAllChits = useSelector((state) =>
    getResourceCode(state, "getAllChits"),
  );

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

      const foremanApplications =
        response?.payload?.data?.foremanApplications || [];

      const combinedApplications = [...applications, ...foremanApplications];
      const filtered = combinedApplications.filter(
        (app) => app?.app_status === "Final Level Approved",
      );
      const sortedApplications = [...filtered].sort((a, b) => {
        const numA = Number(a?.lot_no?.split("-")[1] || 0);
        const numB = Number(b?.lot_no?.split("-")[1] || 0);

        return numA - numB;
      });

      const mapped = sortedApplications.map((item) => ({
        ...item,
        id: item.applicant_id,
        lot_no: item.lot_no,
        full_name:
          item.full_name === "The Foreman and Managing Director"
            ? "The Foreman and MD"
            : item.full_name || "",
        applicant_id: item.applicant_id || "",
        charge_type: item.charge_type || "",
        charge_amount: item.charge_amount || "",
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
    const payload = rows
      .filter((item) => {
        return (
          item.payment_amount &&
          item.lot_no &&
          item.full_name &&
          item.cheque_issued_date &&
          item.withdrawan_date
        );
      })
      .map((item) => ({
        lot_no: item.lot_no,
        full_name: item.full_name || "",
        payment_amount: Number(item.payment_amount) || "",
        cheque_issued_date: item.cheque_issued_date || "",
        withdrawan_date: item.withdrawan_date || "",
      }));
    try {
      const response = await dispatch(
        createDynamicResource({
          resourceType: "migratePaymentCharge",
          data: payload,
          params: {
            chit_id: chitId,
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
          showValidation={showValidation}
          setShowValidation={setShowValidation}
          validationType={"single"}
        />
      </Box>
    </Card>
  );
}
