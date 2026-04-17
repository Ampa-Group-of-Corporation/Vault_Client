// import DropDown from "../DropDown";
// import InputComponent from "../InputComponent";
// import { Box, Checkbox, Grid } from "@mui/material";
// import TextAreaComponent from "../TextAreaComponent";
// import TouchButton from "../Buttons/TouchButton";
// import { useLocation } from "react-router-dom";
// import DateComponent from "../DateComponent";

// const ChargeForm = ({
//   values,
//   onChange,
//   onSubmit,
//   onCancel,
//   customHeight,
//   lotList,
//   getAllChits,
//   errors,
//   selectedData,
// }) => {
//   const PaymentTypes = [
//     { id: 1, name: "Incidental Charges" },
//     { id: 2, name: "P/V Advocate Charge" },
//   ];
//   const ChargesTypes = [
//     { id: 1, name: "Notice Charge" },
//     { id: 2, name: "Suit Charge" },
//   ];
//   const { pathname } = useLocation();
//   const chargeValues = selectedData?.[2]?.charge_values
//     ? JSON.parse(selectedData[2]?.charge_values)
//     : null;
//   return (
//     <>
//       <Box
//         sx={{
//           height: customHeight,
//           overflow: "hidden",
//           overflowY: "scroll",
//           scrollbarWidth: "none",
//           msOverflowStyle: "none",
//           "&::-webkit-scrollbar": {
//             width: "0",
//           },
//         }}
//       >
//         <Grid container spacing={2}>
//           <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
//             <DropDown
//               isLabel
//               label="Chit Id"
//               isSearch
//               name={"chit_id"}
//               data={getAllChits}
//               value={values.chit_id || selectedData?.[2]?.chit_id || ""}
//               onChange={onChange}
//               error={errors.chit_id}
//               validationMessage={errors.chit_id ? "Chit Id is Required *" : ""}
//             />
//           </Grid>
//           <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
//             <DropDown
//               isSearch
//               isLabel
//               label={"Member Name"}
//               data={lotList}
//               name={"lot_no"}
//               value={
//                 values.lot_no ||
//                 selectedData?.[2]?.full_name + selectedData?.[2]?.lot_no ||
//                 ""
//               }
//               onChange={onChange}
//               error={errors.lot_no}
//               validationMessage={errors.lot_no ? "Lot No is Required *" : ""}
//             />
//           </Grid>
//           <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
//             <InputComponent
//               label={"Amount Paid For"}
//               isLabel
//               size={"small"}
//               name={"amount_type"}
//               value={values.amount_type || selectedData?.[2]?.amount_type || ""}
//               disabled
//             />
//           </Grid>
//           <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
//             <DropDown
//               isLabel
//               label="Charge Type"
//               data={
//                 pathname === "/individual/charge" ? ChargesTypes : PaymentTypes
//               }
//               name={"charge_type"}
//               value={values.charge_type || selectedData?.[2]?.charge_type || ""}
//               onChange={onChange}
//               error={errors.charge_type}
//               validationMessage={
//                 errors.charge_type ? "Charge Type is Required *" : ""
//               }
//             />
//           </Grid>
//           <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
//             <DateComponent
//               label={"Created Date"}
//               name={"charge_created_date"}
//               value={values.charge_created_date || selectedData?.[2]?.createdAt}
//               onChange={onChange}
//             />
//             {errors.charge_created_date && (
//               <span
//                 style={{
//                   color: "#f3de05",
//                   margin: 0,
//                   letterSpacing: 1.5,
//                   fontSize: 10,
//                   fontWeight: 600,
//                   fontFamily: "Garet",
//                   lineHeight: 1,
//                 }}
//               >
//                 Created Date is Required *
//               </span>
//             )}
//           </Grid>
//           <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
//             {(values.charge_type === "Suit Charge" ||
//               selectedData[2]?.charge_type === "Suit Charge") && (
//               <div
//                 style={{
//                   display: "flex",
//                   justifyContent: "flex-start",
//                 }}
//               >
//                 <h2
//                   style={{
//                     fontSize: "12px",
//                     color: "#b1d0e0",
//                     fontFamily: "Cambria",
//                     fontWeight: 700,
//                     textAlign: "start",
//                     marginRight: 20,
//                     marginTop: 20,
//                     padding: 1,
//                   }}
//                 >
//                   Paper Publication Fee :
//                 </h2>
//                 <Grid xl={12} container spacing={2}>
//                   <Grid item xl={6} lg={6} md={6} sm={6} xs={6}>
//                     <InputComponent
//                       label={"Arbitration Fee"}
//                       isLabel
//                       size={"small"}
//                       name={"arbitration_fee"}
//                       value={
//                         values.arbitration_fee ||
//                         chargeValues?.arbitration_fee ||
//                         ""
//                       }
//                       onChange={onChange}
//                       errorMessage={
//                         errors.arbitration_fee
//                           ? "Arbitration Fee is Required *"
//                           : ""
//                       }
//                     />
//                   </Grid>
//                   <Grid item xl={6} lg={6} md={6} sm={6} xs={6}>
//                     <InputComponent
//                       label={"Advocate Fee"}
//                       isLabel
//                       size={"small"}
//                       name={"advocate_fee"}
//                       value={
//                         values.advocate_fee || chargeValues?.advocate_fee || ""
//                       }
//                       onChange={onChange}
//                       errorMessage={
//                         errors.advocate_fee ? "Advocate Fee is Required *" : ""
//                       }
//                     />
//                   </Grid>
//                 </Grid>
//               </div>
//             )}
//           </Grid>
//           <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
//             <div
//               style={{
//                 display: "flex",
//                 gap: 2,
//                 justifyContent: "space-between",
//               }}
//             >
//               <InputComponent
//                 label={"Basic Amount"}
//                 isLabel
//                 size={"small"}
//                 name={"basic_amt"}
//                 value={
//                   values.basic_amt ||
//                   (selectedData?.[2]?.charge_type === "Suit Charge"
//                     ? chargeValues?.paper_publication_fee?.basic_amt
//                     : chargeValues?.basic_amt) ||
//                   ""
//                 }
//                 onChange={onChange}
//                 number
//                 errorMessage={
//                   errors.basic_amt ? "Basic Amount is Required *" : ""
//                 }
//               />
//               <InputComponent
//                 label={"GST Amount"}
//                 isLabel
//                 size={"small"}
//                 name={"gst_amt"}
//                 value={
//                   values.gst_amt ||
//                   (selectedData?.[2]?.charge_type === "Suit Charge"
//                     ? chargeValues?.paper_publication_fee?.gst_amt
//                     : chargeValues?.gst_amt) ||
//                   ""
//                 }
//                 onChange={onChange}
//                 number
//                 errorMessage={errors.gst_amt ? "GST Amount is Required *" : ""}
//               />
//               <InputComponent
//                 label={"Total Amount"}
//                 isLabel
//                 size={"small"}
//                 name={"total_amt"}
//                 value={
//                   Number(
//                     values.basic_amt ||
//                       (selectedData?.[2]?.charge_type === "Suit Charge"
//                         ? chargeValues?.paper_publication_fee?.basic_amt
//                         : chargeValues?.basic_amt),
//                   ) +
//                   Number(
//                     values.gst_amt ||
//                       (selectedData?.[2]?.charge_type === "Suit Charge"
//                         ? chargeValues?.paper_publication_fee?.gst_amt
//                         : chargeValues?.gst_amt),
//                   )
//                 }
//                 disabled
//               />
//             </div>
//             <div
//               style={{
//                 display: "flex",
//                 alignItems: "center",
//                 justifyContent: "space-evenly",
//                 paddingLeft: "8rem",
//                 paddingTop: "0.5rem",
//               }}
//             >
//               <div>
//                 <p
//                   style={{
//                     fontSize: "12px",
//                     color: "#b1d0e0",
//                   }}
//                 >
//                   {values.is_igst ||
//                   (selectedData?.[2]?.charge_type === "Suit Charge"
//                     ? chargeValues?.paper_publication_fee?.igst_amt
//                     : chargeValues?.igst_amt)
//                     ? "[ Include IGST ]"
//                     : "[ Include SGST / CGST ]"}
//                 </p>
//               </div>
//               <div
//                 style={{
//                   display: "flex",
//                   alignItems: "center",
//                   justifyContent: "center",
//                 }}
//               >
//                 <Checkbox
//                   sx={{ color: "white" }}
//                   name="is_igst"
//                   checked={
//                     values.is_igst ||
//                     (selectedData?.[2]?.charge_type === "Suit Charge"
//                       ? chargeValues?.paper_publication_fee?.igst_amt
//                       : chargeValues?.igst_amt || false)
//                   }
//                   onChange={onChange}
//                   size="small"
//                 />
//                 <p
//                   style={{
//                     fontSize: "12px",
//                     color: "#b1d0e0",
//                   }}
//                 >
//                   IGST
//                 </p>
//               </div>
//             </div>
//           </Grid>
//           <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
//             <TextAreaComponent
//               textAreaLabel={"Comment"}
//               name={"comments"}
//               value={
//                 values.comments || selectedData?.[2]?.cashier_comment || ""
//               }
//               onChange={onChange}
//               error={errors.comments ? "Comment is Required *" : ""}
//             />
//           </Grid>
//         </Grid>
//       </Box>
//       {!selectedData?.[2]?.charge_type && (
//         <Grid item xl={12}>
//           <Box
//             sx={{
//               display: "flex",
//               justifyContent: "space-between",
//               alignItems: "center",
//               flexWrap: "wrap",
//               padding: "0.3rem 0px",
//               marginTop: "2rem",
//             }}
//           >
//             <TouchButton
//               text={"Cancel"}
//               error
//               onClick={onCancel}
//               size="small"
//               touchStyle={{ padding: "6px 16px" }}
//             />
//             <TouchButton
//               success
//               variant="contained"
//               text={"Save"}
//               onClick={onSubmit}
//               size="small"
//               touchStyle={{ padding: "6px 16px" }}
//             />
//           </Box>
//         </Grid>
//       )}
//     </>
//   );
// };

