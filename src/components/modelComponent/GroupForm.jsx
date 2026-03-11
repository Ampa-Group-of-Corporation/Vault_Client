import { Box, Checkbox, Grid } from "@mui/material";
import DropDown from "../DropDown";
import InputComponent from "../InputComponent";
import local from "../../utills/LocalDatabase";
import TouchButton from "../Buttons/TouchButton";
import DateComponent from "../DateComponent";

const GroupForm = ({
  values,
  selectedData,
  customHeight,
  role,
  amount,
  onChange,
  onSubmit,
  onAdminDecision,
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
            <DropDown
              isSearch
              isLabel
              label={"Branch"}
              data={local.Branch}
              onChange={onChange}
              name={"branch"}
              value={selectedData?.branch || values?.branch || ""}
              error={errors.branch}
              validationMessage={"Branch is Required *"}
            />
          </Grid>
          <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
            <InputComponent
              isLabel
              label={"Series"}
              name={"chit_id"}
              sx={{ colors: "white" }}
              size={"small"}
              value={
                selectedData?.chit_id || values?.chit_id.toUpperCase() || ""
              }
              onChange={onChange}
              prefix={selectedData?.chit_id ? "" : "MC"}
              errorMessage={errors.chit_id ? "Chit ID is required *" : ""}
            />
          </Grid>
          <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
            <InputComponent
              isLabel
              label={"Amount"}
              value={selectedData?.amount || values?.amount || ""}
              size={"small"}
              name={"amount"}
              onChange={onChange}
              errorMessage={errors.amount ? "Amount is required *" : ""}
            />
          </Grid>
          <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
            <InputComponent
              isLabel
              label={"Monthly Due"}
              value={selectedData?.monthly_due || values?.monthly_due || ""}
              number
              size={"small"}
              onChange={onChange}
              name={"monthly_due"}
              errorMessage={
                errors.monthly_due ? "Monthly Due is required *" : ""
              }
            />
          </Grid>
          <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
            <DropDown
              isLabel
              label={"Duration Type"}
              data={local.duration}
              name={"duration_type"}
              disabled
              onChange={onChange}
              value={selectedData?.duration_type || values?.duration_type || ""}
              error={errors.duration_type}
              validationMessage={"Duration Type is Required *"}
            />
          </Grid>
          <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
            <InputComponent
              label={"Number Of Members"}
              isLabel
              size={"small"}
              onChange={onChange}
              name={"member"}
              number
              value={selectedData?.member || values?.member || ""}
              errorMessage={errors.member ? "Member is required *" : ""}
            />
          </Grid>
          {role === "Admin" && (
            <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
              <DateComponent
                label={"Admin Decision Date"}
                isLabel
                size={"small"}
                onChange={onChange}
                name={"admin_decision_date"}
                value={
                  selectedData?.admin_decision_date ||
                  values?.admin_decision_date ||
                  ""
                }
                error={Boolean(errors.admin_decision_date)}
              />
              {errors.admin_decision_date && (
                <span
                  style={{
                    color: "#f3de05",
                    fontSize: "10px",
                    lineHeight: 1,
                    letterSpacing: 1.5,
                    fontFamily: "Garet",
                    fontWeight: 600,
                  }}
                >
                  Admin Decisition Date is Required *
                </span>
              )}
            </Grid>
          )}
          <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                marginTop: -8,
              }}
            >
              <Checkbox
                name="is_employee_chit"
                sx={{ color: "white" }}
                checked={
                  selectedData?.is_employee_chit ||
                  values?.is_employee_chit ||
                  false
                }
                onChange={role !== "Admin" ? onChange : () => {}}
                size="small"
              />
              <p
                style={{
                  fontSize: "15px",
                  color: "#b1d0e0",
                  fontWeight: "600",
                  fontFamily: "garet",
                }}
              >
                Employee Chit
              </p>
            </div>
          </Grid>
          <div>
            <p
              style={{
                fontSize: "12px",
                color: "#fff",
                margin: 18,
                textAlign: "center",
              }}
            >
              {selectedData?.is_employee_chit
                ? "Note : This is an Employee chit"
                : role !== "Admin"
                  ? "Note : Click the employee chit, whether the chit is creating for employees alone."
                  : "Note : This is a Normal chit.Foreman will created cutomatically"}
            </p>
          </div>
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
            text={role !== "Admin" ? "Cancel" : "Reject"}
            error
            onClick={role !== "Admin" ? onCancel : () => onAdminDecision(false)}
            size="small"
            touchStyle={{ padding: "6px 16px" }}
          />
          <TouchButton
            success
            variant="contained"
            text={role !== "Admin" ? "Submit" : "Approve"}
            onClick={role !== "Admin" ? onSubmit : () => onAdminDecision(true)}
            size="small"
            touchStyle={{ padding: "6px 16px" }}
          />
        </Box>
      </Grid>
    </>
  );
};

export default GroupForm;
