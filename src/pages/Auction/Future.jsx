import { Box, Button, Card, Grid, Typography } from "@mui/material";
import React, { useEffect, useState } from "react";
import DropDown from "../../components/DropDown";
import InputComponent from "../../components/InputComponent";
import { background_color } from "../../utills/style";
import TableComponent from "../../components/TableComponent";
import { instance } from "../../utills/instance";
import ApplicationForm from "../../components/ApplicationForm";
import { FaAddressCard, FaUser } from "react-icons/fa";
import { GiWallet } from "react-icons/gi";
import { PiWalletFill } from "react-icons/pi";
import { MdFamilyRestroom } from "react-icons/md";
import Loader from "../../components/loader/Loader";
import TabComponent from "../../components/Tabs/TabComponent";
import Helpers from "../../utills/Helpers";
import { toast } from "react-toastify";
import moment from "moment";
import TouchButton from "../../components/Buttons/TouchButton";
import ModalComponent from "../../components/ModalComponent";
import { IoIosArrowBack } from "react-icons/io";
import Cookies from "universal-cookie";
import dayjs from "dayjs";
import AuctionWinnerDetails from "../../components/AuctionWinnerDetails";
import { useDispatch, useSelector } from "react-redux";
import { fetchDynamicResource } from "../../redux/resourceSlice";


