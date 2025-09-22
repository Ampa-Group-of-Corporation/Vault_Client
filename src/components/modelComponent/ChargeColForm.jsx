import { Box, Grid } from "@mui/material";
import InputComponent from "../InputComponent";
import DateComponent from "../DateComponent";
import DropDown from "../DropDown";
import TouchButton from "../Buttons/TouchButton";
import local from "../../utills/LocalDatabase";

const ChargeColForm = ({
  values,
  onChange,
  onSubmit,
  onCancel,
  label,
  selectedData,
  customHeight,
}) => {
  return (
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
      {" "}
      <Grid container spacing={2} padding={3}>
        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
          <InputComponent
            isLabel
            label={"Chit ID"}
            size={"small"}
            name={"chit_id"}
            value={values?.chit_id}
            disabled
          />
        </Grid>
        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
          <InputComponent
            isLabel
            label={"Lot No"}
            size={"small"}
            name={"lot_no"}
            value={values?.lot_no}
            disabled
          />
        </Grid>
        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
          <InputComponent
            isLabel
            label={"Full Name"}
            size={"small"}
            name={"full_name"}
            value={values?.full_name}
            onChange={onChange}
            disabled
          />
        </Grid>
        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
          <DateComponent
            isLabel
            label={"Charge Paid Date"}
            name={"charge_paid_date"}
            value={values?.charge_paid_date}
            onChange={onChange}
          />
        </Grid>
        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
          <InputComponent
            isLabel
            label={"Amount Type"}
            size={"small"}
            name={"amount_type"}
            value={values?.amount_type}
            disabled
          />
        </Grid>
        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
          <InputComponent
            isLabel
            label={"Charge Type"}
            size={"small"}
            name={"charge_type"}
            value={values?.charge_type}
            disabled
          />
        </Grid>
        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
          <DropDown
            label="Mode Of Type"
            isLabel
            data={local.modeOfPayment.slice(0, -1)}
            name="mode_of_payment"
            value={values?.mode_of_payment}
            onChange={onChange}
          />
        </Grid>
        {["Cheque", "NEFT", "IMPS"].includes(
          values?.mode_of_payment
        ) && (
          <>
            <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
              <DropDown
                label="Deposit Bank"
                isLabel
                data={local.depositBank}
                name={"payment_type.deposit_bank"}
                onChange={onChange}
                value={
                  values.payment_type.deposit_bank 
                }
              />
            </Grid>
            {values?.mode_of_payment === "Cheque" && (
              <>
                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                  <InputComponent
                    isLabel
                    label="Source Bank"
                    name="payment_type.source_bank"
                    value={
                      values.payment_type.source_bank
                    }
                    size="small"
                    onChange={onChange}
                  />
                </Grid>
              </>
            )}
            <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
              <InputComponent
                isLabel
                label="Cheque/Trans No"
                name="payment_type.cheque-trans_no"
                value={
                  values?.payment_type?.["cheque-trans_no"] ||
                  ""
                }
                size="small"
                onChange={onChange}
              />
            </Grid>
            <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
              <DateComponent
                label="Cheque/Trans Date"
                name="payment_type.cheque-trans_date"
                value={
                  values?.payment_type?.["cheque-trans_date"] ||
                  ""
                }
                onChange={onChange}
              />
            </Grid>
          </>
        )}
        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
          <InputComponent
            isLabel
            label={"Charge Amount"}
            size={"small"}
            name={"charge_amount"}
            value={values?.charge_amount}
            disabled
          />
        </Grid>
        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
          <InputComponent
            isLabel
            label={"Cashier Comment"}
            size={"small"}
            name={"cashier_comment"}
            value={values?.cashier_comment}
            onChange={onChange}
          />
        </Grid>
        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
          <InputComponent
            isLabel
            label={"Cashier Executive"}
            size={"small"}
            name={"cashier_executive"}
            value={values?.cashier_executive}
            disabled
          />
        </Grid>
      </Grid>
      {/* {Boolean(label) && ( */}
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
              text={"Collect"}
              onClick={onSubmit}
              size="small"
              touchStyle={{ padding: "6px 16px" }}
            />
          </Box>
        </Grid>
      {/* )} */}
    </Box>
  );
};

export default ChargeColForm;
