import React, { memo } from "react";
import InputComponent from "../../InputComponent";
import DateComponent from "../../DateComponent";
import RangeSlider from "../../RangeSlider";
import TableComponent from "../../TableComponent";
import FieldGrid, { FieldGridItem } from "../components/FieldGrid";

const GroupSection = ({
  selected,
  selectedData,
  editGroupCreation,
  setEditGroupCreation,
  taxData,
  setTaxData,
  recentTaxDetails,
  loadingRedux,
  local,
}) => {
  const handleGroupChange = (event) => {
    const { name, value } = event.target;
    setEditGroupCreation((previousState) => ({
      ...previousState,
      [name]: value,
    }));
  };

  const handleTaxChange = (event) => {
    const { name, value } = event.target;
    setTaxData((previousState) => ({
      ...previousState,
      [name]: value,
    }));
  };

  return (
    <>
      {selected === "group_basic_details" && (
        <FieldGrid>
          <FieldGridItem>
            <InputComponent
              isLabel
              label="Group Id"
              name="group_id"
              size="small"
              value={editGroupCreation?.group_id || selectedData?.group_id || ""}
              onChange={handleGroupChange}
            />
          </FieldGridItem>

          <FieldGridItem>
            <InputComponent
              isLabel
              label="Chit Id"
              name="chit_id"
              size="small"
              value={editGroupCreation?.chit_id || ""}
              onChange={handleGroupChange}
            />
          </FieldGridItem>

          <FieldGridItem>
            <InputComponent
              isLabel
              label="Amount"
              name="amount"
              size="small"
              value={editGroupCreation?.amount || ""}
              onChange={handleGroupChange}
              number
            />
          </FieldGridItem>

          <FieldGridItem>
            <DateComponent
              label="Commencement Date"
              name="commencement_date"
              value={editGroupCreation?.commencement_date || ""}
              onChange={handleGroupChange}
            />
          </FieldGridItem>

          <FieldGridItem xs={12} sm={12} md={12} lg={12} xl={12}>
            <RangeSlider
              label="Bid Range"
              value={editGroupCreation?.bid_range}
              onChange={(value) =>
                setEditGroupCreation((previousState) => ({
                  ...previousState,
                  bid_range: value,
                }))
              }
            />
          </FieldGridItem>
        </FieldGrid>
      )}

      {selected === "tax_details" && (
        <FieldGrid>
          <FieldGridItem>
            <InputComponent
              isLabel
              label="Group Fee Amount"
              name="group_fee_amt"
              value={taxData?.group_fee_amt || ""}
              onChange={handleTaxChange}
              number
            />
          </FieldGridItem>

          <FieldGridItem>
            <InputComponent
              isLabel
              label="Group GST Amount"
              name="group_gst_amt"
              value={taxData?.group_gst_amt || ""}
              onChange={handleTaxChange}
              number
            />
          </FieldGridItem>

          <FieldGridItem xs={12} sm={12} md={12} lg={12} xl={12}>
            <TableComponent
              heading={local?.heading}
              rows={recentTaxDetails}
              loading={loadingRedux}
              sort="desc"
            />
          </FieldGridItem>
        </FieldGrid>
      )}
    </>
  );
};

export default memo(GroupSection);
