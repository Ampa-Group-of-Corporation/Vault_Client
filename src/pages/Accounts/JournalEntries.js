import { Box, Button, Card, Grid } from "@mui/material";
import { background_color } from "../../utills/style";
import DropDown from "../../components/DropDown";
import DateComponent from "../../components/DateComponent";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchDynamicResource,
  getResourceCode,
} from "../../redux/resourceSlice";
import { useEffect, useState } from "react";
import InputComponent from "../../components/InputComponent";
import AccountingTable from "../../components/AccountingTable";
import TouchButton from "../../components/Buttons/TouchButton";
import { IoIosArrowBack } from "react-icons/io";
import { useNavigate } from "react-router-dom";

const columns = [
  {
    field: "account",
    label: "Account Particulars",
    type: "autocomplete",
    placeholder: "Search account…",
    width: "220px",
    // options: [...] ← optional; if omitted, uses accountOptions prop
  },
  {
    field: "credit",
    label: "Credit Amount",
    type: "number",
    placeholder: "0",
    showTotal: true, // ← shows sum in the Totals row
  },
  {
    field: "debit",
    label: "Debit Amount",
    type: "number",
    placeholder: "0",
    showTotal: true,
  },
  {
    field: "description",
    label: "Entry Description",
    type: "text",
    placeholder: "Enter description…",
  },
  // ── Example: dropdown column ─────────────────────────────────────────────
  {
    field: "entry_type",
    label: "Entry Type",
    type: "dropdown",
    placeholder: "Select type",
    options: [
      { value: "dr", label: "Debit" },
      { value: "cr", label: "Credit" },
    ],
  },
];

const accountOptions = [
  "Fixed Deposit",
  "ABC bank",
  "Federal Bank",
  "IOB bank",
  "CUB bank",
  "HDFC bank",
  "ICICI bank",
  "SBI bank",
  "Axis bank",
  "Cash Account",
  "Savings Account",
  "Current Account",
];

const createEmptyRow = () => ({
  id: 1,
  accountParticular: "",
  creditAmount: "",
  debitAmount: "",
  entryDescription: "",
});

export default function JournalEntries() {
  const [rows, setRows] = useState([createEmptyRow()]);
  const [isEditing, setIsEditing] = useState(true);
  const [data, setData] = useState({
    journal_date: "",
    journal_branch: "",
    journal_no: "",
  });
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const getAllBranch = useSelector((state) =>
    getResourceCode(state, "getAllBranches"),
  );
  useEffect(() => {
    if (!getAllBranch) {
      dispatch(
        fetchDynamicResource({
          resourceType: "getAllBranches",
        }),
      );
    }
  }, [dispatch, getAllBranch]);

  const handleGoBack = () => {
    navigate(-1); // go to previous page
  };

  const handleJouralChanges = (e) => {
    const { name, value } = e.target;
    if (!name) return; // prevent updating if name is missing
    setData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleInputChange = (id, field, value) => {
    setRows((prev) =>
      prev.map((row) => (row.id === id ? { ...row, [field]: value } : row)),
    );
  };

  const deleteRow = (id) => {
    setRows((prev) => prev.filter((row) => row.id !== id));
  };

  const addRow = () => {
    setRows((prev) => [...prev, createEmptyRow()]);
  };

  const handleSave = () => {
    setIsEditing(false);
  };

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleCancel = () => {
    setIsEditing(false);
  };

  const branchList = getAllBranch?.branches?.map((item, index) => ({
    id: index,
    name: item.branch,
  }));
  return (
    <Card
      sx={{
        background: background_color,
        backdropFilter: "blur(10px)",
        padding: "12px",
      }}
    >
      <Button
        variant="outlined"
        startIcon={<IoIosArrowBack />}
        sx={{
          borderColor: "white",
          color: "white",
          "&:hover": {
            borderColor: "white",
          },
        }}
        onClick={handleGoBack}
      >
        Back
      </Button>
      <Grid mt={2} item xl={12} lg={12} md={12} sm={12} xs={12}>
        <Box>
          <Grid container spacing={2} p={1}>
            <Grid item xl={3} lg={3} md={3} sm={6} xs={12}>
              <DateComponent
                isLabel
                isSearch
                label={"Date"}
                name={"journal_date"}
                value={data.journal_date}
                onChange={handleJouralChanges}
              />
            </Grid>
            <Grid item xl={3} lg={3} md={3} sm={6} xs={12}>
              <DropDown
                isLabel
                isSearch
                label={"Branch"}
                data={branchList}
                name={"journal_branch"}
                value={data.journal_branch}
                onChange={handleJouralChanges}
              />
            </Grid>
            <Grid
              item
              xl={3}
              lg={3}
              md={3}
              sm={6}
              xs={12}
              sx={{
                ml: { xl: "auto", lg: "auto", md: 0, sm: 0, xs: 0 }, // Right on XL, left on smaller screens
              }}
            >
              <InputComponent
                isLabel
                label={"Journal No"}
                size={"small"}
                name={"journal_no"}
                value={data.journal_no}
                onChange={handleJouralChanges}
              />
            </Grid>
          </Grid>
        </Box>
        <AccountingTable
          rows={rows}
          setRows={setRows}
          columns={columns} // ← your dynamic columns
          isEditing={isEditing}
          accountOptions={accountOptions}
          handleInputChange={handleInputChange}
          deleteRow={deleteRow}
          addRow={addRow} // ← enables "+ Add Row" button
          handleSave={handleSave}
          handleEdit={handleEdit}
          handleCancel={handleCancel}
        />
      </Grid>
    </Card>
  );
}
;