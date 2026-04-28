import { useState } from "react";
import DropDown from "../../components/DropDown";
import { useDispatch, useSelector } from "react-redux";
import { Box, Card, Grid } from "@mui/material";
import TouchButton from "../../components/Buttons/TouchButton";
import { background_color } from "../../utills/style";
import {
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
    width: "250px",
  },
  {
    field: "opening_balance",
    label: "Opening Balance",
    type: "number",
    placeholder: "0",
    showTotal: true,
  },
  {
    field: "lastIns_no",
    label: "Last Ins No",
    type: "text",
    placeholder: "Enter ins no",
    width: "125px",
  },
  {
    field: "ins_divi",
    label: "Ins Divident",
    type: "number",
    placeholder: "0",
    showTotal: true,
  },
  {
    field: "ins_status",
    label: "Ins Status",
    type: "dropdown",
    placeholder: "Select status",
    options: [
      { value: "pending", label: "Pending" },
      { value: "paid", label: "Paid" },
      { value: "overdue", label: "Overdue" },
      { value: "waived", label: "Waived" },
    ],
  },
];

export default function CollectionInstallment() {
  const [chitId, setChitId] = useState("");
  const [rows, setRows] = useState([]);
  const [isEditing, setIsEditing] = useState(true);

  const loadingRedux = useSelector((state) => state.resource.loading);
  const dispatch = useDispatch();
  const getAllChits = useSelector((state) =>
    getResourceCode(state, "getAllChits"),
  );

  const handleSelectChit = async (e) => {
    const selectedId = e.target.value;
    setChitId(selectedId);
    setRows([]);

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

      const mapped = filtered.map((item) => ({
        ...item,
        id: item._id ?? item.applicant_id,
        opening_balance: item.opening_balance ?? "",
        lastIns_no: item.lastIns_no ?? "",
        ins_divi: item.ins_divi ?? "",
        ins_status: item.ins_status ?? "",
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

  const handleSave = () => {
    const payload = rows.map((item) => ({
      applicant_id: item.applicant_id,
      chit_id: item.chit_id,
      opening_balance: item.opening_balance,
      lastIns_no: item.lastIns_no,
      ins_divi: item.ins_divi,
      ins_status: item.ins_status,
    }));
    console.log("Final Payload:", payload);
    setIsEditing(true);
    setChitId("");
    setRows([]);
  };

  const handleEdit = () => setIsEditing(true);
  const handleCancel = () => setIsEditing(false);

  const handleReset = () => {
    setChitId("");
    setRows([]);
    setIsEditing(true);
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

          <Box
            sx={{ display: "flex", alignItems: "center", gap: "2rem", mt: 5 }}
          >
            <TouchButton error text="Reset" onClick={handleReset} />
          </Box>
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
          handleCancel={handleCancel}
        />
      </Box>
    </Card>
  );
}