// export default ChargeForm;

import DropDown from "../DropDown";
import InputComponent from "../InputComponent";
import { Box, Checkbox, Grid } from "@mui/material";
import TextAreaComponent from "../TextAreaComponent";
import TouchButton from "../Buttons/TouchButton";
import { useLocation } from "react-router-dom";
import DateComponent from "../DateComponent";
import moment from "moment";

const ChargeForm = ({
  values,
  onChange,
  onSubmit,
  onCancel,
  customHeight,
  lotList,
  getAllChits,
  errors,
  selectedData,
}) => {
  const PaymentTypes = [
    { id: 1, name: "Incidental Charges" },
    { id: 2, name: "Property Advocate Charges" },
  ];
  const ChargesTypes = [
    { id: 1, name: "Notice Charge" },
    { id: 2, name: "Suit Charge" },
  ];
  const { pathname } = useLocation();
  const chargeValues = selectedData?.[2]?.charge_values
    ? JSON.parse(selectedData[2]?.charge_values)
    : null;
  const selectedChargeType =
    values.charge_type || selectedData?.[2]?.charge_type;

  const getBasicAmt = () => {
    const type = values.charge_type || selectedData?.[2]?.charge_type;
    if (values.basic_amt !== undefined && values.basic_amt !== "") {
      return Number(values.basic_amt);
    }

    switch (type) {
      case "Incidental Charges":
        return Number(
          selectedData?.[2]?.incidental_charge_value?.basic_amt ?? 0,
        );

      case "Property Advocate Charges":
        return Number(
          selectedData?.[2]?.property_advocate_charge_value?.basic_amt ?? 0,
        );

      case "Suit Charge":
        return Number(chargeValues?.paper_publication_fee?.basic_amt ?? 0);

      case "Notice Charge":
        return Number(chargeValues?.basic_amt ?? 0);

      default:
        return Number(chargeValues?.basic_amt ?? 0);
    }
  };

  const getGstAmt = () => {
    if (values.gst_amt !== undefined && values.gst_amt !== "") {
      return values.gst_amt;
    }
    switch (selectedChargeType) {
      case "Incidental Charges":
        return selectedData?.[2]?.incidental_charge_value?.gst_amt;

      case "Property Advocate Charges":
        return selectedData?.[2]?.property_advocate_charge_value?.gst_amt;

      case "Suit Charge":
        return chargeValues?.paper_publication_fee?.gst_amt;

      case "Notice Charge":
        return chargeValues?.gst_amt ?? "";

      default:
        return "";
    }
  };

  const getTotalAmt = () => {
    const type = values.charge_type || selectedData?.[2]?.charge_type;
    const toNumber = (val) => Number(val) || 0;

    if (values.total_amt !== undefined && values.total_amt !== "") {
      return toNumber(values.total_amt);
    }

    if (type === "Incidental Charges") {
      return (
        toNumber(selectedData?.[2]?.incidental_charge_value?.total_amt) ||
        toNumber(getBasicAmt()) + toNumber(getGstAmt())
      );
    }

    if (type === "Property Advocate Charges") {
      return (
        toNumber(
          selectedData?.[2]?.property_advocate_charge_value?.total_amt,
        ) || toNumber(getBasicAmt()) + toNumber(getGstAmt())
      );
    }

    if (type === "Suit Charge") {
      return (
        toNumber(chargeValues?.paper_publication_fee?.total_amt) ||
        toNumber(getBasicAmt()) + toNumber(getGstAmt())
      );
    }

    if (type === "Notice Charge") {
      return (
        toNumber(chargeValues?.total_amt) ||
        toNumber(getBasicAmt()) + toNumber(getGstAmt())
      );
    }

    return toNumber(getBasicAmt()) + toNumber(getGstAmt());
  };

  const isIncidental =
    selectedData?.[2]?.charge_type === "Incidental Charges"
      ? selectedData?.[2]?.incidental_charge_value
      : selectedData?.[2]?.property_advocate_charge_value;

  const parseToDate = (date) => {
    if (!date) return null;

    // DD-MM-YYYY → Date
    if (moment(date, "DD-MM-YYYY", true).isValid()) {
      return moment(date, "DD-MM-YYYY").toDate();
    }

    // ISO / normal date
    if (moment(date).isValid()) {
      return moment(date).toDate();
    }

    return null;
  };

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
            <DropDown
              isLabel
              label="Chit Id"
              isSearch
              name={"chit_id"}
              data={getAllChits}
              value={values.chit_id || selectedData?.[2]?.chit_id || ""}
              onChange={onChange}
              error={errors.chit_id}
              validationMessage={errors.chit_id ? "Chit Id is Required *" : ""}
            />
          </Grid>
          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
            <DropDown
              isSearch
              isLabel
              label={"Member Name"}
              data={lotList}
              name={"lot_no"}
              value={
                values.lot_no ||
                selectedData?.[2]?.full_name + selectedData?.[2]?.lot_no ||
                ""
              }
              onChange={onChange}
              error={errors.lot_no}
              validationMessage={errors.lot_no ? "Lot No is Required *" : ""}
            />
          </Grid>
          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
            <InputComponent
              label={"Amount Paid For"}
              isLabel
              size={"small"}
              name={"amount_type"}
              value={values.amount_type || selectedData?.[2]?.amount_type || ""}
              disabled
            />
          </Grid>
          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
            <DropDown
              isLabel
              label="Charge Type"
              data={
                pathname === "/individual/charge" ? ChargesTypes : PaymentTypes
              }
              name={"charge_type"}
              value={
                values.charge_type ||
                selectedData?.[2]?.charge_type ||
                isIncidental?.charge_type ||
                ""
              }
              onChange={onChange}
              error={errors.charge_type}
              validationMessage={
                errors.charge_type ? "Charge Type is Required *" : ""
              }
            />
          </Grid>
          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
            <DateComponent
              label={"Created Date"}
              name={"charge_created_date"}
              value={
                values.charge_created_date ||
                parseToDate(selectedData?.[2]?.charge_created_date) ||
                parseToDate(isIncidental?.charge_created_date) ||
                ""
              }
              disabled={
                selectedData?.[2]?.charge_type || isIncidental?.charge_type
              }
              onChange={onChange}
            />
            {errors.charge_created_date && (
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
                Created Date is Required *
              </span>
            )}
          </Grid>
          <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
            {(values.charge_type === "Suit Charge" ||
              selectedData[2]?.charge_type === "Suit Charge") && (
              <div
                style={{
                  display: "flex",
                  justifyContent: "flex-start",
                }}
              >
                <h2
                  style={{
                    fontSize: "12px",
                    color: "#b1d0e0",
                    fontFamily: "Cambria",
                    fontWeight: 700,
                    textAlign: "start",
                    marginRight: 20,
                    marginTop: 20,
                    padding: 1,
                  }}
                >
                  Paper Publication Fee :
                </h2>
                <Grid xl={12} container spacing={2}>
                  <Grid item xl={6} lg={6} md={6} sm={6} xs={6}>
                    <InputComponent
                      label={"Arbitration Fee"}
                      isLabel
                      size={"small"}
                      name={"arbitration_fee"}
                      value={
                        values.arbitration_fee ||
                        chargeValues?.arbitration_fee ||
                        ""
                      }
                      onChange={onChange}
                      errorMessage={
                        errors.arbitration_fee
                          ? "Arbitration Fee is Required *"
                          : ""
                      }
                    />
                  </Grid>
                  <Grid item xl={6} lg={6} md={6} sm={6} xs={6}>
                    <InputComponent
                      label={"Advocate Fee"}
                      isLabel
                      size={"small"}
                      name={"advocate_fee"}
                      value={
                        values.advocate_fee || chargeValues?.advocate_fee || ""
                      }
                      onChange={onChange}
                      errorMessage={
                        errors.advocate_fee ? "Advocate Fee is Required *" : ""
                      }
                    />
                  </Grid>
                </Grid>
              </div>
            )}
          </Grid>
          <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
            <div
              style={{
                display: "flex",
                gap: 2,
                justifyContent: "space-between",
              }}
            >
              <InputComponent
                label={"Basic Amount"}
                isLabel
                size={"small"}
                name={"basic_amt"}
                value={getBasicAmt()}
                onChange={onChange}
                number
                errorMessage={
                  errors.basic_amt ? "Basic Amount is Required *" : ""
                }
              />
              <InputComponent
                label={"GST Amount"}
                isLabel
                size={"small"}
                name={"gst_amt"}
                value={getGstAmt()}
                onChange={onChange}
                number
                errorMessage={errors.gst_amt ? "GST Amount is Required *" : ""}
              />
              <InputComponent
                label={"Total Amount"}
                isLabel
                size={"small"}
                name={"total_amt"}
                value={getTotalAmt()}
                disabled
              />
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-evenly",
                paddingLeft: "8rem",
                paddingTop: "0.5rem",
              }}
            >
              <div>
                <p
                  style={{
                    fontSize: "12px",
                    color: "#b1d0e0",
                  }}
                >
                  {values.is_igst ||
                  isIncidental?.igst_amt ||
                  (selectedData?.[2]?.charge_type === "Suit Charge"
                    ? chargeValues?.paper_publication_fee?.igst_amt
                    : chargeValues?.igst_amt)
                    ? "[ Include IGST ]"
                    : "[ Include SGST / CGST ]"}
                </p>
              </div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Checkbox
                  sx={{ color: "white" }}
                  name="is_igst"
                  checked={
                    values.is_igst ||
                    isIncidental?.igst_amt ||
                    (selectedData?.[2]?.charge_type === "Suit Charge"
                      ? chargeValues?.paper_publication_fee?.igst_amt
                      : chargeValues?.igst_amt || false)
                  }
                  onChange={onChange}
                  size="small"
                />
                <p
                  style={{
                    fontSize: "12px",
                    color: "#b1d0e0",
                  }}
                >
                  IGST
                </p>
              </div>
            </div>
          </Grid>
          <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
            <TextAreaComponent
              textAreaLabel={"Comment"}
              name={"comments"}
              value={
                isIncidental?.comments ??
                selectedData?.[2]?.comments ??
                chargeValues?.comments ??
                values.comments ??
                ""
              }
              onChange={onChange}
              error={errors.comments ? "Comment is Required *" : ""}
            />
          </Grid>
        </Grid>
      </Box>
      {!selectedData?.[2]?.charge_type && (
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
      )}
    </>
  );
};

export default ChargeForm;
