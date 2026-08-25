import { Box, Button, Card, Grid, Typography } from "@mui/material";
import React, { useEffect, useRef, useState } from "react";
import DropDown from "../../components/DropDown";
import InputComponent from "../../components/InputComponent";
import { background_color, font1, font2 } from "../../utills/style";
import TableComponent from "../../components/TableComponent";
import instance from "../../utills/instance";
import ApplicationForm from "../../components/ApplicationForm";
import { FaAddressCard, FaUser } from "react-icons/fa";
import { GiWallet } from "react-icons/gi";
import { PiWalletFill } from "react-icons/pi";
import { MdFamilyRestroom } from "react-icons/md";
import TabComponent from "../../components/Tabs/TabComponent";
import Helpers from "../../utills/Helpers";
import { toast } from "react-toastify";
import moment from "moment";
import TouchButton from "../../components/Buttons/TouchButton";
import ModalComponent from "../../components/ModalComponent";
import { IoIosArrowBack } from "react-icons/io";
import Cookies from "universal-cookie";
import AuctionWinnerDetails from "../../components/AuctionWinnerDetails";
import { useDispatch, useSelector } from "react-redux";
import {
  createDynamicResource,
  fetchDynamicResource,
  getResourceCode,
  updateDynamicResource,
} from "../../redux/resourceSlice";
import { useNavigate } from "react-router-dom";
import TooltipHover from "../../utills/Tooltip";
import html2canvas from "html2canvas";
import { useFlash } from "../../middleware/FlashContext";
import Loader from "../../components/loader/Loader";
import SpinWheel from "../../components/SpinWheel";
import LocalDatabase from "../../utills/LocalDatabase";
import Swal from "sweetalert2";

const auctionTab = [
  {
    id: 0,
    name: "All Members",
  },
  {
    id: 1,
    name: "Auctions Hall",
  },
  {
    id: 2,
    name: "By-Lot Auction",
  },
];

