import { Box, Button } from "@mui/material";
import React, { useState } from "react";
import { IoIosArrowBack } from "react-icons/io";
import TabComponent from "./Tabs/TabComponent";
import TouchButton from "./Buttons/TouchButton";
import TableComponent from "./TableComponent";

const AuctionWinnerDetails = ({
  resetAuctionHall,
  auctionTab,
  setSelectedTab,
  selectedTab,
  allAuctionsHeading,
  auctionInstallmentSummary,
  getAllParticipants,
  selectedIds,
  setSelectedRowData,
  selectedRowData,
  setRejectConfirmation,
  addMemberToHall,
  AuctionsHallHeading,
  disSelect,
  setDisSelect,
  handleSubmit,
  handleWinnerDetails,
  byLotHeading,
  disableBtn,
  getCheckboxProps,
  setSelectedIds,
}) => {
  const [filterMonth, setFilterMonth] = useState(Number);

  const ProcessRows = Array.isArray(auctionInstallmentSummary)
    ? auctionInstallmentSummary
        .filter((item) => item.undertaking_months >= filterMonth)
        .map((row) => {
          const isPaid = row.installment_dues?.some(
            (due) =>
              due.ins_approval_status === "final_level_approved" && due.ins_due
          );
          return {
            ...row,
            checkboxProps: {
              checked: isPaid,
              disabled: true,
            },
          };
        })
    : [];
  // const ProcessRows = auctionInstallmentSummary
  //     .filter(
  //       (item) =>
  //         item.surety_type !== "undertaking" &&
  //         item.undertaking_months >= filterMonth
  //     )
  //     .map((row) => {
  //       const isPaid = row.installment_dues?.some(
  //         (due) =>
  //           due.ins_approval_status === "final_level_approved" && due.ins_due
  //       );
  //       return {
  //         ...row,
  //         checkboxProps: {
  //           checked: isPaid,
  //           disabled: true,
  //         },
  //       };
  //     });
  return (
    <div>
      <>
        <Box>
          <Button
            variant="outlined"
            startIcon={<IoIosArrowBack />}
            sx={{
              borderColor: "white",
              color: "white",
              "&:hover": {
                borderColor: "white",
              },
            }}
            onClick={resetAuctionHall}
          >
            {/* Back */}
          </Button>
        </Box>
        &nbsp;
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            flexWrap: "wrap",
          }}
        >
          <TabComponent
            data={auctionTab}
            setSelected={setSelectedTab}
            selected={selectedTab}
          />
          {/* {winnerDetails.length>0&& */}
          <Box>
            <TouchButton
              success
              text={"Winner Details"}
              onClick={handleWinnerDetails}
            />
          </Box>
          {/* } */}
        </Box>
        {selectedTab === 0 && (
          <Box sx={{ paddingTop: "8px" }}>
            <TableComponent
              checkBox
              heading={allAuctionsHeading}
              rows={auctionInstallmentSummary}
              checkedArray={getAllParticipants}
              setSelectedRowData={setSelectedRowData}
              selectedCheckRowData={selectedRowData}
              checkString={"applicant_id"}
              // rows={segmentChangedAuction}
              // disSelect={disSelect}
              // setDisSelect={setDisSelect}
            />
            <Box sx={{ display: "flex", gap: "5px" }}>
              <TouchButton
                text={"Reject Member"}
                onClick={setRejectConfirmation}
                disable={disableBtn.rejection}
                error
              />
              <TouchButton
                success
                text={"Add to hall"}
                onClick={() => addMemberToHall("main")}
                disable={disableBtn.addTohallMain}
              />
            </Box>
          </Box>
        )}
        &nbsp;
        {selectedTab === 1 && (
          <>
            <TableComponent
              heading={AuctionsHallHeading}
              rows={getAllParticipants}
              disSelect={disSelect}
              setDisSelect={setDisSelect}
            />
            <TouchButton
              text={"Submit"}
              onClick={handleSubmit}
              disable={disableBtn.submit}
            />
          </>
        )}
        {selectedTab === 2 && (
          <Box sx={{ paddingTop: "8px" }}>
            <TableComponent
              checkBox
              heading={byLotHeading}
              rows={ProcessRows}
              checkedArray={getAllParticipants}
              setSelectedRowData={setSelectedRowData}
              selectedCheckRowData={selectedRowData}
              checkString={"applicant_id"}
              getCheckboxProps={getCheckboxProps}
              // rows={segmentChangedAuction}
              // disSelect={disSelect}
              // setDisSelect={setDisSelect}
            />
            <Box sx={{ display: "flex", gap: "5px" }}>
              <TouchButton
                success
                text={"Add to hall"}
                onClick={() => addMemberToHall("lot")}
                disable={disableBtn.addTohallLot}
              />
            </Box>
          </Box>
        )}
      </>
    </div>
  );
};

export default AuctionWinnerDetails;
