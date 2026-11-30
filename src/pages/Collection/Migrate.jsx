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
import { toast } from "react-toastify";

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
    width: "250px",
  },
  {
    field: "last_ins_no",
    label: "Last Ins No",
    type: "number",
    placeholder: "Enter ins no",
    width: "125px",
    required: true,
  },
  {
    field: "opening_balance",
    label: "Closing Balance",
    type: "number",
    showTotal: true,
    required: true,
  },
  {
    field: "ins_dividend",
    label: "Ins Dividend",
    type: "number",
    showTotal: true,
    required: true,
  },
  {
    field: "excess_amount",
    label: "Excess Amount",
    type: "number",
    showTotal: true,
    required: true,
  },
  {
    field: "ins_status",
    label: "Ins Status",
    type: "dropdown",
    placeholder: "Select status",
    options: [
      { id: 1, name: "On Time" },
      { id: 2, name: "Late Payment" },
    ],
    required: true,
  },
];

export default function CollectionInstallment() {
  const [chitId, setChitId] = useState("");
  const [rows, setRows] = useState([]);
  const [isEditing, setIsEditing] = useState(true);
  const [showValidation, setShowValidation] = useState(false);
  const [loading, setLoading] = useState(false);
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

    setLoading(true);

    try {
      const response = await dispatch(
        fetchDynamicResource({
          resourceType: `getAllApplicationByChitId?chit_id=${selectedId}`,
        }),
      );

      const applications = response?.payload?.data?.applications || [];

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
        full_name:
          item.full_name === "The Foreman and Managing Director"
            ? "The Foreman and MD"
            : item.full_name || "",
        opening_balance: "",
        last_ins_no: item.last_ins_no || "",
        ins_dividend: item.ins_dividend || "",
        ins_status: item.ins_status || "",
        excess_amount: item.excess_amount || "",
      }));

      setRows(mapped);
      setIsEditing(true);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (id, field, value) => {
    setRows((prev) =>
      prev.map((row) => (row.id === id ? { ...row, [field]: value } : row)),
    );
  };

  const handleSave = async () => {
    const payload = rows
      ?.filter((item) => {
        return (
          item.applicant_id &&
          item.opening_balance &&
          item.last_ins_no &&
          item.ins_dividend &&
          item.ins_status &&
          item.excess_amount
        );
      })
      ?.map((item) => ({
        applicant_id: item.applicant_id,
        opening_balance: Number(item.opening_balance),
        last_ins_no: Number(item.last_ins_no),
        ins_dividend: Number(item.ins_dividend),
        ins_status: item.ins_status,
        excess_amount: Number(item.excess_amount),
      }));
    try {
      const response = await dispatch(
        createDynamicResource({
          resourceType: "migrateCollection",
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
          loading={loading}
          handleInputChange={handleInputChange}
          handleSave={handleSave}
          handleEdit={handleEdit}
          handleCancel={handleReset}
          showValidation={showValidation}
          setShowValidation={setShowValidation}
          validationType="single"
        />
      </Box>
    </Card>
  );
}