const Future = () => {
  // const [selectedChit, setSelectedChit] = useState(false);
  const [hoverIndex, setHoverIndex] = useState(null);
  // const [selectedBidAmount, setselectedBidAmount] = useState([]);
  const [selectedAuction, setSelectedAuction] = useState(false);
  const [allAuctions, setAllAuctions] = useState([]);
  const [getAllParticipants, setGetAllParticipants] = useState([]);
  const getAllChits = useSelector(
      (state) => state.resource.globalStore.getAllChits
    );
  const [selectedRowData, setSelectedRowData] = useState([]);
  const dispatch = useDispatch()
  // Helpers.sequenceNumber(filteredData.length)
  const [todayParticipants, setTodayParticipant] = useState([]);
  // console.log("selectedAuction------=>",selectedAuction)
  const [selectedAuctionDetails, setSelectedAuctionDetails] = useState({
    chit_id: "",
    auction_no: "",
  });
  const [condition, setCondition] = useState([]);
  const [style, setStyle] = useState({});
  const [winner, setWinner] = useState([]);
  // console.log('selectedAuction before  ----=>',selectedAuction)
  const[todayAuctionBidAmount,setTodayAuctionAmount]=useState(false)
  const [confirmationModal, setConfirmationModal] = useState(false);
  const [todayAuctions, setTodayAuctions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [dropDownValue, setDropDownValue] = useState("");
  const [todayAuctionDropDownValue, setTodayAuctionDropDownValue] =
    useState("");
  const [auctionHall, setAuctionHall] = useState(false);
  const [selectedTab, setSelectedTab] = useState(0);
  const [selectedAuctionPayload, setSelectedAuctionPayload] = useState({
    auction_no: "",
    ins_no: "",
    chit_id: "",
  });
  const [fetchTodayAuctionParticipant, setFetchAuctionParticipant] = useState(
    []
  );
  const [test, setTest] = useState(false);
  const [auctionInstallmentSummary, setAuctionInstallmentSummary] = useState(
    []
  );
  const [rejectConfirmation, setRejectConfirmation] = useState(false);

  const [todayParticipantPayload, setTodayParticipantPayload] = useState(
  //   {
  //   auction_no: "",
  //   ins_no: "",
  //   chit_id: "",
  // }
  false
);
const [rejectedParticipants, setRejectedParticipants] = useState([]);
const [winnerDetails, setWinnerdetails] = useState([]);
const [state, setState] = useState(false);
const [openWinner, setOpenWinner] = useState(false);
const [removeConfirmation, setRemoveConfirmation] = useState(false);
const [disSelect, setDisSelect] = useState(false);

  const heading = [
    { id: 1, head: "auction_id", change: (e) => "S.No" },
    { id: 2, head: "chit_id" },
    { id: 3, head: "auction_no" },
    {
      id: 4,
      head: "auction_date",
      transform: (e) => {
        return moment(e).format("DD-MM-YYYY");
      },
    },
    {
      id: 5,
      head: "auction_status",
      transform: (e) => Helpers.toCapitalize(e),
    },
    // { id: 6, head: "auction_winner" },
    // { id: 7, head: "bid_amount" },
    // { id: 8, head: "price_amount" },
    // { id: 9, head: "amount" },
    // { id: 10, head: "company_commission" },
    // { id: 11, head: "ins_devidened" },
  ];
  
  const allAuctionsHeading = [
    {
      id: 1,
      head: "auction_id",
      change: (e) => "S.No",
    },
    { id: 2, head: "applicant_id" },
    { id: 3, head: "chit_id" },
    // { id: 4, head: "auction_no" },
    { id: 4, head: "full_name" },
    { id: 6, head: "lot_no" },

    {
      id: 5,
      head: "installment_dues",
      change: (e) => "Due Status",
      transform: (e) => {
        const approvedInstallment = e?.find(
          (item) => item.ins_approval_status === "final_level_approved"
        );
        return approvedInstallment ? "Paid" : "Pending";     
       },    
      },
    // { id: 6, head: "ins_paid",change:(e)=>"status" },
  ];

  const auctionsParticipantHeading = [
    {
      id: 1,
      head: "_id",
      change: (e) => "S.No",
      //   ,transform:(e,i)=>{
      //     return(
      //     <div style={{display:'flex'}}>
      //  <CheckBoxComponent size={"small"}/> {i}</div>
      //  )}
    },
    { id: 2, head: "applicant_id" },
    { id: 3, head: "chit_id" },
    { id: 4, head: "branch" },
    { id: 5, head: "auction_no" },
    { id: 6, head: "full_name" },
    { id: 8, head: "lot_no" },
    // {
    //   id: 6,
    //   head: "ins_paid",
    //   change: (e) => "Eligibility",
    //   transform: (e) => (e ? Helpers.toCapitalize(e) : "-"),
    // },
    { id: 7, head: "bid_amount" },
  ];

  const getSelectedTodayAuctionDetails = async (data) => {
    const { chit_id, auction_no } = data;
    setSelectedAuctionDetails({ chit_id, auction_no });
    setLoading(true);
    try {
      // setSelectedAuctionPayload({
      //   ...selectedAuctionPayload,
      //   auction_no: data.auction_no,
      //   chit_id: data.chit_id,
      //   ins_no: data.auction_no,
      // });
      const response = await instance.get(
        `getSelectedAuction?auction_no=${data.auction_no}&chit_id=${data.chit_id}`
      );
      if (response.status === 200) {
        // setSelectedAuction(response.data);
        setLoading(false);
        setTodayAuctionAmount(response.data)
      }
    } catch (error) {
      toast.error("something went to wrong!");
    }
  };

console.log("todayAuctionBidAmount======>",todayAuctionBidAmount)
  // const handleBidAmountChange = (e, index) => {
  //   // const newParticipants = [...selectedBidAmount];
  //   console.log('selectedAuction while calling inside  the table input ----=>',selectedAuction)
  //   const newParticipants = [...getAllParticipants];
  //   const newStyles = { ...style };
  //   const newConditions = [...condition];
  //   if (newParticipants[index]?.participant_id) {
  //     const bidAmount = Number(e.target.value);
  //     newParticipants[index].bid_amount = e.target.value;      
  //     if (bidAmount <selectedAuction?.groupDetails.min_bid_amount) {
  //       newStyles[index] = "red";
  //     } 
  //     else if (bidAmount > selectedAuction?.groupDetails.max_bid_amount) {
  //       newStyles[index] = "red";
  //     } else {
  //       newStyles[index] = "green";
  //     }
  //     setStyle(newStyles);

  //     const prize_amount =
  //       bidAmount > 0 ? Number(newParticipants[index].amount) - bidAmount : 0;
  //     newParticipants[index].prize_amount = String(prize_amount);
  //     setCondition(newConditions);
  //     // setselectedBidAmount(newParticipants);
  //     setGetAllParticipants(newParticipants);
  //   }
  // };
  const handleBidAmountChange = (e, index) => {
    console.log('selectedAuction while calling inside the table input ----=>', selectedAuction);
  
    const newParticipants = [...getAllParticipants];
    const newStyles = { ...style };
    const newConditions = [...condition];
  
    if (newParticipants[index]?.participant_id) {
      const bidAmount = Number(e.target.value);
      newParticipants[index].bid_amount = e.target.value;
  
      const todayMinBidAmount = todayAuctionBidAmount?.groupDetails?.min_bid_amount || 0;
      const todayMaxBidAmount = todayAuctionBidAmount?.groupDetails?.max_bid_amount || Infinity;
  
      const selectedMinBidAmount = selectedAuction?.groupDetails?.min_bid_amount || 0;
      const selectedMaxBidAmount = selectedAuction?.groupDetails?.max_bid_amount || Infinity;
  
      let styleColor = "green"; 
  
      if (bidAmount < todayMinBidAmount || bidAmount > todayMaxBidAmount) {
        styleColor = "red";
      }
  
      if (bidAmount < selectedMinBidAmount || bidAmount > selectedMaxBidAmount) {
        styleColor = "red";
      }if(bidAmount===0){
        styleColor="none"
      }
  
      newStyles[index] = styleColor;
      setStyle(newStyles);
  
      const participantAmount = Number(newParticipants[index].amount) || 0;
      const prize_amount = bidAmount > 0 ? participantAmount - bidAmount : 0;
      newParticipants[index].prize_amount = String(prize_amount);
  
      setCondition(newConditions);
      setGetAllParticipants(newParticipants);
    }
  };
  
  const findauctionWinner = () => {
    if (getAllParticipants?.length === 0) {
      return { max: 0, winner_details: null };
    }

    return getAllParticipants?.reduce(
      (result, participant) => {
        const bidAmount = Number(participant?.bid_amount || 0);
        if (bidAmount > Number(result.max)) {
          result.max = bidAmount;
          result.winner_details = participant;
        }
        return result;
      },
      { max: 0, winner_details: null }
    );
  };



  const handleSubmit = () => {
    setWinner(findauctionWinner());
    setConfirmationModal(true);
  };
  const calCompanyCommission = () => {
    return (
      winner?.winner_details?.bid_amount *
      (selectedAuction?.company_commission / 100)
    );
  };
  const createAuctionWinner = async () => {
    console.log("auctionInstallmentSummary====>",auctionInstallmentSummary)
    const installmentRes = auctionInstallmentSummary?.filter(
      (r) => r?.applicant_id === winner?.winner_details?.applicant_id
    );

    if (installmentRes[0]?.installment_dues?.length === 0) {
      toast.error("Installement is  not paid");
      return;
    }
    const ins_due = installmentRes[0]?.installment_dues[0]?.ins_due;
    if (winner?.winner_details?.applicant_id) {
      for (let i = 0; i <= getAllParticipants?.length; i++) {
        if (
          winner?.winner_details?.applicant_id ===
          getAllParticipants[i]?.applicant_id
        ) {
          getAllParticipants[i].is_winner = true;
        }
      }
    }
    const payload = {
      participant_details: getAllParticipants,
      ...winner?.winner_details,
      winner_status: "Winner created",
      created_by: "gowtham", // need to change
      chit_amount: winner?.winner_details?.amount,
      company_commission: Math.round(calCompanyCommission()),
      total_dividend: Math.round(
        winner?.winner_details?.bid_amount - calCompanyCommission()
      ),
      dividend_per_person: Math.round(
        (winner?.winner_details?.bid_amount - calCompanyCommission()) /
          selectedAuction?.groupDetails?.member
      ),
      updated_by: "raj",
      ins_due: ins_due,
     
      net_dividend: Math.round(
        winner?.winner_details?.bid_amount - calCompanyCommission()
      ),
    };
    try {
      const response = await instance.post(`createAuctionWinner`, payload);
      if (response.status === 200) {
        toast.success(
          `${getAllParticipants[0]?.full_name} winner details updated!`
        );
        setConfirmationModal(false);
      }
    } catch (error) {
      console.log("error create the auction winner details---=>", error);
      toast.error("something went to wrong!");
    }
  };
  const getAuctionWinnersDetail = async () => {
    try {
      const response = await instance.get(
        `getAuctionWinner?chit_id=${selectedAuctionDetails?.chit_id}&auction_no=${selectedAuctionDetails?.auction_no}`
      );
      if (response.status === 200) {
        setWinnerdetails(response.data);
      }
    } catch (error) {
      console.log("error while fecthing winner detail..");
    }
  };

  const AuctionsHallHeading = [
    { id: 1, head: "participant_id", change: (e) => "S.No" },
    { id: 5, head: "applicant_id" },
    { id: 3, head: "chit_id" },
    { id: 4, head: "auction_no" },
    { id: 6, head: "full_name" },
    { id: 9, head: "lot_no" },
    {
      id: 7,
      head: "bid_amount",
      transform: (e, index) => {
        return (
          <InputComponent
            noStyle
            number
            size={"small"}
            name={"bid_amount"}
            // value={selectedBidAmount[index]?.bid_amount}
            value={getAllParticipants[index]?.bid_amount || ""}
            style={{
              border: `2px solid ${style[index]}`,
            }}
            onChange={(e) => {
              handleBidAmountChange(e, index);
            }}
            helperText={
              condition[index] && "Amount must be 5% to 30% of the total."
            }
            error={!!condition[index]}
          />
        );
      },
    },
    {
      id: 8,
      head: "prize_amount",
      transform: (e, index) => {
        return (
          <InputComponent
            noStyle
            // number
            size={"small"}
            name={"prize_amount"}
            onChange={(e) => handleBidAmountChange(e, index)}
            // value={selectedBidAmount[index]?.prize_amount || ""}
            value={getAllParticipants[index]?.prize_amount || ""}
            helperText={
              condition[index] && "Amount must be 5% to 30% of the total."
            }
            error={!!condition[index]}
          />
        );
      },
    },
  ];

  // const [todayAuctionsData,setTodayAuctionData]=useState([])

  const getAllAuctions = async () => {
    setLoading(true);
    try {
      const response = await instance.get(`getAllAuctions?is_completed=false`);
      if (response.status === 200) {
        setAllAuctions(response.data);
        setLoading(false);
      }
    } catch (error) {
      toast.error("something went to wrong!");
    }
  };
  
  useEffect(() => {
   if (!getAllChits) {
     dispatch(fetchDynamicResource({ resourceType: "getAllChits" }));
    }
    getAllAuctions();
  }, []);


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
        `getSelectedAuction?auction_no=${data.auction_no}&chit_id=${data.chit_id}`
      );
      if (response.status === 200) {
        setSelectedAuction(response.data);
        setLoading(false);
      }
    } catch (error) {
      toast.error("something went to wrong!");
    }
  };
  const reset = () => {
    setSelectedAuction(false);
    // setSelectedAuctionPayload([])
   setSelectedAuction(false)

  };

  const filteredData = allAuctions.filter((e) => {
    const auctionFiltered = dropDownValue
      ? e.chit_id?.toLowerCase().includes(dropDownValue?.toLowerCase())
      : true;
    return auctionFiltered;
  });
  const todayAuctionFilterData = todayAuctions.filter((e) => {
    const auctionFiltered = todayAuctionDropDownValue
      ? e.chit_id
          ?.toLowerCase()
          .includes(todayAuctionDropDownValue?.toLowerCase())
      : true;
    return auctionFiltered;
  });

  const presentAuctions = allAuctions.filter(
    (e) => e.auction_status !== "Future" && e.auction_status !== "future"
  );

  const resetAuctionHall = () => {
    setTodayAuctions([]);
    setAuctionHall(false);
    setFetchAuctionParticipant([]);
    setState(false);
    // setSelectedAuctionPayload([])
  };

  // let filter_payload = "rejected_id";

  const getSelectedAuctionValidation = async (data = {}) => {
    setLoading(true);
    const { chit_id, auction_no, ins_no } = selectedAuctionPayload;
    try {
      // const response = await instance.get(
      //   `getAllApplicationByChitId?chit_id=${chit_id}&ins_no=${ins_no}&auction_no=${auction_no}&filter=${filter_payload}`
      // );
      console.log(
        "inside  the getSelectedAuctionValidation-->",
        selectedAuctionPayload,
        "data===>",
        data
      );
      const response = await instance.get(
        `fetchAuctionApplications?chit_id=${chit_id || data.chit_id}&ins_no=${
          ins_no || data.auction_no
        }&auction_no=${auction_no || data.auction_no}`
      );
      if (response.status === 200) {
        // if (todayAuctions.length > 0) {
        //   // alert(JSON.stringify(response.data))
        //   setFetchAuctionParticipant(response.data);
        // }
        setAuctionInstallmentSummary(response.data);
        setLoading(false);
      }
    } catch (error) {
      console.log("error:", error);
    }
  };
  
 

  console.log("todayParticipantPayload--=>",todayParticipantPayload,test)
  const getAllParticipantDetails = async (data = {}) => {
    // console.log(" inside getAllParticipantDetails", selectedAuction);
    try {
      const response = await instance.get(
        `getAllParticipants?chit_id=${
          selectedAuction?.chit_id || data.chit_id
        }&auction_no=${selectedAuction?.auction_no || data.auction_no}`
      );
      if (response.status === 200) {
        // if(todayAuctions.length>0){
        // setTodayParticipant(response.data)
        // }
        setGetAllParticipants(response?.data);
        // setselectedBidAmount(response?.data);
      }
    } catch (error) {
      console.log("error while fetching data--==>", error);
    }
  };
