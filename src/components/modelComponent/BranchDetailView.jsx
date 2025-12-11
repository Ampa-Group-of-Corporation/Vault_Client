import { Box, Grid } from "@mui/material";
import { BsFillPlusCircleFill } from "react-icons/bs";
import DropDown from "../DropDown";
import InputComponent from "../InputComponent";
import { RiDeleteBin6Line } from "react-icons/ri";
import TouchButton from "../Buttons/TouchButton";
import {
  fetchDynamicResource,
  getResourceCode,
} from "../../redux/resourceSlice";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";

const bankList = [
  { id: 1, name: "Indian Bank" },
  { id: 2, name: "State Bank of India" },
  { id: 3, name: "HDFC Bank" },
];

const BranchDetailView = ({
  values,
  onChange,
  onSelectBranch,
  bankFields,
  onCancel,
  dropDownData,
  customHeight,
  selectedData,
  onAdd,
  onRemove,
  onSubmitForm,
  updateBankField,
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
      <Grid container spacing={2}>
        <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
          <div
            style={{
              display: "flex",
              justifyContent: "flex-end",
              position: "absolute",
              marginTop: -33,
              right: 115,
            }}
          >
            <BsFillPlusCircleFill
              size={23}
              color="#fff"
              cursor={"pointer"}
              onClick={onAdd}
            />
          </div>
          <InputComponent
            label="Branch Name"
            isLabel={true}
            name={"branch_name"}
            value={selectedData.branch || ""}
            // onChange={(e) => onSelectBranch(e)}
            size={"small"}
          />
        </Grid>
        {bankFields.map((item) => (
          <Grid container spacing={2} key={item.id} sx={{ mb: 2 }}>
            <Grid item xs={12} ml={2} mt={1}>
              <DropDown
                label="Bank Name"
                isLabel={true}
                name="bank_name"
                value={item.bank_name || ""}
                data={bankList}
                onChange={(e) =>
                  updateBankField(item.id, "bank_name", e.target.value)
                }
              />
            </Grid>

            <Grid item xs={12} display="flex" alignItems="center">
              <InputComponent
                label="Bank Account No"
                isLabel={true}
                name="bank_account_no"
                value={
                  item.bank_account_no || ""
                }
                onChange={(e) =>
                  updateBankField(item.id, "bank_account_no", e.target.value)
                }
                size="small"
                labelStyle={{ marginLeft: "16px" }}
                style={{ width: "460px", paddingLeft: 1.5 }}
                number
              />

              <RiDeleteBin6Line
                size={22}
                color={bankFields.length === 1 ? "#999" : "#fff"}
                cursor={bankFields.length === 1 ? "not-allowed" : "pointer"}
                style={{
                  marginLeft: "12px",
                  cursor: bankFields.length === 1 ? "not-allowed" : "pointer",
                  marginTop: "20px",
                }}
                onClick={() => bankFields.length > 1 && onRemove(item)}
              />
            </Grid>
          </Grid>
        ))}
      </Grid>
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
            text={"Submit"}
            onClick={() => onSubmitForm(selectedData)}
            size="small"
            success
            touchStyle={{ padding: "6px 16px" }}
          />
        </Box>
      </Grid>
    </Box>
  );
};

export default BranchDetailView;
