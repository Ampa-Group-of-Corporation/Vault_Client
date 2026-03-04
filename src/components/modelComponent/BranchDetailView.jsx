import { Box, Grid, IconButton } from "@mui/material";
import { BsFillPlusCircleFill } from "react-icons/bs";
import DropDown from "../DropDown";
import InputComponent from "../InputComponent";
import { RiDeleteBin6Line } from "react-icons/ri";
import TouchButton from "../Buttons/TouchButton";
import { useEffect, useState } from "react";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";

const bankList = [
  { id: 1, name: "City Union Bank Ltd" },
  { id: 2, name: "The Karur Vysya  Bank Ltd" },
  { id: 3, name: "DBS" },
  { id: 4, name: "Axis Bank" },
  { id: 5, name: "State Bank Of India" },
  { id: 6, name: "Canara Bank" },
];

const BranchDetailView = ({
  bankFields,
  onCancel,
  customHeight,
  selectedData,
  onAdd,
  onRemove,
  onSubmitForm,
  updateBankField,
  addNewbank,
}) => {
  return (
    <Box
      sx={{
        height: customHeight,
        display: "flex",
        flexDirection: "column",
      }}
    >
      <Box
        sx={{
          flex: 1,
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
              size={"small"}
            />
          </Grid>
          {bankFields.map((item, index) => {
            return (
              <Grid container spacing={2} key={item.id}>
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
                <Grid
                  item
                  xl={6}
                  md={6}
                  xs={4}
                  display="flex"
                  alignItems="center"
                >
                  <InputComponent
                    label="Bank Account No"
                    isLabel={true}
                    name="bank_account_no"
                    value={item.bank_account_no || ""}
                    onChange={(e) =>
                      updateBankField(
                        item.id,
                        "bank_account_no",
                        e.target.value,
                      )
                    }
                    size="small"
                    labelStyle={{
                      marginLeft: "16px",
                    }}
                    style={{
                      width: "375px",
                      paddingLeft: 1.5,
                    }}
                    number
                  />
                  {item.data_fill && (
                    <div
                      style={{
                        marginTop: "1.5rem",
                        marginLeft: "1rem",
                        display: "flex",
                        alignItems: "center",
                        gap: "0.5rem",
                      }}
                    >
                      <IconButton
                        sx={{
                          backgroundColor: "#0a1450",
                          color: "white",
                          "&:hover": {
                            backgroundColor: "#0a1450",
                          },
                        }}
                      >
                        <EditIcon
                          size={22}
                          color={"#86899d"}
                          // onClick={() => handleSetIndex(index)}
                          onClick={() => onSubmitForm(selectedData, index)}
                        />
                      </IconButton>
                      <IconButton
                        sx={{
                          backgroundColor: "#0a1450",
                          color: "white",
                          "&:hover": {
                            backgroundColor: "#0a1450",
                          },
                        }}
                      >
                        <DeleteIcon
                          size={22}
                          color={"#86899d"}
                          onClick={() =>
                            bankFields.length > 1 && onRemove(item)
                          }
                          style={{
                            cursor:
                              bankFields.length === 1
                                ? "not-allowed"
                                : "pointer",
                          }}
                        />
                      </IconButton>
                    </div>
                  )}
                </Grid>
              </Grid>
            );
          })}
        </Grid>
      </Box>
      <Box
        sx={{
          flexShrink: 0,
          paddingTop: "1rem",
        }}
      >
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            padding: "0.3rem 0px",
          }}
        >
          <TouchButton
            text={"Cancel"}
            error
            onClick={onCancel}
            size="small"
            touchStyle={{ padding: "6px 16px" }}
          />
          {(bankFields[0]?.data_fill === false || addNewbank) && (
            <TouchButton
              text={"Submit"}
              onClick={() => onSubmitForm(selectedData)}
              size="small"
              success
              touchStyle={{ padding: "6px 16px" }}
            />
          )}
        </Box>
      </Box>
    </Box>
  );
};

export default BranchDetailView;
