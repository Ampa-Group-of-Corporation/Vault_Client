import { Box, Grid } from "@mui/material";
import DropDown from "../DropDown";
import InputComponent from "../InputComponent";
import local from "../../utills/LocalDatabase";
import TouchButton from "../Buttons/TouchButton";
import DateComponent from "../DateComponent";
import { useRef } from "react";

const CollectionEditForm = ({
  values,
  selectedData,
  customHeight,
  role,
  onChange,
  onSubmit,
  onCancel,
  errors,
  dropDownData,
  bankingList = [],
  sortedChit = [],
  getLotList = [],
  handleScroll,
  loading = false,
  itemsToShow,
}) => {
  const containerRef = useRef();
  const selectedMode = values?.mode_of_payment || "";
  const chargeType = selectedData?.charge_type || "";

  const bouncedReasonList = [
    { id: 1, name: "Signature Different" },
    { id: 2, name: "Fund Insufficient" },
    { id: 3, name: "Kindly Contact Drawer/Bank" },
    { id: 4, name: "Others" },
  ];

  const handleSubmit = () => {
    onSubmit();
    if (containerRef.current) {
      containerRef.current.scrollTo({
        top: containerRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
  };

  return (
    <>
      <Box
        ref={containerRef}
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
          {![
            "Incidental Charges",
            "Property Advocate Charges",
            "Notice Charge",
            "Suit Charge",
          ].includes(selectedData?.charge_type) && (
            <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
              <InputComponent
                isLabel
                label="Installment No"
                name="ins_no"
                value={selectedData?.ins_no || "0"}
                onChange={onChange}
                size="small"
                disabled
                error={errors?.ins_no}
              />
            </Grid>
          )}
          <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
            <InputComponent
              isLabel
              label="Receipt No"
              name="receipt_no"
              value={selectedData?.receipt_no}
              onChange={onChange}
              size="small"
              disabled
              error={errors?.receipt_no}
            />
          </Grid>

          <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
            <DateComponent
              label="Collection / Paid Date"
              name="ins_paid_date"
              value={values?.ins_paid_date || ""}
              onChange={onChange}
              error={errors?.ins_paid_date}
            />
          </Grid>
          <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
            <DropDown
              label="Mode Of Type"
              isLabel
              data={local.modeOfPayment}
              name="mode_of_payment"
              value={selectedMode}
              onChange={onChange}
              error={errors?.mode_of_payment}
            />
          </Grid>
          {["Cheque", "NEFT", "Client Transfer"].includes(selectedMode) && (
            <>
              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                <DropDown
                  label="Deposit Bank"
                  isLabel
                  data={bankingList}
                  name="payment_type.deposit_bank"
                  value={values?.payment_type?.deposit_bank || ""}
                  onChange={onChange}
                  error={errors?.["payment_type.deposit_bank"]}
                />
              </Grid>
              {selectedMode === "Cheque" && (
                <>
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <InputComponent
                      isLabel
                      label="Source Bank"
                      name="payment_type.source_bank"
                      value={values?.payment_type?.source_bank || ""}
                      size="small"
                      onChange={onChange}
                    />
                  </Grid>

                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <DropDown
                      isLabel
                      label={"Cheque Status"}
                      size={"small"}
                      data={dropDownData?.[0] || []}
                      name={"payment_type.cheque_status"}
                      value={values?.payment_type?.cheque_status || ""}
                      onChange={onChange}
                      //   disabled={["Bounced", "Cleared"].includes(
                      //     values?.chequeStatus ||
                      //       selectedData?.payment_type?.cheque_status,
                      //   )}
                    />
                  </Grid>
                  {["Bounced", "Cleared"].includes(
                    values?.payment_type?.cheque_status ||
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
                          errorMessage={
                            errors.brsCharge && "BRS Charge is Required *"
                          }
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
                            errors.bouncedReason
                              ? "BRS Reason is Required *"
                              : ""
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
                </>
              )}
              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                <InputComponent
                  isLabel
                  label="Cheque/Trans No"
                  name="payment_type.cheque-trans_no"
                  value={values?.payment_type?.["cheque-trans_no"] || ""}
                  size="small"
                  onChange={onChange}
                  error={errors?.["payment_type.cheque-trans_no"]}
                />
              </Grid>
              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                <DateComponent
                  label="Cheque/Trans Date"
                  name="payment_type.cheque-trans_date"
                  value={values?.payment_type?.["cheque-trans_date"] || ""}
                  onChange={onChange}
                  error={errors?.["payment_type.cheque-trans_date"]}
                />
              </Grid>
            </>
          )}
          {selectedMode === "Prize Money Adjustment" && (
            <>
              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                <DropDown
                  isLabel
                  label="Chit ID"
                  name="chit_id"
                  value={values?.chit_id || ""}
                  data={sortedChit}
                  onChange={onChange}
                  isSearch
                  onScroll={handleScroll}
                  loading={loading}
                  itemsToShow={itemsToShow}
                  error={errors?.chit_id}
                />
              </Grid>
              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                <DropDown
                  isLabel
                  label="Lot No"
                  name="lot_no"
                  data={getLotList}
                  value={values?.lot_no || ""}
                  onChange={onChange}
                  error={errors?.lot_no}
                />
              </Grid>
            </>
          )}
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
            text="Submit"
            onClick={handleSubmit}
            size="small"
            touchStyle={{
              padding: "6px 16px",
            }}
          />
        </Box>
      </Grid>
    </>
  );
};

export default CollectionEditForm;