console.log("setGetAllParticipants",getAllParticipants)
  const auctionTab = [
    {
      id: 1,
      name: "All Members",
      // ,transform:()=>getAllParticipantDetails()
    },
    {
      id: 2,
      name: "Auctions Hall",
      // ,transform:()=>getAllParticipantDetails()
    },
  ];

  const selectedApplicantId = getAllParticipants?.map((e) => e.applicant_id);
  const validateSelectedParticipants = () => {
    const updatedSelectedRowData = selectedRowData.filter((row) => {
      if (selectedTab === 1) {
        setSelectedRowData([]);
      } else {
        return !selectedApplicantId.includes(row.applicant_id);
      }
    });
    return updatedSelectedRowData;
  };

  const removeSelectedParticipants = () => {
    const updatedSelectedRowData = selectedRowData.filter((row) =>
      selectedApplicantId.includes(row.applicant_id)
    );
    return updatedSelectedRowData;
  };

  const getrejectedParticipants = async () => {
    setLoading(true);
    const { chit_id, auction_no, ins_no } = selectedAuctionPayload;
    try {
      const response = await instance.get(
        `fetchRejectedAuctionApplications?chit_id=${chit_id}&ins_no=${ins_no}&auction_no=${auction_no}`
      );
      if (response.status === 200) {
        setRejectedParticipants(response.data);
        setLoading(false);
      }
    } catch (error) {
      console.log("error:", error);
    }
  };
  // const rejectedParticipantsDetails = rejectedParticipants
  //   ?.filter((data) => data?.rejected_id?.includes(data?.applicant_id))
  //   ?.map((data) => {
  //     if (Array.isArray(data.installment_dues)) {
  //       return { ...data, ...data.installment_dues[0] };
  //     }
  //   });
  // const participantsDetails = rejectedParticipants
  //   ?.filter((data) => data?.participants_id?.includes(data?.applicant_id))
  //   ?.map((data) => {
  //     if (Array.isArray(data.installment_dues)) {
  //       return { ...data, ...data.installment_dues[0] };
  //     }
  //   });

  const auction_details_arr = [
    {
      icon: (
        <FaUser size={hoverIndex === 0 ? 25 : 20} color="rgb(228, 187, 109)" />
      ),
      name: "auction_basic_details",
    },
    {
      icon: (
        <FaAddressCard
          size={hoverIndex === 1 ? 25 : 20}
          color="rgb(228, 187, 109)"
        />
      ),
      name: "participants_details",
      transform: () => getAllParticipantDetails(),
    },

    {
      icon: (
        <GiWallet
          size={hoverIndex === 2 ? 25 : 20}
          color="rgb(228, 187, 109)"
        />
      ),
      name: "winner_details",
      transform: () => getAuctionWinnersDetail(),
    },

    {
      icon: (
        <PiWalletFill
          size={hoverIndex === 3 ? 25 : 20}
          color="rgb(228, 187, 109)"
        />
      ),
      name: "auction_rejected_tender",
      transform: () => getrejectedParticipants(),
    },
    {
      icon: (
        <MdFamilyRestroom
          size={hoverIndex === 4 ? 25 : 20}
          color="rgb(228, 187, 109)"
        />
      ),
      name: "special_member_permissions",
    },
  ];

  const winner_heading = [
    // { id: 1, head: "winner_id", change: (e) => "S.No" },
    { id: 1, head: "full_name" },
    { id: 7, head: "lot_no" },
    { id: 2, head: "applicant_id" },
    // { id: 3, head: "chit_amount" },
    { id: 3, head: "prize_amount" },
    { id: 4, head: "net_dividend" },
    { id: 5, head: "net_due", transform: (e) => (e ? e : "0") },
    { id: 6, head: "winner_status" },
  ];
  const groupedValues = {
    participants: [...getAllParticipants],
    rejected: [...rejectedParticipants],
    rejected_heading: [...allAuctionsHeading],
    participants_heading: [...auctionsParticipantHeading],
    winner_heading: [...winner_heading],
    winner: [...winnerDetails],
  };


  const removeParticipant = async () => {
    try {
      const response = await instance.post(`removeParticipant`, {
        removeParticipants_data: removeSelectedParticipants(),
      });
      if (response.status === 200) {
        toast.success("Participant removed successfully");
        getAllParticipantDetails();
        getSelectedAuctionValidation();
        setSelectedRowData([]);
        setDisSelect(true);
        setRemoveConfirmation(false);
        setSelectedTab(0);
      }
    } catch (error) {
      console.log("error while removing the participant", error);
      toast.error("Something went to wrong!");
    }
  };
  const cookies = new Cookies();
  const role = cookies.get("emp_role");
  // let role = "manager";
  const [winnerStatus, setWinnerStatus] = useState(null);
  const auctionsAuthorityDecision = async () => {
    try {
      let {
        // applicant_id,
        // auction_no,
        // chit_id,
        // created_by,
        // full_name,
        winner_status,
        winner_id,
        // updated_by,
      } = winnerDetails[0];
      const { id } = selectedAuction;
      const payload = {
        ...winnerDetails[0],
        updated_by: role,
        created_by: role === "Associates-Auction" ? "Associates-Auction" : null, //need to change
        role,
        auction_id: id,
        is_completed:
          winnerStatus !== "Auction Rejected" && role === "Senior Manager-Auction"
            ? true
            : false,
      };
      if (winnerStatus === "Auction Rejected") {
        winner_status = "Auction Rejected";
      }
      if (role === "Associates-Auction" && winnerStatus !== "Auction Rejected") {
        winner_status = "Auction Created";
      } else if (role === "General Manager-Auction" && winnerStatus !== "Auction Reconsider") {
        winner_status = "auction_first_approval";
      } else if (role === "Senior Manager-Auction" && winnerStatus !== "Auction Rejected") {
        payload.auction_status = "completed";
        winner_status = "auction_final_approval";
      }
      const response = await instance.post(
        `/auctions/authority/decision?status=${winner_status}&winner_id=${winner_id}`,
        payload
      );
      if (response.status === 200) {
        getAuctionWinnersDetail();
        if (winnerStatus === "Auction Rejected") {
          setWinnerStatus("");
          setOpenWinner(false);
          toast.success("reject updated successfully");
        } else {
          toast.success("Decision updated successfully");
          setOpenWinner(false);
        }
      }
    } catch (error) {
      console.log("error while change the decision", error);
      toast.error("Something went to wrong!");
    }
  };

  const winnerRejected = () => {
    if (!winnerStatus) {
      setWinnerStatus("Auction Rejected");
    }
  };
  useEffect(() => {
    if (winnerStatus === "Auction Rejected") {
      auctionsAuthorityDecision();
    }
  }, [winnerStatus]);

  // const getTodayAuction = async () => {
  //   setLoading(true);
  //   // const { chit_id, auction_no, ins_no } = selectedAuctionPayload;
  //   try {
  //     // const response = await instance.get(
  //     //   `getAllApplicationByChitId?chit_id=${chit_id}&ins_no=${ins_no}&auction_no=${auction_no}&filter=${filter_payload}`
  //     // );
  //     const response = await instance.get(`fetchAuctionApplications?chit_id=MC9K/2024/0002&filter=applicant_id`);
  //     if (response.status === 200) {
  //       setAuctionInstallmentSummary(response.data);
  //       setLoading(false);
  //     }
  //   } catch (error) {
  //     console.log("error:", error);
  //   }
  // };
  const todayAuctionDetails = async () => {
    const text = "Ready to Start".split(" ").join("_");

    // setState(true)
    try {
      // moment(dateValue).format()
      const response = await instance.get(
        `getAllAuctions?auction_status=${text}`
      );
      if (response.status === 200) {
        // getSelectedAuctionDetails(res)
        // console.log("response in getaa------------=>",response.data)
        if(response.data.length===0){
          toast.error("No auctions available for today.")
        
        }
        setTodayAuctions(response.data);
       
      }
      // console.log("response...",response?.data[0])
    } catch (error) {
      console.log(
        "Error while fetching auction based on query parameters",
        error
      );
    }
  };
  // console.log("response auction-->",todayAuctions)

  // console.log("payload---=>",todayParticipantPayload)
  // useEffect(() => {
  //   if (todayAuctions.length) {
  //     getAllParticipantDetails(todayParticipantPayload);
  //     getSelectedAuctionValidation(todayParticipantPayload);
  //   }
  // }, [todayParticipantPayload.chit_id]);

  const rejectAuctionParticipant = async () => {
    try {
      // const response = await instance.post(
      //   `rejectAuctionParticipant?id=${selectedRowData[0].id}&auction_no=${selectedRowData[0].auction_no}`,
      //   { rejected_ids: filteredAplicantId }
      // );
      const payload = selectedRowData.map((row) => ({
        applicant_id: row.applicant_id,
        chit_id: row.chit_id,
        auction_no: row.auction_no,
        full_name: row.full_name,
        lot_no:row.lot_no,
        chit_amount: row.amount,
        bid_amount: row.bid_amount || 0,
        comment: "Tender rejected",
      }));

      const response = await instance.post(`rejectAuctionParticipant`, {
        reject_trender: payload,
      });
      if (response.status === 200) {
        getSelectedAuctionValidation(todayParticipantPayload);
        toast.success("Member Rejected  successfully");
        setSelectedRowData([]);
        setDisSelect(true);
        setRejectConfirmation(false);
      }
    } catch (error) {
      console.log("error while rejected member", error);
      toast.error("Something went to wrong!");
    }
  };
  const addMemberToHall = async () => {
    if (validateSelectedParticipants().length === 0) {
      return toast.error("Please select Members ");
    }
    const payload = validateSelectedParticipants()?.map((res) => {
      return {
        full_name: res?.full_name,
        lot_no:res?.lot_no,
        chit_id: res?.chit_id,
        auction_no: res?.auction_no,
        auction_date: res.auction_date,
        amount: res?.amount,
        max_bid_amount: 0,
        min_bid_amount: 0,
        bid_amount: res?.bid_amount ? res?.bid_amount : 0,
        prize_amount: 0,
        applicant_id: res?.applicant_id,
        branch: res?.branch,
      };
    });

    try {
      // const response = await instance.post(
      //   `moveAuctionParticipantIntoHall?id=${selectedRowData[0].id}&auction_no=${selectedRowData[0].auction_no}`,
      //   { participants_id: filteredAplicantId }
      // );
      const response = await instance.post(`moveAuctionParticipantIntoHall`, {
        participantsData: payload,
      });
      if (response.status === 200) {
        getSelectedAuctionValidation(todayParticipantPayload);
        toast.success("Member Moved   successfully");
        setSelectedRowData([]);
        setDisSelect(true);
        setSelectedTab(1);
        getAllParticipantDetails(todayParticipantPayload);
      }
    } catch (error) {
      console.log("error while Move member", error);
      toast.error("Something went to wrong!");
    }
  };

  // console.log("fetchTodayAuctionParticipant.length<=0",fetchTodayAuctionParticipant.length<0)
  // console.log("todayAuctions----=>",todayAuctions,selectedAuction)

  const getSelectedParticipantPayload = (data) => {
    console.log("data inside ",data?.auction_no)
    setTodayParticipantPayload(data
    //   {
    //   ...todayParticipantPayload,
    //   auction_no: data.auction_no,
    //   chit_id: data.chit_id,
    //   ins_no: data.auction_no,
    // }
  );
    getSelectedAuctionValidation({...data,ins_no:data.auction_no})
    getAllParticipantDetails(data)
    getSelectedTodayAuctionDetails(data)
  };
  // const testing = (data) => {
  //   console.log("data in callback function...", data);
  //   setTest(data);
  //   getSelectedAuctionValidation({...data,ins_no:data.auction_no})
  // };
  console.log("testing---=>", test);

  const directResetTodayAuction = () => {
    setTest(false);
    setTodayParticipantPayload(false)
  };

  return (
    <>
      <Card sx={{ background: background_color, padding: "12px" }}>
        {auctionHall ? (
          // || todayAuctions.length > 0
          // ||fetchTodayAuctionParticipant.length>0
          // ||selectedAuction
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
                  onClick={() => {
                    getAuctionWinnersDetail();
                    setOpenWinner(true);
                  }}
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
                  {/* <TouchButton
                    warning
                    text={"Remove participant"}
                    onClick={() => setRemoveConfirmation(true)}
                  /> */}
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
          </>
        ) : todayParticipantPayload ? (
          <>
            <AuctionWinnerDetails
              resetAuctionHall={directResetTodayAuction}
              auctionTab={auctionTab}
              setSelectedTab={setSelectedTab}
              selectedTab={selectedTab}
              allAuctionsHeading={allAuctionsHeading}
              auctionInstallmentSummary={auctionInstallmentSummary}
              getAllParticipants={getAllParticipants}
              setSelectedRowData={setSelectedRowData}
              selectedRowData={selectedRowData}
              setRejectConfirmation={setRejectConfirmation}
              addMemberToHall={addMemberToHall}
              AuctionsHallHeading={AuctionsHallHeading}
              disSelect={disSelect}
              setDisSelect={setDisSelect}
              handleSubmit={handleSubmit}

            />
          </>
        ) : selectedAuction ? (
          // &&fetchTodayAuctionParticipant.length<0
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

            <div
              style={{
                paddingTop: "27px",
                paddingLeft: "12px",
                float: "right",
              }}
            >
              <TouchButton
                success
                variant="contained"
                onClick={() => {
                  // alert("checking....")
                  // setLoading(true);
                  // setTimeout(() => {
                  // setLoading(false);
                  getAllParticipantDetails();
                  getSelectedAuctionValidation();
                  setAuctionHall(true);
                  // }, 300);
                }}
                text={"Update Bids"}
              />
            </div>
            <ApplicationForm
              data={auction_details_arr}
              hoverIndex={hoverIndex}
              setHoverIndex={setHoverIndex}
              goBackToTable={reset}
              resetBtn
              selectedData={selectedAuction}
              modalForm
              groupedData={groupedValues}
            />
          </>
        ) : todayAuctions.length > 0 ? (
          // &&selectedAuction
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
              <Typography
                variant="h6"
                textAlign={"center"}
                sx={{ color: "white" }}
              >
                Today Auctions Details
              </Typography>
            </Box>
            <br />
            <Grid container spacing={2}>
              <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                <DropDown
                  isLabel
                  label={"Chit Id"}
                  data={getAllChits}
                  isSearch
                  value={todayAuctionDropDownValue}
                  onChange={(e) => {
                    // setLoading(true);
                    if (e.target.value) {
                      // setTimeout(() => {
                      // setLoading(false);
                      setTodayAuctionDropDownValue(e.target.value);
                      // }, 300);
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
                  padding: "12px",
                }}
              >
                <div style={{ paddingTop: "27px" }}>
                  <TouchButton
                    warning
                    text={"Reset"}
                    onClick={() => setTodayAuctionDropDownValue("")}
                  />
                </div>
              </Grid>
            </Grid>
            <TableComponent
              heading={heading}
              rows={todayAuctionFilterData}
              openModal
              // selectedData={getSelectedAuctionDetails}
              selectedData={getSelectedParticipantPayload}
              // selectedData={testing}
              
            />
          </>
        ) : (
          <>
            <Grid container spacing={2}>
              <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                <DropDown
                  isLabel
                  label={"Chit Id"}
                  data={getAllChits}
                  isSearch
                  value={dropDownValue}
                  onChange={(e) => {
                    // setLoading(true);
                    if (e.target.value) {
                      // setTimeout(() => {
                      // setLoading(false);
                      setDropDownValue(e.target.value);
                      // }, 300);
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
                  padding: "12px",
                }}
              >
                <div style={{ paddingTop: "27px" }}>
                  {/* <Button
                    variant="contained"
                    sx={{
                      background: "#B2BEB5",
                      "&:hover": {
                        background: "#B2BEB5",
                      },
                    }}
                    onClick={() => setDropDownValue("")}
                  >
                    Reset
                  </Button> */}
                  <TouchButton
                    warning
                    text={"Reset"}
                    onClick={() => setDropDownValue("")}
                  />
                </div>
                <div style={{ paddingTop: "27px", paddingLeft: "12px" }}>
                  <TouchButton
                    success
                    variant="contained"
                    // onClick={() => setTodayAuctions(presentAuctions)}
                    onClick={todayAuctionDetails}
                    text={"Today Auctions"}
                  />
                </div>
              </Grid>
            </Grid>
            <Box sx={{ paddingTop: "8px" }}>
              <TableComponent
                heading={heading}
                rows={filteredData}
                openModal
                onClick={() => setState(true)}
                selectedData={getSelectedAuctionDetails}
              />
            </Box>
          </>
        )}
      </Card>
      {loading && <Loader />}
      <ModalComponent
        open={openWinner}
        width={500}
        title={"Winner Details"}
        // onClose={() => setOpenWinner(false)}
        rejectSubmit={winnerRejected}
        onClose={() => setOpenWinner(false)}
        selectedProp="auction_winner_details"
        selectedData={winnerDetails[0]}
        // groupedValues={selectedAuction}
        onSubmit={auctionsAuthorityDecision}
      />{" "}
      <ModalComponent
        open={confirmationModal}
        width={350}
        height={150}
        padding={"17px"}
        // text={`Confirm submission for this ${winner?.winner_details?.applicant_id} and ${winner?.winner_details?.full_name} ?`}
        text={
          <>
            Confirm submission for this{" "}
            <strong style={{ fontSize: "13px" }}>
              {winner?.winner_details?.applicant_id}
            </strong>
          </>
        }
        title={"Confirmation"}
        onClose={() => setConfirmationModal(false)}
        selectedProp="confirmation_modal"
        onSubmit={createAuctionWinner}
        // selectedData={winner?.winner_details}
      />
      <ModalComponent
        open={rejectConfirmation}
        width={350}
        height={150}
        padding={"17px"}
        // text={`Confirm submission for this ${winner?.winner_details?.applicant_id} and ${winner?.winner_details?.full_name} ?`}
        text={"Are you sure want reject this tender?"}
        title={"Reject Confirmation"}
        onClose={() => setRejectConfirmation(false)}
        selectedProp="confirmation_modal"
        onSubmit={rejectAuctionParticipant}
        // selectedData={winner?.winner_details}
      />
      <ModalComponent
        open={removeConfirmation}
        width={350}
        height={150}
        padding={"17px"}
        // text={`Confirm submission for this ${winner?.winner_details?.applicant_id} and ${winner?.winner_details?.full_name} ?`}
        text={"Are you sure want remove this participant?"}
        title={"Remove Participant Confirmation"}
        onClose={() => setRemoveConfirmation(false)}
        selectedProp="confirmation_modal"
        onSubmit={removeParticipant}
        // selectedData={winner?.winner_details}
      />
    </>
  );
};

export default Future;
