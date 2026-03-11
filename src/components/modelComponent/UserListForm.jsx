import { Grid } from "@mui/material";
import { useEffect, useState } from "react";
import InputComponent from "../InputComponent";
import DropDown from "../DropDown";
import TouchButton from "../Buttons/TouchButton";

export default function UserListForm({ selectedData, onClose }) {
  const [chitId, setChitId] = useState("");
  const [chitDetails, setChitDetails] = useState(null);
  const [chitStatus, setChitStatus] = useState("");
  const [currentPage, setCurrentPage] = useState(0);

  const handleSelectChit = (e) => {
    const selectedChitId = e.target.value;
    setChitId(selectedChitId);
    const selectedChit = selectedData?.chits_list.find(
      (chit) => chit.chit_id === selectedChitId,
    );
    setChitDetails(selectedChit);
  };

  useEffect(() => {
    if (!chitDetails?.termination_date) {
      setChitStatus("Group not started");
      return;
    }
    const currentYear = new Date().getFullYear();
    const itemYear = new Date(chitDetails?.termination_date).getFullYear();
    if (itemYear === currentYear) {
      setChitStatus("current");
    } else if (itemYear < currentYear) {
      const yearsAgo = currentYear - itemYear;
      setChitStatus(`${yearsAgo} year ago`);
    } else if (itemYear > currentYear) {
      const yearsLater = itemYear - currentYear;
      setChitStatus(`${yearsLater} year later`);
    }
  }, [chitDetails]);

  const chitList = selectedData?.chits_list?.map((chit) => chit?.chit_id);
  const convertChitIdsToMainType = (chitsList) => {
    return (
      chitsList?.map((chit, index) => ({
        id: index + 1,
        name: chit,
      })) || []
    );
  };
  const mainTypes = convertChitIdsToMainType(chitList);

  const handleNextPage = () => {
    setCurrentPage(currentPage + 1);
  };

  const handlePrevPage = () => {
    setCurrentPage(currentPage - 1);
  };

  return (
    <Grid
      container
      spacing={2}
      sx={{
        height: "80vh",
        overflowY: "scroll",
        scrollbarWidth: "none",
        msOverflowStyle: "none",
        "&::-webkit-scrollbar": {
          width: "0",
        },
      }}
    >
      {currentPage === 0 && (
        <Grid
          container
          padding={2}
          gap={2}
          sx={{
            height: "40vh",
            overflowY: "hidden",
            scrollbarWidth: "none",
            msOverflowStyle: "none",
            "&::-webkit-scrollbar": {
              width: "0",
            },
          }}
        >
          <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
            <InputComponent
              value={selectedData.aadhar_no}
              isLabel
              label="Aadhar Number"
              sx={{ colors: "white" }}
              size="small"
              disabled
            />
          </Grid>
          <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
            <InputComponent
              value={selectedData.user_name}
              isLabel
              label="User Name"
              sx={{ colors: "white" }}
              size="small"
              disabled
            />
          </Grid>
          <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
            <InputComponent
              value={selectedData.no_of_chits}
              isLabel
              label="No of Chits"
              sx={{ colors: "white" }}
              size="small"
              disabled
            />
          </Grid>
          <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
            <div
              style={{
                position: "absolute",
                bottom: "24px",
                right: "24px",
              }}
            >
              <TouchButton text={"Next"} onClick={handleNextPage} />
            </div>
          </Grid>
        </Grid>
      )}
      {currentPage === 1 && (
        <Grid
          container
          padding={2}
          marginTop={2}
          gap={2}
          sx={{
            height: "65vh",
            overflowY: "scroll",
            scrollbarWidth: "none",
            msOverflowStyle: "none",
            "&::-webkit-scrollbar": {
              width: "0",
            },
          }}
        >
          <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
            <DropDown
              isSearch
              isLabel
              label="Chit No"
              value={chitId}
              onChange={handleSelectChit}
              data={mainTypes}
            />
          </Grid>
          {chitDetails && (
            <>
              <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                <InputComponent
                  value={chitDetails.active_status}
                  isLabel
                  label="Chit Status"
                  sx={{ colors: "white" }}
                  size="small"
                  disabled
                />
              </Grid>
              <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                <InputComponent
                  value={chitDetails.amount}
                  isLabel
                  label="Chit Value"
                  sx={{ colors: "white" }}
                  size="small"
                  disabled
                />
              </Grid>
              <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                <InputComponent
                  value={chitDetails.future_dues}
                  isLabel
                  label="Amount Pending"
                  sx={{ colors: "white" }}
                  size="small"
                  disabled
                />
              </Grid>
              <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                <InputComponent
                  value={chitDetails.duration}
                  isLabel
                  label="Total Duration"
                  sx={{ colors: "white" }}
                  size="small"
                  disabled
                />
              </Grid>
              <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                <InputComponent
                  value={chitDetails.remaining_duration}
                  isLabel
                  label="Remaining Duration"
                  sx={{ colors: "white" }}
                  size="small"
                  disabled
                />
              </Grid>
              <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                <InputComponent
                  value={chitStatus}
                  isLabel
                  label="Active Status"
                  sx={{ colors: "white" }}
                  size="small"
                  disabled
                />
              </Grid>
            </>
          )}
          <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
            <div
              style={{
                position: "absolute",
                bottom: "24px",
                right: "24px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                right: "0px",
                padding: "0.5rem",
                width: "100%",
              }}
            >
              <TouchButton text={"Cancel"} onClick={onClose} error/>
              <TouchButton text={"Previous"} onClick={handlePrevPage} />
            </div>
          </Grid>
        </Grid>
      )}
    </Grid>
  );
}
