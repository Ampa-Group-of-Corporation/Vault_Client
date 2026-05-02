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

export default function MigrateBRS() {
  const [chitId, setChitId] = useState("");
  const [rows, setRows] = useState([]);
  const [isEditing, setIsEditing] = useState(true);
  const loadingRedux = useSelector((state) => state.resource.loading);
  const dispatch = useDispatch();
  const getAllChits = useSelector((state) =>
    getResourceCode(state, "getAllChits"),
  );
  const BankDetails = useSelector((state) =>
    getResourceCode(state, "getAllBranches"),
  );

  useEffect(() => {
    if (!getAllChits) {
      dispatch(fetchDynamicResource({ resourceType: "getAllChits" }));
    }
  }, [dispatch, getAllChits]);

  useEffect(() => {
    if (!BankDetails) {
      dispatch(fetchDynamicResource({ resourceType: "getAllBranches" }));
    }
  }, [dispatch, BankDetails]);

  const allBankDetails = [
    ...new Map(
      BankDetails?.branches
        ?.flatMap((b) => b.bank_details || [])
        .map((item) => [item.bank_account, item]), // unique key
    ).values(),
  ];

  const bankList = allBankDetails.map((item) => ({
    value: item.bank_account,
    label: item.bank_account,
  }));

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
      field: "receipt_no",
      label: "Receipt Number",
      type: "text",
      placeholder: "Enter receipt no",
      width: "150px",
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
      field: "ins_no",
      label: "Ins Number",
      placeholder: "Enter ins no",
      type: "text",
      width: "140px",
    },
    {
      field: "deposit_bank",
      label: "Deposit Bank",
      type: "dropdown",
      placeholder: "Select Type",
      options: bankList,
    },
    {
      field: "source_bank",
      label: "Source Bank",
      placeholder: "Enter source bank",
      type: "text",
      width: "155px",
    },
    {
      field: "cheque-trans_no",
      label: "Cheque Transaction No",
      placeholder: "Enter cheque-trans no",
      type: "text",
      width: "220px",
    },
    {
      field: "cheque-trans_date",
      label: "Cheque Transaction Date",
      type: "date",
    },
    {
      field: "brs_charge",
      label: "BRS Charge",
      placeholder: "Enter brs charge",
      type: "text",
      width: "150px",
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
    {
      field: "cheque_return_date",
      label: "Cheque Return Date",
      type: "date",
    },
  ];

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
        lot_no: item.lot_no || "",
        full_name: item.full_name || "",
        receipt_no: item.receipt_no || "",
        charge_type: item.charge_type || "",
        amount_type: item.amount_type || "",
        ins_no: item.ins_no ? Number(item.ins_no) : "",

        deposit_bank: item.deposit_bank || "",
        source_bank: item.source_bank || "",

        "cheque-trans_no": item["cheque-trans_no"] || "",
        "cheque-trans_date": item["cheque-trans_date"] || "",

        brs_charge: item.brs_charge ? Number(item.brs_charge) : "",
        bounced_reason: item.bounced_reason || "",
        cheque_return_date: item.cheque_return_date || "",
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
      lot_no: item.lot_no || "",
      full_name: item.full_name || "",
      receipt_no: item.receipt_no || "",
      charge_type: item.charge_type || "",
      amount_type: item.amount_type || "",
      ins_no: item.ins_no ? Number(item.ins_no) : "",

      deposit_bank: item.deposit_bank || "",
      source_bank: item.source_bank || "",

      "cheque-trans_no": Number(item["cheque-trans_no"]) || "",
      "cheque-trans_date": item["cheque-trans_date"] || "",

      brs_charge: item.brs_charge ? Number(item.brs_charge) : "",
      bounced_reason: item.bounced_reason || "",
      cheque_return_date: item.cheque_return_date || "",
    }));

    const requiredFields = [
      "lot_no",
      "full_name",
      "receipt_no",
      "charge_type",
      "amount_type",
      "ins_no",
      "deposit_bank",
      "source_bank",
      "cheque-trans_no",
      "cheque-trans_date",
      "brs_charge",
      "bounced_reason",
      "cheque_return_date",
    ];

    const isValidValue = (val) =>
      val !== "" && val !== null && val !== undefined;

    const filtered = payload.filter((obj) =>
      requiredFields.every((field) => isValidValue(obj[field])),
    );
    console.log(payload, "filtered=-=-");
    if (!Array.isArray(filtered) || filtered.length === 0) {
      toast.info("At least one row must have all fields filled");
      return;
    }
    try {
      const response = await dispatch(
        createDynamicResource({
          resourceType: "migrateBRSCharge",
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
          handleCancel={handleReset}
          isTotal={false}
        />
      </Box>
    </Card>
  );
}
