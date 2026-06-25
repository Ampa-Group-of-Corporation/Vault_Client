import React, { useEffect, useMemo, useState } from "react";
import { Grid, Alert, Dialog, Box, Button } from "@mui/material";
import { REPORTS_DATA } from "./ReportsData";
import ReportAPI from "./ReportApi.js";
import TouchButton from "../../components/Buttons/TouchButton.jsx";
import InputComponent from "../../components/InputComponent.jsx";
import DateComponent from "../../components/DateComponent.jsx";
import DropDown from "../../components/DropDown.jsx";
import local from "../../utills/LocalDatabase.js";
import Loader from "../../components/loader/Loader.jsx";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchDynamicResource,
  getResourceCode,
} from "../../redux/resourceSlice";
import { toast } from "react-toastify";

const OrderData = [
  { id: 1, name: "Business Value" },
  { id: 2, name: "Application Count" },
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
];

const ReportForm = ({ modules }) => {
  const { subModules, reportValue } = modules;

  const initialFormState = {
    from_date: "",
    to_date: "",
    ref_code: "",
    chit_id: "",
    branch: "",
    canvasser_comment: "",
    export_type: "PDF",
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
  };

  const [formData, setFormData] = useState(initialFormState);
  const [loading, setLoading] = useState(false);
  const [previewLoading, setPreviewLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [filteredChitIds, setFilteredChitIds] = useState("");
  const [key, setKey] = useState(0);
  const [showPreview, setShowPreview] = useState(false);
  const [previewBlobUrl, setPreviewBlobUrl] = useState(null);
  const [previewHtml, setPreviewHtml] = useState("");
  const dispatch = useDispatch();

  const getAllBranch = useSelector(
    (state) => state.resource.globalStore.getAllBranches,
  );
  const getallChits = useSelector((state) =>
    getResourceCode(state, "getAllChits"),
  );
  const applications = useSelector((state) =>
    getResourceCode(state, "getAllApplications"),
  );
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
      dispatch(fetchDynamicResource({ resourceType: "getAllApplications" }));
    }
  }, [dispatch, applications]);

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

  const branchList = getAllBranch?.branches?.map((item) => ({
    id: `${item.id}`,
    name: `${item.branch}`,
  }));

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

  const allLotNos = [
    ...(applications || []).map((item) => ({
      lot_no: item.lot_no,
      full_name: item.full_name,
      chit_id: item.chit_id,
    })),

    // ...removedLotNos.map((lot) => ({
    //   lot_no: lot.lot_no,
    //   full_name: lot.full_name,
    //   chit_id: formData.chit_id,
    // })),

    // ...transferredLotNos.map((lot) => ({
    //   lot_no: lot.lot_no,
    //   full_name: lot.full_name,
    //   chit_id: formData.chit_id,
    // })),
  ];

  // const getLotNo = allLotNos
  //   ?.filter(
  //     (item) => item.chit_id === formData.chit_id && item.lot_no !== "MFC-00",
  //   )
  //   .map((item) => ({
  //     id: item.lot_no,
  //     name: `${item.lot_no} - (${item.full_name})`,
  //   }));

  const getLotNo = allLotNos
    ?.filter(
      (item) =>
        item?.chit_id === formData?.chit_id && item?.lot_no !== "MFC-00",
    )
    .map((item) => ({
      id: item?.lot_no,
      name: `${item.lot_no} - (${item.full_name})`,
    }));

  const sortedData = [
    {
      id: "FOREMAN",
      name: `${`MFC-${getLotNo?.length + 1}`} - (${"The Foreman and Managing Director"})`,
    },
    ...(getLotNo || [])?.sort((a, b) => {
      const numA = Number(a?.name?.match(/MFC-(\d+)/)?.[1] || 0);
      const numB = Number(b?.name?.match(/MFC-(\d+)/)?.[1] || 0);
      return numA - numB;
    }),
  ];

  const uniqueLotMap = new Map();

  allLotNos.forEach((item) => {
    const key = `${item.chit_id}-${item.lot_no}`;

    if (!uniqueLotMap.has(key)) {
      uniqueLotMap.set(key, item);
    }
  });
  const uniqueLotNos = Array.from(uniqueLotMap.values());
  // const getLotNo = uniqueLotNos
  //   ?.filter(
  //     (item) => item.chit_id === formData.chit_id && item.lot_no !== "MFC-00",
  //   )
  //   .map((item) => ({
  //     id: item.lot_no,
  //     name: `${item.lot_no} - (${item.full_name})`,
  //   }));

  const nameList = useMemo(() => {
    if (
      !employeeList ||
      !Array.isArray(employeeList) ||
      employeeList.length === 0
    ) {
      return [];
    }
    return employeeList?.map((item) => ({
      id: `${item.id}`,
      name: `${item.full_name} ${item.ref_code}`,
    }));
  }, [employeeList]);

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
      let updated = { ...prev, [name]: value };
      if (name === "chit_id") {
        updated.applicant_id = "";
      }
      return updated;
    });
    if (name === "chit_id") {
      setFilteredChitIds(value);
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

      let result;

      if (subModules === "Ledger" && reportValue === "Passbook report") {
        result = await ReportAPI.generatePassbookReport(
          formData,
          formData.export_type || "PDF",
          applications,
        );
      } else {
        result = await ReportAPI.generateReport(
          subModules,
          reportValue,
          formData,
          formData.export_type || "PDF",
        );
      }

      if (result.success) {
        if (result.type === "file" && result.data?.blob) {
          ReportAPI.downloadFile(
            result.data.blob,
            result.data.filename || "Report.pdf",
          );
        }
        toast.success("Report generated and downloaded successfully!", {
          position: "top-center",
        });
        setLoading(false);
        // setFormData(initialFormState);
        setFilteredChitIds("");
        setError("");
        setSuccess("");
      } else {
        toast.error(result.error || "Failed to generate report", {
          position: "top-center",
        });
        setLoading(false);
      }
    } catch (error) {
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
      );
      if (!validation.isValid) {
        toast.error(validation.errors.join(", "), { position: "top-center" });
        return;
      }

      const result = await ReportAPI.generateReport(
        subModules,
        reportValue,
        formData,
        "PDF",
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
          const htmlBlob = new Blob([result.data.html], { type: "text/html" });
          const htmlUrl = URL.createObjectURL(htmlBlob);

          if (previewBlobUrl) URL.revokeObjectURL(previewBlobUrl);
          setPreviewBlobUrl(htmlUrl);
          setPreviewHtml("");
          setShowPreview(true);
        } else {
          toast.error("Preview failed: unknown data format", {
            position: "top-center",
          });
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
      fields.push(
        <Grid item xs={12} key={"branch"}>
          <DropDown
            isSearch
            isLabel
            label={"Branch"}
            name={"branch"}
            value={formData.branch || ""}
            data={branchList}
            onChange={handleInputChange}
          />
        </Grid>,
      );

      if (reportValue === "Daybook Report") {
        fields.push(
          <Grid item xs={12} key="chit_id">
            <InputComponent
              label="Chit ID"
              isLabel
              name="chit_id"
              size="small"
              value={formData.chit_id || ""}
              onChange={handleInputChange}
            />
          </Grid>,
          <Grid item xs={12} key="ticket_no">
            <InputComponent
              label="Ticket No"
              isLabel
              name="ticket_no"
              size="small"
              value={formData.ticket_no || ""}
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

    if (subModules === "Auction") {
      fields.push(
        <Grid item xs={12} key={"chit_id"}>
          <DropDown
            isLabel
            label={"Chit Id"}
            isSearch
            data={getallChits}
            name={"chit_id"}
            value={filteredChitIds || formData.chit_id}
            onChange={handleInputChange}
          />
        </Grid>,
      );
      //  if (reportValue === "Auction Performance Report") {
      //   fields.push(
      //     <Grid item xs={12} key={"branch"}>
      //       <DropDown
      //         isLabel
      //         label={"Branch"}
      //         name={"branch"}
      //         value={formData.branch || ""}
      //         data={branchList}
      //         onChange={handleInputChange}
      //       />
      //     </Grid>
      //   );
      // }
      if (
        reportValue !== "Auction Performance Report" &&
        reportValue !== "Groupwise Auction Summary"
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
        reportValue === "Retention List"
      ) {
        fields.push(
          <Grid item xs={12} key="branch">
            <DropDown
              isLabel
              isSearch
              label={"Branch"}
              name={"branch"}
              value={formData.branch || ""}
              data={branchList1}
              onChange={handleInputChange}
            />
          </Grid>,
        );
      }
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
        );
      }

      if (reportsWithChitId.includes(reportValue)) {
        fields.push(
          <Grid item xs={12} key={"chit_id"}>
            <DropDown
              isLabel
              label={"Chit Id"}
              isSearch
              data={getallChits}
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
            <InputComponent
              label={"Chit ID"}
              isLabel
              name="chit_id"
              size="small"
              value={formData.chit_id || ""}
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
      if (reportValue === "Groupwise subscribers Receipts summary") {
        fields.push(
          <>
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
            <Grid item xs={12} key={"ticket_status"}>
              <DropDown
                isLabel
                isSearch
                label={"Ticket Status"}
                name={"ticket_status"}
                value={formData.ticket_status || ""}
                data={ticketStatusList}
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
      if (
        ["Subscription Statement", "Main balance sheet"].includes(reportValue)
      ) {
        fields.push(
          <Grid item xs={12} key={"auction_no"}>
            <InputComponent
              label={"Auction Number"}
              isLabel
              name="auction_no"
              size="small"
              value={formData.auction_no || ""}
              onChange={handleInputChange}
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
              data={branchList}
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
            data={getallChits}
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
              data={sortedData}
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
              data={sortedData}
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
        ["Pending Prize Amount Details", "Payment Dashboard"].includes(
          reportValue,
        )
      ) {
        fields.push(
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
          </Grid>,
        );
      }
      if (reportValue === "Memo") {
        fields.push(
          <>
            <Grid item xs={12} key={"chit_id"}>
              <InputComponent
                label={"Chit ID"}
                isLabel
                name="chit_id"
                size={"small"}
                value={formData.chit_id || ""}
                onChange={handleInputChange}
              />
            </Grid>
            <Grid item xs={12} key={"ticket_no"}>
              <InputComponent
                label={"Ticket Number"}
                isLabel
                name="ticket_no"
                size={"small"}
                value={formData.ticket_no || ""}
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
            <InputComponent
              label={"Chit ID"}
              isLabel
              name="chit_id"
              size={"small"}
              value={formData.chit_id || ""}
              onChange={handleInputChange}
            />
          </Grid>
          <Grid item xs={12} key={"ticket_no"}>
            <InputComponent
              label={"Ticket Number"}
              isLabel
              name="ticket_no"
              size={"small"}
              value={formData.ticket_no || ""}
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
      fields.push(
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
        </Grid>,
      );
      if (
        ["Collection due details", "Collection paid details"].includes(
          reportValue,
        )
      ) {
        fields.push(
          <>
            <Grid item xs={12} key={"chit_id"}>
              <InputComponent
                label={"Chit ID"}
                isLabel
                name="chit_id"
                size={"small"}
                value={formData.chit_id || ""}
                onChange={handleInputChange}
              />
            </Grid>
            <Grid item xs={12} key={"ticket_no"}>
              <InputComponent
                label={"Ticket Number"}
                isLabel
                name="ticket_no"
                size={"small"}
                value={formData.ticket_no || ""}
                onChange={handleInputChange}
              />
            </Grid>
          </>,
        );
      }
    }

    if (subModules === "Forms") {
      fields.push(
        <>
          <Grid item xs={12} key={"chit_id"}>
            <InputComponent
              label={"Chit ID"}
              isLabel
              name="chit_id"
              size={"small"}
              value={formData.chit_id || ""}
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
    if (REPORTS_DATA.commonFields.includes(reportValue)) {
      fields.push(
        <Grid item xs={12} key="from_date_common">
          <DateComponent
            label="From Date"
            value={formData.from_date || ""}
            name={"from_date"}
            onChange={handleDateChange}
          />
        </Grid>,
        <Grid item xs={12} key="to_date_common">
          <DateComponent
            label="To Date"
            value={formData.to_date || ""}
            name={"to_date"}
            onChange={handleDateChange}
          />
        </Grid>,
      );
    }

    if (REPORTS_DATA.unAdjustedFields.includes(reportValue)) {
      fields.push(
        <Grid item xs={12} key="un_adjusted">
          <DropDown
            isLabel
            label="Show Unadjusted(Yes/No)"
            name="un_adjusted"
            data={local.dropdown}
            value={formData.un_adjusted || ""}
            onChange={handleInputChange}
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
      // <Grid item xs={12} key="receipt_nos">
      //   <InputComponent
      //     label="Receipt Nos To Change"
      //     isLabel
      //     name="receipt_nos"
      //     size="small"
      //     value={formData.receipt_nos || ""}
      //     onChange={handleInputChange}
      //   />
      // </Grid>,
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
            fullWidth
            PaperProps={{ sx: { overflow: "hidden", height: "95vh" } }}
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
              {/* ✅ எல்லாமே src — PDF toolbar வரும் */}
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
