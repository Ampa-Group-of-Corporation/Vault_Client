import { Box, Grid, Typography } from "@mui/material";
import DropDown from "../DropDown";
import InputComponent from "../InputComponent";
import TouchButton from "../Buttons/TouchButton";
import { useRef } from "react";
import DateComponent from "../DateComponent";

const PrizeMoneyForm = ({
  selectedData,
  customHeight,
  role,
  onChange,
  onSubmit,
  onCancel,
  onUpdate,
  noOfPrizeMoney,
  handleNoOfPrizeMoneyChange,
  prizeMoneyEntries,
  prizeMoneyLotLists,
  handlePrizeMoneyEntryChange,
  sortedChit = [],
  handleScroll,
  loading = false,
  itemsToShow,
  pendingDues = {},
  onFinalApprove,
  isChitHolderApproved,
  adjustmentDate,
  onAdjustmentDateChange,
  // isChitHolder,
}) => {
  console.log("selectedData", selectedData);

  const paymentRoles = ["Assistant Manager-Payment", "Associates-Payment"];
  const containerRef = useRef();
  const isAllEdit = paymentRoles.includes(role);

  const canShowing = selectedData?.settlement_status === "Settlement Completed";

  const isChitHolder = selectedData?.is_chit_holder_approved === true;

  return (
    <>
      <Box
        ref={containerRef}
        sx={{
          height: customHeight,
          overflow: "hidden",
          overflowY: "auto",
          scrollbarWidth: "none",
          msOverflowStyle: "none",

          "&::-webkit-scrollbar": {
            width: "0",
          },
        }}
      >
        <Grid container spacing={2}>
          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
            <DateComponent
              isLabel
              label="Date"
              name="adjustment_date"
              value={adjustmentDate || ""}
              onChange={onAdjustmentDateChange}
              disabled={isChitHolder}
            />
          </Grid>
          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
            <InputComponent
              isLabel
              label="Subscriber Paid Amount"
              size="small"
              name="paying_amount"
              value={selectedData?.final_amount_to_pay}
              onChange={onChange}
              disabled
            />
          </Grid>
          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
            <InputComponent
              isLabel
              label="No. of Prize Money Adjustment"
              size="small"
              name="no_of_prize_money"
              value={noOfPrizeMoney ?? 1}
              onChange={handleNoOfPrizeMoneyChange}
              number
              disabled={isChitHolder}
            />
          </Grid>
          {prizeMoneyEntries?.map((entry, adjustmentIndex) => {
            const pendingDuesList = Array.isArray(
              pendingDues?.[adjustmentIndex],
            )
              ? pendingDues[adjustmentIndex]
              : [];
            return (
              <Grid
                item
                xl={12}
                lg={12}
                md={12}
                sm={12}
                xs={12}
                key={adjustmentIndex}
              >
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
                    Prize Money Adjustment {adjustmentIndex + 1}
                  </Typography>

                  <Grid container spacing={2}>
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                      <DropDown
                        isLabel
                        label="Chit Id"
                        data={sortedChit || []}
                        name="chit_id"
                        value={entry?.chit_id || ""}
                        onChange={(e) =>
                          handlePrizeMoneyEntryChange(
                            adjustmentIndex,
                            "chit_id",
                            e.target.value,
                          )
                        }
                        isSearch
                        onScroll={handleScroll}
                        loading={loading}
                        itemsToShow={itemsToShow}
                        disabled={isChitHolder}
                      />
                    </Grid>
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                      <DropDown
                        isLabel
                        label="Lot No"
                        data={prizeMoneyLotLists?.[adjustmentIndex] || []}
                        name="lot_no"
                        value={entry?.lot_no || ""}
                        onChange={(e) =>
                          handlePrizeMoneyEntryChange(
                            adjustmentIndex,
                            "lot_no",
                            e.target.value,
                          )
                        }
                        isSearch
                        disabled={isChitHolder}
                      />
                    </Grid>
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                      <DropDown
                        isLabel
                        label="Installments"
                        data={pendingDuesList}
                        name="installments"
                        value={entry?.installments || []}
                        onChange={(e) =>
                          handlePrizeMoneyEntryChange(
                            adjustmentIndex,
                            "installments",
                            e.target.value,
                          )
                        }
                        multiple
                        showCheckbox
                        disabled={isChitHolder}
                      />
                    </Grid>
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                      <InputComponent
                        isLabel
                        label="Settlement Amount"
                        size="small"
                        name="settlement_amt"
                        value={entry?.settlement_amt || ""}
                        number
                        disabled
                      />
                    </Grid>
                  </Grid>
                </Box>
              </Grid>
            );
          })}
        </Grid>
      </Box>
      <Grid item xl={12}>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            width: "100%",
            mt: 2,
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

          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1.5,
            }}
          >
            {selectedData?.chit_holder_status === "Chit Holder Initiated" ? (
              <TouchButton
                success
                variant="contained"
                text="Update"
                onClick={onUpdate}
                size="small"
                touchStyle={{
                  padding: "6px 16px",
                }}
              />
            ) : !selectedData?.chit_holder_status ? (
              <TouchButton
                success
                variant="contained"
                text="Submit"
                onClick={onSubmit}
                size="small"
                touchStyle={{
                  padding: "6px 16px",
                }}
              />
            ) : null}

            {selectedData?.chit_holder_status &&
              selectedData?.chit_holder_status === "Chit Holder Initiated" &&
              (isChitHolderApproved ? (
                <TouchButton
                  success
                  variant="contained"
                  text="Final Approved"
                  size="small"
                  disabled
                  touchStyle={{
                    padding: "6px 16px",
                  }}
                />
              ) : (
                <TouchButton
                  success
                  variant="contained"
                  text="Final Approve"
                  onClick={onFinalApprove}
                  size="small"
                  touchStyle={{
                    padding: "6px 16px",
                  }}
                />
              ))}
          </Box>
        </Box>
      </Grid>
    </>
  );
};

export default PrizeMoneyForm;
