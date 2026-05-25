import React, { memo, useState, useCallback } from "react";
import { Grid, Box } from "@mui/material";
import InputComponent from "../../InputComponent";
import DateComponent from "../../DateComponent";
import TimeComponent from "../../TimeComponent";
import TableComponent from "../../TableComponent";
import DropDown from "../../DropDown";
import RangeSlider from "../../RangeSlider";
import FileUpload from "../../FileUpload";
import TouchButton from "../../Buttons/TouchButton";
import FieldGrid, { FieldGridItem } from "../components/FieldGrid";
import Helpers from "../../../utills/Helpers";
import CheckBoxComponent from "../../CheckBoxComponent";
import { GoPlusCircle } from "react-icons/go";
import { IoArrowBackCircle } from "react-icons/io5";
import moment from "moment";
import instance from "../../../utills/instance";
import { font_color } from "../../../utills/style";

// ---------------------------------------------------------------------------
// Reusable inline error span — matches original yellow Garet style
// ---------------------------------------------------------------------------
const FieldError = ({ message }) =>
  message ? (
    <span
      style={{
        color: "#f3de05",
        margin: 0,
        letterSpacing: 1.5,
        fontSize: 10,
        fontWeight: 600,
        fontFamily: "Garet",
        lineHeight: 1,
        display: "block",
        marginTop: 4,
      }}
    >
      {message} *
    </span>
  ) : null;

// ---------------------------------------------------------------------------
// Reusable GST hint line
// ---------------------------------------------------------------------------
const GstHint = () => (
  <p
    style={{
      color: font_color,
      fontSize: 10,
      fontFamily: "garet",
      fontWeight: "600",
      padding: 1,
      marginTop: 10,
    }}
  >
    [ Include SGST + CGST Amount ]
  </p>
);

