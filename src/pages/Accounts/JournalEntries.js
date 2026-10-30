import { Box, Button, Card, Grid, Dialog, DialogContent } from "@mui/material";
import { background_color } from "../../utills/style";
import DateComponent from "../../components/DateComponent";
import { Delete } from "@mui/icons-material";
import { useDispatch, useSelector } from "react-redux";
import {
  createDynamicResource,
  deleteDynamicResource,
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
import Cookies from "universal-cookie";
import { toast } from "react-toastify";
import FileUpload from "../../components/FileUpload";
import TextAreaComponent from "../../components/TextAreaComponent";
import SubmitButton from "../../components/Buttons/SubmitButton";
import FilePreview from "../../components/FilePreviewService";
import Helpers from "../../utills/Helpers";
import Swal from "sweetalert2";
import DocumentList from "../../utills/documents/DocumentList";

let rowIdCounter = 1;
const nextRowId = () => rowIdCounter++;

const createEmptyRow = (transactionType, command) => {
  const isCredit = transactionType === "Credit";
  const isDebit = transactionType === "Debit";

  return {
    id: nextRowId(),
    entry_id: null,
    account: "",
    credit: isDebit ? 0 : "",
    debit: isCredit ? 0 : "",
    command: command ?? "",
    entry_type: isCredit ? "Credit" : isDebit ? "Debit" : "",
  };
};

// amount of a row depends on its entry type
const getRowAmount = (row) =>
  String(row?.entry_type ?? "").toLowerCase() === "credit"
    ? Number(row?.credit)
    : Number(row?.debit);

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
  const cookies = new Cookies();
  const employee_id = cookies.get("emp_id");
  const { id } = useParams();
  const location = useLocation();
  const getAllAccHeaders = useSelector((state) =>
    getResourceCode(state, "getAccounts"),
  );
  const [transactionAttachments, setTransactionAttachments] = useState({});
  const [finalsuretyDoc, setFinalSuretyDoc] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const [isUploadDocsOpen, setIsUploadDocsOpen] = useState(false);
  const [originalRows, setOriginalRows] = useState([]);

  useEffect(() => {
    if (!getAllAccHeaders) {
      dispatch(fetchDynamicResource({ resourceType: "getAccounts" }));
    }
  }, [dispatch, getAllAccHeaders]);

  const handlePreview = () => {
    setIsOpen(true);
  };

  const closePreviewModel = () => {
    setIsOpen(false);
  };

  const handleTransactionFileChange = (formType, key, file) => {
    if (formType !== "transaction_files") return;

    setTransactionAttachments((prev) => ({
      ...prev,
      [key]: file || null,
    }));
  };

  const handleUploadMultipleDoc = async () => {
    if (
      !transactionAttachments ||
      Object.keys(transactionAttachments).length === 0
    ) {
      toast.info("At least one document must be uploaded.");
      return;
    }
    if (Object.keys(transactionAttachments || {}).length > 10) {
      toast.info("You can upload a maximum of 10 documents.");
      return;
    }
    const payload = Helpers.createFormData(transactionAttachments);
    const headers = {
      "Content-Type": "multipart/form-data",
    };
    try {
      const response = await dispatch(
        updateDynamicResource({
          resourceType: `updateTransationFile/${id}`,
          data: payload,
          headers: headers,
        }),
      );
      if (response?.payload.data.status === 200) {
        await getJournelEntrie();
        setTransactionAttachments({});
      }
    } catch (e) {
      console.log(e, "error from upload multiple doc");
    }
  };

  const options = (getAllAccHeaders?.data || [])
    .filter((item) => item.branch === data?.branch)
    .map((item, idx) => ({
      id: idx + 1,
      name: item.acc_name,
    }));

  const columns = [
    {
      field: "account",
      label: "Account Particulars",
      type: "dropdown",
      options: options,
      placeholder: "Search account…",
      width: "200px",
    },
    {
      field: "debit",
      label: "Debit Amount",
      type: "number",
      placeholder: "0",
      showTotal: true,
    },
    {
      field: "credit",
      label: "Credit Amount",
      type: "number",
      placeholder: "0",
      showTotal: true,
    },
    {
      field: "command",
      label: "Entry command",
      type: "text",
      placeholder: "Enter command…",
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

  const getJournelEntrie = async () => {
    try {
      const response = await dispatch(
        fetchDynamicResource({
          resourceType: `getTransationByID`,
          params: { id: id },
        }),
      );
      const entryDetails =
        response?.payload?.data?.data?.[0]?.entry_details || [];
      const journalDetails = response?.payload?.data?.data?.[0];
      setFinalSuretyDoc(
        journalDetails?.acc_trans_doc?.map((item) => item.url) || [],
      );
      setUpdateBtn(journalDetails?.transaction_status === "Draft");

      if (entryDetails.length > 0) {
        setData(journalDetails);

        const loadedRows = entryDetails?.map((item) => ({
          id: nextRowId(),
          entry_id: item?.id ?? item?.entry_id ?? null,
          account: item?.account_head?.acc_name ?? "",
          credit: item.is_credit ? Number(item.amount) : 0,
          debit: item.is_debit ? Number(item.amount) : 0,
          command: item?.command ?? "",
          entry_type: item?.is_credit ? "Credit" : "Debit",
          lock_screen: item?.is_lock,
        }));

        setRows(loadedRows);
        setOriginalRows(structuredClone(loadedRows));
        setEditableRowIds([]);

        if (entryDetails?.length > 1) {
          const debitAmount = entryDetails
            ?.filter((item) => item?.is_debit === true)
            ?.reduce((total, item) => total + Number(item?.amount || 0), 0);

          const creditAmount = entryDetails
            ?.filter((item) => item?.is_credit === true)
            ?.reduce((total, item) => total + Number(item?.amount || 0), 0);

          const toNumber = (value) => {
            if (value === null || value === undefined) return 0;
            const cleaned = String(value).replace(/[^0-9.-]/g, "");
            const num = parseFloat(cleaned);
            return Number.isNaN(num) ? 0 : num;
          };
          // const isMatched = Number(debitAmount) === Number(creditAmount);
          // setIsEditing(isMatched);
          const toPaise = (value) => Math.round(toNumber(value) * 100);

          const isMatched = toPaise(debitAmount) === toPaise(creditAmount);
          setIsEditing(isMatched);
          setShowButtons(!isMatched);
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

  const hasUnsavedNewRow = rows.some((row) => !row.entry_id);
  const canAddRow = !isAmountsMatched && !hasUnsavedNewRow;

  const handleGoBack = () => navigate(-1);

  const handleJouralChanges = (e) => {
    const { name, value } = e.target;
    if (!name) return;
    setData((prev) => ({ ...prev, [name]: value }));
  };

  const handleInputChange = (id, field, value) => {
    setRows((prev) =>
      prev.map((row) => {
        if (row.id !== id) return row;
        const updated = { ...row, [field]: value };
        // Keep credit/debit consistent with entry_type, same as new rows do.
        if (field === "entry_type") {
          if (value === "Credit") updated.debit = 0;
          if (value === "Debit") updated.credit = 0;
        }
        return updated;
      }),
    );
  };

  const handleDeleteDocument = async (file) => {
    const result = await Swal.fire({
      title: "Are you sure you want to delete this document?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Delete",
      cancelButtonText: "Cancel",
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
    });

    if (!result.isConfirmed) return;
    const fileName = file.split("/").pop();
    try {
      const deleteResponse = await dispatch(
        updateDynamicResource({
          resourceType: `deleteTransationFile`,
          params: {
            file_name: fileName,
          },
        }),
      );

      if (deleteResponse?.payload?.data?.status === 200) {
        await getJournelEntrie();
      } else {
        console.error("Delete failed:", deleteResponse);
      }
    } catch (err) {
      console.error("Error deleting employee:", err);
    }
  };

  const handleDeleteTransaction = async () => {
    const result = await Swal.fire({
      title: "Are you sure you want to delete this draft transaction?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Delete",
      cancelButtonText: "Cancel",
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
    });

    if (!result.isConfirmed) return;
    try {
      const deleteResponse = await dispatch(
        deleteDynamicResource({
          resourceType: `deleteDraftTransaction/${id}`,
        }),
      );

      if (deleteResponse?.payload?.data?.status === 200) {
        await dispatch(
          fetchDynamicResource({
            resourceType: "getAllTransation",
          }),
        );
        navigate(-1);
      } else {
        console.error("Delete failed:", deleteResponse);
      }
    } catch (err) {
      console.error("Error deleting employee:", err);
    }
  };
  const toggleRowEdit = (id) => {
    setEditableRowIds((prev) =>
      prev.includes(id) ? prev.filter((rid) => rid !== id) : [...prev, id],
    );
  };

  // const transactionType = ["Cash Receipt", "Bank Receipt"].includes(
  //   data.transaction_type,
  // )
  //   ? "Credit"
  //   : ["Cash Payment", "Bank Payment", "Bank to Bank"].includes(
  //         data.transaction_type,
  //       )
  //     ? "Debit"
  //     : "";

  const transactionTypeMap = {
    "Cash Receipt": "Credit",
    "Bank Receipt": "Credit",
    "Cash Payment": "Debit",
    "Bank Payment": "Debit",
    "Bank to Bank": "Debit",
  };

  const transactionType = transactionTypeMap[data?.transaction_type] || "";

  const addRow = () => {
    if (!canAddRow) return;
    const command = rows?.find((item) => item.lock_screen)?.command;
    const newRow = createEmptyRow(transactionType, command);
    setRows((prev) => [...prev, newRow]);
    setEditableRowIds((prev) => [...prev, newRow.id]);
  };

  const getCode = (name) => {
    return (getAllAccHeaders?.data || [])?.find(
      (item) => item.acc_name === name,
    )?.acc_code;
  };

  const handleCreateNewRow = async () => {
    const newRow = rows.find((row) => !row.entry_id);
    if (!newRow) return;

    const accountId = (getAllAccHeaders?.data || [])?.find(
      (item) =>
        item.acc_code === getCode(newRow.account) &&
        item.branch === data?.branch,
    )?.acc_id;

    const payload = {
      journal_group_id: Number(data?.entry_details?.[0]?.journal_group_no),
      acc_code: getCode(newRow.account) ?? "",
      acc_id: accountId,
      amount:
        newRow.entry_type === "Credit"
          ? Number(newRow.credit)
          : newRow.entry_type === "Debit"
            ? Number(newRow.debit)
            : "",
      full_name: data?.entry_details?.[0]?.full_name ?? null,
      chit_id: data?.entry_details?.[0]?.chit_id ?? null,
      lot_no: data?.entry_details?.[0]?.lot_no ?? null,
      applicant_id: data?.entry_details?.[0]?.applicant_id ?? null,
      command: newRow.command ?? "",
      emp_id: employee_id,
      // entry_mode:data?.entry_details?.[0]?.entry_mode ?? null,
      // emp_code:data?.entry_details?.[0]?.emp_code ?? null,
      // vendor_name:data?.entry_details?.[0]?.vendor_name ?? null,
      entry_type: newRow.entry_type?.toLowerCase() ?? "",
      branch: data?.branch ?? "",
    };

    const response = await dispatch(
      createDynamicResource({
        resourceType: "createCreditDebitEntry",
        data: payload,
      }),
    );
    return response;
  };

  const buildChangedEntry = (row) => {
    const original = originalRows.find(
      (o) => String(o.entry_id) === String(row.entry_id),
    );
    if (!original) return null;

    const changes = {};

    const text = (v) => String(v ?? "").trim();
    const low = (v) => text(v).toLowerCase();
    const amt = (r) => {
      const n = getRowAmount(r);
      return Number.isFinite(n) ? n : 0;
    };

    // Account changed -> send acc_code only
    if (low(row.account) !== low(original.account)) {
      changes.acc_code = getCode(row.account);
    }

    // Command changed -> send command only
    if (text(row.command) !== text(original.command)) {
      changes.command = text(row.command);
    }

    const typeChanged =
      !!low(row.entry_type) && low(row.entry_type) !== low(original.entry_type);
    const amountChanged = Math.abs(amt(row) - amt(original)) >= 0.005;

    // Entry type changed -> send the credit / debit flag (+ amount)
    if (typeChanged) {
      if (low(row.entry_type) === "credit") changes.credit = true;
      else changes.debit = true;
    }

    // Amount changed (or type changed, amount belongs to the new side)
    if (amountChanged || typeChanged) {
      changes.amount = getRowAmount(row);
    }

    if (Object.keys(changes).length === 0) return null;

    return {
      entry_id: Number(row.entry_id),
      journal_group_no: journalGroupId,
      ...changes,
    };
  };

  const handleUpdateExistingRows = async () => {
    const editedExistingRows = rows.filter(
      (row) => row.entry_id && editableRowIds.includes(row.id),
    );

    const update_entry = editedExistingRows
      .map(buildChangedEntry)
      .filter(Boolean);

    if (update_entry.length === 0) return null;

    const payload = {
      branch: data?.branch ?? "",
      update_entry,
      emp_id: employee_id,
    };

    const response = await dispatch(
      updateDynamicResource({
        resourceType: "updateEntry",
        data: payload,
        headers: { "Content-Type": "application/json" },
      }),
    );
    return response;
  };

  const handleSave = async () => {
    try {
      const hasEditedChanges = rows.some(
        (row) =>
          row.entry_id &&
          editableRowIds.includes(row.id) &&
          buildChangedEntry(row),
      );

      if (!hasUnsavedNewRow && !hasEditedChanges) {
        toast.info("No changes to save.");
        return;
      }

      const results = await Promise.all([
        hasUnsavedNewRow ? handleCreateNewRow() : Promise.resolve(null),
        handleUpdateExistingRows(),
      ]);

      const failed = results.some((r) => r && r?.payload?.data?.status !== 200);
      if (failed) return;

      await dispatch(
        fetchDynamicResource({ resourceType: "getAllTransation" }),
      );
      setIsEditing(false);
      setEditableRowIds([]);
      navigate(-1);
    } catch (e) {
      console.log(e, "somthing went wrong");
    }
  };

  const journalGroupId = Number(data?.entry_details?.[0]?.journal_group_no);

  const deleteRow = async (rowId) => {
    const row = rows.find((r) => r.id === rowId);

    if (!row) return;
    if (data?.transaction_status === "Completed") {
      toast.info("Once the Journal ID is created, the row cannot be deleted.");
      return;
    }
    if (!row.entry_id) {
      setRows((prev) => prev.filter((r) => r.id !== rowId));
      setEditableRowIds((prev) => prev.filter((rid) => rid !== rowId));
      return;
    }
    try {
      const response = await dispatch(
        updateDynamicResource({
          resourceType: "deleteEntry",
          data: {
            journal_group_no: journalGroupId,
            entry_id: Number(row.entry_id),
            emp_id: employee_id,
          },
          headers: { "Content-Type": "application/json" },
        }),
      );

      if (response?.payload?.data?.status === 200) {
        setRows((prev) => prev.filter((r) => r.id !== rowId));
        setEditableRowIds((prev) => prev.filter((rid) => rid !== rowId));
        await dispatch(
          fetchDynamicResource({ resourceType: "getAllTransation" }),
        );
        navigate(-1);
      } else {
        toast.info("Failed to delete entry.");
      }
    } catch (e) {
      console.log(e, "delete failed");
    }
  };

  const handleComplete = async () => {
    try {
      const response = await dispatch(
        updateDynamicResource({
          resourceType: `completeTransation`,
          data: { id: id },
          headers: { "Content-Type": "application/json" },
        }),
      );
      if (response.payload.data.status === 200) {
        setUpdateBtn(false);
        navigate(-1);
        await dispatch(
          fetchDynamicResource({ resourceType: "getAllTransation" }),
        );
      }
    } catch (e) {
      console.log(e, "something went wrong");
    }
  };

  const handleEdit = () => setIsEditing(true);

  const documentList = Array.isArray(finalsuretyDoc)
    ? finalsuretyDoc
        ?.map((item, index) => `${index + 1} : ${item}`)
        ?.join("\n") + "\n"
    : "";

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
          "&:hover": { borderColor: "white" },
        }}
        onClick={handleGoBack}
      >
        Back
      </Button>
      {data.transaction_status === "Draft" && (
        <Button
          variant="outlined"
          startIcon={<Delete />}
          sx={{
            borderColor: "white",
            color: "white",
            "&:hover": {
              borderColor: "white",
            },
            float: "right",
          }}
          onClick={handleDeleteTransaction}
        >
          Delete
        </Button>
      )}
      <Grid mt={2} item xl={12} lg={12} md={12} sm={12} xs={12}>
        <Box>
          <Grid container spacing={2} p={1}>
            <Grid item xl={3} lg={3} md={3} sm={6} xs={12}>
              <DateComponent
                isLabel
                isSearch
                label={"Date"}
                name={"transaction_date"}
                value={data?.transaction_date}
                onChange={handleJouralChanges}
                disabled={true}
              />
            </Grid>
            <Grid item xl={3} lg={3} md={3} sm={6} xs={12}>
              <InputComponent
                isLabel
                label={"Branch"}
                name={"branch"}
                size={"small"}
                value={data?.branch}
                onChange={handleJouralChanges}
                disabled={true}
              />
            </Grid>
            {data?.transaction_status === "Completed" && (
              <Grid
                item
                xl={3}
                lg={3}
                md={3}
                sm={6}
                xs={12}
                sx={{ ml: { xl: "auto", lg: "auto", md: 0, sm: 0, xs: 0 } }}
              >
                <InputComponent
                  isLabel
                  label={"Journal No"}
                  size={"small"}
                  name={"journal_id"}
                  value={data?.journal_id}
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
          canAddRow={canAddRow}
          updateBtn={updateBtn}
          update={handleComplete}
          showButtons={showButtons}
          loading={loadingRedux}
          handleInputChange={handleInputChange}
          toggleRowEdit={toggleRowEdit}
          deleteRow={deleteRow}
          addRow={addRow}
          handleSave={handleSave}
          handleEdit={handleEdit}
          showValidation={showValidation}
          setShowValidation={setShowValidation}
        />
      </Grid>
      <Grid
        container
        spacing={2}
        p={2}
        sx={{
          border: "2px solid #31396c",
          padding: "10px",
          borderRadius: "10px 10px 0 0",
          margin: " 12px 0px 0px 12px",
          width: "97.5%",
        }}
      >
        <Grid container spacing={2} p={2}>
          <Grid item xl={9} lg={9} md={9} sm={10} xs={10}>
            <FileUpload
              labels={["Transaction Attachments"]}
              data={transactionAttachments}
              formType={"transaction_files"}
              onFileChange={handleTransactionFileChange}
            />
          </Grid>
          {Object.keys(transactionAttachments).length > 0 && (
            <Grid item xl={3} lg={3} md={3} sm={2} xs={2} mt={3.5}>
              <SubmitButton
                onClick={() => {
                  setIsUploadDocsOpen(true);
                }}
                text={"View"}
                buttonStyle={{
                  borderRadius: "4px",
                }}
              />
            </Grid>
          )}
        </Grid>
        <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
          <DocumentList
            documents={finalsuretyDoc}
            onDelete={(e) => handleDeleteDocument(e)}
          />
        </Grid>
        <Box
          sx={{
            width: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "1rem",
          }}
        >
          {transactionAttachments?.transaction_files?.length > 0 && (
            <SubmitButton
              onClick={handleUploadMultipleDoc}
              text={"Submit"}
              buttonStyle={{
                borderRadius: "4px",
              }}
            />
          )}
        </Box>
      </Grid>
      {isOpen && (
        <Dialog
          open={isOpen}
          onClose={closePreviewModel}
          maxWidth="xl"
          fullWidth
          PaperProps={{
            sx: {
              height: "95vh",
              width: "70vw",
              maxHeight: "95vh",
              overflow: "hidden",
            },
          }}
        >
          <DialogContent sx={{ p: 0, height: "100%" }}>
            <FilePreview
              fileUrl={finalsuretyDoc}
              title="Preview"
              onClose={closePreviewModel}
            />
          </DialogContent>
        </Dialog>
      )}
      {isUploadDocsOpen && (
        <Dialog
          open={isUploadDocsOpen}
          onClose={() => setIsUploadDocsOpen(false)}
          maxWidth="xl"
          fullWidth
          PaperProps={{
            sx: {
              height: "95vh",
              width: "70vw",
              maxHeight: "95vh",
              overflow: "hidden",
            },
          }}
        >
          <DialogContent sx={{ p: 0, height: "100%" }}>
            <FilePreview
              fileUrl={transactionAttachments?.transaction_files || []}
              title="Preview"
              onClose={() => setIsUploadDocsOpen(false)}
            />
          </DialogContent>
        </Dialog>
      )}
    </Card>
  );
}
