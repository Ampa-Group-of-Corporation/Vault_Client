import { Box, Grid } from "@mui/material";
import DropDown from "../DropDown";
import InputComponent from "../InputComponent";
import DateComponent from "../DateComponent";
import TouchButton from "../Buttons/TouchButton";
import TextAreaComponent from "../TextAreaComponent";
import dayjs from "dayjs";

function AccountTransactionForm({
  values,
  errors,
  onChange,
  onSubmit,
  onCancel,
  dropDownData,
  customHeight,
}) {
  const BANK_FIELDS_BY_TRANSACTION_TYPE = {
    bank_to_bank: ["credit_bank_name", "debit_bank_name"],
    bank_payment: ["credit_bank_name"],
    bank_receipt: ["debit_bank_name"],
    cash_deposit: ["debit_bank_name"],
  };

  const BANK_FIELD_LABELS = {
    credit_bank_name: "Credit Bank Name",
    debit_bank_name: "Debit Bank Name",
  };

  const getBankOptions = (field) => {
    const banks = dropDownData?.[3] || [];

    if (transactionTypeKey === "bank_to_bank" && field === "debit_bank_name") {
      console.log(dropDownData?.[4], "dropDownData?.[4]");
      return dropDownData?.[4] || [];
    }

    return banks;
  };

  const selectedTypeName = dropDownData?.[1]?.find(
    (item) =>
      item.id === values?.transaction_type ||
      item.name === values?.transaction_type,
  )?.name;

  const transactionTypeKey = selectedTypeName
    ?.toLowerCase()
    .trim()
    .replace(/\s+/g, "_");

  const activeBankFields =
    BANK_FIELDS_BY_TRANSACTION_TYPE[transactionTypeKey] || [];

  const currentYear = dayjs().year();

  const financialYearStart = dayjs(`${currentYear}-04-01`);
  const financialYearEnd = dayjs(`${currentYear + 1}-03-31`);

  return (
    <>
      <Box
        sx={{
          height: customHeight,
          overflow: "hidden",
          overflowY: "scroll",
          scrollbarWidth: "none",
          msOverflowStyle: "none",
          "&::-webkit-scrollbar": {
            width: "0",
          },
        }}
      >
        <Grid container spacing={2}>
          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
            <DropDown
              isLabel
              isSearch
              label={"Branch"}
              name="branch"
              data={dropDownData[0]}
              value={values?.branch}
              onChange={onChange}
              error={errors.branch}
            />
          </Grid>
          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
            <DateComponent
              label={"Transaction Date"}
              name="transaction_date"
              value={values.transaction_date}
              minDate={financialYearStart}
              maxDate={financialYearEnd}
              onChange={onChange}
            />
            {errors?.transaction_date && (
              <span
                style={{
                  color: "#f3de05",
                  margin: 0,
                  letterSpacing: 1.5,
                  fontSize: 10,
                  fontWeight: 600,
                  fontFamily: "Garet",
                  lineHeight: 1,
                }}
              >
                {errors.transaction_date}
              </span>
            )}
          </Grid>
          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
            <DropDown
              isLabel
              isSearch
              label={"Transaction Type"}
              name="transaction_type"
              data={dropDownData[1]}
              value={values?.transaction_type}
              onChange={onChange}
              error={errors.transaction_type}
            />
          </Grid>
          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
            <InputComponent
              isLabel
              isSearch
              label={"Amount"}
              name="amount"
              size={"small"}
              value={values?.amount}
              onChange={onChange}
              errorMessage={errors.amount}
              percent
            />
          </Grid>
          {activeBankFields.map((field) => (
            <Grid item xl={6} lg={6} md={6} sm={12} xs={12} key={field}>
              <DropDown
                isLabel
                isSearch
                label={BANK_FIELD_LABELS[field]}
                name={field}
                data={getBankOptions(field)}
                value={values?.[field]}
                onChange={onChange}
                error={errors[field]}
              />
            </Grid>
          ))}
          {/* {values?.transaction_type !== "Bank to Bank" && ( */}
          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
            <DropDown
              isLabel
              isSearch
              label={"Mode Of Payment"}
              name="mode_of_payment"
              data={dropDownData[2]}
              value={values?.mode_of_payment}
              onChange={onChange}
              error={errors.mode_of_payment}
            />
          </Grid>
          {/* )} */}
          {["Cheque", "NEFT", "Client Transfer"].includes(
            values?.mode_of_payment,
          ) && (
            <>
              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                <InputComponent
                  isLabel
                  label="Cheque/Trans No"
                  size="small"
                  name={"cheque_no"}
                  value={values.cheque_no || ""}
                  onChange={onChange}
                  errorMessage={errors.cheque_no}
                />
              </Grid>
              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                <DateComponent
                  label="Cheque/Trans Date"
                  name={"cheque_date"}
                  value={values.cheque_date || ""}
                  onChange={onChange}
                />
                {errors.cheque_date && (
                  <span
                    style={{
                      color: "#f3de05",
                      fontSize: "10px",
                      lineHeight: 1,
                      letterSpacing: 1.5,
                      fontWeight: 600,
                      fontFamily: "Garet",
                    }}
                  >
                    {errors.cheque_date}
                  </span>
                )}
              </Grid>
            </>
          )}
          <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
            <TextAreaComponent
              textAreaLabel={"Remark"}
              name="remark"
              size={"small"}
              value={values?.remark}
              onChange={onChange}
              style={{
                minHeight: "100px",
              }}
              error={errors.remark}
            />
          </Grid>
        </Grid>
      </Box>
      <Grid item xl={12}>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            padding: "0.3rem 0px",
            marginTop: "2rem",
          }}
        >
          <TouchButton
            text={"Cancel"}
            error
            onClick={onCancel}
            size="small"
            touchStyle={{ padding: "6px 16px" }}
          />
          <TouchButton
            success
            variant="contained"
            text={"Save"}
            onClick={onSubmit}
            size="small"
            touchStyle={{ padding: "6px 16px" }}
          />
        </Box>
      </Grid>
    </>
  );
}

export default AccountTransactionForm;
