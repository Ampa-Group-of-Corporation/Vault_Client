import { Box, Button, Card, Grid } from "@mui/material";
import { background_color } from "../../utills/style";
import DropDown from "../../components/DropDown";
import DateComponent from "../../components/DateComponent";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchDynamicResource,
  getResourceCode,
  updateDynamicResource,
} from "../../redux/resourceSlice";
import { useEffect, useMemo, useState } from "react";
import InputComponent from "../../components/InputComponent";
import AccountingTable from "../../components/AccountingTable";
import TouchButton from "../../components/Buttons/TouchButton";
import { IoIosArrowBack } from "react-icons/io";
import { useLocation, useNavigate, useParams } from "react-router-dom";

const columns = [
  {
    field: "account",
    label: "Account Particulars",
    type: "autocomplete",
    placeholder: "Search account…",
    width: "200px",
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

const ALWAYS_EDITABLE_FIELDS = ["credit", "debit"];

let rowIdCounter = 1;
const nextRowId = () => rowIdCounter++;

// const createEmptyRow = () => ({
//   id: nextRowId(),
//   account: "",
//   credit: "",
//   debit: "",
//   description: "",
//   entry_type: "",
// });

const createEmptyRow = (transactionType) => {
  const isCredit = transactionType === "Credit";
  const isDebit = transactionType === "Debit";

  return {
    id: nextRowId(),
    account: "",
    // if this row is a Credit entry, debit is locked to 0 (and vice versa)
    credit: isDebit ? 0 : "",
    debit: isCredit ? 0 : "",
    description: "",
    entry_type: isCredit ? "Credit" : isDebit ? "Debit" : "",
  };
};

export default function JournalEntries() {
  const [rows, setRows] = useState([]);
  const [editableRowIds, setEditableRowIds] = useState([]);
  const [isEditing, setIsEditing] = useState(true);
  const [showButtons, setShowButtons] = useState(false);
  const [updateBtn, setUpdateBtn] = useState(false);
  const loadingRedux = useSelector((state) => state.resource.loading);
  const [showValidation, setShowValidation] = useState(false);
  const [data, setData] = useState({});
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams();
  const location = useLocation();
  const isAmountMatched = location.state?.isAmountMatched;
  const getAllBranch = useSelector((state) =>
    getResourceCode(state, "getAllBranches"),
  );
  const getAllAccHeaders = useSelector((state) =>
    getResourceCode(state, "getAccounts"),
  );

  useEffect(() => {
    if (!getAllAccHeaders) {
      dispatch(
        fetchDynamicResource({
          resourceType: "getAccounts",
        }),
      );
    }
  }, [dispatch, getAllAccHeaders]);

  useEffect(() => {
    if (!getAllBranch) {
      dispatch(
        fetchDynamicResource({
          resourceType: "getAllBranches",
        }),
      );
    }
  }, [dispatch, getAllBranch]);

  const options = (getAllAccHeaders?.data || [])
    ?.filter((item) => item.branch === data?.branch)
    ?.map((item) => item.acc_name);

  const getJournelEntrie = async () => {
    try {
      const response = await dispatch(
        fetchDynamicResource({
          resourceType: `getTransationByID`,
          params: {
            id: id,
          },
        }),
      );
      const entryDetails =
        response?.payload?.data?.data?.[0]?.entry_details || [];
      const journalDetails = response?.payload?.data?.data?.[0];

      if (journalDetails?.transaction_status === "Draft") {
        setUpdateBtn(true);
      } else {
        setUpdateBtn(false);
      }

      if (entryDetails.length > 0) {
        setData(journalDetails);

        const loadedRows = entryDetails?.map((item) => ({
          id: nextRowId(),
          account: item?.account_head?.acc_name ?? "",
          credit: item.is_credit ? Number(item.amount) : 0,
          debit: item.is_debit ? Number(item.amount) : (0 ?? ""),
          description: item?.command ?? "",
          entry_type: item?.is_credit ? "Credit" : "Debit",
        }));

        setRows(loadedRows);
        setEditableRowIds([]);

        if (entryDetails?.length > 1) {
          const debitAmount = entryDetails
            ?.filter((item) => item?.is_debit === true)
            ?.reduce((total, item) => total + Number(item?.amount || 0), 0);

          const creditAmount = entryDetails
            ?.filter((item) => item?.is_credit === true)
            ?.reduce((total, item) => total + Number(item?.amount || 0), 0);

          const isMatched = debitAmount === creditAmount;
          if (isMatched) {
            setIsEditing(false);
            setShowButtons(true);
          } else {
            setIsEditing(true);
            setShowButtons(false);
          }
        }
      } else {
        setData();
        setRows([]);
        setEditableRowIds([]);
        setIsEditing(true);
      }
    } catch (e) {
      console.log(e);
      setRows([]);
      setEditableRowIds([]);
      setIsEditing(true);
    }
  };

  useEffect(() => {
    if (id) {
      getJournelEntrie();
    } else {
      setIsEditing(true);
      setRows([]);
      setEditableRowIds([]);
    }
  }, [id]);

  const totals = useMemo(() => {
    const debitTotal = rows.reduce(
      (sum, r) => sum + (parseFloat(r.debit) || 0),
      0,
    );
    const creditTotal = rows.reduce(
      (sum, r) => sum + (parseFloat(r.credit) || 0),
      0,
    );
    return { debitTotal, creditTotal };
  }, [rows]);

  const isAmountsMatched =
    rows.length > 1 && totals.debitTotal === totals.creditTotal;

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

    if (ALWAYS_EDITABLE_FIELDS.includes(field)) {
      setEditableRowIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
    }
  };

  const deleteRow = (id) => {
    setRows((prev) => prev.filter((row) => row.id !== id));
    setEditableRowIds((prev) => prev.filter((rid) => rid !== id));
  };

  const transactionType = ["Cash Receipt", "Bank Receipt"].includes(
    data.transaction_type,
  )
    ? "Credit"
    : ["Cash Payment", "Bank Payment", "Bank to Bank"].includes(
          data.transaction_type,
        )
      ? "Debit"
      : "";

  const addRow = () => {
    const newRow = createEmptyRow(transactionType);
    setRows((prev) => [...prev, newRow]);
    setEditableRowIds((prev) => [...prev, newRow.id]);
  };

  const handleSave = () => {
    //       const payload = {
    //     journal_group_id: "",
    // acc_code: "",
    // amount: "",
    // full_name: null,
    // chit_id: null,
    // lot_no: null,
    // applicant_id: null,
    // entry_type: rows.entry_type,
    // command: "",
    //     amount: Number(rows.amount),

    //     // entry_type: ["Cash Receipt", "Bank Receipt"].includes(
    //     //   selectedRowData?.transaction_type,
    //     // )
    //     //   ? "credit"
    //     //   : ["Cash Payment", "Bank Payment", "Bank to Bank"].includes(
    //     //         selectedRowData?.transaction_type,
    //     //       )
    //     //     ? "debit"
    //     //     : "credit & debit",
    //     applicant_id: matchedId,
    //     emp_id: employee_id,
    //     branch: selectedRowData?.branch,
    //     journal_group_id: Number(selectedRowData?.id),
    //   };
    console.log(data, "data=-==");
    console.log(rows, "rows-=-=-=");
    const payload = {
      journal_group_id:data?.id,
    }
    setIsEditing(false);
    setEditableRowIds([]); // once saved, everything gets locked again
  };

  const handleComplete = async () => {
    try {
      const response = await dispatch(
        updateDynamicResource({
          resourceType: `completeTransation`,
          data: {
            id: id,
          },
          headers: {
            "Content-Type": "application/json",
          },
        }),
      );
      if (response.payload.data.status === 200) {
        setUpdateBtn(false);
        navigate(-1);
      }
    } catch (e) {
      console.log(e, "something went wrong");
    }
  };

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleCancel = () => {
    if (id) {
      setIsEditing(false);
      setEditableRowIds([]);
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
                name={"transaction_date"}
                value={data.transaction_date}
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
                name={"branch"}
                value={data.branch}
                onChange={handleJouralChanges}
                disabled={!isEditing}
              />
            </Grid>
            {data.transaction_status === "Completed" && (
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
                  name={"journal_id"}
                  value={data.journal_id}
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
          editableRowIds={editableRowIds}
          isAmountsMatched={isAmountsMatched}
          updateBtn={updateBtn}
          update={handleComplete}
          showButtons={showButtons}
          loading={loadingRedux}
          accountOptions={options}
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
