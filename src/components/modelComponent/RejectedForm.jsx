import { Box, Grid } from "@mui/material";
import InputComponent from "../InputComponent";
import TouchButton from "../Buttons/TouchButton";
import TextAreaComponent from "../TextAreaComponent";

export default function RejectedForm({
  customHeight,
  values,
  onCancel,
  onSubmit,
  errors,
  onChange,
  selectedData,
}) {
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
        {values.map((item, index) => (
          <Grid
            container
            spacing={2}
            key={index}
            sx={{ mb: 2, borderBottom: "1px solid #b1d0e0", padding: 1 }}
          >
            <Box
              sx={{
                padding: 2,
                fontSize: "14px",
                fontWeight: 600,
                fontFamily: "garet",
                color: "#b1d0e0",
                marginTop: 1,
              }}
            >
              {selectedData?.[index] && (
                <>
                  {index + 1}. {selectedData[index].full_name} (
                  {selectedData[index].lot_no})
                </>
              )}
            </Box>
            <Grid item xs={12}>
              <InputComponent
                isLabel
                label="Bid Amount"
                name="bid_amount"
                value={item.bid_amount}
                size="small"
                onChange={(e) => onChange(index, e)}
                errorMessage={errors?.[`${index}.bid_amount`] || ""}
                number
              />
            </Grid>
            <Grid item xs={12}>
              <TextAreaComponent
                textAreaLabel="Rejected Reason"
                name="reject_reason"
                value={item.reject_reason}
                style={{
                  minHeight: "100px",
                }}
                size="small"
                onChange={(e) => onChange(index, e)}
                error={errors?.[`${index}.reject_reason`] || ""}
              />
            </Grid>
          </Grid>
        ))}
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
            text={"Reject"}
            onClick={onSubmit}
            size="small"
            touchStyle={{ padding: "6px 16px" }}
          />
        </Box>
      </Grid>
    </>
  );
}
