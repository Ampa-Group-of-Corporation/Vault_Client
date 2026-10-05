import { Box, Grid } from "@mui/material";
import TouchButton from "../Buttons/TouchButton";
import TextAreaComponent from "../TextAreaComponent";

const CancelReceiptForm = ({
  values,
  selectedData,
  customHeight,
  role,
  onChange,
  onSubmit,
  onCancel,
  errors,
  
}) => {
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
            <TextAreaComponent
              textAreaLabel={"Receipt Reason"}
              name="cancelReason"
              value={values.cancelReason}
              onChange={onChange}
              style={{
                minHeight: "150px",
              }}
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
            onClick={onSubmit}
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

export default CancelReceiptForm;
