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
import { useNavigate, useParams } from "react-router-dom";

const columns = [
  {
    field: "account",
    label: "Account Particulars",
    type: "autocomplete",
    placeholder: "Search account…",
    width: "100px",
  },
  {
    field: "credit",
    label: "Credit Amount",
    type: "number",
    placeholder: "0",
    showTotal: true,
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
    width: "250px",
  },
  {
    field: "entry_type",
    label: "Entry Type",
    type: "dropdown",
    placeholder: "Select type",
    options: [
      { id: 1, name: "Debit" },
      { id: 2, name: "Credit" },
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

// const createEmptyRow = () => ({
//   id: 1,
//   account: "",
//   credit: "",
//   debit: "",
//   description: "",
//   entry_type: "",
// });

const createEmptyRow = (id) => ({
  id,
  account: "",
  credit: "",
  debit: "",
  description: "",
  entry_type: "",
});

export default function JournalEntries() {
  const [rows, setRows] = useState([]);
  const [isEditing, setIsEditing] = useState(true);
  const [showButtons, setShowButtons] = useState(false);
  const loadingRedux = useSelector((state) => state.resource.loading);
  const [showValidation, setShowValidation] = useState(false);
  const [data, setData] = useState({
    journal_date: "",
    journal_branch: "",
    journal_no: "",
  });
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { journal_group_id } = useParams();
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

  const getJournelEntrie = async () => {
    try {
      const response = await dispatch(
        fetchDynamicResource({
          resourceType: `getJournalId`,
          params: {
            journal_group_id: journal_group_id,
          },
        }),
      );

      const journalData = response?.payload?.data?.journal || [];

      if (journalData.length > 0) {
        setData({
          journal_date: journalData?.[0]?.entry_date || "",
          journal_branch: journalData?.[0]?.branch || "",
          journal_no: journalData?.[0]?.journal_group_id || "",
        });

        setRows(
          journalData.map((item, idx) => ({
            id: idx + 1,
            account: item?.account_name || "",
            credit: item?.credit ?? "",
            debit: item?.debit ?? "",
            description: item?.remarks || "",
            entry_type: item?.entry_type || "",
          })),
        );
        setIsEditing(false);
        setShowButtons(true);
      } else {
        setData({
          journal_date: "",
          journal_branch: "",
          journal_no: "",
        });
        setRows([]);
        setIsEditing(true);
      }
    } catch (e) {
      console.log(e);
      setRows([]);
      setIsEditing(true);
    }
  };

  console.log(rows, "rows-=-=--");

  useEffect(() => {
    if (journal_group_id) {
      getJournelEntrie();
    } else {
      setIsEditing(true);
      setRows([]);
    }
  }, [journal_group_id]);

  const handleGoBack = () => {
    navigate(-1);
  };

  const handleJouralChanges = (e) => {
    const { name, value } = e.target;
    if (!name) return;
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

  // const addRow = () => {
  //   setRows((prev) => [...prev, createEmptyRow()]);
  // };

  const addRow = () => {
    setRows((prev) => [...prev, createEmptyRow(prev.length + 1)]);
  };

  const handleSave = () => {
    setIsEditing(false);
  };

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleCancel = () => {
    // ⭐ If we're cancelling out of an edit on already-fetched data, revert to view mode
    if (journal_group_id) {
      setIsEditing(false);
    }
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
                disabled={!isEditing}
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
                disabled={!isEditing}
              />
            </Grid>
            {rows.length > 0 && (
              <Grid
                item
                xl={3}
                lg={3}
                md={3}
                sm={6}
                xs={12}
                sx={{
                  ml: { xl: "auto", lg: "auto", md: 0, sm: 0, xs: 0 },
                }}
              >
                <InputComponent
                  isLabel
                  label={"Journal No"}
                  size={"small"}
                  name={"journal_no"}
                  value={data.journal_no}
                  onChange={handleJouralChanges}
                  disabled={!isEditing}
                />
              </Grid>
            )}
          </Grid>
        </Box>
        <AccountingTable
          rows={rows}
          setRows={setRows}
          columns={columns}
          isEditing={isEditing}
          showButtons={showButtons}
          loading={loadingRedux}
          accountOptions={accountOptions}
          handleInputChange={handleInputChange}
          deleteRow={deleteRow}
          addRow={addRow}
          handleSave={handleSave}
          handleEdit={handleEdit}
          handleCancel={handleCancel}
          showValidation={showValidation}
          setShowValidation={setShowValidation}
        />
      </Grid>
    </Card>
  );
}
