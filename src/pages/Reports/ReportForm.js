import React, { useEffect, useMemo, useState } from "react";
import {
  Grid,
  Alert,
  Dialog,
  Box,
  Button,
  Checkbox,
  FormGroup,
  FormControlLabel,
} from "@mui/material";
import { REPORTS_DATA } from "./ReportsData";
import ReportAPI from "./ReportApi.js";
import TouchButton from "../../components/Buttons/TouchButton.jsx";
import InputComponent from "../../components/InputComponent.jsx";
import DateComponent from "../../components/DateComponent.jsx";
import DropDown from "../../components/DropDown.jsx";
import local from "../../utills/LocalDatabase.js";
import Loader from "../../components/loader/Loader.jsx";
import { useDispatch, useSelector } from "react-redux";
import xlsLogoImg from "../../components/assets/Images/xlsLogo.png";
import {
  fetchDynamicResource,
  getResourceCode,
} from "../../redux/resourceSlice";
import { toast } from "react-toastify";
import * as XLSX from "xlsx";
import Cookies from "universal-cookie";
import instance from "../../utills/instance.js";
import CheckBoxComponent from "../../components/CheckBoxComponent.jsx";
import { CheckBox } from "@mui/icons-material";
import dayjs from "dayjs";

const OrderData = [
  { id: 1, name: "Business value" },
  { id: 2, name: "Application count" },
];

const groupStatusList = [
  { id: 1, name: "Archive" },
  { id: 2, name: "Ready to Start" },
  { id: 3, name: "Cancelled" },
  { id: 4, name: "Completed" },
  { id: 5, name: "Started" },
];

const ticketStatusList = [
  { id: 1, name: "All" },
  { id: 2, name: "Pending" },
  { id: 3, name: "Complete" },
];

const branchList1 = [
  { id: 1, name: "All" },
  { id: 2, name: "Chennai" },
  { id: 3, name: "Head Office" },
  { id: 4, name: "Mayiladuturai Head Office" },
];

const reportsWithChitId = [
  "Arrear Member List",
  "Subscribers Address List",
  "Application List",
  "Budget Report",
  "Substitute and Transfer",
  "Commenced Groups",
  "Closed Groups",
  "Transfer",
  "Substitute",
];

