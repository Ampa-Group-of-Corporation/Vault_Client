import React, { memo } from "react";
import InputComponent from "../../InputComponent";
import DropDown from "../../DropDown";
import DateComponent from "../../DateComponent";
import TableComponent from "../../TableComponent";
import { paymentTrackHeading } from "../constants";
import FieldGrid, { FieldGridItem } from "../components/FieldGrid";

const PaymentSection = ({
  selected,
  editApplication,
  collectionDetails,
  setCollectionDetails,
  bankingList,
  groupedData,
  loadingRedux,
}) => {
  const handleCollectionChange = (event) => {
    const { name, value } = event.target;
    setCollectionDetails((previousState) => ({
      ...previousState,
      [name]: value,
    }));
  };

  return (
    <>
      {selected === "payment_due_details" && (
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
              label="Installment Due"
              value={editApplication?.ins_due || 0}
              disabled
              number
            />
          </FieldGridItem>
        </FieldGrid>
      )}

      {selected === "collecting_details" && (
        <FieldGrid>
          <FieldGridItem>
            <DropDown
              isLabel
              label="Mode Of Payment"
              name="mode_of_payment"
              value={collectionDetails?.mode_of_payment || ""}
              onChange={handleCollectionChange}
              data={[
                { id: 1, name: "cash" },
                { id: 2, name: "cheque" },
                { id: 3, name: "online" },
              ]}
            />
          </FieldGridItem>

          <FieldGridItem>
            <InputComponent
              isLabel
              label="Amount Paid"
              name="amount_paid"
              value={collectionDetails?.amount_paid || ""}
              onChange={handleCollectionChange}
              number
            />
          </FieldGridItem>

          <FieldGridItem>
            <DropDown
              isLabel
              label="Deposit Bank"
              name="deposit_bank"
              value={collectionDetails?.payment_type?.deposit_bank || ""}
              data={bankingList}
              onChange={(event) =>
                setCollectionDetails((previousState) => ({
                  ...previousState,
                  payment_type: {
                    ...previousState.payment_type,
                    deposit_bank: event.target.value,
                  },
                }))
              }
            />
          </FieldGridItem>

          <FieldGridItem>
            <DateComponent
              label="Paid Date"
              name="ins_paid_date"
              value={collectionDetails?.ins_paid_date || ""}
              onChange={handleCollectionChange}
            />
          </FieldGridItem>
        </FieldGrid>
      )}

      {selected === "payment_track" && (
        <TableComponent
          heading={paymentTrackHeading}
          rows={groupedData?.payment_track || []}
          loading={loadingRedux}
        />
      )}
    </>
  );
};

export default memo(PaymentSection);
