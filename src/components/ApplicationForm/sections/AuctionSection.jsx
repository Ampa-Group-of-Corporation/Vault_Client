import React, { memo } from "react";
import InputComponent from "../../InputComponent";
import DateComponent from "../../DateComponent";
import TimeComponent from "../../TimeComponent";
import TableComponent from "../../TableComponent";
import Helpers from "../../../utills/Helpers";
import FieldGrid, { FieldGridItem } from "../components/FieldGrid";

const AuctionSection = ({ selected, pathname, selectedData, groupedData, loadingRedux }) => {
  if (!["/auction/future", "/auction/completed"].includes(pathname)) {
    return null;
  }

  return (
    <>
      {selected === "auction_basic_details" && (
        <FieldGrid>
          <FieldGridItem>
            <InputComponent
              isLabel
              label="Chit Id"
              size="small"
              value={selectedData?.[0]?.chit_id || selectedData?.chit_id || ""}
              disabled
            />
          </FieldGridItem>

          <FieldGridItem>
            <InputComponent
              isLabel
              label="Amount"
              size="small"
              value={Helpers.priceFormate(
                selectedData?.[0]?.amount || selectedData?.amount || 0,
              )}
              disabled
            />
          </FieldGridItem>

          <FieldGridItem>
            <DateComponent
              label="Auction Date"
              size="small"
              value={
                selectedData?.[0]?.auction_date ||
                selectedData?.auction_date ||
                ""
              }
              disabled
            />
          </FieldGridItem>

          <FieldGridItem>
            <TimeComponent
              timeLabel="Auction Time"
              value={
                selectedData?.[0]?.groupDetails?.auction_time ||
                selectedData?.groupDetails?.auction_time ||
                ""
              }
              disabled
            />
          </FieldGridItem>
        </FieldGrid>
      )}

      {selected === "participants_details" && (
        <TableComponent
          heading={groupedData?.participants_heading}
          rows={groupedData?.participants}
          loading={loadingRedux}
        />
      )}

      {selected === "auction_rejected_tender" && (
        <TableComponent
          heading={groupedData?.rejected_heading}
          rows={groupedData?.rejected}
          loading={loadingRedux}
        />
      )}

      {selected === "special_member_list" && pathname === "/auction/completed" && (
        <TableComponent
          heading={groupedData?.special_member_heading?.[0]}
          rows={groupedData?.special_members}
          loading={loadingRedux}
        />
      )}
    </>
  );
};

export default memo(AuctionSection);
