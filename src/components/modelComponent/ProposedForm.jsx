import { Box, Grid } from "@mui/material";
import DateComponent from "../DateComponent";
import InputComponent from "../InputComponent";
import TouchButton from "../Buttons/TouchButton";
import dayjs from "dayjs";
import TextAreaComponent from "../TextAreaComponent";

const ProposedForm = ({
  values,
  onChange,
  onSubmit,
  onCancel,
  customHeight,
  selectedData,
  errors,
}) => {
  let subscribtion;
  if (values?.amount && values?.members) {
    subscribtion = Number(values?.amount) / Number(values?.members);
  }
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
          <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
            <DateComponent
              label="Target Date"
              name={"proposed_date"}
              value={values.proposed_date || selectedData?.proposed_date}
              onChange={onChange}
            />
            {errors?.proposed_date && (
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
                Proposed Date is Required *
              </span>
            )}
          </Grid>
          <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
            <InputComponent
              isLabel
              label={"Chit Amount"}
              name={"amount"}
              value={values?.amount || selectedData?.amount}
              onChange={onChange}
              size={"small"}
              sx={{ colors: "white" }}
              number
              errorMessage={errors?.amount ? "Chit Amount is Required *" : ""}
            />
          </Grid>
          <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
            <InputComponent
              isLabel
              label={"No of Members"}
              name={"members"}
              value={values?.members || selectedData?.members}
              onChange={onChange}
              size={"small"}
              number
              errorMessage={
                errors?.members ? "No of Members is Required *" : ""
              }
            />
          </Grid>
          <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
            <InputComponent
              isLabel
              label={"Monthly Subscibtion"}
              name={"duration"}
              value={subscribtion || selectedData?.subscribtion}
              onChange={onChange}
              size={"small"}
              number
              disabled
            />
          </Grid>
          <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
            <TextAreaComponent
              textAreaLabel={"Comments"}
              label={"Comments"}
              name={"comments"}
              value={values?.comments || selectedData?.comments}
              onChange={onChange}
              error={errors?.comments && "Comments is Required *"}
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
};

export default ProposedForm;
