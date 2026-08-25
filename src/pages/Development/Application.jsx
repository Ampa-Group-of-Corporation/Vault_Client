import {
  Box,
  Button,
  Card,
  Checkbox,
  FormGroup,
  Grid,
  preReleaseLabel,
} from "@mui/material";
import React, { useState, useEffect, useRef, useMemo } from "react";
import TabComponent from "../../components/Tabs/TabComponent";
import { background_color } from "../../utills/style";
import TableComponent from "../../components/TableComponent";
import ApplicationForm from "../../components/ApplicationForm";
import { FaAccusoft, FaAddressCard, FaMdb, FaUser } from "react-icons/fa";
import { PiUserCirclePlusFill, PiWalletFill } from "react-icons/pi";
import { GiWallet } from "react-icons/gi";
import { MdFamilyRestroom } from "react-icons/md";
import { IoDocuments } from "react-icons/io5";
import TouchButton from "../../components/Buttons/TouchButton";
import ModalComponent from "../../components/ModalComponent";
import Dialog from "@mui/material/Dialog";
import Loader from "../../components/loader/Loader";
import { useDispatch, useSelector } from "react-redux";
import {
  createDynamicResource,
  deleteDynamicResource,
  fetchDynamicResource,
  getResourceCode,
} from "../../redux/resourceSlice";
import DropDown from "../../components/DropDown";
import SearchComponent from "../../components/SearchComponent";
import { IoIosArrowBack } from "react-icons/io";
import Helpers from "../../utills/Helpers";
import Cookies from "universal-cookie";
import local from "../../utills/LocalDatabase";
import TooltipHover from "../../utills/Tooltip";
import moment from "moment";
import { useLocation } from "react-router-dom";
import InputComponent from "../../components/InputComponent";
import Swal from "sweetalert2";

const rejectedHeadings = [
  {
    id: 1,
    head: "updatedAt",
    change: () => "S.No",
    transform: (_, i) => {
      return i + 1;
    },
  },
  { id: 1, head: "branch" },
  { id: 2, head: "lot_no" },
  { id: 3, head: "chit_id" },
  { id: 4, head: "applicant_id" },
  { id: 5, head: "full_name" },
  { id: 6, head: "created_by" },
  {
    id: 7,
    head: "updated_by",
    transform: (e) => {
      return e ? e : "-";
    },
  },
  {
    id: 8,
    head: "updatedAt",
    transform: (e) => {
      if (!e) return "-";
      return moment(e).format("DD-MM-YYYY");
    },
  },
  { id: 9, head: "reject_reason" },
];

const reConsiderHeadings = [
  {
    id: 1,
    head: "updatedAt",
    change: () => "S.No",
    transform: (_, i) => {
      return i + 1;
    },
  },
  { id: 2, head: "lot_no" },
  { id: 3, head: "chit_id" },
  { id: 4, head: "branch" },
  {
    id: 5,
    head: "full_name",
    change: (e) => {
      return (e.full_name = "Name");
    },
  },
  { id: 6, head: "customer_type" },
  {
    id: 7,
    head: "created_by",
    transform: (e) => {
      return Helpers.transformString(e);
    },
  },
  {
    id: 8,
    head: "updatedAt",
    transform: (e) => {
      if (!e) return "-";
      return moment(e).format("DD-MM-YYYY");
    },
  },
  { id: 9, head: "app_status" },
  { id: 10, head: "reconsider_reason" },
];

const suretyStatus = [
  { id: 1, name: "Settlement Not Initaited" },
  { id: 2, name: "Settlement Initiated" },
  { id: 3, name: "Settlement Approved" },
  { id: 4, name: "Settlement Completed" },
];

