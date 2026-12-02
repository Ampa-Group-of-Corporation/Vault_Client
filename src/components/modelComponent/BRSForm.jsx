import { Box, Grid } from "@mui/material";
import React, { useEffect, useState } from "react";
import DropDown from "../DropDown";
import InputComponent from "../InputComponent";
import DateComponent from "../DateComponent";
import TouchButton from "../Buttons/TouchButton";
import LocalDatabase from "../../utills/LocalDatabase";
import ModalComponent from "../ModalComponent";

const bouncedReasonList = [
  { id: 1, name: "Signature Different" },
  { id: 2, name: "Fund Insufficient" },
  { id: 3, name: "Kindly Contact Drawer/Bank" },
  { id: 4, name: "Others" },
];

function BRSForm({
  values,
  onChange,
  onSubmit,
  onCancel,
  customHeight,
  selectedData,
  dropDownData,
  label,
  selectedBranch,
  errors,
  print,
  preview,
  sms,
  bankDetails,
  rocNum,
  onEdit,
  isDues,
}) {
  const branchName = selectedBranch?.find(
    (item) =>
      item.chit_id === selectedData?.chit_id &&
      item.lot_no === selectedData?.lot_no,
  )?.branch;
  const [cancelReceipt, setCancelReceipt] = useState(false);
  const receipts = selectedData?.receipt_no;
  const getLastReceipt = receipts?.at(-1);

  const isPaymentRecipt =
    ["Incidental Charges", "Property Advocate Charges"].includes(
      selectedData?.charge_type,
    ) || selectedData?.brs_id
      ? receipts
      : getLastReceipt;

  const chequeStatus = (
    selectedData?.cheque_status ||
    selectedData?.payment_type?.cheque_status ||
    ""
  ).toLowerCase();

  const handlePrizeModalOpen = (e) => {
    setCancelReceipt(true);
  };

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
        <Grid container spacing={2} padding={3}>
          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
            <InputComponent
              isLabel
              label={"Receipt No"}
              size={"small"}
              value={isPaymentRecipt}
              disabled
            />
          </Grid>
          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
            <InputComponent
              isLabel
              label={"Branch"}
              size={"small"}
              value={branchName}
              disabled
            />
          </Grid>
          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
            <InputComponent
              isLabel
              label={"Chit ID"}
              size={"small"}
              value={selectedData?.chit_id}
              disabled
            />
          </Grid>
          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
            <InputComponent
              isLabel
              label={"Lot No"}
              size={"small"}
              value={selectedData?.lot_no}
              disabled
            />
          </Grid>
          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
            <InputComponent
              isLabel
              label={"Member Name"}
              size={"small"}
              value={selectedData?.full_name}
              disabled
            />
          </Grid>
          {!selectedData?.charge_type && (
            <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
              <InputComponent
                isLabel
                label={"Ins No"}
                size={"small"}
                value={String(selectedData?.ins_no) || "-"}
                disabled
              />
            </Grid>
          )}
          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
            <InputComponent
              isLabel
              label={"Amount"}
              size={"small"}
              // value={
              //   selectedData?.ins_due ||
              //   selectedData?.amount_paid ||
              //   selectedData?.total_amt ||
              //   selectedData?.charge_amount
              // }
              value={
                selectedData?.ins_due != null
                  ? Number(selectedData.ins_due) +
                    Number(selectedData.excess_amount ?? 0)
                  : selectedData?.amount_paid ||
                    selectedData?.total_amt ||
                    selectedData?.charge_amount ||
                    ""
              }
              disabled
            />
          </Grid>
          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
            <InputComponent
              isLabel
              label={"Cheque Number"}
              size={"small"}
              value={
                selectedData?.["cheque-trans_no"] ||
                selectedData?.payment_type?.["cheque-trans_no"]
              }
              disabled
            />
          </Grid>
          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
            <InputComponent
              isLabel
              label={"Deposit Bank"}
              size={"small"}
              value={
                selectedData?.deposit_bank ||
                selectedData?.payment_type?.deposit_bank
              }
              disabled
            />
          </Grid>
          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
            <DropDown
              isLabel
              label={"Cheque Status"}
              size={"small"}
              data={dropDownData[0]}
              name={"chequeStatus"}
              value={
                values?.chequeStatus ||
                selectedData?.payment_type?.cheque_status
              }
              onChange={onChange}
              disabled={["Bounced", "Cleared"].includes(
                values?.chequeStatus ||
                  selectedData?.payment_type?.cheque_status,
              )}
            />
          </Grid>
          {["Bounced", "Cleared"].includes(
            values?.chequeStatus ||
              selectedData?.payment_type?.cheque_status ||
              selectedData?.cheque_status,
          ) && (
            <>
              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                <InputComponent
                  isLabel
                  label={"BRS Charge"}
                  size={"small"}
                  name={"brsCharge"}
                  value={
                    values?.brsCharge ||
                    selectedData?.payment_type?.brs_charge ||
                    selectedData?.brs_charge
                  }
                  onChange={onChange}
                  number
                  errorMessage={errors.brsCharge && "BRS Charge is Required *"}
                  disabled={
                    selectedData?.payment_type?.brs_charge ||
                    selectedData?.brs_charge
                  }
                />
              </Grid>
              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                <DropDown
                  isLabel
                  label={"BRS Reason"}
                  size={"small"}
                  name={"bouncedReason"}
                  data={bouncedReasonList}
                  value={
                    values?.bouncedReason ||
                    selectedData?.payment_type?.bounced_reason ||
                    selectedData?.bounced_reason
                  }
                  onChange={onChange}
                  error={errors.bouncedReason}
                  validationMessage={
                    errors.bouncedReason ? "BRS Reason is Required *" : ""
                  }
                  disabled={
                    selectedData?.payment_type?.bounced_reason ||
                    selectedData?.bounced_reason
                  }
                />
              </Grid>
              {values?.bouncedReason === "Others" && (
                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                  <InputComponent
                    isLabel
                    label={"Other Reason"}
                    size={"small"}
                    name={"otherReason"}
                    value={
                      values?.otherReason ||
                      selectedData?.payment_type?.other_reason ||
                      selectedData?.other_reason
                    }
                    onChange={onChange}
                    letter
                    errorMessage={
                      errors.otherReason && "Other Reason is Required *"
                    }
                    disabled={
                      selectedData?.payment_type?.other_reason ||
                      selectedData?.other_reason
                    }
                  />
                </Grid>
              )}
              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                <DateComponent
                  isLabel
                  label={"Cheque Return Date"}
                  name={"chequeReturnDate"}
                  value={
                    values?.chequeReturnDate ||
                    selectedData?.payment_type?.cheque_return_date ||
                    selectedData?.cheque_return_date
                  }
                  onChange={onChange}
                  disabled={
                    selectedData?.payment_type?.cheque_return_date ||
                    selectedData?.cheque_return_date
                  }
                />
                {errors.chequeReturnDate && (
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
                    Cheque Return Date is Required *
                  </span>
                )}
              </Grid>
            </>
          )}
          {["Cleared"].includes(
            selectedData?.payment_type?.cheque_status ||
              selectedData?.cheque_status,
          ) && (
            <>
              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                <InputComponent
                  isLabel
                  label={"Linked Receipt Number"}
                  size={"small"}
                  name={"linked_receipt_no"}
                  value={
                    selectedData?.payment_type?.linked_receipt_no ||
                    selectedData?.linked_receipt_no
                  }
                  disabled
                />
              </Grid>
            </>
          )}
          {["Bounced", "Cleared"].includes(
            selectedData?.payment_type?.cheque_status ||
              selectedData?.cheque_status,
          ) && (
            <>
              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                <DropDown
                  label="Mode Of Type"
                  isLabel
                  data={LocalDatabase.modeOfPayment.slice(0, -1)}
                  name="mode_of_payment"
                  value={
                    values.mode_of_payment ||
                    selectedData?.payment_type?.payment_mode ||
                    selectedData?.payment_mode
                  }
                  onChange={onChange}
                  validationMessage={
                    errors.mode_of_payment && "Mode Of Payment is Required *"
                  }
                  error={errors.mode_of_payment}
                />
              </Grid>
              {["Cheque", "NEFT", "Client Transfer"].includes(
                values.mode_of_payment ||
                  selectedData?.payment_type?.payment_mode ||
                  selectedData?.payment_mode,
              ) && (
                <>
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <DropDown
                      label="Deposit Bank"
                      isLabel
                      isSearch
                      data={bankDetails}
                      name={"deposit_bank"}
                      value={
                        values.deposit_bank ||
                        selectedData?.payment_type?.payment_details
                          ?.deposit_bank ||
                        selectedData?.payment_details?.deposit_bank
                      }
                      onChange={onChange}
                      error={errors.deposit_bank}
                      validationMessage={
                        errors.deposit_bank && "Deposit Bank is Required *"
                      }
                    />
                  </Grid>
                  {["Cheque"].includes(
                    values.mode_of_payment ||
                      selectedData?.payment_type?.payment_mode ||
                      selectedData?.payment_mode,
                  ) && (
                    <>
                      <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                        <InputComponent
                          isLabel
                          label="Source Bank"
                          name="source_bank"
                          value={
                            values.source_bank ||
                            selectedData?.payment_type?.payment_details
                              ?.source_bank ||
                            selectedData?.payment_details?.source_bank
                          }
                          size="small"
                          onChange={onChange}
                          errorMessage={
                            errors.source_bank && "Source Bank is Required *"
                          }
                        />
                      </Grid>
                    </>
                  )}
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <InputComponent
                      isLabel
                      label="Cheque/Trans No"
                      name="cheque-trans_no"
                      value={
                        values["cheque-trans_no"] ||
                        selectedData?.payment_type?.payment_details?.[
                          "cheque_trans_no"
                        ] ||
                        selectedData?.payment_details?.["cheque-trans_no"]
                      }
                      size="small"
                      onChange={onChange}
                      errorMessage={
                        errors["cheque-trans_no"] &&
                        "Cheque/Trans No is Required *"
                      }
                    />
                  </Grid>
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <DateComponent
                      label="Cheque/Trans Date"
                      name="cheque-trans_date"
                      value={
                        values["cheque-trans_date"] ||
                        selectedData?.payment_type?.payment_details?.[
                          "cheque_trans_date"
                        ] ||
                        selectedData?.payment_details?.["cheque-trans_date"]
                      }
                      onChange={onChange}
                    />{" "}
                    {errors["cheque-trans_date"] && (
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
                        Cheque transaction Date is Required *
                      </span>
                    )}
                  </Grid>
                </>
              )}
              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                <DateComponent
                  isLabel
                  label={"Collected Date"}
                  name={"collected_date"}
                  value={
                    values?.collected_date ||
                    selectedData?.payment_type?.collected_date ||
                    selectedData?.collected_date
                  }
                  onChange={onChange}
                />
                {errors.collected_date && (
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
                    Collected Date is Required *
                  </span>
                )}
              </Grid>
            </>
          )}
        </Grid>
        <Box>
          {cancelReceipt && (
            <ModalComponent
              selectedProp="cancelReceiptFrom"
              title={"Cancel Receipt Form"}
              open={cancelReceipt}
              onClose={() => setCancelReceipt(false)}
              width={"650px"}
              height={"280px"}
              selectedData={selectedData}
            />
          )}
        </Box>
      </Box>
      {Boolean(label) && (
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
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.5rem",
              }}
            >
              {/* {chequeStatus === "cleared" && (
                <TouchButton
                  text={"Cancel Receipt"}
                  fullWidth
                  onClick={handlePrizeModalOpen}
                />
              )} */}
              {!isDues && (
                <TouchButton text={"Edit"} fullWidth onClick={onEdit} />
              )}
              {print && label === "Approve" && (
                <TouchButton
                  success
                  variant="contained"
                  text="Print"
                  onClick={() =>
                    print(selectedData, {
                      type: "brs charge",
                      roc_no: rocNum.roc_no,
                      branch: rocNum.branch,
                    })
                  }
                  size="small"
                  touchStyle={{ padding: "6px 16px" }}
                />
              )}
              <TouchButton
                success
                variant="contained"
                text={`${label}`}
                onClick={onSubmit}
                size="small"
                touchStyle={{ padding: "6px 16px" }}
              />
              {selectedData?.is_brs_collected && (
                <>
                  <TouchButton
                    success
                    variant="contained"
                    text="preview"
                    onClick={() =>
                      preview?.(selectedData, {
                        type: "brs charge",
                        roc_no: rocNum.roc_no,
                        branch: rocNum.branch,
                      })
                    }
                    size="small"
                    touchStyle={{ padding: "6px 16px" }}
                  />
                  <TouchButton
                    variant="contained"
                    text="SMS"
                    onClick={() => sms()}
                    size="small"
                    touchStyle={{ padding: "6px 16px" }}
                  />
                </>
              )}
            </div>
          </Box>
        </Grid>
      )}
    </>
  );
}

export default BRSForm;