const GroupSection = ({
  selected,
  selectedData,
  editGroupCreation,
  setEditGroupCreation,
  editApplication,
  errorValidation = {},
  setErrorValidation,
  taxData,
  setTaxData,
  recentTaxDetails,
  loadingRedux,
  local,
  // auction
  sliderValue,
  setSliderValue,
  // tax add/edit toggle
  isAddTaxDetailsOpen,
  setIsAddTaxDetailsOpen,
  addTaxDetails,
  // deposit (all read-only)
  account_no,
  deposit_amount,
  deposit_date,
  deposit_bank_name,
  deposit_type,
  maturity_date,
  // roc
  rocData,
  setRocData,
  handlePreviewed,
  handleFileChange,
}) => {
  const [nextAuctionDate, setNextAuctionDate] = useState("");

  const clearError = useCallback(
    (name) => {
      if (!errorValidation[name]) return;

      setErrorValidation((prev) => {
        const next = { ...prev };
        delete next[name];
        if (name === "commencement_date") delete next["next_auction_date"];
        return next;
      });
    },
    [errorValidation, setErrorValidation],
  );
  const handleGroupChange = useCallback(
    (event) => {
      const { name, value } = event.target;
      setEditGroupCreation((prev) => ({ ...prev, [name]: value }));
      clearError(name);
    },
    [clearError, setEditGroupCreation],
  );

  const handleTaxChange = useCallback(
    (event) => {
      const { name, value } = event.target;
      setTaxData((prev) => ({ ...prev, [name]: value }));
      clearError(name);
    },
    [clearError, setTaxData],
  );

  const handleRocChange = useCallback(
    (event) => {
      const { name, value } = event.target ?? event; // DropDown may pass object
      setRocData?.((prev) => ({ ...prev, [name]: value }));
      clearError(name);
    },
    [clearError, setRocData],
  );

  const handleTimeChange = useCallback(
    (value) => {
      setEditGroupCreation((prev) => ({ ...prev, auction_time: value }));
      clearError("auction_time");
    },
    [clearError, setEditGroupCreation],
  );

  // ── Commencement date (triggers API + local fallback) ─────────────────────

  const fetchSecondAuctionDate = useCallback(
    async (date) => {
      const payload = {
        duration: editGroupCreation.duration,
        chit_id: editGroupCreation.chit_id,
        amount: editGroupCreation.amount,
        group_id: editGroupCreation.group_id,
        bid_range: editGroupCreation?.bid_range,
        auction_time: editGroupCreation?.auction_time,
      };
      try {
        const response = await instance.post(
          `/getSecondAuctionDate?commencement_date=${date}`,
          payload,
        );
        if (response.status === 200) {
          setNextAuctionDate(
            new Date(response.data[1]?.auction_date).toISOString(),
          );
        }
      } catch (e) {
        console.error("fetchSecondAuctionDate:", e);
      }
    },
    [editGroupCreation],
  );

  const handleCommencement = useCallback(
    (event) => {
      const { value } = event?.target ?? {};
      if (!value) {
        setErrorValidation((prev) => ({
          ...prev,
          commencement_date: "Commencement date is required",
          termination_date: "Termination date is required",
          next_auction_date: "Next auction date is required",
        }));
        return;
      }
      clearError("commencement_date");
      clearError("termination_date");
      clearError("next_auction_date");
      const fallback = moment(value).isValid()
        ? moment(value).add(1, "months").utcOffset("+05:30").toISOString()
        : "";
      setNextAuctionDate(fallback);
      fetchSecondAuctionDate(value);
      setEditGroupCreation((prev) => ({ ...prev, commencement_date: value }));
    },
    [
      clearError,
      fetchSecondAuctionDate,
      setEditGroupCreation,
      setErrorValidation,
    ],
  );

  // ── Tax add/edit helpers ──────────────────────────────────────────────────

  const handleAddTaxDetailsOpen = useCallback(
    () => setIsAddTaxDetailsOpen?.(true),
    [setIsAddTaxDetailsOpen],
  );

  const handleCloseTaxDetails = useCallback(
    () => setIsAddTaxDetailsOpen?.(false),
    [setIsAddTaxDetailsOpen],
  );

  if (selected === "group_basic_details") {
    return (
      <FieldGrid>
        <FieldGridItem>
          <InputComponent
            label="Branch"
            isLabel
            size="small"
            name="branch"
            value={editGroupCreation?.branch || ""}
            error={!!errorValidation?.branch}
            helperText={errorValidation?.branch}
          />
        </FieldGridItem>

        <FieldGridItem>
          <InputComponent
            label="Chit ID"
            isLabel
            size="small"
            name="chit_id"
            value={editGroupCreation?.chit_id || ""}
            error={!!errorValidation?.chit_id}
            helperText={errorValidation?.chit_id}
          />
        </FieldGridItem>

        <FieldGridItem>
          <InputComponent
            label="Amount"
            isLabel
            size="small"
            name="amount"
            value={Helpers.priceFormate(editGroupCreation?.amount)}
          />
        </FieldGridItem>

        <FieldGridItem>
          <InputComponent
            label="Duration Type"
            isLabel
            size="small"
            name="duration_type"
            value={editGroupCreation?.duration_type || ""}
          />
        </FieldGridItem>

        <FieldGridItem xs={12} sm={12} md={12} lg={12} xl={12}>
          <InputComponent
            label="Duration"
            isLabel
            size="small"
            name="duration"
            value={editGroupCreation?.member || ""}
          />
        </FieldGridItem>

        {/* Checkboxes */}
        <FieldGrid>
          <FieldGridItem>
            <CheckBoxComponent
              checkLabel="Group Fee"
              name="is_group_fee"
              checked={!!editGroupCreation?.is_group_fee}
              onChange={() =>
                setEditGroupCreation((prev) => ({
                  ...prev,
                  is_group_fee: !prev.is_group_fee,
                }))
              }
              size="small"
              disabled={[true]}
              index={0}
            />
          </FieldGridItem>

          <FieldGridItem>
            <CheckBoxComponent
              checkLabel="Transfer Fee"
              name="is_transferfee"
              checked={!!editGroupCreation?.is_transferfee}
              onChange={() =>
                setEditGroupCreation((prev) => ({
                  ...prev,
                  is_transferfee: !prev.is_transferfee,
                }))
              }
              size="small"
              disabled={[true]}
              index={0}
            />
          </FieldGridItem>
        </FieldGrid>

        <FieldGridItem>
          <DateComponent
            label="Commencement Date"
            name="commencement_date"
            value={editGroupCreation?.commencement_date || ""}
            onChange={handleCommencement}
          />
          <FieldError message={errorValidation?.commencement_date} />
        </FieldGridItem>
        <FieldGridItem>
          <DateComponent
            label="Termination Date"
            name="termination_date"
            value={editGroupCreation?.termination_date || nextAuctionDate || ""}
          />
          <FieldError message={errorValidation?.termination_date} />
        </FieldGridItem>
        <FieldGridItem>
          <InputComponent
            label="Members"
            isLabel
            size="small"
            name="member"
            value={editGroupCreation?.member || ""}
          />
        </FieldGridItem>

        <FieldGridItem>
          <InputComponent
            label="Monthly Due"
            isLabel
            size="small"
            name="monthly_due"
            value={editGroupCreation?.monthly_due || ""}
          />
        </FieldGridItem>
      </FieldGrid>
    );
  }
  if (selected === "tax_details") {
    return (
      <div>
        {/* Add / back controls */}
        <Grid
          container
          spacing={2}
          sx={{ width: "100%" }}
          p={1}
          mt={-2}
          ml={-1}
        >
          <Grid item xl={6} lg={6} md={6} sm={12} xs={12} ml={25}>
            {isAddTaxDetailsOpen ? (
              <div>
                <TouchButton
                  text="Save"
                  onClick={addTaxDetails}
                  style={{ float: "right", marginTop: 0, marginLeft: 2 }}
                />
                <IoArrowBackCircle
                  onClick={handleCloseTaxDetails}
                  style={{ float: "right" }}
                  size={30}
                  color="#ffff"
                  cursor="pointer"
                />
              </div>
            ) : editApplication?.updated_tax ? (
              <GoPlusCircle
                onClick={handleAddTaxDetailsOpen}
                style={{ float: "right" }}
                size={25}
                color="#ffff"
                cursor="pointer"
              />
            ) : null}
          </Grid>
        </Grid>

        {/* Tax input fields */}
        <Grid container spacing={2} p={3}>
          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
            <DateComponent
              label="Tax Announcement Date"
              name="tax_announcement_date"
              value={taxData?.tax_announcement_date || ""}
              onChange={handleTaxChange}
            />
          </Grid>

          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
            <InputComponent
              label="Group Fee"
              isLabel
              size="small"
              name="group_fee_amt"
              disabled={!editGroupCreation?.is_group_fee}
              value={taxData?.group_fee_amt || ""}
              number
              onChange={handleTaxChange}
              errorMessage={errorValidation?.group_fee_amt}
            />
          </Grid>

          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
            <InputComponent
              label="Transfer Fee"
              isLabel
              size="small"
              name="transfer_fee_amt"
              disabled={!editGroupCreation?.is_transferfee}
              value={taxData?.transfer_fee_amt || ""}
              number
              onChange={handleTaxChange}
              errorMessage={errorValidation?.transfer_fee_amt}
            />
          </Grid>

          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
            <InputComponent
              label="GST for Group Fee"
              isLabel
              size="small"
              name="group_gst_amt"
              disabled={!editGroupCreation?.is_group_fee}
              value={taxData?.group_gst_amt || ""}
              number
              onChange={handleTaxChange}
              errorMessage={errorValidation?.group_gst_amt}
            />
            <GstHint />
          </Grid>

          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
            <InputComponent
              label="GST for Transfer"
              isLabel
              size="small"
              name="transfer_gst_amt"
              disabled={!editGroupCreation?.is_transferfee}
              value={taxData?.transfer_gst_amt || ""}
              number
              onChange={handleTaxChange}
              errorMessage={errorValidation?.transfer_gst_amt}
            />
            <GstHint />
          </Grid>
        </Grid>

        {/* History table — only visible in add mode */}
        {isAddTaxDetailsOpen && (
          <TableComponent
            heading={local?.heading}
            rows={recentTaxDetails}
            loading={loadingRedux}
            sort="desc"
          />
        )}
      </div>
    );
  }

  // =========================================================================
  // TAB: auction_details
  // =========================================================================
  if (selected === "auction_details") {
    return (
      <Grid container spacing={2} p={3}>
        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
          <TimeComponent
            timeLabel="Auction Time"
            value={editGroupCreation?.auction_time || ""}
            onChange={handleTimeChange}
          />
        </Grid>

        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
          <DateComponent
            label="Next Auction Date"
            name="next_auction_date"
            value={
              nextAuctionDate || editGroupCreation?.next_auction_date || ""
            }
          />
          <FieldError message={errorValidation?.next_auction_date} />
        </Grid>

        {/* <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
          <RangeSlider
            rangeLabel="Bid Range"
            sliderValue={sliderValue ?? editGroupCreation?.bid_range}
            onChange={(event, newValue) =>
              setSliderValue?.(newValue ?? editGroupCreation?.bid_range)
            }
          />
        </Grid> */}
      </Grid>
    );
  }

  // =========================================================================
  // TAB: group_deposit_details
  // =========================================================================
  if (selected === "group_deposit_details") {
    return (
      <Grid container spacing={2} p={3}>
        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
          <InputComponent
            label="Account Number"
            isLabel
            size="small"
            value={account_no || ""}
            disabled
          />
        </Grid>

        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
          <InputComponent
            label="Deposit Amount"
            isLabel
            size="small"
            value={deposit_amount || ""}
            disabled
          />
        </Grid>

        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
          <InputComponent
            label="Deposit Date"
            isLabel
            size="small"
            value={
              deposit_amount && deposit_date
                ? moment(deposit_date).format("DD-MM-YYYY")
                : ""
            }
            disabled
          />
        </Grid>

        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
          <InputComponent
            label="Deposit Bank"
            isLabel
            size="small"
            value={deposit_bank_name || ""}
            disabled
          />
        </Grid>

        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
          <InputComponent
            label="Deposit Type"
            isLabel
            size="small"
            value={deposit_type || ""}
            disabled
          />
        </Grid>

        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
          <InputComponent
            label="Maturity Date"
            isLabel
            size="small"
            value={
              maturity_date ? moment(maturity_date).format("DD-MM-YYYY") : ""
            }
            disabled
          />
        </Grid>
      </Grid>
    );
  }

  // =========================================================================
  // TAB: group_roc_details
  // =========================================================================
  if (selected === "group_roc_details") {
    return (
      <Grid container spacing={2} p={3}>
        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
          <DropDown
            isLabel
            label="Registration Office"
            isSearch
            data={local?.registrationOffice}
            name="registration_office_name"
            value={rocData?.registration_office_name || ""}
            onChange={handleRocChange}
            error={errorValidation?.registration_office_name}
          />
        </Grid>

        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
          <DropDown
            isLabel
            label="Nearest Police Station"
            isSearch
            data={local?.nearestPolice}
            name="nearest_police_station"
            value={rocData?.nearest_police_station || ""}
            onChange={handleRocChange}
            error={errorValidation?.nearest_police_station}
          />
        </Grid>

        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
          <InputComponent
            label="PSO No"
            isLabel
            numericspl
            size="small"
            name="pso_no"
            value={rocData?.pso_no || ""}
            onChange={handleRocChange}
            errorMessage={errorValidation?.pso_no}
          />
        </Grid>

        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
          <DateComponent
            label="PSO Date"
            name="pso_date"
            value={rocData?.pso_date || ""}
            onChange={handleRocChange}
            error={!!errorValidation?.pso_date}
          />
          <FieldError message={errorValidation?.pso_date} />
        </Grid>

        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
          <InputComponent
            label="Registration No"
            isLabel
            numericspl
            size="small"
            name="registration_no"
            value={rocData?.registration_no || ""}
            onChange={handleRocChange}
            errorMessage={errorValidation?.registration_no}
          />
        </Grid>

        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
          <DateComponent
            label="Registration Date"
            name="registration_date"
            value={rocData?.registration_date || ""}
            onChange={handleRocChange}
            error={!!errorValidation?.registration_date}
          />
          <FieldError message={errorValidation?.registration_date} />
        </Grid>

        {/* PSO Document upload */}
        <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
          <Box
            sx={{
              display: "flex",
              flexDirection: { xs: "column", sm: "row" },
              alignItems: { xs: "stretch", sm: "flex-end" },
              gap: 2,
            }}
          >
            <FileUpload
              labels={["PSO Document"]}
              data={rocData}
              onFileChange={handleFileChange}
              formType="roc_file"
              errorText={errorValidation?.pso_doc}
            />
            {editApplication?.rocDetails?.length > 0 && (
              <TouchButton
                text="View"
                onClick={() => handlePreviewed?.("pso_docs")}
                sx={{ width: { xs: "100%", sm: "auto" } }}
              />
            )}
          </Box>
        </Grid>

        {/* Registration Document upload */}
        <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
          <Box
            sx={{
              display: "flex",
              flexDirection: { xs: "column", sm: "row" },
              alignItems: { xs: "stretch", sm: "flex-end" },
              gap: 2,
            }}
          >
            <FileUpload
              labels={["Registration Document"]}
              data={rocData}
              onFileChange={handleFileChange}
              formType="roc_file"
              errorText={errorValidation?.registration_doc}
            />
            {editApplication?.rocDetails?.length > 0 && (
              <TouchButton
                text="View"
                onClick={() => handlePreviewed?.("roc_docs")}
                sx={{ width: { xs: "100%", sm: "auto" } }}
              />
            )}
          </Box>
        </Grid>
      </Grid>
    );
  }

  return null;
};

export default memo(GroupSection);