const Future = () => {
  const [hoverIndex, setHoverIndex] = useState(null);
  const [selectedAuction, setSelectedAuction] = useState(false);
  const [allAuctions, setAllAuctions] = useState([]);
  const [getAllParticipants, setGetAllParticipants] = useState();
  const [clearSelectionKey, setClearSelectionKey] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const getAllChits = useSelector((state) =>
    getResourceCode(state, "getAllChits"),
  );
  const [selectedRowData, setSelectedRowData] = useState([]);
  const dispatch = useDispatch();
  const [selectedAuctionDetails, setSelectedAuctionDetails] = useState({
    chit_id: "",
    auction_no: "",
  });
  const [condition, setCondition] = useState([]);
  const [style, setStyle] = useState({});
  const [winner, setWinner] = useState([]);
  const [todayAuctionBidAmount, setTodayAuctionAmount] = useState(null);
  const [confirmationModal, setConfirmationModal] = useState(false);
  const [bidConfirmationModal, setBidConfirmationModal] = useState(false);
  const [spinnerList, setSpinnerList] = useState([]);
  const [openSpinnerModal, setOpenSpinnerModal] = useState(false);
  const [todayAuctions, setTodayAuctions] = useState([]);
  const [isTodayAuction, setIsTodayAuction] = useState(false);
  const [loading, setLoading] = useState(false);
  const loadingRedux = useSelector((state) => state.resource.loading);
  const groups = useSelector((state) => getResourceCode(state, "getGroups"));
  const [dropDownValue, setDropDownValue] = useState("");
  const [todayAuctionDropDownValue, setTodayAuctionDropDownValue] =
    useState("");
  const [auctionHall, setAuctionHall] = useState(false);
  const STORAGE_KEY = "tab-selected-value";
  const [selectedTab, setSelectedTab] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved !== null ? Number(saved) : 0;
  });
  const [selectedIds, setSelectedIds] = useState(0);
  const [selectedAuctionPayload, setSelectedAuctionPayload] = useState({
    auction_no: "",
    ins_no: "",
    chit_id: "",
  });
  const initailBids = {
    min_bid_amount: 0,
    max_bid_amount: 0,
  };
  const [bidAmounts, setBidAmounts] = useState(initailBids);
  const gridRef = React.useRef();
  const [fetchTodayAuctionParticipant, setFetchAuctionParticipant] = useState(
    [],
  );
  const [test, setTest] = useState(false);
  const [auctionInstallmentSummary, setAuctionInstallmentSummary] = useState(
    [],
  );
  const [selectedData, setSelectedData] = useState(null);
  const [isRejectDialogOpen, setIsRejectDialogOpen] = useState(false);
  const [filterMonth, setFilterMonth] = useState(Number);
  const createRow = () => ({
    bid_amount: "",
    reject_reason: "",
  });
  const [rejectedSet, setRejectedSet] = useState([]);
  const [insufficientBid, setInsufficientBid] = useState(0);
  const [spinnerWinner, setSpinnerWinner] = useState({});
  const [rejectConfirmation, setRejectConfirmation] = useState(false);
  const disableInitialData = {
    rejection: false,
    addTohallMain: false,
    submit: false,
    addTohallLot: false,
  };
  const [disableBtn, setDisabelBtn] = useState(disableInitialData);
  const [todayParticipantPayload, setTodayParticipantPayload] = useState(false);
  const [rejectedParticipants, setRejectedParticipants] = useState([]);
  const [winnerDetails, setWinnerdetails] = useState([]);
  const [state, setState] = useState(false);
  const [openWinner, setOpenWinner] = useState(false);
  const [openDividendModal, setOpenDividendModal] = useState(false);
  const [removeConfirmation, setRemoveConfirmation] = useState(false);
  const [disSelect, setDisSelect] = useState(false);
  const { isFlashing, triggerFlash } = useFlash();
  const [currentPage, setCurrentPage] = useState(1);
  const [currentRowPage, setCurrentRowPage] = useState(10);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [disabledTabs, setDisabledTabs] = useState([]);
  const [specialAuctionRequests, setSpecialAuctionRequests] = useState([]);
  const [errorValidation, setErrorValidation] = useState({});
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

  useEffect(() => {
    setRejectedSet(
      Array.from({ length: selectedRowData.length }, () => createRow()),
    );
  }, [selectedRowData]);

  const handleRejectedChange = (index, e) => {
    const { name, value } = e.target;

    setErrorValidation((prev) => {
      const updated = { ...prev };

      if (value?.toString().trim()) {
        delete updated[`${index}.${name}`];
      }

      return updated;
    });

    setRejectedSet((prev) =>
      prev.map((item, i) =>
        i === index
          ? {
              ...item,
              [name]: value,
            }
          : item,
      ),
    );
  };

  const handleCloseRejectedReason = () => {
    setRejectedSet([]);
    setErrorValidation({});
    setIsRejectDialogOpen(false);
    setRejectConfirmation(false);
    setSelectedRowData([]);
    setClearSelectionKey((prev) => prev + 1);
  };

  const handleRowsPerPageChange = (newRowsPerPage) => {
    setRowsPerPage(newRowsPerPage);
    setCurrentPage(1);
    handleCurrentRowPage(newRowsPerPage);
  };

  const handleTabChange = (tabId) => {
    const currentChit = selectedAuctionPayload?.chit_id;
    const disabledForCurrentChit = disabledTabs?.[currentChit]?.includes(tabId);
    if (disabledForCurrentChit) {
      toast.warning("This tab is currently disabled");
      return;
    }

    setSelectedTab(tabId);
  };
  const getTabStyles = () => {
    const currentChit = selectedAuctionPayload?.chit_id;

    const disabledForCurrentChit = disabledTabs?.[currentChit] || [];

    return {
      "& .MuiTab-root:nth-of-type(1)": {
        opacity: disabledForCurrentChit.includes(0) ? 0.4 : 1,
        pointerEvents: disabledForCurrentChit.includes(0) ? "none" : "auto",
      },
      "& .MuiTab-root:nth-of-type(3)": {
        opacity: disabledForCurrentChit.includes(2) ? 0.4 : 1,
        pointerEvents: disabledForCurrentChit.includes(2) ? "none" : "auto",
      },
    };
  };

  const latestListHead = [
    {
      id: 1,
      head: "auction_date",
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
  ];

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, String(selectedTab));
  }, [selectedTab]);

  useEffect(() => {
    setSelectedTab(selectedTab);
  }, [selectedTab]);

  useEffect(() => {
    if (gridRef?.current) {
      gridRef.current.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [rowsPerPage, currentPage]);

  const dynamicHeight = spinnerList.length <= 8 ? spinnerList.length * 40 : 210;
  const rejectedIds = new Set(rejectedParticipants?.map((r) => r.applicant_id));

  const fetchNonRejectedMembers = auctionInstallmentSummary?.filter(
    (item) => !rejectedIds.has(item?.applicant_id),
  );
  const processedRows = auctionInstallmentSummary
    ?.filter((item) => {
      return (
        item.surety_type !== "undertaking" ||
        (item.surety_type === "undertaking" &&
          filterMonth > item.undertaking_months &&
          item.undertaking_months !== filterMonth)
      );
    })
    ?.map((row) => {
      const isPaid = row.installment_dues?.some(
        (due) => due.ins_paid === "paid" && due.ins_due,
      );
      return {
        ...row,
        checkboxProps: {
          checked: isPaid,
          disabled: true,
        },
      };
    });

  const openApplicationModel = (e) => {
    const specialRequestParticipants = auctionInstallmentSummary.filter((row) =>
      specialAuctionRequests.includes(row.applicant_id),
    );
    if (specialRequestParticipants?.[0]?.applicant_id !== e.applicant_id) {
      return;
    }
    setSelectedData(e);
    setIsRejectDialogOpen(true);
    setRejectedSet(Array.from({ length: 1 }, () => createRow()));
  };

  const auctionsParticipantHeading = [
    {
      id: 1,
      head: "applicant_id",
      change: (e) => "S.No",
      transform: (e, i) => {
        return i + 1;
      },
    },
    { id: 4, head: "branch" },
    { id: 3, head: "chit_id" },
    { id: 7, head: "lot_no" },
    { id: 5, head: "full_name" },
    { id: 6, head: "bid_amount" },
    { id: 2, head: "applicant_id" },
  ];

  useEffect(() => {
    if (
      winnerDetails?.[0]?.winner_status === "Auction Final Approved" &&
      role === "Senior Manager-Auction"
    ) {
      setOpenDividendModal(true);
    }
  }, [winnerDetails]);

  const getSelectedTodayAuctionDetails = async (data) => {
    const { chit_id, auction_no } = data;
    setSelectedAuctionDetails({ chit_id, auction_no });
    setLoading(true);
    try {
      const response = await instance.get(
        `getSelectedAuction?auction_no=${data.auction_no}&chit_id=${data.chit_id}`,
      );
      if (response.status === 200) {
        setTodayAuctionAmount(response.data);
        setBidAmounts({
          min_bid_amount: response.data?.groupDetails?.min_bid_amount || 0,
          max_bid_amount: response.data?.groupDetails?.max_bid_amount || 0,
        });
      }
    } catch (error) {
      toast.error("something went to wrong!");
    } finally {
      setLoading(false);
    }
  };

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

      const response = await dispatch(
        fetchDynamicResource({
          resourceType: "getSelectedAuction",
          params: {
            auction_no: data.auction_no,
            chit_id: data.chit_id,
          },
        }),
      );
      if (Object.keys(response?.payload.data).length > 0) {
        setSelectedAuction(response?.payload?.data);
        setTodayAuctionAmount(response?.payload?.data);
        setBidAmounts({
          min_bid_amount:
            response?.payload.data?.groupDetails?.min_bid_amount || 0,
          max_bid_amount:
            response?.payload.data?.groupDetails?.max_bid_amount || 0,
        });
        getSpecialAuctionList();
      }
    } catch (error) {
      toast.error("something went to wrong!");
    } finally {
      setLoading(false);
    }
  };

  const validateParticipant = (
    participant,
    todayAuctionBidAmount,
    selectedAuction,
  ) => {
    const bidAmount = Number(participant?.bid_amount) || 0;
    const participantAmount = Number(participant?.amount) || 0;

    const todayMinBidAmount =
      todayAuctionBidAmount?.groupDetails?.min_bid_amount || 0;
    const todayMaxBidAmount =
      todayAuctionBidAmount?.groupDetails?.max_bid_amount || Infinity;

    const selectedMinBidAmount =
      selectedAuction?.groupDetails?.min_bid_amount || 0;
    const selectedMaxBidAmount =
      selectedAuction?.groupDetails?.max_bid_amount || Infinity;

    let isInvalid = false;
    let styleColor = "green";

    if (!bidAmount || bidAmount === 0) {
      styleColor = "red";
      isInvalid = true;
    }

    if (
      bidAmount < todayMinBidAmount ||
      bidAmount > todayMaxBidAmount ||
      bidAmount < selectedMinBidAmount ||
      bidAmount > selectedMaxBidAmount
    ) {
      styleColor = "red";
      isInvalid = true;
    }

    const [minPercent, maxPercent] = (
      todayAuctionBidAmount?.groupDetails?.bid_range || "5-30"
    )
      .split("-")
      .map(Number);

    const minAllowed = (participantAmount * minPercent) / 100;
    const maxAllowed = (participantAmount * maxPercent) / 100;

    if (bidAmount < minAllowed || bidAmount > maxAllowed) {
      isInvalid = true;
    }

    const prize_amount = bidAmount > 0 ? participantAmount - bidAmount : 0;

    if (prize_amount === 0) {
      isInvalid = true;
    }

    return {
      styleColor,
      isInvalid,
      prize_amount: String(prize_amount),
    };
  };

  const isAuctionWinner = getAllParticipants?.some((item) => item.is_winner);

  const handleBidAmountChange = (e, index) => {
    const value = Number(e.target.value);

    if (role === "Senior Manager-Auction") {
      toast.error(`Kindly contact the authorized members of your team.`);
      return;
    }

    const newParticipants = [...getAllParticipants];
    const newStyles = { ...style };
    const newConditions = [...condition];

    const updateParticipant = (participant, i) => {
      const updated = {
        ...participant,
        bid_amount: value,
      };

      const { styleColor, isInvalid, prize_amount } = validateParticipant(
        updated,
        todayAuctionBidAmount,
        selectedAuction,
      );

      updated.prize_amount = prize_amount;

      newStyles[i] = styleColor;
      newConditions[i] = isInvalid;

      return updated;
    };

    if (newParticipants[index]?.is_by_lot) {
      // update ALL rows
      for (let i = 0; i < newParticipants.length; i++) {
        if (newParticipants[i]?.participant_id) {
          newParticipants[i] = updateParticipant(newParticipants[i], i);
        }
      }
    } else {
      // update SINGLE row
      if (newParticipants[index]?.participant_id) {
        newParticipants[index] = updateParticipant(
          newParticipants[index],
          index,
        );
      }
    }

    setStyle(newStyles);
    setCondition(newConditions);
    setGetAllParticipants(newParticipants);
  };

  useEffect(() => {
    if (getAllParticipants?.length > 0) {
      const newStyles = {};
      const newConditions = [];

      const updated = getAllParticipants.map((p, i) => {
        const { styleColor, isInvalid, prize_amount } = validateParticipant(
          p,
          todayAuctionBidAmount,
          selectedAuction,
        );

        newStyles[i] = styleColor;
        newConditions[i] = isInvalid;

        return { ...p, prize_amount };
      });

      setStyle(newStyles);
      setCondition(newConditions);
      setGetAllParticipants(updated);
    }
  }, [getAllParticipants?.length, todayAuctionBidAmount, selectedAuction]);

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
      { max: 0, winner_details: null },
    );
  };

  const AuctionsHallHeading = [
    {
      id: 1,
      head: "participant_id",
      // change: () => "S.No",
      // transform: (row, index) => {
      //   const serialNo = (currentPage - 1) * currentRowPage + index + 1;
      //   return (
      //     <div onClick={(event) => event.stopPropagation()}>
      //       <span>{serialNo}</span>
      //     </div>
      //   );
      // },
    },
    { id: 5, head: "applicant_id" },
    { id: 3, head: "chit_id" },
    { id: 4, head: "auction_no" },
    { id: 6, head: "full_name" },
    { id: 9, head: "lot_no" },
    {
      id: 7,
      head: "bid_amount",
      transform: (row, rowIndex) => {
        const realIndex = getAllParticipants.findIndex(
          (p) => p.participant_id === row?.participant_id,
        );
        return (
          <InputComponent
            key={row?.participant_id}
            disabled={role === "Senior Manager-Auction"}
            noStyle
            number
            size="small"
            name="bid_amount"
            value={getAllParticipants[realIndex]?.bid_amount ?? ""}
            style={{ border: `2px solid ${style[realIndex]}` }}
            onChange={(e) => handleBidAmountChange(e, realIndex)}
            error={!!condition[realIndex]}
          />
        );
      },
    },
    {
      id: 8,
      head: "prize_amount",
      transform: (row, rowIndex) => {
        const realIndex = getAllParticipants.findIndex(
          (p) => p.participant_id === row?.participant_id,
        );
        return (
          <InputComponent
            key={row?.participant_id}
            disabled={getAllParticipants[realIndex]?.is_by_lot}
            noStyle
            size="small"
            name="prize_amount"
            value={getAllParticipants[realIndex]?.prize_amount ?? ""}
            onChange={(e) => handleBidAmountChange(e, realIndex)}
            error={!!condition[realIndex]}
          />
        );
      },
    },
  ];

  const isWinnerDetils = winnerDetails?.[0];

  const handleSubmit = () => {
    if (!condition || condition.length === 0) {
      toast.error("No participants in the auction hall.");
      return;
    }

    const hasInvalidAmount = condition.some((c) => c === true);
    if (hasInvalidAmount) {
      Helpers.notifyError("Fill the correct amount...");
      return;
    }
    const winnerData = findauctionWinner();
    setWinner(winnerData);
    const highestBidAmount = winnerData.max;
    const sameBidParticipants = getAllParticipants.filter(
      (p) => Number(p.bid_amount) === highestBidAmount,
    );
    if (sameBidParticipants.length > 1) {
      setBidConfirmationModal(true);
      setSpinnerList(sameBidParticipants);
    } else {
      setConfirmationModal(true);
    }
  };

  const getAuctionIsWinner = async () => {
    setLoading(true);
    try {
      const response = await instance.get(
        `getAuctionWinner?chit_id=${selectedAuctionDetails?.chit_id}&auction_no=${selectedAuctionDetails?.auction_no}`,
      );
      if (response.status === 200) {
        const winnerData = response?.data;
        setWinnerdetails(winnerData);
        return winnerData;
      }
    } catch (error) {
      console.log("Error while fetching winner detail:", error);
    } finally {
      setLoading(false);
    }
  };
  const getSelectedAuctionValidation = async (data = {}) => {
    const { chit_id, auction_no, ins_no } = selectedAuctionPayload;
    setLoading(true);
    try {
      const response = await dispatch(
        fetchDynamicResource({
          resourceType: "fetchAuctionApplications",
          params: {
            chit_id: chit_id || data.chit_id,
            ins_no: auction_no || data.auction_no,
            auction_no: ins_no || data.auction_no,
          },
        }),
      );
      if (Array.isArray(response?.payload?.data)) {
        setAuctionInstallmentSummary(response?.payload?.data);
        setFilterMonth(auction_no || data.auction_no);
        getAllParticipantDetails(data);
        setLoading(false);
      }
    } catch (error) {
      console.log("error:", error);
    }
  };

  // const getAllAuctions = async () => {
  //   try {
  //     const response = await dispatch(
  //       fetchDynamicResource({
  //         resourceType: `getAllAuctions?is_completed=false&limit=1000000`,
  //       }),
  //     );
  //     const auctions = response?.payload?.data?.data || [];
  //     if (auctions.length > 0) {
  //       setAllAuctions(auctions);
  //     }
  //   } catch (error) {
  //     toast.error("something went to wrong!");
  //   }
  // };

  const getAllAuctions = async (page, limit) => {
    try {
      const chitNo = dropDownValue;
      const query = new URLSearchParams();
      query.append("page", page);
      query.append("limit", limit);
      if (chitNo) query.append("chit_id", chitNo);

      const response = await dispatch(
        fetchDynamicResource({
          resourceType: `getAllAuctions?is_completed=false&${query.toString()}`,
        }),
      );
      const data = response?.payload?.data?.data;
      setAllAuctions(data);
      setTotalPages(response?.payload?.data?.totalPages ?? 0);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  const todayAuctionDetails = async (page, limit) => {
    const text = "Ready to Start".split(" ").join("_");
    try {
      const chitNo = dropDownValue;
      const query = new URLSearchParams();
      query.append("page", page);
      query.append("limit", limit);
      if (chitNo) query.append("chit_id", chitNo);
      const response = await dispatch(
        fetchDynamicResource({
          resourceType: `getAllAuctions?auction_status=${text}&${query.toString()}`,
        }),
      );

      const data = Array.isArray(response?.payload?.data?.data)
        ? response.payload.data.data
        : [];

      // setAllAuctions(data);
      if (data.length === 0) {
        toast.error("No auctions available for today.");
        setIsTodayAuction(false);
        await getAllAuctions(page, limit);
      } else {
        setTodayAuctions(data);
        setIsTodayAuction(true);
        setTotalPages(response?.payload?.data?.totalPages || 0);
      }
    } catch (error) {
      console.error("Error fetching today auctions:", error);
    } finally {
      setIsTodayAuction(false);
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
    });

    if (fetchKey === prevFetchKey.current) return;
    prevFetchKey.current = fetchKey;
    if (isTodayAuction) {
      todayAuctionDetails(currentPage, rowsPerPage);
    } else {
      getAllAuctions(currentPage, rowsPerPage);
    }
  }, [currentPage, rowsPerPage, dropDownValue, isTodayAuction]);

  useEffect(() => {
    if (!getAllChits) {
      dispatch(fetchDynamicResource({ resourceType: "getAllChits" }));
    }
  }, [dispatch, getAllChits]);

  useEffect(() => {
    if (!groups) {
      dispatch(fetchDynamicResource({ resourceType: "getGroups" }));
    }
  }, [dispatch, groups]);

  const sortedChit = getAllChits?.map((item, idx) => {
    return {
      id: idx + 1,
      name: item.name,
    };
  });

  const getSpecialAuctionList = async () => {
    const { chit_id, auction_no } = selectedAuctionPayload;
    if (!chit_id && !auction_no) {
      return;
    }
    try {
      const response = await dispatch(
        fetchDynamicResource({
          resourceType: "specialAuctionRequestList",
          params: {
            chit_id: chit_id,
            auction_no: auction_no,
          },
        }),
      );

      if (
        response?.payload?.data?.data &&
        response?.payload?.data?.data.length > 0
      ) {
        const specialApplicantIds = response.payload.data.data
          .filter(
            (item) =>
              item.special_auction_request === true &&
              item.auction_no === auction_no &&
              item.chit_id === chit_id,
          )
          .map((item) => item.applicant_id);

        setSpecialAuctionRequests(specialApplicantIds);
        setSelectedRowData((prevData) => {
          const prevArray = Array.isArray(prevData) ? prevData : [];
          return prevArray.filter(
            (row) => !specialApplicantIds.includes(row.applicant_id),
          );
        });
      } else {
        setSpecialAuctionRequests([]);
      }
    } catch (error) {
      console.log("Error fetching special auction list:", error);
    }
  };

  const allAuctionsHeading = [
    {
      id: 1,
      head: "_id",
      change: (e) => "",
      noSort: true,
    },
    { id: 5, head: "lot_no" },
    { id: 4, head: "full_name" },
    { id: 3, head: "chit_id" },
    {
      id: 6,
      head: "installment_dues",
      change: (e) => "Due Status",
      transform: (e) => {
        const approvedInstallment = e?.find((item) => item.ins_paid === "paid");
        return approvedInstallment ? "Paid" : "Pending";
      },
    },
    {
      id: 2,
      head: "applicant_id",
      transform: (e) => {
        return specialAuctionRequests.includes(e)
          ? `Special Permission (${e})`
          : e;
      },
    },
  ];

  const rejectedAuctionsHeading = [
    {
      id: 1,
      head: "applicant_id",
      change: (e) => "S.No",
      transform: (e, i) => {
        return i + 1;
      },
    },
    { id: 2, head: "lot_no" },
    { id: 3, head: "full_name" },
    { id: 4, head: "chit_id" },
    {
      id: 5,
      head: "applicant_id",
    },
    {
      id: 6,
      head: "reject_reason",
    },
  ];

  const byLotHeading = [
    {
      id: 1,
      head: "_id",
      change: () => {
        return "";
      },
      noSort: true,
      // transform: (value, index) => {
      //   const serialNo = (currentPage - 1) * currentRowPage + index + 1;
      //   return (
      //     <div onClick={(event) => event.stopPropagation()}>
      //       <span>{serialNo}</span>
      //     </div>
      //   );
      // },
    },
    { id: 5, head: "lot_no" },
    { id: 4, head: "full_name" },
    { id: 3, head: "chit_id" },
    {
      id: 6,
      head: "installment_dues",
      change: (e) => "Due Status",
      transform: (e) => {
        const approvedInstallment = e?.some(
          (item) => item.ins_paid === "paid" && item.ins_due,
        );
        return approvedInstallment ? "Paid" : "Pending";
      },
    },
    {
      id: 2,
      head: "applicant_id",
      transform: (e) => {
        return specialAuctionRequests.includes(e)
          ? `Special Permission (${e})`
          : e;
      },
    },
  ];

  const handleSpecialPermissionSubmit = async (formData) => {
    let errorMessage = "";

    const payload = {
      lot_no: formData.lot_no,
      chit_id: selectedAuction?.chit_id,
      auction_attachments: formData.auction_attachments,
      auction_message: formData.auction_message,
    };

    const fieldLabels = {
      lot_no: "Member Name",
      chit_id: "Chit Id",
      auction_attachments: "Auction Attachment",
      auction_message: "Message to MD",
    };
    const missingFields = Object.entries(payload)
      .filter(([key, value]) => {
        if (Array.isArray(value)) return value.length === 0;
        return !value;
      })
      .map(([key]) => fieldLabels[key] || key);

    if (missingFields.length > 0) {
      errorMessage = `Please Fill: ${Helpers.transformString(missingFields.join(", "))}`;
      // return;
    }
    const fileData = Helpers.createFormData(payload);
    setLoading(true);
    try {
      const response = await dispatch(
        createDynamicResource({
          resourceType: "addSpecialParticipant",
          data: fileData,
          params: {
            applicant_id: formData.applicant_id,
            auction_no: selectedAuction?.auction_no,
          },
          headers: {
            "Content-Type": "multipart/form-data",
          },
          errorMessage: errorMessage,
        }),
      );

      if (response?.payload?.data?.status === 200) {
        getSelectedAuctionValidation();
        getSpecialAuctionList();
        setAuctionHall(true);
        getAuctionIsWinner();
        // setSelectedIds([]);
        getAllParticipantDetails();
      }
    } catch (error) {
      console.log("error while updating special permission:", error.message);
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setSelectedAuction(false);
  };

  const filteredData = allAuctions?.filter((e) => {
    const auctionFiltered = dropDownValue
      ? e.chit_id?.toLowerCase().includes(dropDownValue?.toLowerCase())
      : true;
    return auctionFiltered;
  });
  const data = filteredData?.filter(
    (e) =>
      e.chit_id === selectedAuction?.chit_id &&
      e.auction_id === selectedAuction?.auction_id,
  );
  const getAuctionWinnersDetail = async () => {
    setLoading(true);
    try {
      const response = await instance.get(
        `getAuctionWinner?chit_id=${selectedAuctionDetails?.chit_id}&auction_no=${selectedAuctionDetails?.auction_no}`,
      );
      if (response.status === 200) {
        const winnerData = response?.data;
        setWinnerdetails(winnerData);
        const item = data[0];
        if (role === "General Manager-Auction" && auctionHall === false) {
          setOpenWinner(
            item?.winner_status && !item?.is_auction_first_approved,
          );
          return;
        }
        if (role === "Senior Manager-Auction" && auctionHall === false) {
          setOpenWinner(
            item?.is_auction_first_approved && !item?.is_auction_final_approved,
          );
          return;
        }
        return winnerData;
      }
    } catch (error) {
      console.log("Error while fetching winner detail:", error);
    } finally {
      setLoading(false);
    }
  };

  const createAuctionWinner = async (data, props) => {
    if (role === "Senior Manager-Auction") return;
    const { winner_ss_url, ...rest } = data;
    const activeWinner = props === "SPINNER_BASED" ? rest?.winner : data;

    if (!activeWinner) {
      toast.error("No winner selected.");
      return;
    }

    const calCompanyCommission = Math.round(
      Number(activeWinner?.min_bid_amount),
    );

    const installmentRes = auctionInstallmentSummary?.filter(
      (r) => r?.applicant_id === activeWinner?.applicant_id,
    );

    if (installmentRes?.[0]?.installment_dues?.length === 0) {
      toast.error("Installment is not paid");
      return;
    }

    const ins_due = installmentRes?.[0]?.installment_dues?.[0]?.ins_due;

    const updatedParticipants = getAllParticipants.map((participant) => ({
      ...participant,
      min_bid_amount: bidAmounts.min_bid_amount,
      max_bid_amount: bidAmounts.max_bid_amount,
      is_winner: participant?.applicant_id === activeWinner?.applicant_id,
    }));

    const groupChitIds = auctionInstallmentSummary?.map((item) => item.chit_id);
    const isEmployeeEligible = groups?.find((r) =>
      groupChitIds.includes(r.chit_id),
    )?.is_employee_chit;

    const deductedCommission = isEmployeeEligible ? 0 : calCompanyCommission;
    const totalDividend = Math.round(
      Number(activeWinner?.bid_amount) - deductedCommission,
    );
    const lot_no = selectedAuction?.lot_no || activeWinner?.lot_no || "";
    const dividendPerPerson = Math.round(
      totalDividend / Number(todayAuctionBidAmount?.groupDetails?.member),
    );
    const roundOffDividend =
      Number(todayAuctionBidAmount?.groupDetails?.member) * dividendPerPerson;

    const payload = {
      participant_details: updatedParticipants,
      ...activeWinner,
      winner_status: "winner_created",
      lot_no,
      auction_status: "Auction waiting for Approval",
      created_by: role,
      chit_amount: Number(activeWinner?.amount),
      company_commission: deductedCommission,
      total_dividend: totalDividend,
      dividend_per_person: dividendPerPerson,
      updated_by: role,
      ins_due,
      net_dividend: totalDividend,
      min_bid_amount: bidAmounts.min_bid_amount,
      max_bid_amount: bidAmounts.max_bid_amount,
      dividend_round_off: Math.abs(roundOffDividend - totalDividend),
      rounding_status:
        roundOffDividend - totalDividend < 0
          ? "downwards"
          : roundOffDividend - totalDividend > 0
            ? "upwards"
            : "normal",
    };
    try {
      const response = await instance.post("createAuctionWinner", payload);
      const responseData = await response.config.data;
      const AuctionWinner = JSON.parse(responseData)?.participant_details;

      if (response.status === 200) {
        setBidAmounts(initailBids);

        AuctionWinner.forEach((e) => {
          if (e.is_winner) {
            toast.success(`${e?.full_name} winner details updated!`);
          }
        });
        const winnerDetails = await getAuctionWinnersDetail();
        const winner_id = winnerDetails?.find(
          (r) => r.applicant_id === activeWinner?.applicant_id,
        )?.winner_id;

        // ── Screenshot upload ──
        if (props === "SPINNER_BASED") {
          if (winner_ss_url) {
            const byteString = atob(winner_ss_url.split(",")[1]);
            const mimeType = winner_ss_url
              .split(",")[0]
              .split(":")[1]
              .split(";")[0];
            const byteArray = new Uint8Array(byteString.length);
            for (let i = 0; i < byteString.length; i++) {
              byteArray[i] = byteString.charCodeAt(i);
            }
            const blob = new Blob([byteArray], { type: mimeType });
            const file = new File([blob], "screenshot.png", {
              type: "image/png",
            });

            const formData = new FormData();
            formData.append("winner_ss_url", file);

            const response1 = await instance.post(
              `uploadWinnerSS?winner_id=${winner_id}`,
              formData,
              { headers: { "Content-Type": "multipart/form-data" } },
            );

            if (response1.status === 200) {
              toast.success("Screenshot uploaded successfully");
              await triggerFlash();
              setTimeout(() => {
                setOpenSpinnerModal(false);
              }, 500);
              localStorage.removeItem("spin_completed");
              localStorage.removeItem("spin_winner_idx");
              localStorage.removeItem("spin_winner_ss");
              localStorage.removeItem("spin_winner_data");
            }
          }
        } else {
          const canvas = await html2canvas(document.body);
          const blob = await new Promise((resolve) =>
            canvas.toBlob(resolve, "image/png"),
          );
          const file = new File([blob], "screenshot.png", {
            type: "image/png",
          });

          const formData = new FormData();
          formData.append("winner_ss_url", file);

          const response1 = await instance.post(
            `uploadWinnerSS?winner_id=${winner_id}`,
            formData,
            { headers: { "Content-Type": "multipart/form-data" } },
          );

          if (response1.status === 200) {
            toast.success("Screenshot uploaded successfully");
            await triggerFlash();
            setTimeout(() => {
              setOpenSpinnerModal(false);
            }, 500);
          }
        }

        setConfirmationModal(false);
        setDisabelBtn((prev) => ({ ...prev, submit: true }));
      }
    } catch (error) {
      console.error("Error...", error);
      toast.error("Something went wrong!");
    } finally {
      setLoading(false);
    }
  };
  const isByLot = getAllParticipants?.some((item) => item.is_by_lot);

  const handleUpdateWinnnerDetails = async () => {
    const filteredGetallParticipants = getAllParticipants?.map((item) => ({
      bid_amount: item.bid_amount,
      auction_no: item.auction_no,
      chit_id: item.chit_id,
      lot_no: item.lot_no,
      is_winner: item.is_winner,
      amount: Number(item.amount),
    }));

    const minAmt = getAllParticipants?.[0]?.min_bid_amount;
    const maxAmt = getAllParticipants?.[0]?.max_bid_amount;
    const invalidBid = filteredGetallParticipants?.find(
      (item) => item.bid_amount < minAmt || item.bid_amount > maxAmt,
    );

    if (invalidBid) {
      toast.error(`Bid amount must be between ${minAmt} and ${maxAmt}`);
      return;
    }
    const payload = {
      updateDataBit: filteredGetallParticipants,
    };

    const calCompanyCommission = Math.round(Number(minAmt));

    const installmentRes = auctionInstallmentSummary?.filter(
      (r) => r?.applicant_id === winner?.winner_details?.applicant_id,
    );
    if (installmentRes?.[0]?.installment_dues?.length === 0) {
      toast.error("Installment is not paid");
      return;
    }
    const ins_due = installmentRes?.[0]?.installment_dues?.[0]?.ins_due;

    const groupChitIds = auctionInstallmentSummary?.map((item) => item.chit_id);
    const isEmployeeEligible = groups?.find((r) =>
      groupChitIds.includes(r.chit_id),
    )?.is_employee_chit;
    const deductedCommission = isEmployeeEligible ? 0 : calCompanyCommission;
    const totalDividend = Math.round(
      Number(winner?.winner_details?.bid_amount) - deductedCommission,
    );
    const dividendPerPerson = Math.round(
      totalDividend / Number(todayAuctionBidAmount?.groupDetails?.member),
    );
    const roundOffDividend =
      Number(todayAuctionBidAmount?.groupDetails?.member) * dividendPerPerson;

    const updateWinnerPayload = {
      amount: Number(winner?.winner_details?.amount),
      bid_amount: winner?.winner_details?.bid_amount,
      applicant_id: winner?.winner_details?.applicant_id,
      full_name: winner?.winner_details?.full_name,
      lot_no: winner?.winner_details?.lot_no,
      role: "Senior Manager-Auction",
      total_dividend: totalDividend,
      net_dividend: totalDividend,
      dividend_per_person: Math.round(
        totalDividend / todayAuctionBidAmount?.groupDetails?.member,
      ),
      ins_due: ins_due,
      dividend_round_off: Math.abs(roundOffDividend - totalDividend),
      rounding_status:
        roundOffDividend - totalDividend < 0
          ? "downwards"
          : roundOffDividend - totalDividend > 0
            ? "upwards"
            : "normal",
    };
    const isPayload =
      role === "Senior Manager-Auction" ? updateWinnerPayload : payload;
    try {
      const response = await dispatch(
        updateDynamicResource({
          resourceType: "updateAuctionBit",
          params: {
            auction_no: isWinnerDetils?.auction_no,
            chit_id: isWinnerDetils?.chit_id,
          },
          data: isPayload,
          successMessage: "Bid Amount Updated Successfully!",
        }),
      );
      if (response?.payload?.data?.status === 200) {
        const winnerDetails = await getAuctionWinnersDetail();

        if (role === "Senior Manager-Auction") {
          toast.success(
            `${winner?.winner_details?.full_name} winner details updated!`,
          );
          const winner_id = winnerDetails?.find(
            (r) => r.applicant_id === winner?.winner_details?.applicant_id,
          )?.winner_id;

          if (!winner_id) {
            console.error("Winner ID not found");
            return;
          }
          const canvas = await html2canvas(document.body);
          const blob = await new Promise((resolve) =>
            canvas.toBlob(resolve, "image/png"),
          );

          if (!blob) {
            console.error("Screenshot blob creation failed");
            return;
          }

          const file = new File([blob], "screenshot.png", {
            type: "image/png",
          });

          const formData = new FormData();
          formData.append("winner_ss_url", file);

          const response1 = await instance.post(
            `uploadWinnerSS?winner_id=${winner_id}`,
            formData,
            { headers: { "Content-Type": "multipart/form-data" } },
          );
          console.log(response1, "response1=-=-");
          if (response1.status === 200) {
            await triggerFlash();
            toast.success("Screenshot uploaded successfully");

            setTimeout(() => {
              setOpenSpinnerModal(false);
            }, 500);
            setConfirmationModal(false);
            setBidAmounts(initailBids);
          }
        }
        setConfirmationModal(false);
        setBidAmounts(initailBids);
      }
    } catch (e) {
      console.log(e);
    }
  };

  const createWinnerAuction = () => {
    createAuctionWinner(winner?.winner_details, "BID_BASED");
  };

  const todayAuctionFilterData = todayAuctions.filter((e) => {
    const auctionFiltered = todayAuctionDropDownValue
      ? e.chit_id
          ?.toLowerCase()
          .includes(todayAuctionDropDownValue?.toLowerCase())
      : true;
    return auctionFiltered;
  });
  const resetAuctionHall = () => {
    setTodayAuctions([]);
    setAuctionHall(false);
    setCurrentPage(1);
    setRowsPerPage(10);
    getAllAuctions(1, 10);
    setSelectedAuction(false);
    setFetchAuctionParticipant([]);
    setStyle({});
    setCondition([]);
    setGetAllParticipants();
    setState(false);
    setDisabelBtn(disableInitialData);
    setSelectedAuctionPayload({
      auction_no: "",
      ins_no: "",
      chit_id: "",
    });
    setBidAmounts(initailBids);
    setAuctionInstallmentSummary([]);
    setSelectedRowData([]);
    setDisSelect(true);
    setIsTodayAuction(false);
  };

  const getAllParticipantDetails = async (data = {}) => {
    setLoading(true);
    try {
      const response = await dispatch(
        fetchDynamicResource({
          resourceType: "getAllParticipants",
          params: {
            chit_id: selectedAuction?.chit_id || data.chit_id,
            auction_no: selectedAuction?.auction_no || data.auction_no,
          },
        }),
      );
      if (response.payload?.data?.length > 0) {
        const hallParticipants = response.payload.data;
        setGetAllParticipants(hallParticipants);

        // Set selectedIds from hall participants
        const hallParticipantIds = hallParticipants.map((p) => p.applicant_id);
        setSelectedIds(hallParticipantIds);

        if (hallParticipants.length > 0) {
          setDisabelBtn((prev) => ({
            ...prev,
            addTohallMain: true,
            addTohallLot: true,
            rejection: true,
          }));
        }

        const currentChit = data.chit_id || selectedAuction?.chit_id;
        if (hallParticipants.length > 0) {
          const isLot = hallParticipants[0]?.is_by_lot;
          setDisabledTabs({
            [currentChit]: isLot ? [0] : [2],
          });
        } else {
          // No participants in hall = no disabled tabs
          setDisabledTabs({});
        }
      } else {
        // No hall participants = no disabled tabs
        setGetAllParticipants([]);
        setSelectedIds([]);
        setDisabledTabs({});
      }
    } catch (error) {
      console.log("error while fetching data--==>", error);
    } finally {
      setLoading(false);
    }
  };

  const selectedApplicantId = getAllParticipants?.map((e) => e.applicant_id);

  const processRows = auctionInstallmentSummary?.filter((row) => {
    const suretyCondition =
      row.surety_type !== "undertaking" ||
      (row.surety_type === "undertaking" &&
        filterMonth > row.undertaking_months &&
        row.undertaking_months !== filterMonth);

    const hasApprovedDue = row.installment_dues?.some(
      (due) => due.ins_paid === "paid" && due.ins_due,
    );

    const keepSelected = selectedApplicantId?.includes(row.applicant_id);

    return (suretyCondition && hasApprovedDue) || keepSelected;
  });

  const validateSelectedParticipants = () => {
    if (selectedTab === 1) {
      setSelectedRowData([]);
      return [];
    }
    const filteredSelectedRows = selectedRowData.filter(
      (row) => !selectedApplicantId?.includes(row.applicant_id),
    );

    let updatedSelectedRowData = [...filteredSelectedRows];

    if (selectedTab === 2 && processRows?.length > 0) {
      processRows.forEach((row) => {
        const alreadyExists = updatedSelectedRowData.some(
          (r) => r.applicant_id === row.applicant_id,
        );
        if (!alreadyExists) {
          updatedSelectedRowData.push(row);
        }
      });
    }

    updatedSelectedRowData = updatedSelectedRowData.filter(
      (v, i, a) => a.findIndex((t) => t.applicant_id === v.applicant_id) === i,
    );

    setSelectedRowData(updatedSelectedRowData);
    return updatedSelectedRowData;
  };

  // const getValidatedParticipants = () => {
  //   if (selectedTab === 1) {
  //     return [];
  //   }

  //   const filteredSelectedRows = selectedRowData.filter(
  //     (row) => !selectedApplicantId?.includes(row.applicant_id)
  //   );

  //   let updatedSelectedRowData = [...filteredSelectedRows];

  //   if (selectedTab === 2 && processRows?.length > 0) {
  //     processRows.forEach((row) => {
  //       const alreadyExists = updatedSelectedRowData.some(
  //         (r) => r.applicant_id === row.applicant_id
  //       );
  //       if (!alreadyExists) {
  //         updatedSelectedRowData.push(row);
  //       }
  //     });
  //   }

  //   updatedSelectedRowData = updatedSelectedRowData.filter(
  //     (v, i, a) => a.findIndex((t) => t.applicant_id === v.applicant_id) === i
  //   );

  //   return updatedSelectedRowData;
  // };

  const removeSelectedParticipants = () => {
    const updatedSelectedRowData = selectedRowData.filter((row) =>
      selectedApplicantId.includes(row.applicant_id),
    );
    return updatedSelectedRowData;
  };

  const getrejectedParticipants = async () => {
    setLoading(true);
    const { chit_id, auction_no, ins_no } = selectedAuctionPayload;
    try {
      const response = await instance.get(
        `fetchRejectedAuctionApplications?chit_id=${chit_id}&ins_no=${ins_no}&auction_no=${auction_no}`,
      );
      if (response.status === 200) {
        const rejectedData = response?.data;
        setRejectedParticipants(rejectedData);
        if (Array.isArray(rejectedData) && rejectedData.length > 0) {
          setDisabelBtn((prev) => ({ ...prev, rejection: true }));
        }
      }
    } catch (error) {
      console.log("error:", error);
    } finally {
      setLoading(false);
    }
  };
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
    // ...(specialAuctionRequests.length === 0
    //   ? [
    {
      icon: (
        <TooltipHover
          title={"Special Member Permissions"}
          icon={
            <MdFamilyRestroom
              size={hoverIndex === 4 ? 25 : 20}
              color="rgb(228, 187, 109)"
            />
          }
        />
      ),
      name: "special_member_permissions",
      transform: () => {
        getSelectedAuctionValidation();
        getSpecialAuctionList();
      },
    },
    //   ]
    // : []),
  ];

  const winner_heading = [
    { id: 1, head: "full_name" },
    { id: 7, head: "lot_no" },
    { id: 2, head: "applicant_id" },
    { id: 3, head: "prize_amount" },
    { id: 4, head: "net_dividend" },
    { id: 6, head: "winner_status" },
  ];
  const groupedValues = {
    participants: Array.isArray(getAllParticipants)
      ? [...getAllParticipants]
      : [],
    rejected: Array.isArray(rejectedParticipants)
      ? [...rejectedParticipants]
      : [],
    rejected_heading: Array.isArray(rejectedAuctionsHeading)
      ? [...rejectedAuctionsHeading]
      : [],
    participants_heading: Array.isArray(auctionsParticipantHeading)
      ? [...auctionsParticipantHeading]
      : [],
    winner_heading: Array.isArray(winner_heading) ? [...winner_heading] : [],
    winner: Array.isArray(winnerDetails) ? [...winnerDetails] : [],
  };

  const removeParticipant = async () => {
    setLoading(true);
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
      toast.error("Something went to wrong!");
    } finally {
      setLoading(false);
    }
  };
  const cookies = new Cookies();
  const role = cookies.get("emp_role");
  const [winnerStatus, setWinnerStatus] = useState(null);
  const navigate = useNavigate();

  const shouldOpenWinnerModal = () => {
    const status = winnerDetails?.[0]?.winner_status;
    if (role === "General Manager-Auction") {
      return status === "Auction First Approved";
    }
    if (role === "Senior Manager-Auction") {
      return status === "Auction Final Approved";
    }
    return false;
  };

  const auctionsAuthorityDecision = async () => {
    setLoading(true);
    try {
      let { winner_status, winner_id } = winnerDetails?.[0];

      const { auction_id } = selectedAuction || todayAuctionBidAmount;
      const payload = {
        ...winnerDetails?.[0],
        updated_by: role,
        created_by: role === "Associates-Auction" ? "Associates-Auction" : null,
        role,
        auction_id: auction_id,
        auction_status:
          winnerStatus !== "auction_rejected" &&
          role === "Senior Manager-Auction" &&
          "Completed",
        is_completed:
          winnerStatus !== "auction_rejected" &&
          role === "Senior Manager-Auction"
            ? true
            : false,
      };

      if (winnerStatus === "auction_rejected") {
        winner_status = "auction_rejected";
      }
      if (role === "Associates-Auction") {
        winner_status = "winner_created";
      } else if (
        role === "General Manager-Auction" &&
        winnerStatus !== "auction_rejected"
      ) {
        winner_status = "Auction First Approved";
        payload.is_auction_first_approved = true;
      } else if (
        role === "Senior Manager-Auction" &&
        winnerStatus !== "auction_rejected"
      ) {
        payload.auction_status = "Completed";
        winner_status = "Auction Final Approved";
        payload.is_auction_final_approved = true;
      }
      const response = await instance.post(
        `/auctions/authority/decision?winner_status=${winner_status}&winner_id=${winner_id}`,
        payload,
      );
      if (response.status === 200) {
        getAuctionWinnersDetail();
        setOpenWinner(false);
        if (
          role === "Senior Manager-Auction" &&
          winnerStatus !== "auction_rejected"
        ) {
          setOpenDividendModal(true);
        }
        if (winnerStatus === "auction_rejected") {
          setWinnerStatus("");
          toast.success("reject updated successfully");
        } else {
          toast.success("Decision updated successfully");
        }
      }
    } catch (error) {
      toast.error("Something went to wrong!");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (
      winnerDetails?.[0]?.winner_status === "Auction Final Approved" &&
      role === "Senior Manager-Auction"
    ) {
      setOpenDividendModal(true);
    }
  }, [winnerDetails]);

  const handleProvideDividend = async () => {
    const { winner_status, winner_id } = winnerDetails?.[0] || {};

    const payload = {
      applicant_id: winnerDetails?.[0]?.applicant_id,
      full_name: winnerDetails?.[0]?.full_name,
      chit_id: winnerDetails?.[0]?.chit_id,
      lot_no: winnerDetails?.[0]?.lot_no,
      role: role,
      auction_id: selectedAuction?.auction_id,
      auction_no: selectedAuction?.auction_no,
      auction_status:
        winnerStatus !== "auction_rejected" &&
        role === "Senior Manager-Auction" &&
        "Completed",
      is_completed:
        winnerStatus !== "auction_rejected" && role === "Senior Manager-Auction"
          ? true
          : false,
      is_auction_final_approved:
        winnerStatus !== "auction_rejected" && role === "Senior Manager-Auction"
          ? true
          : false,
    };

    try {
      const response = await dispatch(
        createDynamicResource({
          resourceType: "provideDivident",
          params: {
            winner_status,
            winner_id,
          },
          data: payload,
        }),
      );

      if (response?.payload?.data?.status === 200) {
        setOpenDividendModal(false);
        toast.success("Dividend Provided Successfully");
        navigate("/auction/completed");
      }
    } catch (e) {
      console.log(e, "error in final surety approve");
    } finally {
      setOpenDividendModal(false);
    }
  };

  const handleClose = () => {
    setOpenWinner(false);
  };

  const winnerRejected = () => {
    if (!winnerStatus) {
      setWinnerStatus("auction_rejected");
    }
  };
  useEffect(() => {
    if (winnerStatus === "auction_rejected") {
      auctionsAuthorityDecision();
    }
  }, [winnerStatus]);

  // const todayAuctionDetails = async () => {
  //   const text = "Ready to Start".split(" ").join("_");
  //   try {
  //     const response = await dispatch(
  //       fetchDynamicResource({
  //         resourceType: `getAllAuctions?auction_status=${text}&limit=1000000`,
  //       }),
  //     );
  //     const auctions = response?.payload?.data?.data || [];
  // if (auctions.length === 0) {
  //   toast.error("No auctions available for today.");
  //    setIsTodayAuction(false)
  // } else {
  //   setTodayAuctions(auctions);
  //   setIsTodayAuction(true)
  // }
  //   } catch (error) {
  //     console.log(
  //       "Error while fetching auction based on query parameters",
  //       error,
  //     );
  //   }
  // };

  const handleRejectionLen = () => {
    if (selectedRowData.length === 0) {
      return toast.error("Please select Members ");
    }
    setRejectConfirmation(true);
  };

  const rejectAuctionParticipant = async () => {
    const { isValid, errorValidation } = Helpers.validateAllFields(rejectedSet);
    if (!isValid) {
      setErrorValidation(errorValidation);
      return;
    }
    setLoading(true);
    const payload = selectedRowData.map((row, index) => ({
      applicant_id: row.applicant_id,
      chit_id: row.chit_id,
      auction_no: row.auction_no,
      full_name: row.full_name,
      lot_no: row.lot_no,
      chit_amount: Number(row.amount),
      bid_amount: Number(rejectedSet[index]?.bid_amount || 0),
      comment: "Tender rejected",
      reject_reason: rejectedSet[index]?.reject_reason || "",
    }));
    const auctionNumber = payload?.[0]?.auction_no;
    const chitId = payload?.[0]?.chit_id;
    try {
      const response = await instance.post(
        `rejectAuctionParticipant?auction_no=${auctionNumber}&chit_id=${chitId}`,
        {
          reject_tender: payload,
        },
      );
      if (response.status === 200) {
        getSelectedAuctionValidation(todayParticipantPayload);
        toast.success("Member Rejected  successfully");
        setSelectedRowData([]);
        setDisSelect(true);
        setRejectConfirmation(false);
        setDisabelBtn((prev) => ({ ...prev, rejection: true }));
        getrejectedParticipants();
      }
    } catch (error) {
      console.log("error while rejected member", error);
      toast.error("Something went to wrong!");
    } finally {
      setLoading(false);
    }
  };

  const rejectSpecialAuctionParticipant = async () => {
    const { isValid, errorValidation } = Helpers.validateAllFields(rejectedSet);
    if (!isValid) {
      setErrorValidation(errorValidation);
      return;
    }
    setLoading(true);
    const payload = [
      {
        applicant_id: selectedData.applicant_id,
        chit_id: selectedData.chit_id,
        auction_no: selectedData.auction_no,
        full_name: selectedData.full_name,
        lot_no: selectedData.lot_no,
        chit_amount: Number(selectedData.amount),
        bid_amount: Number(rejectedSet[0]?.bid_amount || 0),
        comment: "Tender rejected",
        reject_reason: rejectedSet[0]?.reject_reason || "",
      },
    ];
    try {
      const response = await instance.post(
        `rejectAuctionParticipant?auction_no=${selectedData?.auction_no}&chit_id=${selectedData?.chit_id}`,
        {
          reject_tender: payload,
        },
      );
      if (response.status === 200) {
        getSelectedAuctionValidation(todayParticipantPayload);
        toast.success("Special Member Rejected  successfully");
        setIsRejectDialogOpen(false);
        getrejectedParticipants();
      }
    } catch (error) {
      console.log("error while rejected member", error);
      toast.error("Something went to wrong!");
    } finally {
      setLoading(false);
    }
  };

  const addMemberToHall = async (value) => {
    const manuallySelected = validateSelectedParticipants();

    const specialRequestParticipants = auctionInstallmentSummary.filter((row) =>
      specialAuctionRequests.includes(row.applicant_id),
    );

    const allParticipantsToMove = [
      ...manuallySelected,
      ...specialRequestParticipants.filter(
        (special) =>
          !manuallySelected.some(
            (manual) => manual.applicant_id === special.applicant_id,
          ),
      ),
    ];

    if (allParticipantsToMove.length === 0) {
      return toast.error("Please select Members");
    }

    const payload = allParticipantsToMove.map((res) => {
      return {
        full_name: res?.full_name,
        lot_no: res?.lot_no,
        chit_id: res?.chit_id,
        auction_no: Number(res?.auction_no),
        auction_date: res.auction_date,
        amount: res?.amount,
        max_bid_amount: bidAmounts?.max_bid_amount,
        min_bid_amount: bidAmounts?.min_bid_amount,
        bid_amount: value === "lot" ? bidAmounts?.min_bid_amount : 0,
        prize_amount:
          value === "lot" ? res.amount - bidAmounts?.min_bid_amount : 0,
        applicant_id: res?.applicant_id,
        branch: res?.branch,
        is_by_lot: selectedTab === 2 ? true : false,
      };
    });

    setLoading(true);
    try {
      const response = await instance.post(`moveAuctionParticipantIntoHall`, {
        participantsData: payload,
      });

      if (response.status === 200) {
        await getSelectedAuctionValidation(todayParticipantPayload);
        toast.success("Members Moved successfully");

        const movedIds = allParticipantsToMove.map((item) => item.applicant_id);
        setSelectedIds((prev) => {
          const updatedIds = [...new Set([...prev, ...movedIds])];
          return updatedIds;
        });
        setSelectedRowData([]);
        setDisSelect(true);
        setSelectedTab(1);
        getSpecialAuctionList();

        await getAllParticipantDetails(todayParticipantPayload);
        // setSpecialAuctionRequests([]);
        if (value === "main") {
          setDisabelBtn((prev) => ({
            ...prev,
            addTohallMain: true,
          }));
        } else {
          setDisabelBtn((prev) => ({
            ...prev,
            addTohallLot: true,
          }));
        }
      }
    } catch (error) {
      console.log("error while Move member", error);
      toast.error("Something went to wrong!");
    } finally {
      setLoading(false);
    }
  };

  const getSelectedParticipantPayload = (data) => {
    getSelectedAuctionDetails(data);
    setAuctionHall(true);
    getAuctionIsWinner();
    setSelectedIds([]);
    getSelectedAuctionValidation(data);
    getAllParticipantDetails(data);
    getSelectedTodayAuctionDetails(data);
  };

  const directResetTodayAuction = () => {
    setTest(false);
    setTodayParticipantPayload(false);
    setDisSelect(disableInitialData);
  };

  const handleResetDropdown = () => {
    setDropDownValue("");
    setCurrentPage(1);
    setRowsPerPage(10);
    getAllAuctions(1, 10);
    setIsTodayAuction(false);
  };

  return (
    <div className="scroll-to-top" ref={gridRef}>
      {(loadingRedux || loading) && <Loader />}
      <Card sx={{ background: background_color, padding: "12px" }}>
        {auctionHall ? (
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
                Back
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
              <Box sx={getTabStyles()}>
                <TabComponent
                  data={auctionTab}
                  setSelected={handleTabChange}
                  selected={selectedTab}
                  // disabledTabs={disabledTabs}
                />
              </Box>
              {winnerDetails?.length > 0 && (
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
              )}
            </Box>
            {selectedTab === 0 && (
              <Box sx={{ paddingTop: "22px" }}>
                <TableComponent
                  checkBox
                  heading={allAuctionsHeading}
                  rows={fetchNonRejectedMembers}
                  checkedArray={selectedIds}
                  selectedData={openApplicationModel}
                  setSelectedRowData={setSelectedRowData}
                  selectedCheckRowData={selectedRowData}
                  checkString={"applicant_id"}
                  clearSelection={clearSelectionKey}
                  checkBoxDisabled={fetchNonRejectedMembers}
                  getTotalPage={handleCurrentPage}
                  getTotalRowPage={handleCurrentRowPage}
                  onPageChange={handlePageChange}
                  onRowsPerPageChange={handleRowsPerPageChange}
                  initialCurrentPage={1}
                  initialRowsPerPage={100}
                  selectedPagination
                  openModal
                />
                {winnerDetails?.length === 0 &&
                  [
                    "Associates-Auction",
                    "Assistant Manager-Auction",
                    "General Manager-Auction",
                  ].includes(role) && (
                    <Box
                      sx={{ display: "flex", gap: "5px", marginTop: "2rem" }}
                    >
                      <TouchButton
                        text={"Reject Member"}
                        onClick={handleRejectionLen}
                        disable={disableBtn.rejection}
                        error
                      />
                      {/* {specialAuctionRequests.length > 0 && ( */}
                      <TouchButton
                        success
                        text={"Add to hall"}
                        onClick={() => addMemberToHall("main")}
                        disable={disableBtn.addTohallMain}
                      />
                      {/* )} */}
                    </Box>
                  )}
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
                  getTotalPage={handleCurrentPage}
                  getTotalRowPage={handleCurrentRowPage}
                  onPageChange={handlePageChange}
                  onRowsPerPageChange={handleRowsPerPageChange}
                  initialCurrentPage={1}
                  initialRowsPerPage={100}
                  selectedPagination
                />
                {winnerDetails?.length === 0 && (
                  <Box sx={{ marginTop: "2rem" }}>
                    <TouchButton
                      text={"Submit"}
                      onClick={handleSubmit}
                      disable={disableBtn.submit}
                    />
                  </Box>
                )}
                {winnerDetails?.[0]?.winner_status === "winner_created" &&
                  !isByLot &&
                  LocalDatabase.auction.includes(role) && (
                    <Box sx={{ marginTop: "2rem" }}>
                      <TouchButton
                        text={
                          role === "Senior Manager-Auction"
                            ? "Update Winner"
                            : "Update Auction"
                        }
                        onClick={
                          role === "Senior Manager-Auction"
                            ? handleSubmit
                            : handleUpdateWinnnerDetails
                        }
                      />
                    </Box>
                  )}
              </>
            )}
            {selectedTab === 2 && (
              <Box sx={{ paddingTop: "8px" }}>
                <TableComponent
                  checkBox
                  heading={byLotHeading}
                  rows={processedRows}
                  checkedArray={selectedIds}
                  setSelectedRowData={setSelectedRowData}
                  selectedCheckRowData={selectedRowData}
                  setDisSelect={setDisSelect}
                  checkString={"applicant_id"}
                  getTotalPage={handleCurrentPage}
                  getTotalRowPage={handleCurrentRowPage}
                  onPageChange={handlePageChange}
                  onRowsPerPageChange={handleRowsPerPageChange}
                  initialCurrentPage={1}
                  initialRowsPerPage={100}
                  selectedPagination
                  getCheckboxProps={(row) => {
                    const isPaid = row.installment_dues?.some(
                      (due) => due.ins_paid === "paid" && due.ins_due,
                    );
                    return {
                      checked: isPaid,
                      disabled: true,
                    };
                  }}
                />
                {winnerDetails?.length === 0 && (
                  <Box sx={{ marginTop: "2rem" }}>
                    <TouchButton
                      success
                      text={"Add to hall"}
                      onClick={() => addMemberToHall("lot")}
                      disable={disableBtn.addTohallLot}
                    />
                  </Box>
                )}
              </Box>
            )}
          </>
        ) : todayParticipantPayload ? (
          <>
            <AuctionWinnerDetails
              resetAuctionHall={directResetTodayAuction}
              auctionTab={auctionTab}
              setSelectedTab={setSelectedTab}
              disableBtn={disableBtn}
              selectedTab={selectedTab}
              allAuctionsHeading={allAuctionsHeading}
              byLotHeading={byLotHeading}
              auctionInstallmentSummary={auctionInstallmentSummary}
              getAllParticipants={getAllParticipants}
              setSelectedRowData={setSelectedRowData}
              selectedRowData={selectedRowData}
              setRejectConfirmation={handleRejectionLen}
              addMemberToHall={addMemberToHall}
              AuctionsHallHeading={AuctionsHallHeading}
              disSelect={disSelect}
              setDisSelect={setDisSelect}
              selectedIds={selectedIds}
              setSelectedIds={setSelectedIds}
              handleSubmit={handleSubmit}
              processedRows={processedRows}
              handleWinnerDetails={() => {
                getAuctionWinnersDetail();
                setOpenWinner(true);
              }}
              getCheckboxProps={(row) => {
                const isPaid = row.installment_dues?.some(
                  (due) => due.ins_paid === "paid" && due.ins_due,
                );
                return {
                  checked: isPaid,
                  disabled: true,
                };
              }}
            />
          </>
        ) : selectedAuction ? (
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
              onClick={resetAuctionHall}
            >
              Back
            </Button>
            <div
              style={{
                float: "right",
              }}
            >
              <TouchButton
                success
                variant="contained"
                onClick={() => {
                  getAllParticipantDetails();
                  getSelectedAuctionValidation();
                  getSpecialAuctionList();
                  setAuctionHall(true);
                  getAuctionIsWinner();
                  getSpecialAuctionList();
                  getrejectedParticipants();
                }}
                text={"Update Bids"}
              />
            </div>
            <ApplicationForm
              data={auction_details_arr}
              configrationText={"auction_future_update"}
              hoverIndex={hoverIndex}
              setHoverIndex={setHoverIndex}
              goBackToTable={resetAuctionHall}
              resetBtn
              selectedData={[
                selectedAuction,
                ...filteredData.filter(
                  (e) =>
                    e.chit_id === selectedAuction?.chit_id &&
                    e.auction_id === selectedAuction?.auction_id,
                ),
              ]}
              modalForm
              groupedData={groupedValues}
              onSpecialPermissionSubmit={handleSpecialPermissionSubmit}
              isSpecialMember={specialAuctionRequests}
            />
          </>
        ) : isTodayAuction ? (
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
                Back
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
                  data={sortedChit}
                  isSearch
                  value={todayAuctionDropDownValue}
                  onChange={(e) => {
                    if (e.target.value) {
                      setTodayAuctionDropDownValue(e.target.value);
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
                    error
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
              checkedArray={selectedIds}
              onClick={() => setState(true)}
              selectedData={getSelectedAuctionDetails}
              // selectedData={getSelectedParticipantPayload}
              getTotalPage={handleCurrentPage}
              getTotalRowPage={handleCurrentRowPage}
              onPageChange={handlePageChange}
              onRowsPerPageChange={handleRowsPerPageChange}
              initialCurrentPage={currentPage}
              initialRowsPerPage={rowsPerPage}
            />
          </>
        ) : (
          <>
            <Grid container spacing={2}>
              <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                <DropDown
                  isLabel
                  label={"Chit Id"}
                  data={sortedChit}
                  isSearch
                  value={dropDownValue}
                  onChange={(e) => {
                    if (e.target.value) {
                      setDropDownValue(e.target.value);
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
                    error
                    text={"Reset"}
                    onClick={handleResetDropdown}
                  />
                </div>
                <div style={{ paddingTop: "27px", paddingLeft: "12px" }}>
                  <TouchButton
                    success
                    variant="contained"
                    onClick={() => {
                      todayAuctionDetails(currentPage, rowsPerPage);
                    }}
                    text={"Today Auctions"}
                  />
                </div>
              </Grid>
            </Grid>
            <Box sx={{ paddingTop: "8px" }}>
              <TableComponent
                heading={heading}
                rows={filteredData}
                sort={"desc"}
                openModal
                onClick={() => setState(true)}
                selectedData={getSelectedAuctionDetails}
                // getTotalPage={handleCurrentPage}
                // getTotalRowPage={handleCurrentRowPage}
                // onPageChange={handlePageChange}
                // onRowsPerPageChange={handleRowsPerPageChange}
                // initialCurrentPage={currentPage}
                // initialRowsPerPage={rowsPerPage}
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
        )}
      </Card>
      <ModalComponent
        open={openWinner}
        width={600}
        title={"Winner Details"}
        rejectSubmit={handleClose}
        onClose={handleClose}
        selectedProp="auction_winner_details"
        selectedData={winnerDetails[0]}
        onSubmit={auctionsAuthorityDecision}
        dropDownData={groups}
      />
      {winnerDetails[0]?.winner_status === "Auction Final Approved" && (
        <ModalComponent
          open={openDividendModal}
          width={300}
          padding={"27px"}
          title={"Provide Dividend"}
          onClose={() => setOpenDividendModal(false)}
          onSubmit={handleProvideDividend}
          selectedProp="auction_dividend_provided"
          closeOnOutsideClick={false}
        />
      )}
      <ModalComponent
        open={bidConfirmationModal}
        width={350}
        height={"auto"}
        padding={"17px"}
        text={
          <div style={{ fontSize: 14, fontFamily: font2, fontWeight: "600" }}>
            {spinnerList.length > 0 ? (
              <>
                <div
                  style={{
                    border: "1px solid #e4bb6d",
                    borderRadius: "10px",
                    background: "rgba(228, 187, 109, 0.1)",
                    padding: "15px",
                    width: "310px",
                    height: "320px",
                    overflow: "auto",
                    maxHeight: `${dynamicHeight}px`,
                  }}
                >
                  <div
                    className="hide-scroll"
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "6px",
                      maxHeight: "100%",
                      overflowY: "auto",
                      paddingRight: "5px",
                    }}
                  >
                    {spinnerList.map((p, i) => (
                      <div key={i} style={{ display: "flex", gap: "8px" }}>
                        <span style={{ minWidth: "70px" }}>
                          <strong style={{ color: "#e4bb6d" }}>
                            {p.lot_no}
                          </strong>
                        </span>
                        -
                        <span>
                          <strong style={{ color: "#e4bb6d" }}>
                            {p.full_name}
                          </strong>
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div style={{ marginTop: "10px" }}>
                  {(() => {
                    const participants = getAllParticipants || [];
                    const totalParticipants = participants.length;

                    const maxBid = Math.max(
                      ...participants.map((p) => Number(p.bid_amount) || 0),
                    );
                    const maxBidParticipants = participants.filter(
                      (p) => Number(p.bid_amount) === maxBid,
                    );

                    if (maxBidParticipants.length === totalParticipants) {
                      return (
                        <>
                          All {totalParticipants} participants have the same bid
                          amount. Please choose the winner.
                        </>
                      );
                    } else {
                      return (
                        <>
                          {maxBidParticipants.length} participant
                          {maxBidParticipants.length > 1 ? "s" : ""} have the
                          same maximum bid amount ({maxBid}). Please choose the
                          winner.
                        </>
                      );
                    }
                  })()}
                </div>
              </>
            ) : (
              "All participants have bid amount same.  Please choose the winner."
            )}
          </div>
        }
        title={"Bid Confirmation"}
        onClose={() => setBidConfirmationModal(false)}
        onSubmit={() => {
          setBidConfirmationModal(false);
          setOpenSpinnerModal(true);
        }}
        selectedProp="bid_confirmation_modal"
      />
      {openSpinnerModal && (
        <div
          onClick={() => setOpenSpinnerModal(false)}
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100vw",
            height: "100vh",
            backgroundColor: background_color,
            backdropFilter: "blur(10px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 1000,
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              width: "190vh",
              padding: "20px",
              borderRadius: "10px",
            }}
          >
            <SpinWheel
              userList={spinnerList}
              closeModale={setOpenSpinnerModal}
              onClick={
                role === "Senior Manager-Auction"
                  ? handleUpdateWinnnerDetails
                  : createAuctionWinner
              }
              onClose={() => setOpenSpinnerModal(false)}
              selectedData={[
                selectedAuction,
                ...filteredData.filter(
                  (e) =>
                    e.chit_id === selectedAuction?.chit_id &&
                    e.auction_id === selectedAuction?.auction_id,
                ),
              ]}
            />
          </div>
        </div>
      )}
      <ModalComponent
        open={confirmationModal}
        width={350}
        height={"auto"}
        padding={"17px"}
        text={
          <>
            <div>
              {isWinnerDetils?.winner_status === "winner_created"
                ? "Update for this"
                : " Confirming submission for this"}
              <br />
              Chit Id:{" "}
              <strong style={{ fontSize: "16px" }}>
                {winner?.winner_details?.chit_id}
              </strong>
            </div>

            <div>
              Auction No:{" "}
              <strong style={{ fontSize: "16px" }}>
                {winner?.winner_details?.auction_no}
              </strong>
            </div>

            <div>
              Winner Full Name:{" "}
              <strong style={{ fontSize: "16px" }}>
                {winner?.winner_details?.full_name}
              </strong>
            </div>
          </>
        }
        title={"Confirmation"}
        onClose={() => setConfirmationModal(false)}
        selectedProp="confirmation_modal"
        onSubmit={
          role === "Senior Manager-Auction"
            ? handleUpdateWinnnerDetails
            : createWinnerAuction
        }
      />

      <ModalComponent
        open={rejectConfirmation}
        key={rejectConfirmation ? "open" : "closed"}
        width={650}
        padding={"1rem"}
        title={"Reject Confirmation"}
        onClose={handleCloseRejectedReason}
        selectedProp="rejected_confirmation"
        onChange={handleRejectedChange}
        state={rejectedSet}
        setState={setRejectedSet}
        onSubmit={rejectAuctionParticipant}
        error={errorValidation}
        dropDownData={selectedRowData}
      />
      <ModalComponent
        open={isRejectDialogOpen}
        key={isRejectDialogOpen ? "open" : "closed"}
        width={650}
        padding={"17px"}
        title={"Reject Confirmation"}
        onClose={handleCloseRejectedReason}
        selectedProp="rejected_confirmation"
        onChange={handleRejectedChange}
        state={rejectedSet}
        onSubmit={rejectSpecialAuctionParticipant}
        error={errorValidation}
        dropDownData={[selectedData]}
      />
      <ModalComponent
        open={removeConfirmation}
        width={350}
        height={"auto"}
        padding={"17px"}
        text={"Are you sure want remove this participant?"}
        title={"Remove Participant Confirmation"}
        onClose={() => setRemoveConfirmation(false)}
        selectedProp="confirmation_modal"
        onSubmit={removeParticipant}
      />
    </div>
  );
};

export default Future;
