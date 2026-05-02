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
    field: "cheque_return_date",
    label: "Cheque Return Date",
    type: "date",
  },
  {
    field: "amount_type",
    label: "Amount Type",
    type: "dropdown",
    placeholder: "Select Type",
    options: [
      { value: "charges", label: "Charges" },
      { value: "monthly_subscription", label: "Monthly Subscription" },
    ],
    // options: [
    //   { id: 1, name: "charges" },
    //   { id: 2, name: "monthly_subscription" },
    // ],
    
  },
  {
    field: "charge_type",
    label: "Charge Type",
    type: "dropdown",
    placeholder: "Select Type",
    options: [
      { value: "Application Fees", label: "Application Fees" },
      { value: "Transfer Fees", label: "Transfer Fees" },
      { value: "Notice Charge", label: "Notice Charge" },
      { value: "Incidental Charges", label: "Incidental Charges" },
      { value: "Suit Charge", label: "Suit Charge" },
      {
        value: "Property Advocate Charges",
        label: "Property Advocate Charges",
      },
    ],
  },
  {
    field: "recipt_no",
    label: "Recipt Number",
    type: "text",
    placeholder: "Enter recipt no",
    width:"150px"
  },
  {
    field: "ins_no",
    label: "Ins Number",
    placeholder: "Enter ins no",
    type: "text",
    width:"140px"
  },
  {
    field: "deposite_bank",
    label: "Deposite Bank",
    type: "dropdown",
    placeholder: "Select Type",
    options: [
      { value: "charges", label: "Charges" },
      { value: "monthly_subscription", label: "Monthly Subscription" },
    ],
  },
  {
    field: "source_bank",
    label: "Source Bank",
    placeholder: "Enter source bank",
    type: "text",
    width:"155px"
  },
  {
    field: "cheque-trans_no",
    label: "Cheque Transaction No",
    placeholder: "Enter cheque-trans no",
    type: "text",
    width:"220px"
  },
  {
    field: "cheque-trans_date",
    label: "Cheque Transaction Date",
    type: "date",
  },
  {
    field: "bounced_reason",
    label: "Bounced Reason",
    type: "dropdown",
    placeholder: "Select Type",
    options: [
      { value: "Signature Different", label: "Signature Different" },
      { value: "Fund Insufficient", label: "Fund Insufficient" },
      {
        value: "Kindly Contact Drawer/Bank",
        label: "Kindly Contact Drawer/Bank",
      },
      { value: "Others", label: "Others" },
    ],
  },
];

export default function MigrateBRS() {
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

      const sortApplication = [...filtered].sort((a, b) => {
        const numA = Number(a.lot_no.split("-")[1]);
        const numB = Number(b.lot_no.split("-")[1]);
        return numA - numB;
      });

      const mapped = sortApplication.map((item) => ({
        ...item,
        id: item.applicant_id,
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

  const handleSave = async () => {
    const payload = rows.map((item) => ({
      applicant_id: item.applicant_id,
      opening_balance: Number(item.opening_balance),
      last_ins_no: Number(item.lastIns_no),
      ins_dividend: Number(item.ins_divi),
      ins_status: item.ins_status,
    }));
    const requiredFields = [
      "applicant_id",
      "opening_balance",
      "last_ins_no",
      "ins_dividend",
      "ins_status",
    ];

    const filtered = payload.filter((obj) =>
      requiredFields.every(
        (field) =>
          obj[field] !== "" && obj[field] !== null && obj[field] !== undefined,
      ),
    );
    if (!Array.isArray(filtered) || filtered.length === 0) {
      toast.info("At least one row must have all fields filled");
      return;
    }
    try {
      const response = await dispatch(
        createDynamicResource({
          resourceType: "migrateCollection",
          data: filtered,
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
  const handleCancel = () => {
    setRows([]);
    setIsEditing(true);
  };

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
          isTotal={false}
        />
      </Box>
    </Card>
  );
}
