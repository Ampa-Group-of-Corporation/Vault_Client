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

export default function JournalEntries() {
  const [rows, setRows] = useState([
    {
      id: 1,
      accountParticular: "",
      creditAmount: "",
      debitAmount: "",
      entryDescription: "",
    },
  ]);
  const [data, setData] = useState({
    journal_date: "",
    journal_branch: "",
    journal_no: "",
  });
  const [isEditing, setIsEditing] = useState(true);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const getAllBranch = useSelector((state) =>
    getResourceCode(state, "getAllBranches")
  );
  useEffect(() => {
    if (!getAllBranch) {
      dispatch(
        fetchDynamicResource({
          resourceType: "getAllBranches",
        })
      );
    }
  }, [dispatch, getAllBranch]);

  const columns = [
    {
      field: "accountParticular",
      label: "Account Particulars",
      type: "autocomplete",
      placeholder: "Type to search...",
      width: "auto",
      options: accountOptions,
      showTotal: false,
    },
    {
      field: "creditAmount",
      label: "Credit Amount",
      type: "number",
      placeholder: "0",
      showTotal: true, // Show total in footer
    },
    {
      field: "debitAmount",
      label: "Debit Amount",
      type: "number",
      placeholder: "0",
      showTotal: true,
    },
    {
      field: "entryDescription",
      label: "Entry Description",
      type: "text",
      placeholder: "Enter the description",
      showTotal: false,
    },
    // ADD MORE COLUMNS HERE:
    // {
    //   field: 'transactionDate',
    //   label: 'Transaction Date',
    //   type: 'text',
    //   placeholder: 'DD/MM/YYYY',
    //   showTotal: false
    // },
    // {
    //   field: 'referenceNumber',
    //   label: 'Reference Number',
    //   type: 'text',
    //   placeholder: 'REF-XXX',
    //   showTotal: false
    // },
    // {
    //   field: 'taxAmount',
    //   label: 'Tax Amount',
    //   type: 'number',
    //   placeholder: '0.00',
    //   showTotal: true
    // }
  ];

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
    const updatedRows = rows.map((row) =>
      row.id === id ? { ...row, [field]: value } : row
    );
    setRows(updatedRows);

    const currentRow = updatedRows.find((r) => r.id === id);
    const isLastRow = id === rows[rows.length - 1].id;
    const hasValue =
      currentRow.accountParticular ||
      currentRow.creditAmount ||
      currentRow.debitAmount ||
      currentRow.entryDescription;

    if (isLastRow && hasValue) {
      const lastId =
        updatedRows.length > 0 ? updatedRows[updatedRows.length - 1].id : null;
      console.log(updatedRows, "updatedRows");
      setRows([
        ...updatedRows,
        {
          id: lastId + 1,
          accountParticular: "",
          creditAmount: "",
          debitAmount: "",
          entryDescription: "",
        },
      ]);
    }
  };

  const deleteRow = (id) => {
    if (rows.length > 1) {
      setRows(rows.filter((row) => row.id !== id));
    }
  };

  const handleSave = () => {
    const validRows = rows.filter(
      (row) =>
        row.accountParticular ||
        row.creditAmount ||
        row.debitAmount ||
        row.entryDescription
    );
    console.log("Saved Data:", validRows, data);
    alert("Data saved successfully!");
    setIsEditing(false);
  };

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleCancel = () => {
    setRows([
      {
        id: 1,
        accountParticular: "",
        creditAmount: "",
        debitAmount: "",
        entryDescription: "",
      },
    ]);
    setIsEditing(true);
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
          columns={columns}
          isEditing={isEditing}
          accountOptions={accountOptions}
          handleInputChange={handleInputChange}
          deleteRow={deleteRow}
          handleSave={handleSave}
          handleEdit={handleEdit}
          handleCancel={handleCancel}
        />
      </Grid>
    </Card>
  );
}