const ReportForm = ({ modules }) => {
  const { subModules, reportValue } = modules;
  const initialFormState = {
    from_date: "",
    to_date: "",
    ref_code: "",
    emp_id: "",
    chit_id: "",
    branch: "",
    months: "",
    canvasser_comment: "",
    export_type: "PDF",
    canvasser_type: "",
    applicant_id: "",
    lot_no: "",
    full_name: "",
    auction_no: "",
    date: "",
    financial_year: "",
    order_by_topper: "",
    un_adjusted: "",
    mode_of_pay: "",
    receipt_no: "",
    group_status: "",
    ticket_status: "",
    duration_type: "",
    status_filter: "",
  };

  const [formData, setFormData] = useState(initialFormState);
  const [loading, setLoading] = useState(false);
  const [previewLoading, setPreviewLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [filteredChitIds, setFilteredChitIds] = useState("");
  const [selectedBranch, setSelectedBranch] = useState("");
  const [key, setKey] = useState(0);
  const [showPreview, setShowPreview] = useState(false);
  const [previewBlobUrl, setPreviewBlobUrl] = useState(null);
  const [previewHtml, setPreviewHtml] = useState("");
  const [checked, setChecked] = useState(true);
  const dispatch = useDispatch();
  const cookies = new Cookies();

  const getAllBranch = useSelector(
    (state) => state.resource.globalStore.getAllBranches,
  );
  const getallChits = useSelector((state) =>
    getResourceCode(state, "getAllChits"),
  );
  const applications = useSelector((state) =>
    getResourceCode(state, "getAllApplicationDetails"),
  );
  const getGroup = useSelector((state) => getResourceCode(state, "getGroups"));
  const employeeList = useSelector(
    (state) => state.resource.globalStore.getAllEmployees,
  );

  const getTransferedApplications = useSelector((state) =>
    getResourceCode(state, "getAllTransferedApplications"),
  );
  const getAllRemovedApplication =
    useSelector((state) =>
      getResourceCode(state, "getAllRemovedApplication"),
    ) || [];

  useEffect(() => {
    if (getAllRemovedApplication) {
      dispatch(
        fetchDynamicResource({
          resourceType: "getAllRemovedApplication",
        }),
      );
    }
  }, [dispatch]);

  useEffect(() => {
    if (!getTransferedApplications) {
      dispatch(
        fetchDynamicResource({
          resourceType: "getAllTransferedApplications",
        }),
      );
    }
  }, [dispatch]);

  useEffect(() => {
    if (!getAllBranch) {
      dispatch(
        fetchDynamicResource({
          resourceType: "getAllBranches",
        }),
      );
    }
  }, [dispatch, getAllBranch]);

  useEffect(() => {
    if (!applications) {
      dispatch(
        fetchDynamicResource({ resourceType: "getAllApplicationDetails" }),
      );
    }
  }, [dispatch, applications]);

  useEffect(() => {
    if (!getGroup) {
      dispatch(fetchDynamicResource({ resourceType: "getGroups" }));
    }
  }, [dispatch, getGroup]);

  useEffect(() => {
    if (!employeeList) {
      dispatch(fetchDynamicResource({ resourceType: "getAllEmployees" }));
    }
  }, [dispatch, employeeList]);

  useEffect(() => {
    if (getAllRemovedApplication) {
      dispatch(
        fetchDynamicResource({
          resourceType: "getAllRemovedApplication",
        }),
      );
    }
  }, [dispatch]);

  useEffect(() => {
    if (!getTransferedApplications) {
      dispatch(
        fetchDynamicResource({
          resourceType: "getAllTransferedApplications",
        }),
      );
    }
  }, [dispatch]);

  const loggedInBranch = cookies.get("branch");
  const loggedEmpID = cookies.get("emp_id");
  const empRole = cookies.get("emp_role");
  const canvasserActivity = cookies.get("canvasser_activity");

  const handleCheckboxChange = (name) => (event) => {
    const checked = event.target.checked;

    setFormData((prev) => ({
      ...prev,
      [name]: checked,
      ...(name === "canvasser_type" && checked ? { ref_code: "" } : {}),
    }));
  };

  const sortedChit = getallChits?.map((item, idx) => {
    return {
      id: idx + 1,
      name: item.name,
    };
  });

  const sortedChitList = Array.isArray(getallChits)
    ? getallChits
        .filter((item) => item?.active_status !== "Let Start")
        .map((item, idx) => ({
          id: idx + 1,
          name: item?.name,
        }))
    : [];

  const branchList = getAllBranch?.branches?.map((item) => ({
    id: `${item.id}`,
    name: `${item.branch}`,
  }));

  const defaultBranch = {
    id: 0,
    name: "All",
  };

  const selectedGroup = useMemo(() => {
    const groups = Array.isArray(getGroup) ? getGroup : getGroup?.data || [];

    return groups.find(
      (group) => String(group?.chit_id) === String(formData?.chit_id),
    );
  }, [getGroup, formData?.chit_id]);

  const monthsList = useMemo(() => {
    const duration = Number(selectedGroup?.duration) || 0;
    return Array.from({ length: duration }, (_, index) => ({
      id: index + 1,
      name: String(index + 1),
    }));
  }, [selectedGroup]);

  const filteredBranchList = [defaultBranch, ...(branchList || [])];

  const HEAD_OFFICE_BRANCHES = ["Head Office", "Mayiladuturai"];

  const canSelectBranch = HEAD_OFFICE_BRANCHES.includes(loggedInBranch);

  const removedList = Array.isArray(getAllRemovedApplication)
    ? getAllRemovedApplication
    : Array.isArray(getAllRemovedApplication?.data)
      ? getAllRemovedApplication.data
      : [];
  const transferredList = Array.isArray(getTransferedApplications)
    ? getTransferedApplications
    : Array.isArray(getTransferedApplications?.data)
      ? getTransferedApplications.data
      : [];

  const removedLotNos = removedList.filter(
    (item) => item.chit_id === formData.chit_id,
  );

  const transferredLotNos = transferredList.filter(
    (item) => item.chit_id === formData.chit_id,
  );

  const effectiveBranch = formData.branch || loggedInBranch || "";

  const originalApplications = (applications?.data || []).filter(
    (item) => item?.chit_id === formData?.chit_id && item?.lot_no !== "MFC-00",
  );

  const originalLength = originalApplications.length;
  const allAccess = ["Head Office", "Mayiladuturai", "All"];

  const getLotNo = originalApplications
    .filter((item) => item?.lot_no !== "MFC-00")
    .filter((item) =>
      allAccess.includes(effectiveBranch)
        ? true
        : !effectiveBranch || item?.branch === effectiveBranch,
    )
    .map((item) => ({
      id: item?.lot_no,
      name: `${item.lot_no} - (${item.full_name})`,
    }))
    .sort((a, b) => {
      const numA = Number(a?.name?.match(/MFC-(\d+)/)?.[1] || 0);
      const numB = Number(b?.name?.match(/MFC-(\d+)/)?.[1] || 0);
      return numA - numB;
    });

  const applicationList = useMemo(() => {
    if (Array.isArray(applications)) {
      return applications;
    }

    // Handle common API response structures
    if (Array.isArray(applications?.data)) {
      return applications.data;
    }

    if (Array.isArray(applications?.applications)) {
      return applications.applications;
    }

    if (Array.isArray(applications?.results)) {
      return applications.results;
    }

    return [];
  }, [applications]);

  const selectedBranchValue = selectedBranch || formData.branch || "";

  const filteredApplications = useMemo(() => {
    if (!Array.isArray(applicationList)) {
      return [];
    }

    const branch = String(selectedBranchValue).trim().toLowerCase();

    if (!branch || branch === "all") {
      return applicationList;
    }

    return applicationList.filter((item) => {
      const itemBranch = String(item?.branch ?? "")
        .trim()
        .toLowerCase();

      return itemBranch === branch;
    });
  }, [applicationList, selectedBranchValue]);

  const ChitList = useMemo(() => {
    if (!Array.isArray(filteredApplications)) {
      return [];
    }

    const chitMap = new Map();

    filteredApplications.forEach((item) => {
      const chitId = item?.chit_id;

      if (chitId !== undefined && chitId !== null && chitId !== "") {
        chitMap.set(String(chitId), {
          id: String(chitId),
          name: String(chitId),
        });
      }
    });

    return Array.from(chitMap.values());
  }, [filteredApplications]);

  const LotNoList = useMemo(() => {
    if (!Array.isArray(filteredApplications)) {
      return [];
    }

    const lotMap = new Map();

    filteredApplications.forEach((item) => {
      const lotNo = item?.lot_no;

      if (lotNo !== undefined && lotNo !== null && lotNo !== "") {
        lotMap.set(String(lotNo), {
          id: String(lotNo),
          name: String(lotNo),
        });
      }
    });

    return Array.from(lotMap.values());
  }, [filteredApplications]);

  const withForeman = [
    {
      id: "FOREMAN",
      name: `${`MFC-${String(originalLength + 1).padStart(2, "0")}`} - (${"The Foreman and Managing Director"})`,
    },
    ...(getLotNo || []),
  ];

  const removalLotNo = removedLotNos
    ?.filter(
      (item) =>
        item?.chit_id === formData?.chit_id && item?.lot_no !== "MFC-00",
    )
    ?.map((item) => ({
      id: item?.lot_no,
      name: `${item.lot_no} - (${item.full_name})`,
    }));

  const removalSortedData = [
    ...(removalLotNo || [])?.sort((a, b) => {
      const numA = Number(a?.name?.match(/MFC-(\d+)/)?.[1] || 0);
      const numB = Number(b?.name?.match(/MFC-(\d+)/)?.[1] || 0);
      return numA - numB;
    }),
  ];

  const groupStatus = [
    { id: 1, name: "All" },
    { id: 2, name: "Started & Completed" },
  ];

  const nameList = useMemo(() => {
    if (!Array.isArray(employeeList) || employeeList.length === 0) {
      return [];
    }

    const branch = String(selectedBranch || formData.branch || "")
      .trim()
      .toLowerCase();

    if (!branch || branch === "all") {
      return employeeList.map((item) => ({
        id: `${item.id}`,
        name: `${item.full_name} ${item.ref_code}`,
      }));
    }

    const filteredEmployees = employeeList.filter(
      (item) =>
        String(item.branch || "")
          .trim()
          .toLowerCase() === branch,
    );

    return filteredEmployees.map((item) => ({
      id: `${item.id}`,
      name: `${item.full_name} ${item.ref_code}`,
    }));
  }, [employeeList, selectedBranch, formData.branch]);

  // const nameList = useMemo(() => {
  //   if (
  //     !employeeList ||
  //     !Array.isArray(employeeList) ||
  //     employeeList.length === 0
  //   ) {
  //     return [];
  //   }
  //   return employeeList?.map((item) => ({
  //     id: `${item.id}`,
  //     name: `${item.full_name} ${item.ref_code}`,
  //   }));
  // }, [employeeList]);

  const EmpNameList = useMemo(() => {
    if (!Array.isArray(employeeList) || employeeList.length === 0) {
      return [];
    }

    if (empRole === "Super Admin" || canvasserActivity === true) {
      return employeeList
        .filter((item) => {
          // "All" selected -> show all employees
          if (!selectedBranch || selectedBranch === "All") {
            return true;
          }

          return (
            String(item.branch).trim().toLowerCase() ===
            String(selectedBranch).trim().toLowerCase()
          );
        })
        .map((item) => ({
          id: String(item.id),
          name: `${item.emp_id} ( ${item.full_name} )`,
        }));
    }

    // Normal user -> logged-in employee only
    return employeeList
      .filter((item) => String(item.emp_id) === String(loggedEmpID))
      .map((item) => ({
        id: String(item.id),
        name: `${item.emp_id} ( ${item.full_name} )`,
      }));
  }, [employeeList, empRole, canvasserActivity, loggedEmpID, selectedBranch]);

  const branchListCanvasser = useMemo(() => {
    if (!getAllBranch?.branches || !Array.isArray(getAllBranch.branches)) {
      return [];
    }

    return [
      { id: "all", name: "All" },
      ...getAllBranch.branches.map((item) => ({
        id: String(item.id),
        name: item.branch,
      })),
    ];
  }, [getAllBranch?.branches]);

  const filteredCanvasserBranchList = useMemo(() => {
    if (empRole === "Super Admin" || canvasserActivity === true) {
      return branchListCanvasser;
    }

    return branchListCanvasser.filter(
      (item) => String(item.name) === String(loggedInBranch),
    );
  }, [branchListCanvasser, empRole, canvasserActivity, loggedInBranch]);

  useEffect(() => {
    setFormData(initialFormState);
    setFilteredChitIds("");
    setError("");
    setSuccess("");
  }, [subModules, reportValue]);

  if (!reportValue) return null;

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => {
      let updated = {
        ...prev,
        [name]: value,
      };
      if (name === "branch") {
        updated.ref_code = "";
        updated.chit_id = "";
        updated.lot_no = "";
      }

      return updated;
    });
    if (name === "chit_id") {
      setFilteredChitIds(value);
    }
    if (name === "branch") {
      setSelectedBranch(value);
      setFilteredChitIds("");
    }
    if (error) setError("");
  };
  const handleDateChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleReset = () => {
    setFormData(initialFormState);
    setSelectedBranch("");
    setFilteredChitIds("");
    setError("");
    setSuccess("");
  };

  const handleExport = async () => {
    setLoading(true);
    try {
      const validation = ReportAPI.validateFormData(
        subModules,
        reportValue,
        formData,
      );
      if (!validation.isValid) {
        toast.error(validation.errors.join(", "), {
          position: "top-center",
        });
        setLoading(false);
        return;
      }

      const loggedInBranch = cookies.get("branch");
      const exportFormData = {
        ...formData,
        branch: formData.branch || loggedInBranch || "",
      };

      // if (
      //   reportValue === "Ordinary Tender Auction" ||
      //   reportValue === "Tender Receive ByLot Auction" ||
      //   reportValue === "Tender Not Receive Bylot Auction"
      // ) {
      //   try {
      //     const AuctionParticipants = await instance.get(
      //       `getAllParticipants?chit_id=${formData?.chit_id}&auction_no=${formData?.auction_no}`,
      //     );

      //     const participants = AuctionParticipants.data || [];

      //     if (!participants.length) {
      //       toast.error("No auction participants found.", {
      //         position: "top-center",
      //       });
      //       setLoading(false);
      //       return;
      //     }

      //     const bidAmounts = participants.map((item) =>
      //       Number(item.bid_amount || 0),
      //     );
      //     const hasDuplicateBid =
      //       new Set(bidAmounts).size !== bidAmounts.length;

      //     // ─────────────────────────────────────────────
      //     // Auction type detection
      //     // ─────────────────────────────────────────────

      //     const firstParticipant = participants?.[0];

      //     const isByLot = firstParticipant?.is_by_lot === true;

      //     const minBidAmount = Number(firstParticipant?.min_bid_amount || 0);
      //     const bidAmount = Number(firstParticipant?.bid_amount || 0);

      //     const isNotReceiveByLot = minBidAmount === bidAmount;

      //     // Participant count
      //     const isSingleParticipant = participants.length === 1;

      //     if (reportValue === "Ordinary Tender Auction") {
      //       const invalidOrdinaryTender =
      //         isByLot || (isSingleParticipant && isNotReceiveByLot);

      //       if (invalidOrdinaryTender) {
      //         toast.error("This auction is not an Ordinary Tender Auction.", {
      //           position: "top-center",
      //         });

      //         setLoading(false);
      //         return;
      //       }
      //     }

      //     if (reportValue === "Tender Receive ByLot Auction") {
      //       const invalidReceiveByLot = !isByLot || isSingleParticipant;

      //       if (invalidReceiveByLot) {
      //         toast.error(
      //           "This auction is not a Tender Receive ByLot Auction.",
      //           {
      //             position: "top-center",
      //           },
      //         );

      //         setLoading(false);
      //         return;
      //       }
      //     }

      //     if (reportValue === "Tender Not Receive Bylot Auction") {
      //       const invalidNotReceiveByLot =
      //         !isSingleParticipant || !isNotReceiveByLot;

      //       if (invalidNotReceiveByLot) {
      //         toast.error(
      //           "This auction is not a Tender Not Receive Bylot Auction.",
      //           {
      //             position: "top-center",
      //           },
      //         );

      //         setLoading(false);
      //         return;
      //       }
      //     }
      //   } catch (auctionCheckError) {
      //     console.error("Auction validation failed:", auctionCheckError);

      //     toast.error("Failed to verify auction details. Please try again.", {
      //       position: "top-center",
      //     });

      //     setLoading(false);
      //     return;
      //   }
      // }

      let result;

      if (subModules === "Ledger" && reportValue === "Passbook report") {
        result = await ReportAPI.generatePassbookReport(
          exportFormData,
          exportFormData.export_type || "PDF",
          false,
        );
      } else {
        result = await ReportAPI.generateReport(
          subModules,
          reportValue,
          exportFormData,
          exportFormData.export_type || "PDF",
        );
      }

      if (result.success) {
        if (result.type === "file") {
          // Multiple files
          if (Array.isArray(result.data)) {
            for (const file of result.data) {
              ReportAPI.downloadFile(file.blob, file.filename || "Report.xlsx");

              // Small delay so browser doesn't block downloads
              await new Promise((resolve) => setTimeout(resolve, 200));
            }
          }

          // Single file
          else if (result.data?.blob) {
            ReportAPI.downloadFile(
              result.data.blob,
              result.data.filename || "Report.pdf",
            );
          }
        }

        toast.success("Report generated successfully!", {
          position: "top-center",
        });

        setFilteredChitIds("");
        setError("");
        setSuccess("");
        setLoading(false);
      } else {
        toast.error(result.error || "Failed to generate report", {
          position: "top-center",
        });
        setLoading(false);
      }
    } catch (error) {
      console.error("handleExport error:", error);
      toast.error(error?.message || "Something went wrong while exporting", {
        position: "top-center",
      });
      setLoading(false);
    }
  };

  const handlePreview = async () => {
    setPreviewLoading(true);
    try {
      const validation = ReportAPI.validateFormData(
        subModules,
        reportValue,
        formData,
        true,
      );
      if (!validation.isValid) {
        toast.error(validation.errors.join(", "), { position: "top-center" });
        return;
      }

      const previewType = formData.export_type === "XLS" ? "XLS" : "PDF";

      const loggedInBranch = cookies.get("branch");
      const exportFormData = {
        ...formData,
        branch: formData.branch || loggedInBranch || "",
      };
      // if (
      //   reportValue === "Ordinary Tender Auction" ||
      //   reportValue === "Tender Receive ByLot Auction" ||
      //   reportValue === "Tender Not Receive Bylot Auction"
      // ) {
      //   try {
      //     const AuctionParticipants = await instance.get(
      //       `getAllParticipants?chit_id=${formData?.chit_id}&auction_no=${formData?.auction_no}`,
      //     );
      //     const participants = AuctionParticipants.data || [];

      //     if (!participants.length) {
      //       toast.error("No auction participants found.", {
      //         position: "top-center",
      //       });
      //       setLoading(false);
      //       return;
      //     }

      //     const isByLot = participants[0]?.is_by_lot;

      //     // Duplicate bid amount exists?
      //     const bidAmounts = participants.map((item) =>
      //       Number(item.bid_amount || 0),
      //     );
      //     const hasDuplicateBid =
      //       new Set(bidAmounts).size !== bidAmounts.length;

      //     // Single participant?
      //     const isSingleParticipant = participants.length === 1;
      //     if (reportValue === "Ordinary Tender Auction") {
      //       if (isByLot || isSingleParticipant) {
      //         toast.error("This auction is not an Ordinary Tender Auction.", {
      //           position: "top-center",
      //         });
      //         setLoading(false);
      //         return;
      //       }
      //     }
      //     if (reportValue === "Tender Receive ByLot Auction") {
      //       if (!isByLot || isSingleParticipant) {
      //         toast.error(
      //           "This auction is not a Tender Receive ByLot Auction.",
      //           {
      //             position: "top-center",
      //           },
      //         );
      //         setLoading(false);
      //         return;
      //       }
      //     }
      //     if (reportValue === "Tender Not Receive Bylot Auction") {
      //       if (!isSingleParticipant) {
      //         toast.error(
      //           "This auction is not a Tender Not Receive Bylot Auction.",
      //           {
      //             position: "top-center",
      //           },
      //         );
      //         setLoading(false);
      //         return;
      //       }
      //     }
      //   } catch (auctionCheckError) {
      //     console.error("Auction validation failed:", auctionCheckError);

      //     toast.error("Failed to verify auction details. Please try again.", {
      //       position: "top-center",
      //     });

      //     setLoading(false);
      //     return;
      //   }
      // }

      const result = await ReportAPI.generateReport(
        subModules,
        reportValue,
        exportFormData,
        previewType,
        true,
      );

      if (result?.success && result?.data) {
        if (result.data.type === "pdf" && result.data.blob) {
          if (previewBlobUrl) URL.revokeObjectURL(previewBlobUrl);

          const url = URL.createObjectURL(result.data.blob);
          setPreviewBlobUrl(url);
          setPreviewHtml("");
          setShowPreview(true);
        } else if (result.data.type === "html" && result.data.html) {
          const htmlBlob = new Blob([result.data.html], {
            type: "text/html",
          });

          const htmlUrl = URL.createObjectURL(htmlBlob);

          if (previewBlobUrl) URL.revokeObjectURL(previewBlobUrl);

          setPreviewBlobUrl(htmlUrl);
          setPreviewHtml("");
          setShowPreview(true);
        } else if (
          Array.isArray(result.data) ||
          result.data?.type === "xlsx" ||
          result.data?.type === "xls"
        ) {
          const excelFiles = Array.isArray(result.data)
            ? result.data
            : [result.data];

          // Preview first workbook
          const excelFile = excelFiles[0];

          if (!excelFile?.blob) {
            toast.error("No Excel file available for preview");
            return;
          }

          const getLogoBase64 = async (src) => {
            try {
              const res = await fetch(src);
              const blob = await res.blob();

              return await new Promise((resolve) => {
                const reader = new FileReader();
                reader.onloadend = () => resolve(reader.result);
                reader.readAsDataURL(blob);
              });
            } catch {
              return null;
            }
          };

          const logoBase64 = await getLogoBase64(xlsLogoImg);

          const buffer = await excelFile.blob.arrayBuffer();

          const workbook = XLSX.read(buffer, {
            type: "array",
            cellStyles: true,
            cellNF: true,
            cellHTML: true,
          });

          const firstSheet = workbook.Sheets[workbook.SheetNames[0]];

          const range = XLSX.utils.decode_range(firstSheet["!ref"] || "A1");
          const merges = firstSheet["!merges"] || [];
          const colWidths = firstSheet["!cols"] || [];
          const rowHeights = firstSheet["!rows"] || [];

          const mergeMap = {};
          merges.forEach((merge) => {
            for (let r = merge.s.r; r <= merge.e.r; r++) {
              for (let c = merge.s.c; c <= merge.e.c; c++) {
                if (r === merge.s.r && c === merge.s.c) {
                  mergeMap[`${r},${c}`] = {
                    rowspan: merge.e.r - merge.s.r + 1,
                    colspan: merge.e.c - merge.s.c + 1,
                    isStart: true,
                  };
                } else {
                  mergeMap[`${r},${c}`] = { skip: true };
                }
              }
            }
          });

          const colLetter = (n) => {
            let s = "";
            n = n + 1;
            while (n > 0) {
              const rem = (n - 1) % 26;
              s = String.fromCharCode(65 + rem) + s;
              n = Math.floor((n - 1) / 26);
            }
            return s;
          };

          let tableHtml = '<table id="xlsTable">';

          tableHtml += "<colgroup>";
          tableHtml += `<col style="width:42px"/>`; // row header col
          for (let c = range.s.c; c <= range.e.c; c++) {
            const w = colWidths[c]?.wch ? `${colWidths[c].wch * 8}px` : "80px";
            tableHtml += `<col style="width:${w}" data-col="${c}"/>`;
          }
          tableHtml += "</colgroup>";

          tableHtml += `<tr class="header-row">`;
          tableHtml += `<th class="corner-cell"></th>`;
          for (let c = range.s.c; c <= range.e.c; c++) {
            tableHtml += `<th class="col-header" data-col="${c}">${colLetter(c)}</th>`;
          }
          tableHtml += `</tr>`;

          for (let r = range.s.r; r <= range.e.r; r++) {
            const rowH = rowHeights[r]?.hpt
              ? `${rowHeights[r].hpt * 1.33}px`
              : "20px";
            tableHtml += `<tr style="height:${rowH}" data-row="${r}">`;

            tableHtml += `<th class="row-header" data-row="${r}">${r + 1}</th>`;

            for (let c = range.s.c; c <= range.e.c; c++) {
              const key = `${r},${c}`;

              if (mergeMap[key]?.skip) continue;

              const cellAddr = XLSX.utils.encode_cell({ r, c });
              const cell = firstSheet[cellAddr];

              const merge = mergeMap[key];
              const rowspan = merge?.rowspan || 1;
              const colspan = merge?.colspan || 1;

              // Cell value
              let val = "";
              if (cell) {
                if (cell.t === "d") {
                  val = XLSX.SSF.format("dd/mm/yyyy", cell.v) || "";
                } else {
                  val = cell.w || cell.v || "";
                }
              }

              // Cell styles
              const s = cell?.s || {};
              const fgColor = s?.fgColor?.rgb ? `#${s.fgColor.rgb}` : null;
              const fontColor = s?.font?.color?.rgb
                ? `#${s.font.color.rgb}`
                : "#000000";
              const bold = s?.font?.bold ? "font-weight:bold;" : "";
              const italic = s?.font?.italic ? "font-style:italic;" : "";
              const fontSize = s?.font?.sz
                ? `font-size:${s.font.sz}pt;`
                : "font-size:9pt;";
              const bgColor =
                fgColor && fgColor !== "#000000"
                  ? `background:${fgColor};`
                  : "";
              const hAlign = s?.alignment?.horizontal || "center";
              const vAlign = s?.alignment?.vertical || "middle";
              const wrap = s?.alignment?.wrapText
                ? "white-space:pre-wrap;"
                : "white-space:nowrap;";

              const border = "border:1px solid #d4d4d4;";

              const style = `
        ${bgColor}
        color:${fontColor};
        ${bold}${italic}${fontSize}
        text-align:${hAlign};
        vertical-align:${vAlign};
        ${wrap}
        ${border}
        padding:3px 5px;
        overflow:hidden;
      `.replace(/\s+/g, " ");

              tableHtml += `<td 
        ${rowspan > 1 ? `rowspan="${rowspan}"` : ""} 
        ${colspan > 1 ? `colspan="${colspan}"` : ""} 
        contenteditable="true"
        spellcheck="false"
        data-row="${r}"
        data-col="${c}"
        style="${style}"
      >${String(val).replace(/\n/g, "<br/>")}</td>`;
            }
            tableHtml += "</tr>";
          }
          tableHtml += "</table>";

          const styledHtml = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8"/>
  <style>
    * { margin:0; padding:0; box-sizing:border-box; }
    html, body {
      font-family: Arial, sans-serif;
      font-size: 9pt;
      background: #f5f5f5;
      height: 100%;
    }
    /* ── TOOLBAR ── */
    .toolbar {
      background: #1a2e5a;
      color: white;
      padding: 8px 16px;
      font-size: 13px;
      font-weight: 700;
      display: flex;
      align-items: center;
      gap: 10px;
      position: sticky;
      top: 0;
      z-index: 20;
    }
    .sheet-tab {
      background: rgba(255,255,255,0.15);
      border-radius: 4px;
      padding: 3px 12px;
      font-size: 11px;
    }
    .toolbar .divider {
      width: 1px;
      height: 18px;
      background: rgba(255,255,255,0.25);
      margin: 0 4px;
    }

    /* Edit toolbar buttons */
    .edit-btn {
      background: rgba(255,255,255,0.12);
      border: 1px solid rgba(255,255,255,0.3);
      color: white;
      border-radius: 4px;
      width: 28px;
      height: 28px;
      font-size: 13px;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .edit-btn:hover { background: rgba(255,255,255,0.28); }
    .edit-btn.active { background: #2e7d32; border-color: #2e7d32; }

    /* Zoom controls */
    .zoom-controls {
      margin-left: auto;
      display: flex;
      align-items: center;
      gap: 6px;
    }
    .zoom-btn {
      background: rgba(255,255,255,0.2);
      border: 1px solid rgba(255,255,255,0.4);
      color: white;
      border-radius: 4px;
      width: 28px;
      height: 28px;
      font-size: 16px;
      font-weight: 700;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      line-height: 1;
    }
    .zoom-btn:hover { background: rgba(255,255,255,0.35); }
    .zoom-label {
      font-size: 12px;
      font-weight: 600;
      min-width: 40px;
      text-align: center;
      cursor: pointer;
    }
    .zoom-reset {
      background: rgba(255,255,255,0.15);
      border: 1px solid rgba(255,255,255,0.3);
      color: white;
      border-radius: 4px;
      padding: 3px 8px;
      font-size: 11px;
      cursor: pointer;
    }
    .zoom-reset:hover { background: rgba(255,255,255,0.3); }

    /* ── FORMULA BAR (Excel-style) ── */
    .formula-bar {
      display: flex;
      align-items: center;
      background: #ffffff;
      border-bottom: 1px solid #c0c0c0;
      padding: 4px 10px;
      gap: 8px;
      position: sticky;
      top: 44px;
      z-index: 19;
    }
    .cell-ref {
      background: #f1f3f5;
      border: 1px solid #c0c0c0;
      border-radius: 3px;
      padding: 3px 10px;
      font-size: 11px;
      font-weight: 700;
      color: #1a2e5a;
      min-width: 55px;
      text-align: center;
    }
    .formula-icon {
      color: #1a7d3a;
      font-style: italic;
      font-weight: 700;
      font-size: 13px;
    }
    .formula-input {
      flex: 1;
      border: 1px solid #c0c0c0;
      border-radius: 3px;
      padding: 4px 8px;
      font-size: 12px;
      font-family: Arial, sans-serif;
      outline: none;
    }
    .formula-input:focus { border-color: #1a7d3a; }

    /* ── SHEET AREA ── */
    .excel-wrap {
      overflow: auto;
      background: #d7dde6;
      padding: 24px;
      min-height: calc(100vh - 90px);
    }
    .table-zoom-wrapper {
      transform-origin: top left;
      display: inline-block;
      box-shadow: 0 2px 14px rgba(0,0,0,0.18);
    }

    table {
      border-collapse: collapse;
      table-layout: fixed;
      font-family: Arial, sans-serif;
      background: #ffffff;
    }
    td, th {
      border: 1px solid #d4d4d4;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    /* ── EXCEL-STYLE HEADERS ── */
    .corner-cell {
      background: #e8eaed;
      border: 1px solid #b9bdc4;
      position: sticky;
      left: 0;
      top: 0;
      z-index: 8;
    }
    .col-header {
      background: linear-gradient(#f3f4f6, #e8eaed);
      color: #444;
      font-size: 8pt;
      font-weight: 600;
      text-align: center;
      border: 1px solid #b9bdc4;
      padding: 4px 2px;
      position: sticky;
      top: 0;
      z-index: 6;
      user-select: none;
    }
    .col-header:hover { background: #d6e4f5; }
    .col-header.active { background: #bcd6f5; color: #1a2e5a; }

    .row-header {
      background: linear-gradient(to right, #f3f4f6, #e8eaed);
      color: #444;
      font-size: 8pt;
      font-weight: 600;
      text-align: center;
      border: 1px solid #b9bdc4;
      width: 42px;
      position: sticky;
      left: 0;
      z-index: 5;
      user-select: none;
    }
    .row-header:hover { background: #d6e4f5; }
    .row-header.active { background: #bcd6f5; color: #1a2e5a; }

    td[contenteditable="true"] {
      cursor: cell;
    }
    td[contenteditable="true"]:focus {
      outline: 2px solid #1a7d3a;
      outline-offset: -1px;
      background: #eaf6ec !important;
      position: relative;
      z-index: 3;
    }
    td.cell-selected {
      outline: 2px solid #1a2e5a;
      outline-offset: -1px;
      z-index: 2;
    }
  </style>
</head>
<body>
  <div class="toolbar">
    <button class="edit-btn" id="boldBtn" title="Bold"><b>B</b></button>
    <button class="edit-btn" id="italicBtn" title="Italic"><i>I</i></button>
    <button class="edit-btn" id="addRowBtn" title="Add row below">+R</button>
    <button class="edit-btn" id="addColBtn" title="Add column right">+C</button>
    <button class="edit-btn" id="clearBtn" title="Clear cell">✕</button>

    <div class="zoom-controls">
      <button class="zoom-btn" id="zoomOutBtn">−</button>
      <span class="zoom-label" id="zoomLabel" title="Reset zoom">100%</span>
      <button class="zoom-btn" id="zoomInBtn">+</button>
      <button class="zoom-reset" id="zoomResetBtn">Reset</button>
    </div>
  </div>

  <div class="formula-bar">
    <div class="cell-ref" id="cellRef">A1</div>
    <span class="formula-icon">fx</span>
    <input class="formula-input" id="formulaInput" placeholder="Cell content..." />
  </div>

  <div class="excel-wrap" id="excelWrap">
    <div class="table-zoom-wrapper" id="tableWrapper">
    ${
      logoBase64
        ? `
        <img 
          src="${logoBase64}" 
          style="
            position: absolute;
            top: 25px;
            left: 272px;
            width: 85px;
            height: 75px;
            object-fit: contain;
            z-index: 10;
            pointer-events: none;
          "
          alt="MFC Logo"
        />
      `
        : ""
    }
      ${tableHtml}
    </div>
  </div>

  <script>
    // ───────────────────────────────────────────────
    // ZOOM
    // ───────────────────────────────────────────────
    let currentZoom = 1.0;
    const MIN_ZOOM = 0.3;
    const MAX_ZOOM = 3.0;
    const STEP = 0.1;

    const tableWrapper = document.getElementById('tableWrapper');
    const zoomLabel = document.getElementById('zoomLabel');

    function applyZoom() {
      tableWrapper.style.transform = 'scale(' + currentZoom + ')';
      zoomLabel.textContent = Math.round(currentZoom * 100) + '%';
    }
    function zoomIn() {
      if (currentZoom < MAX_ZOOM) {
        currentZoom = Math.min(MAX_ZOOM, +(currentZoom + STEP).toFixed(1));
        applyZoom();
      }
    }
    function zoomOut() {
      if (currentZoom > MIN_ZOOM) {
        currentZoom = Math.max(MIN_ZOOM, +(currentZoom - STEP).toFixed(1));
        applyZoom();
      }
    }
    function zoomReset() {
      currentZoom = 1.0;
      applyZoom();
    }

    document.getElementById('zoomInBtn').addEventListener('click', zoomIn);
    document.getElementById('zoomOutBtn').addEventListener('click', zoomOut);
    document.getElementById('zoomResetBtn').addEventListener('click', zoomReset);
    zoomLabel.addEventListener('click', zoomReset);

    document.getElementById('excelWrap').addEventListener('wheel', function (e) {
      if (e.ctrlKey) {
        e.preventDefault();
        if (e.deltaY < 0) zoomIn(); else zoomOut();
      }
    }, { passive: false });

    document.addEventListener('keydown', function (e) {
      if (e.ctrlKey) {
        if (e.key === '=' || e.key === '+') { e.preventDefault(); zoomIn(); }
        else if (e.key === '-') { e.preventDefault(); zoomOut(); }
        else if (e.key === '0') { e.preventDefault(); zoomReset(); }
      }
    });

    // ───────────────────────────────────────────────
    // CELL SELECTION + FORMULA BAR + HEADER HIGHLIGHT
    // ───────────────────────────────────────────────
    const table = document.getElementById('xlsTable');
    const cellRefEl = document.getElementById('cellRef');
    const formulaInput = document.getElementById('formulaInput');
    let selectedCell = null;

    function colLetter(n) {
      let s = '';
      n = n + 1;
      while (n > 0) {
        const rem = (n - 1) % 26;
        s = String.fromCharCode(65 + rem) + s;
        n = Math.floor((n - 1) / 26);
      }
      return s;
    }

    function clearHeaderHighlights() {
      document.querySelectorAll('.col-header.active, .row-header.active')
        .forEach(function (el) { el.classList.remove('active'); });
    }

    function selectCell(td) {
      if (selectedCell) selectedCell.classList.remove('cell-selected');
      selectedCell = td;
      td.classList.add('cell-selected');

      const r = td.getAttribute('data-row');
      const c = td.getAttribute('data-col');

      clearHeaderHighlights();
      var colHeader = table.querySelector('.col-header[data-col="' + c + '"]');
      var rowHeader = table.querySelector('.row-header[data-row="' + r + '"]');
      if (colHeader) colHeader.classList.add('active');
      if (rowHeader) rowHeader.classList.add('active');

      cellRefEl.textContent = colLetter(parseInt(c, 10)) + (parseInt(r, 10) + 1);
      formulaInput.value = td.innerText;
    }

    table.addEventListener('click', function (e) {
      const td = e.target.closest('td[data-row]');
      if (td) selectCell(td);
    });

    table.addEventListener('focusin', function (e) {
      const td = e.target.closest('td[data-row]');
      if (td) selectCell(td);
    });

    table.addEventListener('input', function (e) {
      const td = e.target.closest('td[data-row]');
      if (td && td === selectedCell) {
        formulaInput.value = td.innerText;
      }
    });

    formulaInput.addEventListener('input', function () {
      if (selectedCell) selectedCell.innerText = formulaInput.value;
    });

    formulaInput.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') {
        e.preventDefault();
        if (selectedCell) selectedCell.blur();
      }
    });

    // ───────────────────────────────────────────────
    // FORMAT TOOLBAR: Bold / Italic / Clear
    // ───────────────────────────────────────────────
    document.getElementById('boldBtn').addEventListener('click', function () {
      if (!selectedCell) return;
      var cur = selectedCell.style.fontWeight === 'bold';
      selectedCell.style.fontWeight = cur ? 'normal' : 'bold';
    });
    document.getElementById('italicBtn').addEventListener('click', function () {
      if (!selectedCell) return;
      var cur = selectedCell.style.fontStyle === 'italic';
      selectedCell.style.fontStyle = cur ? 'normal' : 'italic';
    });
    document.getElementById('clearBtn').addEventListener('click', function () {
      if (!selectedCell) return;
      selectedCell.innerText = '';
      formulaInput.value = '';
    });

    // ───────────────────────────────────────────────
    // ADD ROW / COLUMN (simple append, Excel-style)
    // ───────────────────────────────────────────────
    document.getElementById('addRowBtn').addEventListener('click', function () {
      var rows = table.querySelectorAll('tr[data-row]');
      var lastRow = rows[rows.length - 1];
      if (!lastRow) return;
      var newRowIndex = parseInt(lastRow.getAttribute('data-row'), 10) + 1;

      var newTr = document.createElement('tr');
      newTr.setAttribute('data-row', newRowIndex);
      newTr.style.height = '20px';

      var rowTh = document.createElement('th');
      rowTh.className = 'row-header';
      rowTh.setAttribute('data-row', newRowIndex);
      rowTh.textContent = newRowIndex + 1;
      newTr.appendChild(rowTh);

      var colCount = lastRow.querySelectorAll('td').length;
      for (var c = 0; c < colCount; c++) {
        var td = document.createElement('td');
        td.setAttribute('contenteditable', 'true');
        td.setAttribute('spellcheck', 'false');
        td.setAttribute('data-row', newRowIndex);
        td.setAttribute('data-col', c);
        td.style.cssText = 'font-size:9pt;text-align:center;vertical-align:middle;white-space:nowrap;border:1px solid #d4d4d4;padding:3px 5px;overflow:hidden;';
        newTr.appendChild(td);
      }
      table.appendChild(newTr);
    });

    document.getElementById('addColBtn').addEventListener('click', function () {
      var headerRow = table.querySelector('.header-row');
      var lastColHeader = headerRow.querySelectorAll('.col-header');
      var newColIndex = lastColHeader.length;

      var th = document.createElement('th');
      th.className = 'col-header';
      th.setAttribute('data-col', newColIndex);
      th.textContent = colLetter(newColIndex);
      headerRow.appendChild(th);

      var colgroup = table.querySelector('colgroup');
      var col = document.createElement('col');
      col.style.width = '80px';
      col.setAttribute('data-col', newColIndex);
      colgroup.appendChild(col);

      table.querySelectorAll('tr[data-row]').forEach(function (tr) {
        var r = tr.getAttribute('data-row');
        var td = document.createElement('td');
        td.setAttribute('contenteditable', 'true');
        td.setAttribute('spellcheck', 'false');
        td.setAttribute('data-row', r);
        td.setAttribute('data-col', newColIndex);
        td.style.cssText = 'font-size:9pt;text-align:center;vertical-align:middle;white-space:nowrap;border:1px solid #d4d4d4;padding:3px 5px;overflow:hidden;';
        tr.appendChild(td);
      });
    });
  </script>
</body>
</html>
`;
          const htmlBlob = new Blob([styledHtml], { type: "text/html" });
          const htmlUrl = URL.createObjectURL(htmlBlob);

          if (previewBlobUrl) URL.revokeObjectURL(previewBlobUrl);
          setPreviewBlobUrl(htmlUrl);
          setPreviewHtml("");
          setShowPreview(true);
        } else {
          toast.error("Preview failed: unknown data format");
        }
      } else {
        toast.error(result?.error || "Failed to generate preview", {
          position: "top-center",
        });
      }
    } catch (err) {
      console.error("Preview error:", err);
      toast.error(`Preview failed: ${err.message}`, { position: "top-center" });
    } finally {
      setPreviewLoading(false);
    }
  };

  const renderFormFields = () => {
    const fields = [];
    if (subModules === "Account Transation") {
      if (reportValue === "Daybook Report") {
        fields.push(
          ...(canSelectBranch ? (
            [
              <Grid item xs={12} key="branch">
                <DropDown
                  isSearch
                  isLabel
                  label="Branch"
                  name="branch"
                  value={selectedBranch || formData.branch || ""}
                  data={filteredBranchList}
                  onChange={handleInputChange}
                />
              </Grid>,
            ]
          ) : (
            <Grid item xs={12} key="branch">
              <InputComponent
                isLabel
                label="Branch"
                name="branch"
                size={"small"}
                value={loggedInBranch || ""}
                onChange={() => {}}
              />
            </Grid>
          )),

          <Grid item xs={12} key="chit_id">
            <DropDown
              isLabel
              label="Chit Id"
              isSearch
              data={sortedChit}
              name="chit_id"
              value={filteredChitIds || formData.chit_id}
              onChange={handleInputChange}
            />
          </Grid>,

          <Grid item xs={12} key="lot_no">
            <DropDown
              isSearch
              isLabel
              label="Lot No"
              data={withForeman}
              name="lot_no"
              value={formData.lot_no || ""}
              onChange={handleInputChange}
            />
          </Grid>,
        );
      }
      if (["General Ledger", "General Ledger V2"].includes(reportValue)) {
        fields.push(
          <Grid item xs={12} key="ledger_name">
            <InputComponent
              label="Ledger Name*"
              isLabel
              name="ledger_name"
              size="small"
              value={formData.ledger_name || ""}
              onChange={handleInputChange}
              required
            />
          </Grid>,
          <Grid item xs={12} key="bank_list">
            <InputComponent
              label="Bank List"
              isLabel
              name="bank_list"
              size="small"
              value={formData.bank_list || ""}
              onChange={handleInputChange}
            />
          </Grid>,
        );
      }

      if (["Trail Balance", "Trail Balance V2"].includes(reportValue)) {
        fields.push(
          <Grid item xs={12} key="report_type">
            <InputComponent
              label="Report Type"
              isLabel
              name="report_type"
              size="small"
              value={formData.report_type || ""}
              onChange={handleInputChange}
            />
          </Grid>,
          <Grid item xs={12} key="process_tb">
            <InputComponent
              label="Process TB"
              isLabel
              name="process_tb"
              size="small"
              value={formData.process_tb || ""}
              onChange={handleInputChange}
            />
          </Grid>,
          <Grid item xs={12} key="consolidate_tb">
            <InputComponent
              label="Consolidate TB"
              isLabel
              name="consolidate_tb"
              size="small"
              value={formData.consolidate_tb || ""}
              onChange={handleInputChange}
            />
          </Grid>,
        );
      }
    }
    // if (subModules === "Application") {
    //   if (reportValue === "Application List") {
    //     fields.push(
    //       <>
    //         <Grid item xs={12} key={"branch"}>
    //           <DropDown
    //             isLabel
    //             label={"Branch"}
    //             name={"branch"}
    //             value={formData.branch || ""}
    //             data={branchList}
    //             onChange={handleInputChange}
    //           />
    //         </Grid>
    //         <Grid item xs={12} key={"chit_id"}>
    //           <InputComponent
    //             label={"Chit ID"}
    //             isLabel
    //             name="chit_id"
    //             size={"small"}
    //             value={formData.chit_id || ""}
    //             onChange={handleInputChange}
    //           />
    //         </Grid>
    //       </>
    //     );
    //   }
    // }

    if (subModules === "Canvasser") {
      if (reportValue === "Daily Canvasser Report") {
        fields.push(
          <React.Fragment key="daily-canvasser-report">
            {canSelectBranch ? (
              <Grid item xs={12}>
                <DropDown
                  isSearch
                  isLabel
                  label="Branch"
                  name="branch"
                  value={selectedBranch || formData.branch || ""}
                  data={filteredCanvasserBranchList || []}
                  onChange={handleInputChange}
                />
              </Grid>
            ) : (
              <Grid item xs={12}>
                <InputComponent
                  isLabel
                  label="Branch"
                  name="branch"
                  value={loggedInBranch || ""}
                  size="small"
                  onChange={() => {}}
                />
              </Grid>
            )}
            <Grid item xs={12}>
              <DateComponent
                label="From Date"
                value={formData.from_date ? dayjs(formData.from_date) : null}
                name="from_date"
                onChange={handleDateChange}
                maxDate={formData.to_date ? dayjs(formData.to_date) : null}
              />
            </Grid>
            <Grid item xs={12}>
              <DateComponent
                label="To Date"
                value={formData.to_date ? dayjs(formData.to_date) : null}
                name="to_date"
                onChange={handleDateChange}
                minDate={formData.from_date ? dayjs(formData.from_date) : null}
              />
            </Grid>
            {(empRole === "Super Admin" || canvasserActivity === true) && (
              <Grid item xs={12}>
                <div
                  style={{
                    marginTop: 1,
                    display: "flex",
                    alignItems: "center",
                  }}
                >
                  <Checkbox
                    name="canvasser_type"
                    checked={formData.canvasser_type}
                    sx={{
                      color: "#fff",
                      "&.Mui-checked": {
                        color: "#fff",
                      },

                      "&:hover": {
                        backgroundColor: "transparent",
                      },

                      "& .MuiTouchRipple-root": {
                        display: "none",
                      },
                    }}
                    // disableRipple
                    onChange={handleCheckboxChange("canvasser_type")}
                  />
                  <p
                    style={{
                      fontSize: "15px",
                      color: "#b1d0e0",
                      fontWeight: "600",
                      fontFamily: "garet",
                    }}
                  >
                    All Employees
                  </p>
                </div>
              </Grid>
            )}
            <Grid item xs={12}>
              <DropDown
                isLabel
                isSearch
                label="Employee Name"
                name="ref_code"
                value={formData.ref_code || ""}
                data={EmpNameList || []}
                onChange={handleInputChange}
                disabled={formData.canvasser_type}
              />
            </Grid>
          </React.Fragment>,
        );
      }
    }

    if (subModules === "Auction") {
      fields.push(
        <Grid item xs={12} key={"chit_id"}>
          <DropDown
            isLabel
            label={"Chit Id"}
            isSearch
            data={sortedChit}
            name={"chit_id"}
            value={filteredChitIds || formData.chit_id}
            onChange={handleInputChange}
          />
        </Grid>,
      );
      if (
        reportValue === "Auction Statement" ||
        reportValue === "Statement of Subscription"
      ) {
        fields.push(
          <Grid item xs={12} key={"months"}>
            <DropDown
              isLabel
              label={"Months"}
              name={"months"}
              value={formData.months || ""}
              data={monthsList}
              onChange={handleInputChange}
            />
          </Grid>,
          <Grid item xs={12} key="to_date_common">
            <DateComponent
              label="To Date"
              value={formData.to_date ? dayjs(formData.to_date) : null}
              name="to_date"
              onChange={handleDateChange}
              minDate={formData.from_date ? dayjs(formData.from_date) : null}
            />
          </Grid>,
        );
      }
      if (
        reportValue !== "Auction Performance Report" &&
        reportValue !== "Groupwise Auction Summary" &&
        reportValue !== "Auction Statement" &&
        reportValue !== "Statement of Subscription"
      ) {
        fields.push(
          <Grid item xs={12} key={"auction_no"}>
            <InputComponent
              label={"Auction Number"}
              isLabel
              name="auction_no"
              size={"small"}
              value={formData.auction_no || ""}
              onChange={handleInputChange}
            />
          </Grid>,
        );
      }
    }

    if (subModules === "Development") {
      if (
        reportValue !== "Arrear Member List" &&
        reportValue !== "Subscribers Address List" &&
        reportValue !== "Application List" &&
        reportValue === "Future Closed Group Summery" &&
        reportValue !== "Individual Canvasser List" &&
        reportValue !== "Budget Report" &&
        reportValue !== "Canvasser Report"
      ) {
        fields.push(
          <Grid item xs={12} key="future_date_common">
            <DateComponent
              label="Date"
              value={formData.date || ""}
              name={"date"}
              onChange={handleDateChange}
            />
          </Grid>,
        );
      }

      if (
        reportValue === "Arrear Member List" ||
        reportValue === "Budget Report" ||
        reportValue === "Canvasser Report" ||
        reportValue === "Future Closed Group Summery" ||
        reportValue === "Retention List" ||
        reportValue === "Individual Canvasser List" ||
        reportValue === "Commenced Groups" ||
        reportValue === "Closed Groups" ||
        reportValue === "Substitute" ||
        reportValue === "Transfer"
      )
        fields.push(
          canSelectBranch ? (
            [
              <Grid item xs={12} key="branch">
                <DropDown
                  isSearch
                  isLabel
                  label="Branch"
                  name="branch"
                  value={selectedBranch || formData.branch || ""}
                  data={filteredBranchList}
                  onChange={handleInputChange}
                />
              </Grid>,
            ]
          ) : (
            <Grid item xs={12} key="branch">
              <InputComponent
                isLabel
                label="Branch"
                name="branch"
                size={"small"}
                value={loggedInBranch || ""}
                onChange={() => {}}
              />
            </Grid>
          ),
        );
    }

    if (subModules === "Development") {
      if (reportValue === "Individual Canvasser List") {
        fields.push(
          <Grid item xs={12} key={"full_name"}>
            <DropDown
              isLabel
              isSearch
              label="Canvasser Name"
              name="ref_code"
              value={formData.ref_code || ""}
              data={nameList || []}
              onChange={handleInputChange}
            />
          </Grid>,
          <Grid item xs={12} key="status_filter">
            <DropDown
              isLabel
              isSearch
              label="Group Status"
              name="status_filter"
              value={formData.status_filter || ""}
              data={groupStatus || []}
              onChange={handleInputChange}
            />
          </Grid>,
          //  <Grid item xs={12} key={"branch"}>
          //     <DropDown
          //       isLabel
          //       isSearch
          //       label={"Branch"}
          //       name={"branch"}
          //       value={formData.branch || ""}
          //       data={filteredBranchList}
          //       onChange={handleInputChange}
          //     />
          //   </Grid>
        );
      }

      if (reportsWithChitId.includes(reportValue)) {
        fields.push(
          <Grid item xs={12} key={"chit_id"}>
            <DropDown
              isLabel
              label={"Chit Id"}
              isSearch
              data={sortedChit}
              name={"chit_id"}
              value={filteredChitIds || formData.chit_id}
              onChange={handleInputChange}
            />
          </Grid>,
        );
      }
      if (reportValue === "Canvasser Report") {
        fields.push(
          <>
            <Grid item xs={12} key={"financial_year"}>
              <DropDown
                isLabel
                label={"Financial Year"}
                name={"financial_year"}
                value={formData.financial_year || ""}
                data={local.dropdown}
                onChange={handleInputChange}
              />
            </Grid>
            <Grid item xs={12} key={"order_by_topper"}>
              <DropDown
                isLabel
                label={"Order By Topper"}
                name={"order_by_topper"}
                value={formData.order_by_topper || ""}
                data={OrderData}
                onChange={handleInputChange}
              />
            </Grid>
          </>,
        );
      }
      // if (reportValue === "Canvasser Report") {
      //   fields.push(
      //     <>
      //       <Grid item xs={12} key={"financial_year"}>
      //         <DropDown
      //           isLabel
      //           label={"Financial Year"}
      //           name={"financial_year"}
      //           value={formData.financial_year || ""}
      //           data={local.dropdown}
      //           onChange={handleInputChange}
      //         />
      //       </Grid>
      //       <Grid item xs={12} key={"order_by_topper"}>
      //         <DropDown
      //           isLabel
      //           label={"Order By Topper"}
      //           name={"order_by_topper"}
      //           value={formData.order_by_topper || ""}
      //           data={OrderData}
      //           onChange={handleInputChange}
      //         />
      //       </Grid>
      //     </>,
      //   );
      // }
    }

    if (subModules === "Group") {
      if (reportValue !== "Group List") {
        fields.push(
          <Grid item xs={12} key={"chit_id"}>
            <DropDown
              isLabel
              label={"Chit Id"}
              isSearch
              data={sortedChit}
              name={"chit_id"}
              value={filteredChitIds || formData.chit_id}
              onChange={handleInputChange}
            />
          </Grid>,
        );
      }
      if (reportValue === "Group List") {
        fields.push(
          <>
            <Grid item xs={12} key={"duration_type"}>
              <DropDown
                isLabel
                isSearch
                label={"Duration Type"}
                name={"duration_type"}
                value={formData.duration_type || ""}
                data={local.duration}
                onChange={handleInputChange}
              />
            </Grid>
            <Grid item xs={12} key={"group_status"}>
              <DropDown
                isLabel
                isSearch
                label={"Group Status"}
                name={"group_status"}
                value={formData.group_status || ""}
                data={groupStatusList}
                onChange={handleInputChange}
              />
            </Grid>
          </>,
        );
      }
      if (
        reportValue === "Groupwise subscribers payments summary" ||
        reportValue === "Groupwise subscribers pending payments summary"
      ) {
        fields.push(
          <>
            <Grid item xs={12} key={"branch"}>
              <DropDown
                isLabel
                isSearch
                label={"Branch"}
                name={"branch"}
                value={formData.branch || ""}
                data={filteredBranchList}
                onChange={handleInputChange}
              />
            </Grid>
          </>,
        );
      }
      // if (reportValue === "Groupwise subscribers Receipts summary") {
      //   // if (canSelectBranch) {
      //   //   fields.push(
      //   //     <Grid item xs={12} key={"branch"}>
      //   //       <DropDown
      //   //         isLabel
      //   //         isSearch
      //   //         label={"Branch"}
      //   //         name={"branch"}
      //   //         value={formData.branch || loggedInBranch || ""}
      //   //         data={filteredBranchList}
      //   //         onChange={handleInputChange}
      //   //       />
      //   //     </Grid>,
      //   // <Grid item xs={12} key="date">
      //   //   <DateComponent
      //   //     label="Date"
      //   //     value={formData.date || ""}
      //   //     name={"date"}
      //   //     onChange={handleDateChange}
      //   //   />
      //   // </Grid>,
      //   //   );
      //   // }
      //   fields.push(
      //     ...(canSelectBranch ? (
      //       [
      //         <Grid item xs={12} key="branch">
      //           <DropDown
      //             isSearch
      //             isLabel
      //             label="Branch"
      //             name="branch"
      //             value={selectedBranch || formData.branch || ""}
      //             data={filteredBranchList}
      //             onChange={handleInputChange}
      //           />
      //         </Grid>,
      //       ]
      //     ) : (
      //       <Grid item xs={12} key="branch">
      //         <InputComponent
      //           isLabel
      //           label="Branch"
      //           name="branch"
      //           size={"small"}
      //           value={loggedInBranch || ""}
      //           onChange={() => {}}
      //         />
      //       </Grid>
      //     )),
      //     <Grid item xs={12} key="date">
      //       <DateComponent
      //         label="Date"
      //         value={formData.date || ""}
      //         name={"date"}
      //         onChange={handleDateChange}
      //       />
      //     </Grid>,
      //   );
      // }
      if (reportValue === "Groupwise subscribers Receipts summary") {
        fields.push(
          ...(canSelectBranch
            ? [
                <Grid item xs={12} key="branch">
                  <DropDown
                    isSearch
                    isLabel
                    label="Branch"
                    name="branch"
                    value={selectedBranch || formData.branch || ""}
                    data={filteredBranchList}
                    onChange={handleInputChange}
                  />
                </Grid>,
              ]
            : [
                <Grid item xs={12} key="branch">
                  <InputComponent
                    isLabel
                    label="Branch"
                    name="branch"
                    size="small"
                    value={loggedInBranch || ""}
                    onChange={() => {}}
                  />
                </Grid>,
              ]),
          <Grid item xs={12} key="date">
            <DateComponent
              label="Date"
              value={formData.date || ""}
              name="date"
              onChange={handleDateChange}
            />
          </Grid>,
        );
      }
      // if (
      //   ["Subscription Statement", "Main balance sheet"].includes(reportValue)
      // ) {
      //   fields.push(
      //     <Grid item xs={12} key={"auction_no"}>
      //       <InputComponent
      //         label={"Auction Number"}
      //         isLabel
      //         name="auction_no"
      //         size="small"
      //         value={formData.auction_no || ""}
      //         onChange={handleInputChange}
      //       />
      //     </Grid>,
      //   );
      // }
      if (
        reportValue === "Subscription Statement" ||
        reportValue === "Main balance sheet"
      ) {
        fields.push(
          <Grid item xs={12} key="months">
            <DropDown
              isLabel
              label="Months"
              name="months"
              value={formData.months || ""}
              data={monthsList}
              onChange={handleInputChange}
              disabled={!!formData.to_date}
            />
          </Grid>,

          <Grid item xs={12} key="to_date_common">
            <DateComponent
              label="To Date"
              value={formData.to_date ? dayjs(formData.to_date) : null}
              name="to_date"
              onChange={handleDateChange}
              minDate={formData.from_date ? dayjs(formData.from_date) : null}
              disabled={!!formData.months}
            />
          </Grid>,
        );
      }
      if (reportValue === "Subscriber Details summary") {
        fields.push(
          <Grid item xs={12} key={"ticket_no"}>
            <InputComponent
              label={"Ticket Number"}
              isLabel
              name="ticket_no"
              size="small"
              value={formData.ticket_no || ""}
              onChange={handleInputChange}
            />
          </Grid>,
        );
      }
    }

    if (subModules === "Individual") {
      if (reportValue === "Suit Ledger Documents") {
        fields.push(
          <Grid item xs={12} key={"branch"}>
            <DropDown
              isLabel
              isSearch
              label={"Branch"}
              name={"branch"}
              value={formData.branch || ""}
              data={filteredBranchList}
              onChange={handleInputChange}
            />
          </Grid>,
        );
      }
    }
    if (subModules === "Ledger") {
      fields.push(
        <Grid item xs={12} key={"chit_id"}>
          <DropDown
            isLabel
            label={"Chit Id"}
            isSearch
            data={sortedChit}
            name={"chit_id"}
            value={filteredChitIds || formData.chit_id}
            onChange={handleInputChange}
          />
        </Grid>,
      );
      if (reportValue === "Passbook report") {
        fields.push(
          <Grid item xs={12} key="lot_no">
            <DropDown
              isSearch
              isLabel
              label={"Lot No"}
              data={getLotNo}
              name={"lot_no"}
              value={formData.lot_no || ""}
              onChange={handleInputChange}
            />
          </Grid>,
        );
      }
      if (reportValue === "Removal Individual ledger") {
        fields.push(
          <Grid item xs={12} key="lot_no">
            <DropDown
              isSearch
              isLabel
              label={"Lot No"}
              data={removalSortedData}
              name={"lot_no"}
              value={formData.lot_no || ""}
              onChange={handleInputChange}
            />
          </Grid>,
        );
      }
      if (reportValue === "Individual ledger") {
        fields.push(
          <Grid item xs={12} key="lot_no">
            <DropDown
              isSearch
              isLabel
              label={"Lot No"}
              data={withForeman}
              name={"lot_no"}
              value={formData.lot_no || ""}
              onChange={handleInputChange}
            />
          </Grid>,
        );
      }
    }
    if (subModules === "Payments") {
      if (
        [
          "Pending Prize Amount Details",
          "Payment Dashboard",
          "Payment GST Report",
          "Groupwise subscribers payments summary",
          "Groupwise subscribers pending payments summary",
        ].includes(reportValue)
      ) {
        fields.push(
          <Grid item xs={12} key={"branch"}>
            <DropDown
              isLabel
              isSearch
              label={"Branch"}
              name={"branch"}
              value={formData.branch || ""}
              data={filteredBranchList}
              onChange={handleInputChange}
            />
          </Grid>,
        );
      }
      if (reportValue === "Memo") {
        fields.push(
          <>
            <Grid item xs={12} key={"chit_id"}>
              <DropDown
                isLabel
                label={"Chit Id"}
                isSearch
                data={sortedChit}
                name={"chit_id"}
                value={filteredChitIds || formData.chit_id}
                onChange={handleInputChange}
              />
            </Grid>
            <Grid item xs={12} key="lot_no">
              <DropDown
                isSearch
                isLabel
                label={"Lot No"}
                data={withForeman}
                name={"lot_no"}
                value={formData.lot_no || ""}
                onChange={handleInputChange}
              />
            </Grid>
            <Grid item xs={12} key={"auction_no"}>
              <InputComponent
                label={"Auction Number"}
                isLabel
                name="auction_no"
                size={"small"}
                value={formData.auction_no || ""}
                onChange={handleInputChange}
              />
            </Grid>
          </>,
        );
      }
    }

    if (subModules === "Payments(Confirmation)") {
      fields.push(
        <>
          <Grid item xs={12} key={"chit_id"}>
            <DropDown
              isLabel
              label={"Chit Id"}
              isSearch
              data={sortedChit}
              name={"chit_id"}
              value={filteredChitIds || formData.chit_id}
              onChange={handleInputChange}
            />
          </Grid>
          <Grid item xs={12} key="lot_no">
            <DropDown
              isSearch
              isLabel
              label={"Lot No"}
              data={withForeman}
              name={"lot_no"}
              value={formData.lot_no || ""}
              onChange={handleInputChange}
            />
          </Grid>
          <Grid item xs={12} key={"branch"}>
            <DropDown
              isLabel
              isSearch
              label={"Branch"}
              name={"branch"}
              value={formData.branch || ""}
              data={branchList}
              onChange={handleInputChange}
            />
          </Grid>
        </>,
      );
    }

    if (subModules === "Receipt") {
      // if (canSelectBranch) {
      //   fields.push(
      //     <Grid item xs={12} key={"branch"}>
      //       <DropDown
      //         isLabel
      //         isSearch
      //         label={"Branch"}
      //         name={"branch"}
      //         value={formData.branch || loggedInBranch || ""}
      //         data={filteredBranchList}
      //         onChange={handleInputChange}
      //       />
      //     </Grid>,
      //   );
      // }
      // fields.push(
      //   <Grid item xs={12} key={"branch"}>
      //     <DropDown
      //       isLabel
      //       isSearch
      //       label={"Branch"}
      //       name={"branch"}
      //       value={formData.branch || ""}
      //       data={filteredBranchList}
      //       onChange={handleInputChange}
      //     />
      //   </Grid>,
      // );
      fields.push(
        canSelectBranch ? (
          [
            <Grid item xs={12} key="branch">
              <DropDown
                isSearch
                isLabel
                label="Branch"
                name="branch"
                value={selectedBranch || formData.branch || ""}
                data={filteredBranchList}
                onChange={handleInputChange}
              />
            </Grid>,
          ]
        ) : (
          <Grid item xs={12} key="branch">
            <InputComponent
              isLabel
              label="Branch"
              name="branch"
              value={loggedInBranch || ""}
              size={"small"}
              onChange={() => {}}
            />
          </Grid>
        ),
      );
    }
    if (
      ["Collection due details", "Collection paid details"].includes(
        reportValue,
      )
    ) {
      const isAllBranchSelected =
        String(selectedBranch || formData.branch || "")
          .trim()
          .toLowerCase() === "all";

      fields.push(
        <>
          <Grid item xs={12} key="chit_id">
            <DropDown
              isLabel
              label="Chit Id"
              isSearch
              data={ChitList}
              name="chit_id"
              value={filteredChitIds || formData.chit_id || ""}
              onChange={handleInputChange}
              disabled={isAllBranchSelected}
            />
          </Grid>

          <Grid item xs={12} key="lot_no">
            <DropDown
              isSearch
              isLabel
              label="Lot No"
              data={getLotNo}
              name="lot_no"
              value={formData.lot_no || ""}
              onChange={handleInputChange}
              disabled={isAllBranchSelected}
            />
          </Grid>

          {reportValue === "Collection due details" && (
            <Grid item xs={12} key="date">
              <DateComponent
                label="Date"
                value={formData.date || ""}
                name="date"
                onChange={handleDateChange}
              />
            </Grid>
          )}
        </>,
      );
    }

    if (subModules === "Forms") {
      fields.push(
        <>
          <Grid item xs={12} key={"chit_id"}>
            <DropDown
              isLabel
              label={"Chit Id"}
              isSearch
              data={sortedChit}
              name={"chit_id"}
              value={filteredChitIds || formData.chit_id}
              onChange={handleInputChange}
            />
          </Grid>
          <Grid item xs={12} key={"auction_no"}>
            <InputComponent
              label={"Auction Number"}
              isLabel
              name="auction_no"
              size={"small"}
              value={formData.auction_no || ""}
              onChange={handleInputChange}
            />
          </Grid>
        </>,
      );
    }

    return fields;
  };

  const renderCommonFields = () => {
    const fields = [];
    if (
      REPORTS_DATA.commonFields.includes(reportValue) &&
      !["Retention List", "Branchwise Subscriber Statement"].includes(
        reportValue,
      )
    ) {
      fields.push(
        <Grid item xs={12} key="from_date_common">
          <DateComponent
            label="From Date"
            value={formData.from_date ? dayjs(formData.from_date) : null}
            name="from_date"
            onChange={handleDateChange}
            maxDate={formData.to_date ? dayjs(formData.to_date) : null}
          />
        </Grid>,
        <Grid item xs={12} key="to_date_common">
          <DateComponent
            label="To Date"
            value={formData.to_date ? dayjs(formData.to_date) : null}
            name="to_date"
            onChange={handleDateChange}
            minDate={formData.from_date ? dayjs(formData.from_date) : null}
          />
        </Grid>,
      );
    }
    if (reportValue === "Daily report") {
      fields.push(
        <Grid item xs={12} key="mode_of_pay">
          <DropDown
            isLabel
            label="Mode Of Pay"
            name="mode_of_pay"
            data={local.duration}
            value={formData.mode_of_pay || ""}
            onChange={handleInputChange}
          />
        </Grid>,
      );
    }

    fields.push(
      <Grid item xs={12} key="export_type">
        <DropDown
          isLabel
          label="Export Type"
          name="export_type"
          data={REPORTS_DATA.exportType}
          value={formData.export_type || "PDF"}
          onChange={handleInputChange}
        />
      </Grid>,
    );
    // if (REPORTS_DATA.canvasserFields.includes(reportValue)) {
    //   fields.push(
    //     <Grid item xs={12} key="canvasser_comment">
    //       <InputComponent
    //         label="Canvasser Comment"
    //         isLabel
    //         name="canvasser_comment"
    //         size="small"
    //         value={formData.canvasser_comment || ""}
    //         onChange={handleInputChange}
    //       />
    //     </Grid>,
    //   );
    // }
    return fields;
  };

  return (
    <div
      key={key}
      style={{
        width: "600px",
        backgroundColor: "#31396c",
        boxShadow:
          "0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12)",
        borderRadius: "8px",
        marginTop: "1rem",
      }}
    >
      <h1
        style={{
          backgroundColor: "#000a4970",
          fontSize: "14px",
          fontWeight: "700",
          fontFamily: "Cambria",
          padding: "0.5rem",
          textAlign: "center",
          letterSpacing: "2px",
        }}
      >
        {reportValue}
      </h1>
      <div
        style={{
          padding: "0.5rem",
          display: "flex",
          flexDirection: "column",
          gap: "1rem",
        }}
      >
        {error && (
          <Alert severity="error" onClose={() => setError("")}>
            {error}
          </Alert>
        )}

        {success && (
          <Alert severity="success" onClose={() => setSuccess("")}>
            {success}
          </Alert>
        )}

        {loading && <Loader />}
        <Grid container spacing={2}>
          {renderFormFields()}
          {renderCommonFields()}
        </Grid>
        {showPreview && previewBlobUrl && (
          <Dialog
            open={showPreview}
            onClose={() => {
              if (previewBlobUrl) URL.revokeObjectURL(previewBlobUrl);
              setPreviewBlobUrl(null);
              setPreviewHtml("");
              setShowPreview(false);
            }}
            maxWidth="xl"
            PaperProps={{
              sx: { overflow: "hidden", height: "90vh", width: "80vw" },
            }}
          >
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "10px 16px",
                background: "#1a2e5a",
                flexShrink: 0,
              }}
            >
              <span style={{ color: "white", fontWeight: 600, fontSize: 16 }}>
                {reportValue} - Preview
              </span>
              <Button
                variant="outlined"
                size="small"
                sx={{ color: "white", borderColor: "white" }}
                onClick={() => {
                  if (previewBlobUrl) URL.revokeObjectURL(previewBlobUrl);
                  setPreviewBlobUrl(null);
                  setPreviewHtml("");
                  setShowPreview(false);
                }}
              >
                Close
              </Button>
            </Box>

            <Box
              sx={{
                flex: 1,
                overflow: "hidden",
                display: "flex",
                flexDirection: "column",
              }}
            >
              <iframe
                src={previewBlobUrl}
                width="100%"
                height="100%"
                title="Report Preview"
                style={{ border: "none", display: "block", flex: 1 }}
              />
            </Box>
          </Dialog>
        )}

        <div
          style={{
            width: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "0.5rem",
          }}
        >
          <TouchButton
            error
            text="Reset"
            onClick={handleReset}
            disabled={loading}
          />
          <div style={{ display: "flex", justifyContent: "end", gap: 5 }}>
            <TouchButton
              success
              text={loading ? "Exporting..." : "Export"}
              onClick={handleExport}
              disabled={loading}
            />
            <TouchButton
              success
              text={previewLoading ? "Preview..." : "Preview"}
              onClick={handlePreview}
              disabled={previewLoading}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReportForm;
