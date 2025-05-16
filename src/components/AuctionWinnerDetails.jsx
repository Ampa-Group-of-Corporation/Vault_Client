import { Box, Button } from "@mui/material";
import React from "react";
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
  setSelectedRowData,
  selectedRowData,
  setRejectConfirmation,
  addMemberToHall,
  AuctionsHallHeading,
  disSelect,
  setDisSelect,
  handleSubmit,
  handleWinnerDetails,
  byLotHeading
}) => {
  return (
    <div>
      <>
        <Box>
          {/* <Button variant="contained" onClick={resetAuctionHall}>
                Back
              </Button> */}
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
                onClick={() => setRejectConfirmation(true)}
                error
              />
              <TouchButton
                success
                text={"Add to hall"}
                onClick={addMemberToHall}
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
            <TouchButton text={"Submit"} onClick={handleSubmit} />
          </>
        )}
        {selectedTab === 2 && (
          <Box sx={{ paddingTop: "8px" }}>
          <TableComponent
            checkBox
            heading={byLotHeading}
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
              onClick={() => setRejectConfirmation(true)}
              error
            />
            <TouchButton
              success
              text={"Add to hall"}
              onClick={addMemberToHall}
            />
          </Box>
        </Box>
        )}
      </>
    </div>
  );
};

export default AuctionWinnerDetails;
