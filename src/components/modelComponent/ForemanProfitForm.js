import { Box, Grid } from "@mui/material";
import InputComponent from "../InputComponent";
import TouchButton from "../Buttons/TouchButton";
import Helpers from "../../utills/Helpers";
import DateComponent from "../DateComponent";
import moment from "moment";

function ForemanProfitForm({
  selectedData,
  onSubmit,
  customHeight,
  role,
  onCancel,
  onChange,
  state,
  name,
}) {
  const toISODate = (date) =>
    date ? moment(date, "DD-MM-YYYY", true).toISOString() : null;

  const isoDate = toISODate(selectedData?.foreman_div_moved_date);
  const isDividend = toISODate(selectedData?.foreman_div_date);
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
            <InputComponent
              value={selectedData?.branch}
              isLabel
              label={"Branch"}
              size={"small"}
              disabled
            />
          </Grid>
          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
            <InputComponent
              value={selectedData?.full_name}
              isLabel
              label={"Member Name"}
              size={"small"}
              disabled
            />
          </Grid>
          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
            <InputComponent
              value={selectedData?.chit_id}
              isLabel
              label={"Chit ID"}
              size={"small"}
              disabled
            />
          </Grid>
          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
            <InputComponent
              value={selectedData?.auction_no}
              isLabel
              label={"Auction No"}
              size={"small"}
              disabled
            />
          </Grid>
          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
            <InputComponent
              value={Number(selectedData?.foreman_dividend)}
              isLabel
              label={"Dividend Amount"}
              size={"small"}
              disabled
            />
          </Grid>
          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
            <DateComponent
              label={"Dividend Move Date"}
              size={"small"}
              name={name}
              value={state || isoDate}
              onChange={onChange}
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
          {!isoDate || !isDividend && (
            <TouchButton
              success
              variant="contained"
              text={"Move"}
              onClick={onSubmit}
              size="small"
              touchStyle={{ padding: "6px 16px" }}
            />
          )}
        </Box>
      </Grid>
    </>
  );
}

export default ForemanProfitForm;
