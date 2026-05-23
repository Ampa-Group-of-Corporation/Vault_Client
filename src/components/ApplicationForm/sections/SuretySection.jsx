import React, { memo } from "react";
import InputComponent from "../../InputComponent";
import DropDown from "../../DropDown";
import TableComponent from "../../TableComponent";
import TextAreaComponent from "../../TextAreaComponent";
import { propertySecurityTypes } from "../constants";
import FieldGrid, { FieldGridItem } from "../components/FieldGrid";

const SuretySection = ({
  selected,
  editApplication,
  setEditApplication,
  finalPaymentSurety,
  setFinalPaymentSurety,
  finalSuretySetdata,
  loadingRedux,
  local,
}) => {
  const handleSuretyChange = (event) => {
    const { name, value } = event.target;
    setEditApplication((previousState) => ({
      ...previousState,
      [name]: value,
    }));
  };

  const handleFinalSuretyChange = (event) => {
    const { name, value } = event.target;
    setFinalPaymentSurety((previousState) => ({
      ...previousState,
      [name]: value,
    }));
  };

  return (
    <>
      {selected === "proposed_surety" && (
        <FieldGrid>
          <FieldGridItem>
            <DropDown
              isLabel
              label="Surety Type"
              name="surety_type"
              value={editApplication?.surety_type || ""}
              onChange={handleSuretyChange}
              data={local?.SuretyDrop || []}
            />
          </FieldGridItem>

          {editApplication?.surety_type === "property_security" && (
            <>
              <FieldGridItem>
                <DropDown
                  isLabel
                  label="Property Type"
                  name="property_type"
                  value={editApplication?.property_type || ""}
                  onChange={handleSuretyChange}
                  data={local?.PropertySecurityDrop || []}
                />
              </FieldGridItem>

              {propertySecurityTypes.includes(editApplication?.property_type) && (
                <FieldGridItem>
                  <InputComponent
                    isLabel
                    label="Property Value"
                    name="property_value"
                    value={editApplication?.property_value || ""}
                    onChange={handleSuretyChange}
                    number
                  />
                </FieldGridItem>
              )}
            </>
          )}

          <FieldGridItem xs={12} sm={12} md={12} lg={12} xl={12}>
            <TextAreaComponent
              label="Surety Comment"
              name="surety_comment"
              value={editApplication?.surety_comment || ""}
              onChange={handleSuretyChange}
            />
          </FieldGridItem>
        </FieldGrid>
      )}

      {selected === "final_payment_surety" && (
        <FieldGrid>
          <FieldGridItem>
            <DropDown
              isLabel
              label="Final Surety Type"
              name="final_surety_type"
              value={finalPaymentSurety?.final_surety_type || ""}
              onChange={handleFinalSuretyChange}
              data={local?.FinalSuretyDrop || []}
            />
          </FieldGridItem>

          <FieldGridItem>
            <InputComponent
              isLabel
              label="Future Dues"
              name="future_dues"
              value={finalPaymentSurety?.future_dues || ""}
              onChange={handleFinalSuretyChange}
              number
            />
          </FieldGridItem>

          <FieldGridItem xs={12} sm={12} md={12} lg={12} xl={12}>
            <TextAreaComponent
              label="Final Surety Comment"
              name="final_surety_comment"
              value={finalPaymentSurety?.final_surety_comment || ""}
              onChange={handleFinalSuretyChange}
            />
          </FieldGridItem>

          <FieldGridItem xs={12} sm={12} md={12} lg={12} xl={12}>
            <TableComponent
              heading={local?.finalSuretyHeading || []}
              rows={finalSuretySetdata || []}
              loading={loadingRedux}
            />
          </FieldGridItem>
        </FieldGrid>
      )}

      {selected === "md_details" && (
        <FieldGrid>
          <FieldGridItem>
            <InputComponent
              isLabel
              label="Applicant Id"
              value={editApplication?.applicant_id || ""}
              disabled
            />
          </FieldGridItem>

          <FieldGridItem>
            <InputComponent
              isLabel
              label="Chit Id"
              value={editApplication?.chit_id || ""}
              disabled
            />
          </FieldGridItem>
        </FieldGrid>
      )}
    </>
  );
};

export default memo(SuretySection);
