import { Box, Grid, Typography } from "@mui/material";
import DateComponent from "../DateComponent";
import DropDown from "../DropDown";
import InputComponent from "../InputComponent";
import TouchButton from "../Buttons/TouchButton";

import local from "../../utills/LocalDatabase";
import Helpers from "../../utills/Helpers";
import ModalComponent from "../ModalComponent";
import { useEffect, useState } from "react";

const modeOfPaymented = [
  { id: 2, name: "Cheque" },
  { id: 3, name: "NEFT" },
  // { id: 5, name: "Prize Money Adjustment" },
];

const paymentStatus = [
  { id: 3, name: "Settlement Approved" },
  { id: 4, name: "Settlement Completed" },
];

const errorStyle = {
  color: "#f3de05",
  margin: 0,
  letterSpacing: 1.5,
  fontSize: 10,
  fontWeight: 600,
  fontFamily: "Garet",
  lineHeight: 1,
};

const PaymentForm = ({
  customHeight,
  values,
  onChange,
  onSubmit,
  onCancel,
  Label,
  selectedData,
  errors,
  role,
  dropDownData,

  // Cheque related props
  chequeEntries,
  noOfCheques,
  handleNoOfChequesChange,
  handleChequeEntryChange,
}) => {
  const paymentRoles = ["Assistant Manager-Payment", "Associates-Payment"];
  const collectionRoles = ["Cashier-Collection", "Branch Manager-Collection"];
  const isAllEdit = paymentRoles.includes(role);
  const isChequeEdit = [...paymentRoles, ...collectionRoles].includes(role);
  const [openPrizeModal, setOpenPrizeModal] = useState(false);
  const selectedMode = values?.mode_of_pay ?? selectedData?.mode_of_pay ?? "";

  const isChequeMode =
    String(selectedMode) === "2" ||
    String(selectedMode) === "3" ||
    ["Cheque", "NEFT"].includes(selectedMode);

  const isPrizeMoneyAdjustment =
    String(selectedMode) === "5" || selectedMode === "Prize Money Adjustment";

  const defaultBankName = [
    {
      id: "1",
      name: "CUBLB-5109000047818",
    },
  ];

  useEffect(() => {
    if (isPrizeMoneyAdjustment) {
      setOpenPrizeModal(true);
    } else {
      setOpenPrizeModal(false);
    }
  }, [isPrizeMoneyAdjustment]);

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
          {selectedData?.trans_id && (
            <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
              <InputComponent
                isLabel
                label="Transaction ID"
                size="small"
                name="trans_id"
                value={selectedData?.trans_id}
                disabled
              />
            </Grid>
          )}
          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
            <DateComponent
              isLabel
              label="Transaction Date"
              name="trans_date"
              value={values?.trans_date || selectedData?.trans_date}
              onChange={onChange}
              disabled={!isAllEdit}
            />
            {errors?.trans_date && (
              <span style={errorStyle}>Transaction Date is Required *</span>
            )}
          </Grid>
          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
            <InputComponent
              isLabel
              label="Amount Paid"
              size="small"
              name="paying_amount"
              value={Helpers.priceFormate(
                selectedData?.prize_money_adjustment
                  ? (selectedData?.prize_amount ?? 0) -
                      (selectedData?.company_commission * 18) / 100 -
                      selectedData?.prize_money_adjustment
                  : (selectedData?.prize_amount ?? 0) -
                      (selectedData?.company_commission * 18) / 100 ||
                      selectedData?.paying_amount ||
                      selectedData?.final_amount_to_pay,
              )}
              onChange={onChange}
              disabled
            />
          </Grid>
          {selectedData?.payment_details && (
            <>
              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                <InputComponent
                  isLabel
                  label="Total Distributed"
                  size="small"
                  value={Helpers.priceFormate(
                    selectedData?.payment_details?.total_distributed,
                  )}
                  disabled
                />
              </Grid>
              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                <InputComponent
                  isLabel
                  label="Balance Amount"
                  size="small"
                  name="balance_amount"
                  value={Helpers.priceFormate(selectedData?.balance_amount)}
                  disabled
                />
              </Grid>
            </>
          )}
          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
            <DropDown
              isLabel
              label="Mode Of Payment"
              data={modeOfPaymented}
              name="mode_of_pay"
              value={values?.mode_of_pay ?? selectedData?.mode_of_pay ?? ""}
              onChange={onChange}
              error={errors?.mode_of_pay}
              validationMessage="Mode Of Pay is Required *"
              disabled={!isAllEdit}
            />
          </Grid>
          {isChequeMode && (
            <>
              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                <InputComponent
                  isLabel
                  label="No. of Cheques / Transactions"
                  size="small"
                  name="no_of_cheques"
                  value={noOfCheques}
                  onChange={handleNoOfChequesChange}
                  number
                  disabled={!isAllEdit}
                />
              </Grid>

              <Grid item xl={6} lg={6} md={6} sm={12} xs={12} />
              {chequeEntries?.map((entry, index) => (
                <Grid item xl={12} lg={12} md={12} sm={12} xs={12} key={index}>
                  <Box
                    sx={{
                      border: "1px solid #e0e0e030",
                      borderRadius: 2,
                      p: 2,
                      mb: 1,
                    }}
                  >
                    <Typography
                      variant="caption"
                      sx={{
                        color: "#ffffff80",
                        mb: 1,
                        display: "block",
                        fontFamily: "Garet",
                        letterSpacing: 1.2,
                        fontWeight: 600,
                        fontSize: 12,
                      }}
                    >
                      Cheque Entry: {index + 1}
                    </Typography>

                    <Grid container spacing={2}>
                      <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                        <DropDown
                          isLabel
                          label="Cheque/Trans Bank Name"
                          data={defaultBankName}
                          name="cheque_bank_name"
                          value={entry?.cheque_bank_name || ""}
                          onChange={(e) =>
                            handleChequeEntryChange(
                              index,
                              "cheque_bank_name",
                              e.target.value,
                            )
                          }
                          error={errors?.[`cheque_bank_name_${index}`]}
                          disabled={!isAllEdit}
                        />
                      </Grid>
                      <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                        <InputComponent
                          isLabel
                          label="Cheque/Trans No"
                          size="small"
                          name="cheque_no"
                          value={entry?.cheque_no || ""}
                          onChange={(e) =>
                            handleChequeEntryChange(
                              index,
                              "cheque_no",
                              e.target.value,
                            )
                          }
                          errorMessage={errors?.[`cheque_no_${index}`]}
                          disabled={!isAllEdit}
                        />
                      </Grid>
                      <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                        <DateComponent
                          isLabel
                          label="Cheque/Trans Date"
                          name="cheque_date"
                          value={entry?.cheque_date || ""}
                          onChange={(e) =>
                            handleChequeEntryChange(
                              index,
                              "cheque_date",
                              e.target.value,
                            )
                          }
                          disabled={!isAllEdit}
                        />
                        {errors?.[`cheque_date_${index}`] && (
                          <span style={errorStyle}>
                            {errors[`cheque_date_${index}`]}
                          </span>
                        )}
                      </Grid>
                      <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                        <InputComponent
                          isLabel
                          label="Cheque Amount"
                          size="small"
                          name="cheque_amount"
                          value={Number(entry?.cheque_amount || 0)}
                          onChange={(e) =>
                            handleChequeEntryChange(
                              index,
                              "cheque_amount",
                              e.target.value,
                            )
                          }
                          number
                          // errorMessage={errors?.[`cheque_amount_${index}`]}
                          disabled={!isAllEdit}
                        />
                      </Grid>
                    </Grid>
                  </Box>
                </Grid>
              ))}
            </>
          )}
          {selectedData?.trans_id &&
            [
              ...local.development,
              ...local.payment,
              ...local.bankings,
              ...local.collection,
            ].includes(role) && (
              <>
                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                  <DropDown
                    isLabel
                    label="Cheque Hand Over"
                    data={local.dropdown}
                    name="is_cheque_handed"
                    value={values?.is_cheque_handed || ""}
                    onChange={onChange}
                    disabled={!isChequeEdit}
                  />
                </Grid>

                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                  <DateComponent
                    isLabel
                    label="Cheque/Issue Date"
                    name="cheque_issued_date"
                    value={
                      values?.cheque_issued_date ||
                      selectedData?.cheque_issued_date ||
                      ""
                    }
                    onChange={onChange}
                    disabled={!isChequeEdit}
                  />

                  {errors?.cheque_issued_date && (
                    <span style={errorStyle}>
                      Cheque Issue Date is Required *
                    </span>
                  )}
                </Grid>
              </>
            )}
          {["Settlement Approved", "Settlement Completed"].includes(
            selectedData?.settlement_status,
          ) &&
            [
              ...local.development,
              ...local.payment,
              ...local.bankings,
              ...local.collection,
            ].includes(role) && (
              <>
                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                  <DropDown
                    isLabel
                    label="Settlement Status"
                    data={paymentStatus}
                    name="settlement_status"
                    value={
                      values?.settlement_status ||
                      selectedData?.settlement_status ||
                      ""
                    }
                    onChange={onChange}
                  />
                </Grid>

                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                  <DateComponent
                    isLabel
                    label="Withdrawan Date"
                    name="withdrawan_date"
                    value={
                      values?.withdrawan_date ||
                      selectedData?.trans_details?.[0]?.withdrawan_date ||
                      selectedData?.withdrawan_date ||
                      ""
                    }
                    onChange={onChange}
                  />

                  {errors?.withdrawan_date && (
                    <span
                      style={{
                        ...errorStyle,
                        fontSize: 12,
                      }}
                    >
                      Withdrawan Date is Required *
                    </span>
                  )}
                </Grid>
              </>
            )}
        </Grid>
      </Box>
      {Boolean(Label) ? (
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
              text="Cancel"
              error
              onClick={onCancel}
              size="small"
              touchStyle={{
                padding: "6px 16px",
              }}
            />

            <TouchButton
              success
              variant="contained"
              text={Label}
              onClick={onSubmit}
              size="small"
              touchStyle={{
                padding: "6px 16px",
              }}
            />
          </Box>
        </Grid>
      ) : (
        <Box mt={2}>
          <TouchButton
            text="Cancel"
            error
            onClick={onCancel}
            size="small"
            touchStyle={{
              padding: "6px 16px",
            }}
          />
        </Box>
      )}
    </>
  );
};

export default PaymentForm;
