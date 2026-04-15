import React, { useEffect, useState } from "react";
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
import { useSelector } from "react-redux";
import { getResourceCode } from "../../redux/resourceSlice";

const Completed = () => {
  const [allAuctions, setAllAuctions] = useState([]);
  const [chits, setChits] = useState([]);
  const [selectedAuctionWinner, setSelectedAuctionWinner] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [currentRowPage, setCurrentRowPage] = useState(5);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [winnerDetails, setWinnerdetails] = useState([]);
  const [specialMember, setSpecialMember] = useState([]);
  const [getAllParticipants, setGetAllParticipants] = useState([]);
  const [rejectedParticipants, setRejectedParticipants] = useState([]);
  const getAllGroups = useSelector((state) =>
    getResourceCode(state, "getGroups"),
  );
  const gridRef = React.useRef();

  const getAllChits = async () => {
    setLoading(true);
    try {
      const response = await instance.get("getAllChits");
      if (response.status === 200) {
        setChits(response.data);
      }
    } catch (e) {
      console.log("eeeee", e);
    } finally {
      setLoading(false);
    }
  };

  const getAllAuctions = async () => {
    try {
      const response = await instance.get(
        `getAllAuctions?is_completed=true&limit=1000`,
      );
      if (response.status === 200) {
        setAllAuctions(response.data.data);
      }
    } catch (error) {
      toast.error("something went to wrong!");
    }
  };
  useEffect(() => {
    getAllChits();
    getAllAuctions();
  }, []);

  const [selectedAuctionPayload, setSelectedAuctionPayload] = useState({
    auction_no: "",
    ins_no: "",
    chit_id: "",
  });
  const [selectedAuctionDetails, setSelectedAuctionDetails] = useState({
    chit_id: "",
    auction_no: "",
  });
  const [loading, setLoading] = useState(false);
  const [dropDownValue, setDropDownValue] = useState("");
  const [hoverIndex, setHoverIndex] = useState(null);

  const getSelectedAuctionDetails = async (data) => {
    const { chit_id, auction_no } = data;
    setSelectedAuctionDetails({ chit_id, auction_no });
    setLoading(true);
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
        // setSelectedAuction(response.data);
        setSelectedAuctionWinner(response.data);
        setLoading(false);
      }
    } catch (error) {
      toast.error("something went to wrong!");
    }
  };
  const getrejectedParticipants = async () => {
    setLoading(true);
    const { chit_id, auction_no, ins_no } = selectedAuctionPayload;
    try {
      const response = await instance.get(
        `fetchRejectedAuctionApplications?chit_id=${chit_id}&ins_no=${ins_no}&auction_no=${auction_no}`,
      );
      if (response.status === 200) {
        setRejectedParticipants(response.data);
        setLoading(false);
      }
    } catch (error) {
      console.log("error:", error);
    }
  };
  const getAllParticipantDetails = async () => {
    setLoading(true);
    try {
      const response = await instance.get(
        `getAllParticipants?chit_id=${selectedAuctionWinner?.chit_id}&auction_no=${selectedAuctionWinner?.auction_no}`,
      );
      if (response.status === 200) {
        setGetAllParticipants(response?.data);
        // setselectedBidAmount(response?.data);
        setLoading(false);
      }
    } catch (error) {
      console.log("error while fetching data--==>", error);
    }
  };
  const getAuctionWinnersDetail = async () => {
    setLoading(true);
    try {
      const response = await instance.get(
        `getAuctionWinner?chit_id=${selectedAuctionDetails?.chit_id}&auction_no=${selectedAuctionDetails?.auction_no}`,
      );
      if (response.status === 200) {
        setWinnerdetails(response.data);
        setLoading(false);
      }
    } catch (error) {
      console.log("error while fecthing winner detail..");
    }
  };

  const getSpecialMemberList = async () => {
    setLoading(true);
    try {
      const response = await instance.get(
        `getspecialAuctionList?chit_id=${selectedAuctionDetails?.chit_id}&auction_no=${selectedAuctionDetails?.auction_no}`,
      );
      if (response?.data?.data && response?.data?.data?.length > 0) {
        setSpecialMember(response?.data?.data);
      }
    } catch (error) {
      console.log("error while fecthing winner detail..");
    } finally {
      setLoading(false);
    }
  };

  const filteredData = allAuctions.filter((e) => {
    const test = dropDownValue
      ? e.chit_id?.toLowerCase().includes(dropDownValue?.toLowerCase())
      : true;
    return test;
  });

  const getAuctionItem = (row) =>
    filteredData?.find((item) => row === item.auction_id);

  const latestListHead = [
    {
      id: 1,
      head: "updatedAt",
      change: () => "S.No",
      transform: (value, index) => {
        const serialNo = (currentPage - 1) * currentRowPage + index + 1;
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

  const handleCurrentPage = (currentPage) => {
    setCurrentPage(currentPage);
  };
  const handleCurrentRowPage = (currentPage) => {
    setCurrentRowPage(currentPage);
  };
  const handlePageChange = (newPage) => {
    setCurrentPage(newPage);
    handleCurrentPage(newPage);
  };

  const handleRowsPerPageChange = (newRowsPerPage) => {
    setRowsPerPage(newRowsPerPage);
    setCurrentPage(1);
    handleCurrentRowPage(newRowsPerPage);
  };

  console.log(selectedAuctionWinner, "selectedAuctionWinner");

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
                    data={chits}
                    isSearch
                    value={dropDownValue}
                    testid="dropdown-component"
                    onChange={(e) => {
                      setLoading(true);
                      if (e.target.value) {
                        setTimeout(() => {
                          setLoading(false);
                          setDropDownValue(e.target.value);
                        }, 300);
                      }
                    }}
                  />
                </Grid>
                <Grid
                  item
                  xl={8}
                  lg={8}
                  md={8}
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
                      onClick={() => setDropDownValue("")}
                      text={"Reset"}
                    />
                  </div>
                </Grid>
              </Grid>
              <Box sx={{ paddingTop: "8px" }}>
                <TableComponent
                  heading={heading}
                  rows={filteredData}
                  openModal
                  selectedData={getSelectedAuctionDetails}
                  getTotalPage={handleCurrentPage}
                  getTotalRowPage={handleCurrentRowPage}
                  onPageChange={handlePageChange}
                  onRowsPerPageChange={handleRowsPerPageChange}
                  initialCurrentPage={currentPage}
                  initialRowsPerPage={rowsPerPage}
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
                configrationText={"auction_details_created"}
                hoverIndex={hoverIndex}
                setHoverIndex={setHoverIndex}
                selectedData={selectedAuctionWinner}
                modalForm
                groupedData={groupedValues}
              />
            </>
          )}
        </>
        {loading && <Loader />}
      </Card>
    </div>
  );
};

export default Completed;