const Application = () => {
  const [selectedChit, setSelectedChit] = useState("");
  const STORAGE_KEY = "tab-selected-value";
  const [selected, setSelected] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved !== null ? Number(saved) : 0;
  });
  const [modalOpen, setModalOpen] = useState(false);
  const [modalType, setModalType] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [isTransfer, setIsTransfer] = useState(false);
  const [selectedRowData, setSelectedRowData] = useState(false);

  const Cookie = new Cookies();
  const role = Cookie.get("emp_role");
  const branch = Cookie.get("branch");
  const emp_id = Cookie.get("emp_id");
  const headOffice = ["mayiladuturai", "head office"].includes(
    branch?.toLowerCase(),
  );
  const employeeList = useSelector(
    (state) => getResourceCode(state, "getAllEmployees"),
    // state.resource.globalStore.getAllEmployees
  );

  const resourceApplicantion = headOffice
    ? "getAllApplications"
    : `getAllApplications?branch=${branch}`;

  const applications = useSelector((state) =>
    getResourceCode(state, resourceApplicantion),
  );

  const winnerList = useSelector((state) =>
    getResourceCode(state, "allAuctionWinnerDetails"),
  );

  const getGroup = useSelector((state) => getResourceCode(state, "getGroups"));

  const getMainApplication = useSelector((state) =>
    getResourceCode(state, "getMainApplication"),
  );

  const getAllBranch = useSelector((state) =>
    getResourceCode(state, "getAllBranches"),
  );
  const gridRef = useRef(null);
  const resourceRemovalApp = headOffice
    ? "getAllRemovedApplication"
    : `getAllRemovedApplication?branch=${branch}`;
  const getAllRemovedApplication =
    useSelector((state) => getResourceCode(state, resourceRemovalApp)) || [];

  const tabNames = [
    { id: 1, name: "All" },
    { id: 2, name: "Add" },
    { id: 3, name: "Transfer" },
    // { id: 4, name: "Convert" },
    { id: 5, name: "Removed" },
    { id: 6, name: "Rejected" },
    // { id: 7, name: "Surety" },
    ...(role === "Associates-Development" ||
    role === "Assistant Manager-Development"
      ? [{ id: 8, name: "ReConsider" }]
      : []),
  ];

  const getAllChits = useSelector((state) =>
    getResourceCode(state, "getAllChits"),
  );
  const transferedResource = headOffice
    ? "getAllTransferedApplications"
    : `getAllTransferedApplications?branch=${branch}`;

  const getTransferedApplications = useSelector((state) =>
    getResourceCode(state, transferedResource),
  );

  const [currentPage, setCurrentPage] = useState(1);
  const [currentRowPage, setCurrentRowPage] = useState(10);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const loadingRedux = useSelector((state) => state.resource.loading);
  const dispatch = useDispatch();
  const [selectedDate, setSelectedDate] = useState("");
  const [filteredChitIds, setFilteredChitIds] = useState("");
  const [selectedIds, setSelectedIds] = useState([]);
  const [chitIds, setChitIds] = useState();
  const [selectedRemoval, setSelectedRemoval] = useState(false);
  const [filterState, setFilterState] = useState({
    filteredall: "",
    searchFilter: "",
    dropdownFilter: "",
    branchFilter: "",
  });
  const [removalState, setRemovalState] = useState({
    filteredall: "",
    searchFilter: "",
  });
  const [rejectState, setRejectState] = useState({
    filteredall: "",
    searchFilter: "",
  });
  const [suretyState, setSuretyState] = useState({
    filteredall: "",
    searchFilter: "",
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, String(selected));
  }, [selected]);

  useEffect(() => {
    const resourceMapping = {
      2: [transferedResource],
      3: [resourceRemovalApp],
    };

    if (resourceMapping[selected]) {
      resourceMapping[selected].forEach((resourceType) => {
        dispatch(fetchDynamicResource({ resourceType }));
      });
    }
  }, [selected, dispatch]);

  useEffect(() => {
    if (!employeeList) {
      dispatch(fetchDynamicResource({ resourceType: "getAllEmployees" }));
    }
  }, [dispatch, employeeList]);

  useEffect(() => {
    if (!applications) {
      dispatch(
        fetchDynamicResource({
          resourceType: resourceApplicantion,
        }),
      );
    }
  }, [dispatch, applications]);

  useEffect(() => {
    if (!applications) {
      dispatch(
        fetchDynamicResource({
          resourceType: "getAllApplications",
        }),
      );
    }
  }, [dispatch, applications]);

  useEffect(() => {
    if (!getGroup) {
      dispatch(fetchDynamicResource({ resourceType: "getGroups" }));
    }
  }, [dispatch, getGroup]);

  useEffect(() => {
    if (!getMainApplication) {
      dispatch(fetchDynamicResource({ resourceType: "getMainApplication" }));
    }
  }, [dispatch, getMainApplication]);

  useEffect(() => {
    if (!getAllBranch) {
      dispatch(fetchDynamicResource({ resourceType: "getAllBranches" }));
    }
  }, [dispatch, getAllBranch]);

  useEffect(() => {
    if (!getAllChits) {
      dispatch(fetchDynamicResource({ resourceType: "getAllChits" }));
    }
  }, [dispatch, getAllChits]);

  useEffect(() => {
    if (!winnerList) {
      dispatch(
        fetchDynamicResource({ resourceType: "allAuctionWinnerDetails" }),
      );
    }
  }, [dispatch, winnerList]);

  const branchList = getAllBranch?.branches?.map((item, index) => ({
    id: index + 1,
    name: item.branch,
  }));

  const finalizedWinners = useMemo(() => {
    const winners =
      winnerList?.filter((item) => {
        return item.winner_status === "Auction Final Approved";
      }) || [];
    return winners;
  });
  const handleTerminateReason = async (app_id) => {
    const isDeleted = applications?.find(
      (item) => item.applicant_id === app_id,
    )?.is_deleted;
    if (isDeleted) return;
    const result = await Swal.fire({
      title: "Terminate Application",

      html: `
    <div>
      Please enter the reason for terminating this application
      <span style="color: red; font-weight: bold;">*</span>
    </div>
  `,

      input: "textarea",
      inputPlaceholder: "Enter terminate reason...",
      inputAttributes: {
        "aria-label": "Terminate reason",
      },

      showCancelButton: true,
      confirmButtonText: "Delete",
      cancelButtonText: "Cancel",
      confirmButtonColor: "#dd2a2a",
      cancelButtonColor: "#6c757d",
      reverseButtons: true,

      inputValidator: (value) => {
        if (!value || !value.trim()) {
          return "Please enter a terminate reason.";
        }
        return null;
      },
    });

    if (!result.isConfirmed) {
      return;
    }

    const terminateReason = result.value.trim();
    await handleAppDelete(app_id, terminateReason);
  };

  const handleAppDelete = async (app_id, terminateReason) => {
    try {
      const payload = {
        employee_id: emp_id,
        terminate_reason: terminateReason.trim(),
      };
      const response = await dispatch(
        createDynamicResource({
          resourceType: "terminateApplication",
          params: {
            applicant_id: app_id,
          },
          data: payload,
        }),
      );
      if (response?.payload?.data?.status === 200) {
        setShowForm(false);
        dispatch(
          fetchDynamicResource({
            resourceType: "getAllApplications",
          }),
        );
      }

      // const application = applications.find(
      //   (item) => item?.applicant_id === app_id,
      // );

      // const installmentCount = application?.installment_dues?.length ?? 0;

      // if (installmentCount > 0) {
      //   await Swal.fire({
      //     icon: "error",
      //     title: "Delete Failed",
      //     text: "Cannot terminate application with paid installments.",
      //     confirmButtonColor: "#dd2a2a",
      //   });
      // } else {
      //   await Swal.fire({
      //     icon: "success",
      //     title: "Deleted",
      //     text: "Application deleted successfully.",
      //     confirmButtonColor: "#3085d6",
      //   });
      // }
    } catch (error) {
      console.error("Delete application error:", error);

      await Swal.fire({
        icon: "error",
        title: "Delete Failed",
        text:
          error?.response?.data?.message || "Unable to delete the application.",
      });
    }
  };

  const allAplicationHeading = [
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
    { id: 1, head: "applicant_id" },
    { id: 2, head: "lot_no" },
    { id: 3, head: "chit_id" },
    { id: 4, head: "branch" },
    {
      id: 5,
      head: "full_name",
      change: (e) => {
        return (e.full_name = "Name");
      },
    },
    { id: 7, head: "customer_type" },
    {
      id: 8,
      head: "created_by",
      transform: (e) => {
        return Helpers.transformString(e);
      },
    },
    {
      id: 9,
      head: "updatedAt",
      transform: (e) => {
        if (!e) return "-";
        return moment(e).format("DD-MM-YYYY");
      },
    },
    { id: 10, head: "app_status" },
    ...(role === "General Manager-Development"
      ? [
          {
            id: 11,
            head: "applicant_id",
            change: () => "App Delete",
            transform: (e) => (
              <TouchButton
                error
                text="Delete"
                onClick={() => handleTerminateReason(e)}
              />
            ),
          },
        ]
      : []),
  ];

  useEffect(() => {
    if (
      getAllChits &&
      JSON.stringify(getAllChits) !== JSON.stringify(chitIds)
    ) {
      setChitIds(getAllChits);
    }
  }, [getAllChits, chitIds]);

  const insNoOneApplications = getMainApplication?.applications?.filter(
    (item) =>
      item.ins_no === 1 &&
      (item?.ins_first_approval && item.ins_final_approval) === true,
  );

  const handleChitId = (e) => {
    const chitId = e.target.value;
    setFilteredChitIds(chitId);
  };

  const filteredData = insNoOneApplications?.filter((e) => {
    return filteredChitIds
      ? e.chit_id?.toLowerCase().includes(filteredChitIds.toLowerCase())
      : true;
  });

  const handleAll = (e) => {
    const chitId = e.target.value;
    if (selected === 0) {
      setFilterState((prevState) => ({
        ...prevState,
        filteredall: chitId,
      }));
    } else if (selected === 3) {
      setRemovalState((prevState) => ({
        ...prevState,
        filteredall: chitId,
      }));
    } else if (selected === 4) {
      setRejectState((prevState) => ({
        ...prevState,
        filteredall: chitId,
      }));
    } else if (selected === 5) {
      setSuretyState((prevState) => ({
        ...prevState,
        filteredall: chitId,
      }));
    }
  };

  function removeId(str) {
    return str.match(/\(([^)]+)\)/)?.[1];
  }

  const removeName = (str) => str?.split("(")[0]?.trim();

  const handleStatusfilter = (e) => {
    const status = e.target.value;
    setFilterState((prevState) => ({
      ...prevState,
      dropdownFilter: status,
    }));
  };

  const handleBranch = (e) => {
    const branch = e.target.value;
    setFilterState((prevState) => ({
      ...prevState,
      branchFilter: branch,
    }));
  };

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

  useEffect(() => {
    if (gridRef?.current) {
      gridRef.current.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [rowsPerPage, currentPage]);

  useEffect(() => {
    setRowsPerPage(10);
    setCurrentPage(1);
  }, [selected]);

  const handleSearch = (e) => {
    const searchValue = e.target.value;
    if (selected === 0) {
      setFilterState((prevState) => ({
        ...prevState,
        searchFilter: removeName(searchValue.toUpperCase()),
      }));
    } else if (selected === 3) {
      setRemovalState((prevState) => ({
        ...prevState,
        searchFilter: removeId(searchValue.toLowerCase()),
      }));
    } else if (selected === 4) {
      setRejectState((prevState) => ({
        ...prevState,
        searchFilter: removeId(searchValue.toLowerCase()),
      }));
    } else if (selected === 5) {
      setSuretyState((prevState) => ({
        ...prevState,
        searchFilter: removeId(searchValue.toLowerCase()),
      }));
    }
  };

  const selectedChitId =
    selected === 0
      ? filterState.filteredall
      : selected === 3
        ? removalState.filteredall
        : selected === 4
          ? rejectState.filteredall
          : selected === 5
            ? suretyState.filteredall
            : "";

  const lotList = applications
    ?.filter((item) => {
      if (item.chit_id !== selectedChitId) return false;

      if (selected === 0) {
        return ![
          "Application Removed",
          "Application Transfered",
          "Application Rejected",
          "Application Reconsider",
        ].includes(item.app_status);
      }

      if (selected === 3) {
        return ["Application Removed"].includes(item.app_status);
      }

      if (selected === 4) {
        return ["Application Rejected"].includes(item.app_status);
      }

      if (selected === 5) {
        return ["Application Reconsider"].includes(item.app_status);
      }

      return true;
    })
    ?.map((item, index) => ({
      id: index + 1,
      name: `${item.lot_no} (${item.full_name})`,
    }));

  const sortedData = lotList?.sort((a, b) => {
    const numA = Number(a.name.match(/MFC-(\d+)/)?.[1] || 0);
    const numB = Number(b.name.match(/MFC-(\d+)/)?.[1] || 0);

    return numA - numB;
  });

  const handleTransferApproved = async (id) => {
    const PostData = {
      updated_by: role,
      ...(role === "General Manager-Development"
        ? { transfer_first_approval: true }
        : role === "Senior Manager-Development"
          ? { transfer_final_approval: true }
          : null),
    };
    const response = await dispatch(
      createDynamicResource({
        resourceType:
          role === "General Manager-Development"
            ? "transferFirstApproval"
            : role === "Senior Manager-Development"
              ? "transferFinalApproval"
              : null,
        params: {
          applicant_id: id,
        },
        data: PostData,
      }),
    );
    if (response?.payload?.data?.status === 200) {
      setModalOpen(false);
      setModalType("");
      await dispatch(
        fetchDynamicResource({
          resourceType: transferedResource,
        }),
      );
    } else {
      console.error("Failed to approve transfer");
    }
  };

  const fillteredApp = applications?.filter(
    (app) =>
      app?.app_status !== "Application Transfered" &&
      app?.app_status !== "Application Reconsider" &&
      app.app_status !== "Application Rejected" &&
      app.app_status !== "Application Removed",
  );

  const applicationChitMatch = fillteredApp?.filter((e) => {
    const chitIdMatch = filterState.filteredall
      ? e.chit_id?.toLowerCase().includes(filterState.filteredall.toLowerCase())
      : true;

    const branchMatch = filterState.branchFilter
      ? e.branch?.toLowerCase().includes(filterState.branchFilter.toLowerCase())
      : true;

    const filterdName = filterState.searchFilter
      ? e.lot_no?.toUpperCase().includes(filterState.searchFilter)
      : true;

    return chitIdMatch && filterdName && branchMatch;
  });

  const handleApprovalOpen = (data) => {
    setSelectedRemoval(data);
  };

  useEffect(() => {
    if (!getAllRemovedApplication) {
      dispatch(
        fetchDynamicResource({
          resourceType: "getAllRemovedApplication",
        }),
      );
    }
  }, [dispatch]);

  const RemovalApp = getAllRemovedApplication?.data?.filter(
    (app) => app?.removal_final_approval,
  );

  const removalHeadings = [
    ...local.removalCreation,
    {
      id: 16,
      head: "settlement_status",
      transform: (e) => {
        return !e ? "Settlement Not Initiated" : e;
      },
    },
  ];

  const removalFilter = RemovalApp?.filter((e) => {
    const chitIdMatch = removalState.filteredall
      ? e.chit_id
          ?.toLowerCase()
          .includes(removalState.filteredall.toLowerCase())
      : true;

    const branchMatch = filterState.branchFilter
      ? e.branch?.toLowerCase().includes(filterState.branchFilter.toLowerCase())
      : true;

    const filteredName = removalState.searchFilter
      ? e.full_name
          ?.toLowerCase()
          .includes(removalState.searchFilter.toLowerCase())
      : true;

    const status = e?.settlement_status ?? "Settlement Not Initaited";

    const fileredStatus = filterState?.dropdownFilter
      ? status.toLowerCase() === filterState.dropdownFilter.toLowerCase()
      : true;

    return chitIdMatch && filteredName && fileredStatus && branchMatch;
  });

  const rejectedApp = applications?.filter((item) => item.reject_app === true);

  const rejectdFilter = rejectedApp?.filter((e) => {
    const chitIdMatch = rejectState.filteredall
      ? e.chit_id?.toLowerCase().includes(rejectState.filteredall.toLowerCase())
      : true;

    const filterdName = rejectState.searchFilter
      ? e.full_name?.toLowerCase().includes(rejectState.searchFilter)
      : true;

    const branchMatch = filterState.branchFilter
      ? e.branch?.toLowerCase().includes(filterState.branchFilter.toLowerCase())
      : true;

    return chitIdMatch && filterdName && branchMatch;
  });

  const filteredIds = filteredData?.map((item) => item.id) || [];

  const updateChitIds = (selectedIds) => {
    const selectedFilteredData = insNoOneApplications?.filter((item) =>
      selectedIds.includes(item.id),
    );
    const applicantIds = selectedFilteredData?.map((item) => item.applicant_id);
    setChitIds(applicantIds || []);
  };

  const toggleSelectionAll = () => {
    if (selectedIds.length === filteredIds.length) {
      setSelectedIds([]);
      setChitIds([]);
    } else {
      setSelectedIds(filteredIds);
      updateChitIds(filteredIds);
    }
  };

  const toggleSelection = (id) => {
    setSelectedIds((prevSelectedIds) => {
      const updatedSelectedIds = prevSelectedIds.includes(id)
        ? prevSelectedIds.filter((selectedId) => selectedId !== id)
        : [...prevSelectedIds, id];

      updateChitIds(updatedSelectedIds);
      return updatedSelectedIds;
    });
  };
  const getapplicantids = filteredData
    ?.filter((item) => selectedIds?.includes(item.id))
    .map((filteredItem) => filteredItem.applicant_id);

  const getMemberNamesMap = applications?.map((item) => ({
    id: item.applicant_id,
    name: item.full_name,
  }));

  const getMemberName = (id) => {
    const member = getMemberNamesMap?.find((item) => item.id === id);
    return member ? member.name : "Name not found";
  };

  const convertHeading = [
    {
      id: 1,
      head: "id",
      change: () => (
        <div onClick={(event) => event.stopPropagation()}>
          <Checkbox
            sx={{ color: "white" }}
            onChange={toggleSelectionAll}
            checked={
              selectedIds.length === filteredIds.length &&
              filteredIds.length > 0
            }
          />
          <span>id</span>
        </div>
      ),
      transform: (value) => (
        <div onClick={(event) => event.stopPropagation()}>
          <Checkbox
            sx={{ color: "white" }}
            onChange={() => toggleSelection(value)}
            checked={selectedIds.includes(value)}
          />
          <span>{value}</span>
        </div>
      ),
    },
    { id: 2, head: "lot_no" },
    { id: 2, head: "chit_id" },
    {
      id: 3,
      head: "applicant_id",
      change: (e) => {
        return (e.applicant_id = "Member Name");
      },
      transform: (value) => {
        const applicantIds = Array.isArray(value) ? value : [value];
        const memberDetails = applicantIds.map((id) => {
          const name = getMemberName(id);
          return { id, name };
        });
        return (
          <div onClick={(event) => event.stopPropagation()}>
            {memberDetails.map((member, index) => (
              <p key={index}>{member.name}</p>
            ))}
          </div>
        );
      },
    },
    { id: 4, head: "ins_no" },
    { id: 5, head: "ins_due" },
    {
      id: 6,
      head: "ins_approval_status",
      change: (e) => {
        return (e.ins_approval_status = "Status");
      },
    },
  ];

  useEffect(() => {
    setShowForm(false);
  }, [selected]);

  useEffect(() => {
    if (!showForm && isTransfer) {
      setSelected(2); // go back to Transfer tab
    }
  }, [showForm, isTransfer]);

  const openTransferModal = (rowData) => {
    setModalType("transfer");
    setSelectedRowData(rowData);
    setModalOpen(true);
  };

  const openRemovalModal = () => {
    setModalType("removal");
    setModalOpen(true);
  };

  const openSuretyModel = (rowData) => {
    setModalType("surety");
    setSelectedRowData(rowData);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setModalType("");
  };

  const [hoverIndex, setHoverIndex] = useState(null);
  const finalsuretyadmin = [
    "Assistant Manager-Development",
    "Associates-Development",
    "General Manager-Development",
    "Senior Manager-Development",
    "Assistant Manager-Payment",
    "Associates-Payment",
    "General Manager-Payment",
    "Senior Manager-Payment",
  ];

  const arr1 = [
    {
      icon: (
        <TooltipHover
          title={"Personal Details"}
          icon={
            <FaUser
              size={hoverIndex === 0 ? 25 : 20}
              color="rgb(228, 187, 109)"
            />
          }
        />
      ),
      name: "personal_details",
    },
    {
      icon: (
        <TooltipHover
          title={"Other Details"}
          icon={
            <FaAddressCard
              size={hoverIndex === 1 ? 25 : 20}
              color="rgb(228, 187, 109)"
            />
          }
        />
      ),
      name: "other_details",
    },
    {
      icon: (
        <TooltipHover
          title={"Document Details"}
          icon={
            <IoDocuments
              size={hoverIndex === 5 ? 25 : 20}
              color="rgb(228, 187, 109)"
            />
          }
        />
      ),
      name: "document_details",
    },
    ...(isTransfer
      ? [
          {
            icon: (
              <TooltipHover
                title={"Proposed Surety"}
                icon={
                  <GiWallet
                    size={hoverIndex === 2 ? 25 : 20}
                    color="rgb(228, 187, 109)"
                  />
                }
              />
            ),
            name: "proposed_surety",
          },
        ]
      : []),
  ];

  const arr2 = [
    {
      icon: (
        <TooltipHover
          title={"Proposed Surety"}
          icon={
            <GiWallet
              size={hoverIndex === 2 ? 25 : 20}
              color="rgb(228, 187, 109)"
            />
          }
        />
      ),
      name: "proposed_surety",
    },
    ...(finalsuretyadmin.includes(role)
      ? [
          {
            icon: (
              <TooltipHover
                title={"Final Payment Surety"}
                icon={
                  <PiWalletFill
                    size={hoverIndex === 3 ? 25 : 20}
                    color="rgb(228, 187, 109)"
                  />
                }
              />
            ),
            name: "final_payment_surety",
          },
        ]
      : []),
    // {
    //   icon: (
    //     <TooltipHover
    //       title={"Family Chit Details"}
    //       icon={
    //         <MdFamilyRestroom
    //           size={hoverIndex === 4 ? 25 : 20}
    //           color="rgb(228, 187, 109)"
    //         />
    //       }
    //     />
    //   ),
    //   name: "family_chit_details",
    // },
    {
      icon: (
        <TooltipHover
          title={"Md Details"}
          icon={
            <PiUserCirclePlusFill
              size={hoverIndex === 5 ? 25 : 20}
              color="rgb(228, 187, 109)"
            />
          }
        />
      ),
      name: "md_details",
    },
  ];

  const ReconsiderApp = applications?.filter(
    (app) => app?.reconsider_app == true,
  );

  // const filterData = insNoOneApplications?.filter((e) => {
  //   const chitIdMatch = filteredChitIds
  //     ? e.chit_id?.toLowerCase().includes(filteredChitIds?.toLowerCase())
  //     : true;

  //   return chitIdMatch;
  // });

  const filterData = ReconsiderApp?.filter((e) => {
    const filterdName = suretyState.searchFilter
      ? e.full_name?.toLowerCase().includes(suretyState.searchFilter)
      : true;
    return filterdName;
  });

  const handleConvert = async () => {
    if (getapplicantids?.length === 0) return;

    await dispatch(
      createDynamicResource({
        resourceType: "convertMainApplication",
        params: {
          chit_id: filteredChitIds,
        },
        data: {
          applicant_id: getapplicantids,
        },
      }),
    );
  };

  const separatedData = applications?.map(({ id, full_name, lot_no }) => {
    return {
      id,
      name: `${full_name} (${lot_no})`,
    };
  });

  const applicantData = applications?.map((item, index) => ({
    id: index,
    name: `${item.applicant_id}`,
  }));

  const [selectedQuery, setSelectedQuery] = useState({
    transfer_on: "",
    chit_id: "",
  });
  const handleselectedQuery = (e) => {
    const { name, value } = e.target;
    setSelectedQuery({ ...selectedQuery, [name]: value });
  };

  const value = selectedQuery.transfer_on;
  let day, month, year;

  if (value) {
    [day, month, year] = value.split("-");
  }

  const filteringData = getTransferedApplications?.data?.filter((e) => {
    const dateMatch =
      day && month && year
        ? e?.transfer_on?.toLowerCase()?.includes(`${day}-${month}-${year}`)
        : true;

    const chitIdMatch = selectedQuery?.chit_id
      ? e.chit_id?.toLowerCase().includes(selectedQuery?.chit_id?.toLowerCase())
      : true;

    const branchMatch = filterState.branchFilter
      ? e.branch?.toLowerCase().includes(filterState.branchFilter.toLowerCase())
      : true;

    return dateMatch && chitIdMatch && branchMatch;
  });

  const singleApplication = async (e) => {
    try {
      const response = await dispatch(
        fetchDynamicResource({
          resourceType: `/getApplication/${e?.applicant_id}`,
        }),
      );
      const data = response.payload.data;
      if (data && Object.keys(data).length > 0) {
        setSelectedRowData(data);
        setShowForm(true);
        setIsTransfer(false);
      }
    } catch (e) {
      console.log(e, "Something went wrong!");
    }
  };

  const handleReset = () => {
    setSelectedQuery({
      transfer_on: "",
      chit_id: "",
    });
    setFilterState({
      filteredall: "",
      searchFilter: "",
    });
    setRemovalState({
      filteredall: "",
      searchFilter: "",
    });
    setRejectState({
      filteredall: "",
      searchFilter: "",
    });
    setSuretyState({
      filteredall: "",
      searchFilter: "",
    });
    setSelectedDate(null);
    setFilteredChitIds("");
  };

  const selectedProp =
    modalType === "transfer"
      ? "transferCreation"
      : modalType === "removal"
        ? "removalCreation"
        : // : modalType === "surety"
          // ? "suretyCreation"
          "";

  const transferredApplications =
    applications?.filter(
      (item) => item.app_status === "Application Transfered",
    ) || [];

  const transferredBranches = Array.from(
    new Set(transferredApplications.map((item) => item.branch)),
  ).map((branchName, index) => ({
    id: index + 1,
    name: branchName,
  }));

  const transferProp = isTransfer
    ? [isTransfer, transferredBranches, transferredApplications]
    : undefined;

  const arrayDetails = isTransfer ? arr1 : [...arr1, ...arr2];

  const sortedChit = chitIds?.map((item, idx) => {
    return {
      id: idx + 1,
      name: item.name,
    };
  });

  return (
    <div className="scroll-to-top" ref={gridRef}>
      <Card
        sx={{
          background: background_color,
          padding: "12px",
          backdropFilter: "blur(10px)",
        }}
      >
        <Grid container spacing={2}>
          <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
            {selectedRowData && showForm ? (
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
                onClick={() => {
                  setSelectedRowData(false);
                  setShowForm(false);
                  setIsTransfer(false);
                }}
              >
                Back
              </Button>
            ) : (
              <TabComponent
                data={tabNames}
                setSelected={setSelected}
                selected={selected}
              />
            )}
          </Grid>
          <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
            <Box>
              {selected === 0 && !showForm && (
                <>
                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      padding: "1rem",
                      gap: "1rem",
                    }}
                  >
                    <Grid
                      container
                      spacing={2}
                      p={1}
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: "1rem",
                      }}
                    >
                      <Grid item xl={3} lg={3} md={3} sm={6} xs={12}>
                        <DropDown
                          isLabel
                          label="Chit Id"
                          isSearch
                          data={sortedChit}
                          value={filterState.filteredall}
                          onChange={handleAll}
                        />
                      </Grid>
                      <Grid item xl={3} lg={3} md={3} sm={6} xs={12}>
                        <DropDown
                          isLabel
                          isSearch
                          label={"Member Name"}
                          data={sortedData}
                          placeholder="Search Lot No"
                          value={filterState.searchFilter}
                          onChange={handleSearch}
                        />
                      </Grid>
                      {headOffice && (
                        <Grid item xl={3} lg={3} md={3} sm={6} xs={12}>
                          <DropDown
                            isLabel
                            label="Branch"
                            isSearch
                            data={branchList}
                            value={filterState.branchFilter}
                            onChange={handleBranch}
                          />
                        </Grid>
                      )}
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          gap: "2rem",
                          marginTop: 5,
                        }}
                      >
                        <TouchButton
                          error
                          text={"Reset"}
                          onClick={handleReset}
                        />
                      </Box>
                    </Grid>
                    <TableComponent
                      heading={allAplicationHeading}
                      rows={applicationChitMatch}
                      sort={"desc"}
                      loading={loadingRedux}
                      openModal
                      selectedData={(e) => {
                        // singleApplication(e);
                        setSelectedRowData(e);
                        setShowForm(true);
                        setIsTransfer(false);
                      }}
                      getTotalPage={handleCurrentPage}
                      getTotalRowPage={handleCurrentRowPage}
                      onPageChange={handlePageChange}
                      onRowsPerPageChange={handleRowsPerPageChange}
                      initialCurrentPage={currentPage}
                      initialRowsPerPage={rowsPerPage}
                    />
                  </Box>
                </>
              )}
              {showForm && (
                <ApplicationForm
                  data={arrayDetails}
                  configrationText={"application_update"}
                  modalForm
                  hoverIndex={hoverIndex}
                  setHoverIndex={setHoverIndex}
                  selectedData={selectedRowData}
                  modelApplication
                  setShowForm={setShowForm}
                  isTransfer={transferProp}
                  getGroup={getGroup}
                  employeeList={employeeList}
                />
              )}
              {selected === 1 && (
                <ApplicationForm
                  configrationText={"application_created"}
                  data={arr1}
                  hoverIndex={hoverIndex}
                  setHoverIndex={setHoverIndex}
                  modalForm
                  employeeList={employeeList}
                  getGroup={getGroup}
                />
              )}
              {selected === 2 && !showForm && (
                <Box>
                  <>
                    <Grid container spacing={2} pt={2}>
                      <Grid item xl={3} lg={3} md={3} sm={6} xs={12}>
                        <DropDown
                          isSearch
                          isLabel
                          label={"Chit Id"}
                          data={sortedChit}
                          name={"chit_id"}
                          value={selectedQuery.chit_id}
                          onChange={handleselectedQuery}
                        />
                      </Grid>
                      {headOffice && (
                        <Grid item xl={3} lg={3} md={3} sm={6} xs={12}>
                          <DropDown
                            isLabel
                            label="Branch"
                            isSearch
                            data={branchList}
                            value={filterState.branchFilter}
                            onChange={handleBranch}
                          />
                        </Grid>
                      )}
                      <Grid
                        item
                        xl={5.5}
                        lg={5.5}
                        md={5.5}
                        sm={6}
                        xs={12}
                        sx={{
                          display: "flex",
                          justifyContent: "flex-start",
                          alignItems: "center",
                          padding: "12px",
                          marginTop: "25px",
                          gap: "1rem",
                        }}
                      >
                        <TouchButton
                          success
                          variant="contained"
                          sx={{ float: "right" }}
                          onClick={openTransferModal}
                          text={"Create"}
                        />
                        <TouchButton
                          success
                          variant="contained"
                          sx={{ float: "right" }}
                          onClick={() => {
                            setIsTransfer(true);
                            setShowForm(true);
                            setSelectedRowData(true);
                            setSelected(2);
                          }}
                          text={"Add Transfer Application"}
                        />
                        <TouchButton
                          error
                          text={"Reset"}
                          onClick={handleReset}
                        />
                      </Grid>
                    </Grid>
                    <TableComponent
                      heading={local.transferCreation}
                      sort={"desc"}
                      style={{ marginTop: 1 }}
                      rows={filteringData}
                      selectedData={openTransferModal}
                      loading={loadingRedux}
                      openModal
                      getTotalPage={handleCurrentPage}
                      getTotalRowPage={handleCurrentRowPage}
                      onPageChange={handlePageChange}
                      onRowsPerPageChange={handleRowsPerPageChange}
                      initialCurrentPage={currentPage}
                      initialRowsPerPage={rowsPerPage}
                    />
                  </>
                </Box>
              )}

              {/* {selected === 3 && (
                <>
                  <Box sx={{ display: "flex", flexDirection: "column" }}>
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        width: "full",
                        gap: "2rem",
                      }}
                    >
                      <Box sx={{ width: "300px" }}>
                        <DropDown
                          isLabel
                          label={"Chit Id"}
                          isSearch
                          data={chitIds}
                          value={filteredChitIds}
                          onChange={handleChitId}
                        />
                      </Box>
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          gap: "2rem",
                          marginTop: 3,
                        }}
                      >
                        <TouchButton
                          error
                          text={"Reset"}
                          onClick={handleReset}
                        />
                        {getapplicantids?.length !== 0 && (
                          <TouchButton
                            text={"Convert"}
                            onClick={handleConvert}
                          />
                        )}
                      </Box>
                    </Box>
                    <TableComponent
                      heading={convertHeading}
                      style={{ marginTop: 1 }}
                      openModal
                      selectedData={openSuretyModel}
                      rows={filterData}
                    />
                  </Box>
                </>
              )} */}

              {selected === 3 && (
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    padding: "1rem",
                    gap: "1rem",
                  }}
                >
                  <Grid
                    container
                    spacing={2}
                    p={1}
                    sx={{ display: "flex", alignItems: "center", gap: "1rem" }}
                  >
                    <Grid item xl={3.5} lg={3.5} md={3.5} sm={5.5} xs={12}>
                      <DropDown
                        isLabel
                        label="Chit Id"
                        isSearch
                        data={sortedChit}
                        value={removalState.filteredall}
                        onChange={handleAll}
                      />
                    </Grid>
                    <Grid item xl={3.5} lg={3.5} md={3.5} sm={5.5} xs={12}>
                      <DropDown
                        isLabel
                        label={"Member Name"}
                        data={sortedData}
                        placeholder="Search Lot No"
                        value={removalState.searchFilter}
                        onChange={handleSearch}
                      />
                    </Grid>
                    <Grid item xl={3.5} lg={3.5} md={3.5} sm={5.5} xs={12}>
                      <DropDown
                        isLabel
                        label="Payment Status"
                        isSearch
                        data={suretyStatus}
                        value={filterState.dropdownFilter}
                        onChange={handleStatusfilter}
                      />
                    </Grid>
                    {headOffice && (
                      <Grid item xl={3.5} lg={3.5} md={3.5} sm={5.5} xs={12}>
                        <DropDown
                          isLabel
                          label="Branch"
                          isSearch
                          data={branchList}
                          value={filterState.branchFilter}
                          onChange={handleBranch}
                        />
                      </Grid>
                    )}
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: "2rem",
                        marginTop: 5,
                      }}
                    >
                      <TouchButton error text={"Reset"} onClick={handleReset} />
                    </Box>
                  </Grid>
                  <TableComponent
                    heading={removalHeadings}
                    rows={removalFilter}
                    sort={"desc"}
                    selectedData={handleApprovalOpen}
                    loading={loadingRedux}
                    openModal
                    style={{ marginTop: 1 }}
                    getTotalPage={handleCurrentPage}
                    getTotalRowPage={handleCurrentRowPage}
                    onPageChange={handlePageChange}
                    onRowsPerPageChange={handleRowsPerPageChange}
                    initialCurrentPage={currentPage}
                    initialRowsPerPage={rowsPerPage}
                  />
                  <Box>
                    <ModalComponent
                      title={"Application Removal"}
                      open={selectedRemoval}
                      key={selectedRemoval ? "open" : "closed"}
                      onClose={() => setSelectedRemoval(false)}
                      selectedProp="suitRemovalCreation"
                      selectedData={selectedRemoval}
                      width={"650px"}
                    />
                  </Box>
                </Box>
              )}
              {selected === 4 && (
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    padding: "1rem",
                    gap: "1rem",
                  }}
                >
                  <Grid
                    container
                    spacing={2}
                    p={1}
                    sx={{ display: "flex", alignItems: "center", gap: "1rem" }}
                  >
                    <Grid item xl={3.5} lg={3.5} md={3.5} sm={6} xs={12}>
                      <DropDown
                        isLabel
                        label="Chit Id"
                        isSearch
                        data={sortedChit}
                        name={"chit_id"}
                        value={rejectState.filteredall}
                        onChange={handleAll}
                      />
                    </Grid>
                    <Grid item xl={3} lg={3} md={3} sm={6} xs={12}>
                      <DropDown
                        isLabel
                        label={"Member Name"}
                        data={sortedData}
                        placeholder="Search Lot No"
                        value={removalState.searchFilter}
                        onChange={handleSearch}
                      />
                    </Grid>
                    {headOffice && (
                      <Grid item xl={3} lg={3} md={3} sm={6} xs={12}>
                        <DropDown
                          isLabel
                          label="Branch"
                          isSearch
                          data={branchList}
                          value={filterState.branchFilter}
                          onChange={handleBranch}
                        />
                      </Grid>
                    )}
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: "2rem",
                        marginTop: 5,
                      }}
                    >
                      <TouchButton error text={"Reset"} onClick={handleReset} />
                    </Box>
                  </Grid>
                  <TableComponent
                    heading={rejectedHeadings}
                    rows={rejectdFilter}
                    sort={"desc"}
                    loading={loadingRedux}
                    style={{ marginTop: 1 }}
                    getTotalPage={handleCurrentPage}
                    getTotalRowPage={handleCurrentRowPage}
                    onPageChange={handlePageChange}
                    onRowsPerPageChange={handleRowsPerPageChange}
                    initialCurrentPage={currentPage}
                    initialRowsPerPage={rowsPerPage}
                  />
                </Box>
              )}
              {selected === 5 && !showForm && (
                <>
                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      padding: "1rem",
                      gap: "1rem",
                    }}
                  >
                    <Grid
                      container
                      spacing={2}
                      p={1}
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: "1rem",
                      }}
                    >
                      <Grid item xl={3} lg={3} md={3} sm={6} xs={12}>
                        <DropDown
                          isLabel
                          label="Chit Id"
                          isSearch
                          data={sortedChit}
                          name={"chit_id"}
                          value={suretyState.filteredall}
                          onChange={handleAll}
                        />
                      </Grid>
                      <Grid item xl={3} lg={3} md={3} sm={6} xs={12}>
                        <DropDown
                          isLabel
                          label={"Member Name"}
                          data={sortedData}
                          placeholder="Search Lot No"
                          value={removalState.searchFilter}
                          onChange={handleSearch}
                        />
                      </Grid>
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          gap: "2rem",
                          marginTop: 5,
                        }}
                      >
                        <TouchButton
                          error
                          text={"Reset"}
                          onClick={handleReset}
                        />
                      </Box>
                    </Grid>
                    <TableComponent
                      heading={reConsiderHeadings}
                      sort={"desc"}
                      style={{ marginTop: 1 }}
                      rows={filterData}
                      openModal
                      loading={loadingRedux}
                      selectedData={(e) => {
                        setSelectedRowData(e);
                        setShowForm(true);
                      }}
                      getTotalPage={handleCurrentPage}
                      getTotalRowPage={handleCurrentRowPage}
                      onPageChange={handlePageChange}
                      onRowsPerPageChange={handleRowsPerPageChange}
                      initialCurrentPage={currentPage}
                      initialRowsPerPage={rowsPerPage}
                    />
                  </Box>
                </>
              )}
            </Box>
          </Grid>
        </Grid>
      </Card>
      <ModalComponent
        transferedByName={separatedData}
        dropDownData={sortedChit}
        applications={applications}
        open={modalOpen}
        selectedData={selectedRowData}
        winnerList={finalizedWinners}
        onClose={closeModal}
        selectedProp={selectedProp}
        key={modalOpen ? "open" : "closed"}
        onSubmit={() => handleTransferApproved(selectedRowData?.applicant_id)}
        title={
          modalType === "transfer"
            ? "Transfer Details"
            : modalType === "removal"
              ? "Removal Details"
              : // : modalType === "surety"
                // ? "Surety Details"
                ""
        }
        width={"650px"}
      />
    </div>
  );
};

export default Application;
