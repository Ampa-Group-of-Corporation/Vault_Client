import { Box, Grid } from "@mui/material";
import { BsFillPlusCircleFill } from "react-icons/bs";
import DropDown from "../DropDown";
import InputComponent from "../InputComponent";
import { RiDeleteBin6Line } from "react-icons/ri";
import TouchButton from "../Buttons/TouchButton";

const AttributeForm = ({
  values,
  action,
  update,
  onChange,
  onSelectBranch,
  onCreate,
  onAdd,
  onRemove,
  onDelete,
  onUpdate,
  onCancel,
  onUpdateInputField,
  dropDownData,
  customHeight,
  onUpdateAttribute,
  label,
}) => {
  const filteredEmptys = dropDownData?.filter((item) => item.name !== "NULL" || !item.name)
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
      <Grid container spacing={2} height={"150px"}>
        {action === "Add" && (
          <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
            <div
              style={{
                display: "flex",
                justifyContent: "flex-end",
                position: "absolute",
                marginTop: -33,
                right: 85,
              }}
            >
              <BsFillPlusCircleFill
                size={23}
                color="#fff"
                cursor={"pointer"}
                onClick={onAdd}
              />
            </div>
            <Box
              sx={{
                height: "150px",
                overflowY: "scroll",
                scrollbarWidth: "none",
                msOverflowStyle: "none",
                "&::-webkit-scrollbar": {
                  display: "none",
                },
              }}
            >
              {values.map((field, index) => (
                <div
                  key={field.id}
                  style={{
                    display: "flex",
                    gap: 8,
                    padding: "6px 0px",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <InputComponent
                    name={`${label}`}
                    isLabel
                    label={`New ${label} ${index + 1}`}
                    sx={{ colors: "white" }}
                    size={"small"}
                    style={{ width: 300 }}
                    value={field.value}
                    onChange={(e) => onChange(field.id, e.target.value)}
                  />
                  <div
                    style={{
                      margin: "28px 0 0 28px",
                    }}
                  >
                    <RiDeleteBin6Line
                      size={23}
                      color={values.length === 1 ? "#999" : "#fff"}
                      cursor={values.length === 1 ? "not-allowed" : "pointer"}
                      onClick={() => onRemove(field.id)}
                      style={{
                        pointerEvents: values.length === 1 ? "none" : "auto",
                      }}
                    />
                  </div>
                </div>
              ))}
            </Box>
          </Grid>
        )}
        {action === "Update" && (
          <>
            <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
              <DropDown
                isLabel
                isSearch
                label={`${label}`}
                data={filteredEmptys}
                value={onUpdateInputField}
                onChange={onSelectBranch}
              />
            </Grid>
            <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
              <InputComponent
                isLabel
                label={`Edit ${label}`}
                sx={{ colors: "white" }}
                size={"small"}
                value={update}
                onChange={onUpdateAttribute}
              />
            </Grid>
          </>
        )}
        {action === "Delete" && (
          <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
            <DropDown
              isLabel
              isSearch
              label={`${label}`}
              data={filteredEmptys}
              value={onUpdateInputField}
              onChange={onSelectBranch}
            />
          </Grid>
        )}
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
            success
            variant="contained"
            text={
              action === "Add"
                ? "Save"
                : action === "Update"
                ? "Update"
                : "Delete"
            }
            onClick={
              action === "Add"
                ? onCreate
                : action === "Update"
                ? onUpdate
                : onDelete
            }
            size="small"
            touchStyle={{ padding: "6px 16px" }}
          />
        </Box>
      </Grid>
    </Box>
  );
};

export default AttributeForm;
