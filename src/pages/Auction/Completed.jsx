import React, { useEffect, useRef, useState } from "react";
import TableComponent from "../../components/TableComponent";
import { Box, Button, Card, Grid } from "@mui/material";
import DropDown from "../../components/DropDown";
import instance from "../../utills/instance";
import Loader from "../../components/loader/Loader";
import { toast } from "react-toastify";
import moment from "moment";
import { background_color } from "../../utills/style";
import ApplicationForm from "../../components/ApplicationForm";
import { MdAttachEmail, MdFamilyRestroom } from "react-icons/md";
import { PiWalletFill } from "react-icons/pi";
import { GiWallet } from "react-icons/gi";
import { FaAddressCard, FaUser } from "react-icons/fa";
import { IoIosArrowBack } from "react-icons/io";
import Helpers from "../../utills/Helpers";
import TouchButton from "../../components/Buttons/TouchButton";
import TooltipHover from "../../utills/Tooltip";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchDynamicResource,
  getResourceCode,
} from "../../redux/resourceSlice";
import DateComponent from "../../components/DateComponent";

const Completed = () => {
  const [allAuctions, setAllAuctions] = useState([]);
  const [totalPages, setTotalPages] = useState(1);
  const [selectedAuctionWinner, setSelectedAuctionWinner] = useState(false);
  const loadingRedux = useSelector((state) => state.resource.loading);
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [winnerDetails, setWinnerdetails] = useState([]);
  const [specialMember, setSpecialMember] = useState([]);
  const [getAllParticipants, setGetAllParticipants] = useState([]);
  const [rejectedParticipants, setRejectedParticipants] = useState([]);
  const getAllChits = useSelector((state) =>
    getResourceCode(state, "getAllChits"),
  );
  const dispatch = useDispatch();
  const gridRef = React.useRef();
  const [selectedAuctionPayload, setSelectedAuctionPayload] = useState({
    auction_no: "",
    ins_no: "",
    chit_id: "",
  });
  const [selectedAuctionDetails, setSelectedAuctionDetails] = useState({
    chit_id: "",
    auction_no: "",
  });
  const [dropDownValue, setDropDownValue] = useState("");
  const [dateFilter, setDateFilter] = useState("");
  const [hoverIndex, setHoverIndex] = useState(null);

  useEffect(() => {
    if (!getAllChits) {
      dispatch(fetchDynamicResource({ resourceType: "getAllChits" }));
    }
  }, [dispatch, getAllChits]);

  const sortedChit = getAllChits?.map((item, idx) => {
    return {
      id: idx + 1,
      name: item.name,
    };
  });

  const getSelectedAuctionDetails = async (data) => {
    const { chit_id, auction_no } = data;
    setSelectedAuctionDetails({ chit_id, auction_no });
    try {
      setSelectedAuctionPayload({
        ...selectedAuctionPayload,
        auction_no: data.auction_no,
        chit_id: data.chit_id,
        ins_no: data.auction_no,
      });
      const response = await instance.get(
        `getSelectedAuction?auction_no=${data.auction_no}&chit_id=${data.chit_id}`,
      );
      if (response.status === 200) {
        setSelectedAuctionWinner(response.data);
      }
    } catch (error) {
      toast.error("something went to wrong!");
    }
  };
  const getrejectedParticipants = async () => {
    const { chit_id, auction_no, ins_no } = selectedAuctionPayload;
    try {
      const response = await dispatch(
        fetchDynamicResource({
          resourceType: `fetchRejectedAuctionApplications?chit_id=${chit_id}&ins_no=${ins_no}&auction_no=${auction_no}`,
        }),
      );
      const data =
        Array.isArray(response?.payload?.data) &&
        response.payload.data.length > 0
          ? response.payload.data
          : [];
      setRejectedParticipants(data);
    } catch (error) {
      console.log("error:", error);
    }
  };
  const getAllParticipantDetails = async () => {
    try {
      const response = await dispatch(
        fetchDynamicResource({
          resourceType: `getAllParticipants?chit_id=${selectedAuctionWinner?.chit_id}&auction_no=${selectedAuctionWinner?.auction_no}`,
        }),
      );
      const data =
        Array.isArray(response?.payload?.data) &&
        response.payload.data.length > 0
          ? response.payload.data
          : [];
      setGetAllParticipants(data);
    } catch (error) {
      console.log("error while fetching data--==>", error);
    }
  };
  const getAuctionWinnersDetail = async () => {
    try {
      const response = await dispatch(
        fetchDynamicResource({
          resourceType: `getAuctionWinner?chit_id=${selectedAuctionDetails?.chit_id}&auction_no=${selectedAuctionDetails?.auction_no}`,
        }),
      );
      const data =
        Array.isArray(response?.payload?.data) &&
        response.payload.data.length > 0
          ? response.payload.data
          : [];
      setWinnerdetails(data);
    } catch (error) {
      console.log("error while fecthing winner detail..");
    }
  };

  const getSpecialMemberList = async () => {
    try {
      const response = await dispatch(
        fetchDynamicResource({
          resourceType: `specialAuctionRequestList?chit_id=${selectedAuctionDetails?.chit_id}&auction_no=${selectedAuctionDetails?.auction_no}`,
        }),
      );
      const data =
        Array.isArray(response?.payload?.data?.data) &&
        response.payload.data.data.length > 0
          ? response.payload.data.data
          : [];
      setSpecialMember(data);
    } catch (error) {
      console.log("error while fecthing winner detail..");
    }
  };

  const fetchData = async (page, limit) => {
    try {
      const chitNo = dropDownValue;
      const date = moment(dateFilter)
        .add(5, "hours")
        .add(30, "minutes")
        .toISOString();
      const query = new URLSearchParams();
      query.append("page", page);
      query.append("limit", limit);
      if (chitNo) query.append("chit_id", chitNo);
      if (date) query.append("auction_date", date);
      const response = await dispatch(
        fetchDynamicResource({
          resourceType: `getAllAuctions?is_completed=true&${query.toString()}`,
        }),
      );
      const data =
        Array.isArray(response?.payload?.data?.data) &&
        response.payload.data.data.length > 0
          ? response.payload.data.data
          : [];
      setAllAuctions(data);
      setTotalPages(response?.payload?.data?.totalPages ?? 0);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  const handleRowsPerPage = (event) => {
    const newLimit = Number(event.target.value);
    setRowsPerPage(newLimit);
    setCurrentPage(1);
  };

  const onPageChange = (newPage) => {
    setCurrentPage(newPage);
  };

  const prevFetchKey = useRef(null);

  useEffect(() => {
    const fetchKey = JSON.stringify({
      page: currentPage,
      limit: rowsPerPage,
      chitNo: dropDownValue,
      date: dateFilter,
    });

    if (fetchKey === prevFetchKey.current) return;
    prevFetchKey.current = fetchKey;
    fetchData(currentPage, rowsPerPage);
  }, [currentPage, rowsPerPage, dropDownValue, dateFilter]);

  const getAuctionItem = (row) =>
    allAuctions?.find((item) => row === item.auction_id);

  const latestListHead = [
    {
      id: 1,
      head: "updatedAt",
      change: () => "S.No",
      transform: (value, index) => {
        const serialNo = (currentPage - 1) * rowsPerPage + index + 1;
        return (
          <div onClick={(event) => event.stopPropagation()}>
            <span>{serialNo}</span>
          </div>
        );
      },
    },
  ];

  const heading = [
    ...latestListHead,
    { id: 2, head: "chit_id" },
    { id: 3, head: "auction_no" },
    { id: 4, head: "auction_winner" },
    {
      id: 5,
      head: "auction_id",
      change: () => "Auction Date",
      transform: (row) => {
        const auctionItem = getAuctionItem(row);
        return !auctionItem?.delayed_auction_date
          ? moment(auctionItem?.auction_date).format("DD-MM-YYYY")
          : "-";
      },
    },
    {
      id: 6,
      head: "auction_id",
      change: () => "Delayed Auction Date",
      transform: (row) => {
        const auctionItem = getAuctionItem(row);
        return auctionItem?.delayed_auction_date
          ? moment(auctionItem.delayed_auction_date).format("DD-MM-YYYY")
          : "-";
      },
    },
    { id: 7, head: "auction_status" },
  ];

  useEffect(() => {
    if (gridRef?.current) {
      gridRef.current.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [rowsPerPage, currentPage]);

  const auction_details_arr = [
    {
      icon: (
        <TooltipHover
          title={"Auction Basic Details"}
          icon={
            <FaUser
              size={hoverIndex === 0 ? 25 : 20}
              color="rgb(228, 187, 109)"
            />
          }
        />
      ),
      name: "auction_basic_details",
    },
    ...(selectedAuctionWinner?.auction_no !== 1
      ? [
          {
            icon: (
              <TooltipHover
                title={"Participants Details"}
                icon={
                  <FaAddressCard
                    size={hoverIndex === 1 ? 25 : 20}
                    color="rgb(228, 187, 109)"
                  />
                }
              />
            ),
            name: "participants_details",
            transform: () => getAllParticipantDetails(),
          },
          {
            icon: (
              <TooltipHover
                title={"Winner Details"}
                icon={
                  <GiWallet
                    size={hoverIndex === 2 ? 25 : 20}
                    color="rgb(228, 187, 109)"
                  />
                }
              />
            ),
            name: "winner_details",
            transform: () => getAuctionWinnersDetail(),
          },
          {
            icon: (
              <TooltipHover
                title={"Auction Rejected Tender"}
                icon={
                  <PiWalletFill
                    size={hoverIndex === 3 ? 25 : 20}
                    color="rgb(228, 187, 109)"
                  />
                }
              />
            ),
            name: "auction_rejected_tender",
            transform: () => getrejectedParticipants(),
          },
          {
            icon: (
              <TooltipHover
                title={"Special Member List"}
                icon={
                  <MdFamilyRestroom
                    size={hoverIndex === 4 ? 25 : 20}
                    color="rgb(228, 187, 109)"
                  />
                }
              />
            ),
            name: "special_member_list",
            transform: () => getSpecialMemberList(),
          },
        ]
      : [
          {
            icon: (
              <TooltipHover
                title={"Auction Intimation Details"}
                icon={
                  <MdAttachEmail
                    size={hoverIndex === 0 ? 25 : 20}
                    color="rgb(228, 187, 109)"
                  />
                }
              />
            ),
            name: "auction_intimation_details",
          },
        ]),
  ];

  const reset = () => {
    setSelectedAuctionWinner(false);
  };
  const allAuctionsHeading = [
    {
      id: 1,
      head: "reject_id",
    },
    { id: 2, head: "applicant_id" },
    { id: 3, head: "chit_id" },
    { id: 4, head: "lot_no" },
    { id: 5, head: "full_name" },
    {
      id: 6,
      head: "reject_reason",
    },
  ];
  const auctionsParticipantHeading = [
    {
      id: 1,
      head: "participant_id",
    },
    { id: 2, head: "lot_no" },
    { id: 3, head: "chit_id" },
    { id: 4, head: "branch" },
    { id: 5, head: "auction_no" },
    { id: 6, head: "full_name" },
    { id: 7, head: "bid_amount" },
  ];
  const winner_heading = [
    { id: 1, head: "full_name" },
    { id: 7, head: "auction_no" },
    { id: 2, head: "lot_no" },
    { id: 3, head: "prize_amount" },
    { id: 4, head: "bid_amount" },
    { id: 5, head: "total_dividend" },
    { id: 6, head: "winner_status" },
  ];
  const specialMemberHeading = [
    {
      id: 1,
      head: "id",
      transform: (_, i) => {
        return i + 1;
      },
    },
    { id: 2, head: "chit_id" },
    { id: 3, head: "lot_no" },
    {
      id: 4,
      head: "ApplicationModal",
      transform: (e) => {
        return e ? e.full_name : "-";
      },
      change: () => "Full Name",
    },
    { id: 6, head: "auction_no" },
    { id: 5, head: "applicant_id" },
    { id: 7, head: "auction_message" },
  ];

  const groupedValues = {
    participants: [...getAllParticipants],
    rejected: [...rejectedParticipants],
    rejected_heading: [...allAuctionsHeading],
    participants_heading: [...auctionsParticipantHeading],
    winner_heading: [...winner_heading],
    winner: [...winnerDetails],
    special_member_heading: [specialMemberHeading],
    special_members: [...specialMember],
  };

  const handleReset = () => {
    setDropDownValue("");
    setDateFilter("");
  };

  return (
    <div className="scroll-to-top" ref={gridRef}>
      <Card sx={{ background: background_color, padding: "12px" }}>
        <>
          {!selectedAuctionWinner ? (
            <>
              <Grid container spacing={2}>
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                  <DropDown
                    isLabel
                    label={"Chit Id"}
                    data={sortedChit}
                    isSearch
                    value={dropDownValue}
                    testid="dropdown-component"
                    onChange={(e) => {
                      if (e.target.value) {
                        setTimeout(() => {
                          setDropDownValue(e.target.value);
                        }, 300);
                      }
                    }}
                  />
                </Grid>
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                  <DateComponent
                    label={"Auction Date"}
                    value={dateFilter}
                    onChange={(e) => {
                      if (e.target.value) {
                        setTimeout(() => {
                          setDateFilter(e.target.value);
                        }, 300);
                      }
                    }}
                  />
                </Grid>
                <Grid
                  item
                  xl={4}
                  lg={4}
                  md={4}
                  sm={12}
                  xs={12}
                  sx={{
                    display: "flex",
                    justifyContent: "flex-start",
                    alignItems: "center",
                  }}
                >
                  <div style={{ paddingTop: "27px" }}>
                    <TouchButton
                      error
                      variant="contained"
                      onClick={handleReset}
                      text={"Reset"}
                    />
                  </div>
                </Grid>
              </Grid>
              <Box sx={{ paddingTop: "8px" }}>
                <TableComponent
                  heading={heading}
                  rows={allAuctions}
                  openModal
                  selectedData={getSelectedAuctionDetails}
                  isPagination={true}
                  activePage={currentPage}
                  limit={rowsPerPage}
                  pageCount={totalPages}
                  handlePaginationPageChange={onPageChange}
                  handlePaginationRowsPerPageChange={handleRowsPerPage}
                  loading={loadingRedux}
                />
              </Box>
            </>
          ) : (
            <>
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
                onClick={reset}
              >
                Back
              </Button>
              <ApplicationForm
                configrationText={"auction_details_created"}
                data={auction_details_arr}
                hoverIndex={hoverIndex}
                setHoverIndex={setHoverIndex}
                selectedData={selectedAuctionWinner}
                modalForm
                groupedData={groupedValues}
              />
            </>
          )}
        </>
        {loadingRedux && <Loader />}
      </Card>
    </div>
  );
};

export default Completed;
