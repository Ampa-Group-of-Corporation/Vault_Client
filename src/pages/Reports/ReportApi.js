import { getApiEndpoint } from "./ReportsData";
import { getApiBaseUrl } from "../../utills/apiConfig.js";
import { generateCanvasserTemplate } from "./CanvasserTemplate.js";
import generateArrearsMembersTemplate from "./ArrearsMembersTemplate.js";
import * as XLSX from "xlsx";
import generateBudgetReport from "./BudgetReportTemplate.js";
import { generateApplicationTemplate } from "./ApplicationTemplate.js";
import generateFutureClosedGroupReport from "./FutureClosedGroup.js";
import generateIndividualCanvasserReport from "./IndividualCanvasserReport.js";
import generateRetentionListReport from "./RetentionListReport.js";
import { generatePassbookTemplate } from "./PassbookTemplate.js";
import { generateAuctionPerformance } from "./AuctionPerformance.js";

class ReportAPI {
  static async generateReport(
    subModule,
    reportValue,
    formData,
    exportType = "PDF"
  ) {
    try {
      if (subModule === "Development") {
        if (reportValue === "Canvasser Report") {
          return await this.generateCanvasserReport(formData, exportType);
        }
        if (reportValue === "Individual Canvasser List") {
          return await this.generateIndividualCanvasserReport(
            formData,
            exportType
          );
        }
        if (reportValue === "Arrear Member List") {
          return await this.generateArrearsMembersReport(formData, exportType);
        }
        if (reportValue === "Budget Report") {
          return await this.generateBudgetReport(formData, exportType);
        }
        if (reportValue === "Application List") {
          return await this.generateApplicationListReport(formData, exportType);
        }
        if (reportValue === "Retention List") {
          return await this.generateRetentionListReport(formData, exportType);
        }
        if (reportValue === "Future Closed Group Summery") {
          return await this.generatedFutureClosedGroupReport(
            formData,
            exportType
          );
        }
      }

      if (subModule === "Ledger") {
        if (reportValue === "Passbook report") {
          return await this.generatePassbookReport(formData, exportType);
        }
      }
      if (subModule === "Auction") {
        if (reportValue === "Auction Performance Report") {
          return await this.generateAuctionPerformanceReport(
            formData,
            exportType
          );
        }
      }

      const endpoint = getApiEndpoint(subModule, reportValue);

      const payload = {
        parameters: formData,
      };

      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("authToken")}`,
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(errorText || "Server error");
      }

      const blob = await response.blob();

      const filename =
        this.getFilenameFromResponse(response) ||
        `${reportValue.replace(
          /\s+/g,
          "_"
        )}_${Date.now()}.${exportType.toLowerCase()}`;

      this.downloadFile(blob, filename);

      return {
        success: true,
        data: { blob, filename },
        type: "file",
      };
    } catch (error) {
      console.error("Report generation failed:", error);
      return {
        success: false,
        error: error.message || "Failed to generate report",
      };
    }
  }

  static async generateApplicationListReport(formData, exportType) {
    try {
      const baseUrl = getApiBaseUrl();

      const params = new URLSearchParams({
        chit_id: formData.chit_id,
        export_type: exportType === "PDF" ? "pdf" : "excel",
      });

      const apiUrl = `${baseUrl}/applicationReport?${params.toString()}`;

      const response = await fetch(apiUrl);

      if (!response.ok) {
        throw new Error("Failed to fetch Application List Report");
      }

      const json = await response.json();

      if (!json.data || json.data.length === 0) {
        throw new Error("No application data found");
      }

      // ---------- PDF ----------
      if (exportType === "PDF") {
        const html = await generateApplicationTemplate(json.data, formData);

        const printWindow = window.open("", "_blank");
        printWindow.document.open();
        printWindow.document.write(html);
        printWindow.document.close();

        printWindow.onload = () => {
          printWindow.print();
        };
        return { success: true };
      }

      // ---------- EXCEL ----------
      if (exportType === "XLS") {
        return await this.generateApplicationListExcel(json.data, formData);
      }
    } catch (err) {
      console.error("Application List Error:", err);
      return { success: false, error: err.message };
    }
  }
  static async generateApplicationListExcel(data, formData) {
    try {
      const worksheetData = [
        [
          "Chit ID",
          "Branch",
          "Lot No",
          "Full Name",
          "Occupation",
          "Age",
          "Status",
          "Application ID",
          "Income",
          "Operative Status",
          "Introducer Name",
          "Date of Joining",
        ],
        ...data.map((item) => [
          item.chit_id || "-",
          item.branch || "-",
          item.lot_no || "-",
          item.full_name || "-",
          item.occupation || "-",
          item.age || "-",
          item.status || "-",
          item.application_id || "-",
          item.income || "-",
          item.operativeStatus || "-",
          item.introducer_name || "-",
          item.doj || "-",
        ]),
      ];

      const worksheet = XLSX.utils.aoa_to_sheet(worksheetData);
      const workbook = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(workbook, worksheet, "Application List");

      const filename = `Application_List_${formData.chit_id}.xlsx`;
      XLSX.writeFile(workbook, filename);

      return { success: true };
    } catch (err) {
      throw new Error("Excel generation failed: " + err.message);
    }
  }
  static async generateArrearsMembersReport(formData, exportType) {
    try {
      if (!formData.branch || !formData.from_date || !formData.to_date) {
        throw new Error("Branch, From Date and To Date are required");
      }

      const baseUrl = getApiBaseUrl();

      const params = new URLSearchParams({
        chit_id: formData.chit_id || "",
        branch: formData.branch,
        from_date: formData.from_date,
        to_date: formData.to_date,
        export_type: exportType === "PDF" ? "pdf" : "excel",
      });

      const apiUrl = `${baseUrl}/arrearsMembersReport?${params.toString()}`;

      const response = await fetch(apiUrl);
      if (!response.ok) throw new Error("Failed to fetch arrears members");

      const jsonData = await response.json();
      if (!jsonData.data || jsonData.data.length === 0)
        throw new Error("No arrears members found for the selected period");

      // ---- PDF EXPORT ----
      if (exportType === "PDF") {
        const htmlContent = generateArrearsMembersTemplate(
          jsonData.data,
          formData
        );

        const printWindow = window.open("", "_blank");
        printWindow.document.open();
        printWindow.document.write(htmlContent);
        printWindow.document.close();

        printWindow.onload = () => {
          printWindow.focus();
          printWindow.print();
        };

        return { success: true };
      }

      // ---- EXCEL EXPORT ----
      if (exportType === "XLS") {
        return await this.generateArrearsMembersExcel(jsonData.data, formData);
      }
    } catch (error) {
      console.error("Arrears Members error:", error);
      return { success: false, error: error.message };
    }
  }
  static async generateArrearsMembersExcel(data, formData) {
    try {
      // Prepare worksheet rows
      const worksheetData = [
        [
          "Chit ID",
          "Branch",
          "Applicant ID",
          "Full Name",
          "Lot No",
          "Total Pending Due",
        ],
        ...data.map((item) => [
          item.chit_id,
          item.branch,
          item.applicant_id,
          item.full_name,
          item.lot_no,
          item.total_pending_due,
        ]),
      ];

      // Create worksheet
      const worksheet = XLSX.utils.aoa_to_sheet(worksheetData);

      // Create workbook
      const workbook = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(workbook, worksheet, "Arrears Members");

      // Create Excel file buffer
      const excelBuffer = XLSX.write(workbook, {
        bookType: "xlsx",
        type: "array",
      });

      // Convert buffer to Blob
      const blob = new Blob([excelBuffer], {
        type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      });

      const filename = `ArrearsMembers_${formData.from_date}_to_${formData.to_date}.xlsx`;

      return { success: true, data: { blob, filename }, type: "file" };
    } catch (err) {
      throw new Error("Excel generation failed: " + err.message);
    }
  }
  static async generateCanvasserReport(formData, exportType) {
    try {
      if (!formData.from_date || !formData.to_date) {
        throw new Error(
          "From Date and To Date are required for Canvasser Report"
        );
      }

      const baseUrl = getApiBaseUrl();

      const params = new URLSearchParams({
        branch: formData.branch || "Head Office",
        from_date: formData.from_date,
        to_date: formData.to_date,
        canvasser_comment: formData.canvasser_comment || "",
        export_type: exportType === "PDF" ? "pdf" : "excel",
      });

      const apiUrl = `${baseUrl}/canvasserReport?${params.toString()}`;

      const dataResponse = await fetch(apiUrl);

      if (!dataResponse.ok) {
        throw new Error("Failed to fetch report data");
      }

      const jsonData = await dataResponse.json();

      if (!jsonData.data || jsonData.data.length === 0) {
        throw new Error("No data available for the selected date range");
      }

      if (exportType === "PDF") {
        const htmlContent = generateCanvasserTemplate(jsonData.data, formData);

        const printWindow = window.open("", "_blank");
        printWindow.document.open();
        printWindow.document.write(htmlContent);
        printWindow.document.close();

        printWindow.onload = () => {
          printWindow.focus();
          printWindow.print();
        };

        return { success: true };
      }

      if (exportType === "XLS") {
        return await this.generateCanvasserExcel(jsonData.data, formData);
      }
    } catch (error) {
      console.error("Canvasser report error:", error);
      return { success: false, error: error.message };
    }
  }
  static async generateCanvasserExcel(data, formData) {
    try {
      // Convert data to worksheet
      const worksheetData = [
        ["Canvasser Name", "Branch", "Old", "New", "Total", "Secured Business"],
      ];

      let totalOld = 0,
        totalNew = 0,
        totalTotal = 0,
        totalBusiness = 0;

      data.forEach((item) => {
        const old = Number(item.old || 0);
        const newVal = Number(item.new || 0);
        const total = Number(item.total || 0);
        const business = Number(item.secured_business || 0);

        totalOld += old;
        totalNew += newVal;
        totalTotal += total;
        totalBusiness += business;

        worksheetData.push([
          item.canvasser_name || "-",
          item.branch || "-",
          old,
          newVal,
          total,
          business,
        ]);
      });

      worksheetData.push([
        "Grand Total",
        "",
        totalOld,
        totalNew,
        totalTotal,
        totalBusiness,
      ]);

      // Create worksheet + workbook
      const worksheet = XLSX.utils.aoa_to_sheet(worksheetData);
      const workbook = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(workbook, worksheet, "Report");

      // Create Excel buffer
      const excelBuffer = XLSX.write(workbook, {
        bookType: "xlsx",
        type: "array",
      });

      const blob = new Blob([excelBuffer], {
        type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      });

      const filename = `Canvasser_Report_${formData.from_date}_to_${formData.to_date}.xlsx`;

      return {
        success: true,
        data: { blob, filename },
        type: "file",
      };
    } catch (error) {
      throw new Error("Failed to generate Excel file: " + error.message);
    }
  }
  static async generateBudgetReport(formData, exportType) {
    try {
      const baseUrl = getApiBaseUrl();
      const formatDate = (date) => {
        if (!date) return "";
        return new Date(date).toISOString().split("T")[0];
      };
      const params = new URLSearchParams({
        branch: formData.branch || "Head Office",
        from_date: formatDate(formData.from_date),
        to_date: formatDate(formData.to_date),
        export_type: exportType === "PDF" ? "pdf" : "excel",
      });

      const apiUrl = `${baseUrl}/groupReport?${params.toString()}`;

      const response = await fetch(apiUrl);
      if (!response.ok) {
        throw new Error("Failed to fetch Budget Report data");
      }

      const json = await response.json();
      if (!json.data || json.data.length === 0) {
        throw new Error("No data found for selected date range");
      }

      // ---------- PDF ----------
      if (exportType === "PDF") {
        const html = generateBudgetReport(json.data, formData);
        const printWindow = window.open("", "_blank");
        printWindow.document.open();
        printWindow.document.write(html);
        printWindow.document.close();

        printWindow.onload = () => {
          printWindow.focus();
          printWindow.print();
        };

        return { success: true };
      }

      // ---------- EXCEL ----------
      if (exportType === "XLS") {
        return await this.generateBudgetExcel(json.data, formData);
      }
    } catch (error) {
      console.error("Budget report error:", error);
      return { success: false, error: error.message };
    }
  }
  static async generateBudgetExcel(data, formData) {
    try {
      const groups = [
        ...(data.terminationGroup || []),
        ...(data.proposedGroup || []),
        ...(data.commencementGroup || []),
      ];

      if (!groups.length) {
        throw new Error("No groups available for Excel export");
      }

      const wsData = [
        ["Chit ID", "Chit Value", "Members", "Status", "Date"],
        ...groups.map((item) => [
          item.chit_id || "",
          item.amount || "",
          item.member || "",
          item.active_status || "",
          item.termination_date ||
            item.proposed_date ||
            item.commencement_date ||
            "",
        ]),
      ];

      const worksheet = XLSX.utils.aoa_to_sheet(wsData);
      const workbook = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(workbook, worksheet, "Budget Report");

      const filename = `Budget_Report_${formData.from_date}_to_${formData.to_date}.xlsx`;

      XLSX.writeFile(workbook, filename);

      return { success: true };
    } catch (error) {
      throw new Error("Failed to generate Budget Excel: " + error.message);
    }
  }
  static async generatedFutureClosedGroupReport(formData, exportType) {
    try {
      const baseUrl = getApiBaseUrl();
      const fmt = (d) => (d ? new Date(d).toISOString().split("T")[0] : "");

      const params = new URLSearchParams({
        branch: formData.branch || "Head Office",
        date: fmt(formData.date),
        export_type: exportType === "PDF" ? "pdf" : "excel",
      });

      const apiUrl = `${baseUrl}/futureCloseReport?${params.toString()}`;
      const res = await fetch(apiUrl);
      if (!res.ok) throw new Error(`Network response ${res.status}`);
      const json = await res.json();

      if (
        !json ||
        (!Array.isArray(json.data) && Object.keys(json).length === 0)
      ) {
        throw new Error("No data found for selected date range");
      }

      if (exportType === "PDF") {
        const html = generateFutureClosedGroupReport(json, formData);
        const printWindow = window.open("", "_blank");
        printWindow.document.open();
        printWindow.document.write(html);
        printWindow.document.close();
        printWindow.onload = () => {
          printWindow.focus();
          setTimeout(() => printWindow.print(), 300);
        };
        return { success: true };
      }

      if (exportType === "XLS") {
        return await this.generateFutureClosedGroupExcel(json, formData);
      }

      return { success: true };
    } catch (err) {
      console.error("Future Closed Group report error:", err);
      return { success: false, error: err.message };
    }
  }
  static async generateFutureClosedGroupExcel(jsonData, formData) {
    try {
      const data = Array.isArray(jsonData)
        ? jsonData
        : Array.isArray(jsonData.data)
        ? jsonData.data
        : [];
      const groups = data.filter((it) => it && it.active_status === "Closed");

      if (!groups.length) {
        groups.push(...data);
      }

      const wsData = [
        [
          "Future Date",
          "Chit ID",
          "Monthly Subscription",
          "Members",
          "Chit Value",
          "Status",
        ],
        ...groups.map((item) => [
          item.termination_date || item.future_date || item.proposed_date || "",
          item.chit_id || "",
          item.monthly_due ?? "",
          item.member ?? item.members ?? "",
          item.amount ?? "",
          item.active_status ?? "",
        ]),
      ];

      const worksheet = XLSX.utils.aoa_to_sheet(wsData);
      const workbook = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(workbook, worksheet, "Future Closed Groups");

      const filename = `Future_Closed_Groups_${
        (formData.from_date || "").toString().split("T")[0]
      }_to_${(formData.to_date || "").toString().split("T")[0]}.xlsx`;

      XLSX.writeFile(workbook, filename);

      return { success: true, filename };
    } catch (err) {
      throw new Error(
        "Failed to generate Future Closed Group Excel: " + err.message
      );
    }
  }
  static async generateIndividualCanvasserReport(formData, exportType) {
    const baseUrl = getApiBaseUrl();

    try {
      const fmt = (d) => (d ? new Date(d).toISOString().split("T")[0] : "");

      const params = new URLSearchParams({
        ref_code: formData.ref_code?.split(" ")[1] || "",
        branch: formData.branch || "Head Office",
        from_date: fmt(formData.from_date),
        to_date: fmt(formData.to_date),
        export_type: exportType === "PDF" ? "pdf" : "excel",
      });

      const apiUrl = `${baseUrl}/individualCanvasserReport?${params.toString()}`;

      const res = await fetch(apiUrl);

      if (!res.ok) {
        throw new Error(`Network response ${res.status}`);
      }
      const json = await res.json();

      if (!json || !Array.isArray(json.data)) {
        throw new Error("No data found for selected filters");
      }
      if (exportType === "PDF") {
        const html = generateIndividualCanvasserReport(json, formData);
        const printWindow = window.open("", "_blank");

        printWindow.document.open();
        printWindow.document.write(html);
        printWindow.document.close();

        printWindow.onload = () => {
          printWindow.focus();
          setTimeout(() => printWindow.print(), 300);
        };

        return { success: true };
      }
      if (exportType === "XLS") {
        return await this.generateIndividualCanvasserExcel(json.data, formData);
      }

      return { success: true };
    } catch (error) {
      console.error("Individual Canvasser report error:", error);
      return { success: false, error: error.message };
    }
  }
  static async generateIndividualCanvasserExcel(data, formData) {
    try {
      if (!Array.isArray(data)) {
        throw new Error("Invalid API response format");
      }

      // Excel Header
      const wsData = [
        [
          "S.No",
          "Chit ID",
          "Lot No",
          "Priced",
          "Surety Type",
          "Status",
          "Arrear",
          "Subscriber Name",
        ],
        ...data.map((item, index) => [
          index + 1,
          item.chit_id || "-",
          item.lot_no || "-",
          item.is_auction_winner ? "Winner" : "Non-Winner",
          item.surety_type || "-",
          item.group_status || "-",
          item.arrears || 0,
          item.full_name || "-",
        ]),
      ];

      // Create Excel sheet
      const worksheet = XLSX.utils.aoa_to_sheet(wsData);
      const workbook = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(workbook, worksheet, "Individual Report");

      const fmt = (d) => (d ? new Date(d).toISOString().split("T")[0] : "");

      const filename = `Individual_Canvasser_Report_${fmt(
        formData.from_date
      )}_to_${fmt(formData.to_date)}.xlsx`;

      XLSX.writeFile(workbook, filename);

      return { success: true };
    } catch (error) {
      console.error("Individual Canvasser Excel report error:", error);
      return { success: false, error: error.message };
    }
  }
  static async generateRetentionListReport(formData, exportType) {
    try {
      const baseUrl = getApiBaseUrl();

      const params = new URLSearchParams({
        branch: formData.branch,
        from_date: formData.from_date,
        to_date: formData.to_date,
      });

      const url = `${baseUrl}/retentionList?${params.toString()}`;

      const response = await fetch(url);
      const json = await response.json();

      if (!json?.data) {
        alert("No data found");
        return;
      }

      if (exportType === "PDF") {
        const html = generateRetentionListReport(json, formData);
        const printWindow = window.open("", "_blank");

        printWindow.document.open();
        printWindow.document.write(html);
        printWindow.document.close();

        printWindow.onload = () => {
          printWindow.focus();
          setTimeout(() => printWindow.print(), 300);
        };

        return { success: true };
      }
      if (exportType === "XLS") {
        return await this.generateRetentionListExcel(json.data, formData);
      }
    } catch (error) {
      console.error("Retention report error:", error);
    }
  }
  static async generateRetentionListExcel(data, formData) {
    try {
      if (!Array.isArray(data)) {
        throw new Error("Invalid API response format");
      }
      const wsData = [
        [
          "S.No",
          "Full Name",
          "Branch",
          "Last Group Details",
          "Mobile",
          "Address",
        ],
        ...data.map((item, index) => {
          const fullAddress = [
            item.address,
            item.city,
            item.state,
            item.country,
            item.pincode,
          ]
            .filter(Boolean)
            .join(", ");

          const groupDetails = Array.isArray(item.lates_chit)
            ? item.lates_chit.join(" / ")
            : "";

          return [
            index + 1,
            item.full_name || "-",
            item.branch || "-",
            groupDetails,
            item.mobile || "-",
            fullAddress,
          ];
        }),
      ];
      const worksheet = XLSX.utils.aoa_to_sheet(wsData);
      const workbook = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(workbook, worksheet, "Retention List");

      const fmt = (d) => (d ? new Date(d).toISOString().split("T")[0] : "");

      const filename = `Retention_List_${fmt(formData.from_date)}_to_${fmt(
        formData.to_date
      )}.xlsx`;
      XLSX.writeFile(workbook, filename);

      return { success: true };
    } catch (error) {
      console.error("Retention List Excel error:", error);
      return { success: false, error: error.message };
    }
  }
  static async generatePassbookReport(formData, exportType) {
    try {
      const baseUrl = getApiBaseUrl();

      const params = new URLSearchParams({
        applicant_id: formData.applicant_id,
        chit_id: formData.chit_id,
        export_type: exportType === "PDF" ? "pdf" : "excel",
      });

      const url = `${baseUrl}/chitStatementReport?${params.toString()}`;

      const response = await fetch(url);
      const json = await response.json();

      if (!json?.data) {
        alert("No data found");
        return;
      }

      if (exportType === "PDF") {
        const html = generatePassbookTemplate(json.data, formData);

        const popup = window.open("", "_blank");
        popup.document.write(html);
        popup.document.close();

        popup.onload = () => {
          popup.focus();
          setTimeout(() => popup.print(), 300);
        };
        return { success: true };
      }

      if (exportType === "XLS") {
        return await this.generatePassbookExcel(json.data, formData);
      }
    } catch (error) {
      console.error("Passbook Report Error:", error);
    }
  }
  static async generatePassbookExcel(data, formData) {
    const fmtDate = (d) => {
      if (!d) return "-";
      try {
        const dt = new Date(d);
        if (isNaN(dt)) return d;
        return dt.toLocaleDateString("en-GB");
      } catch {
        return d;
      }
    };
    try {
      const wsData = [
        [
          "Date",
          "Inst No",
          "Particulars",
          "Receipt",
          "Dividend",
          "Subs Paid",
          "Amt Received",
          "Total",
        ],
        ...data.passbook.map((r) => [
          fmtDate(r.date),
          r.ins_no || "-",
          r.particulars || "-",
          r.receipt_no || "-",
          Number(r.Dividend) || 0,
          Number(r.Subscription_paid) || 0,
          Number(r.amount_received_back) || 0,
          Number(r.total_subscription) || 0,
        ]),
      ];

      const sheet = XLSX.utils.aoa_to_sheet(wsData);
      const book = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(book, sheet, "Passbook");

      XLSX.writeFile(book, `PassBook_${formData.chit_id}.xlsx`);
      return { success: true };
    } catch (error) {
      console.error("Excel error:", error);
      return { success: false };
    }
  }
  static async generateAuctionPerformanceReport(formData, exportType) {
    try {
      const baseUrl = getApiBaseUrl();

      const params = new URLSearchParams({
        chit_id: formData.chit_id,
        from_date: formData.from_date,
        to_date: formData.to_date,
        export_type: exportType === "PDF" ? "pdf" : "excel",
      });

      const apiUrl = `${baseUrl}/acutionPerformanceReport?${params.toString()}`;
      const response = await fetch(apiUrl);
      const json = await response.json();

      if (!json?.data) {
        alert("No data found");
        return;
      }

      if (exportType === "PDF") {
        const html = generateAuctionPerformance(json.data, formData);

        const popup = window.open("", "_blank");
        popup.document.write(html);
        popup.document.close();

        popup.onload = () => {
          popup.focus();
          setTimeout(() => popup.print(), 300);
        };
        return { success: true };
      }

      if (exportType === "XLS") {
        return await this.generateAuctionPerformanceExcel(json.data, formData);
      }
    } catch (error) {
      console.error("Auction Performance Report error:", error);
    }
  }
  static async generateAuctionPerformanceExcel(data, formData) {
    try {
      const fmtDate = (d) => {
        if (!d) return "-";
        const dt = new Date(d);
        return isNaN(dt.getTime()) ? d : dt.toLocaleDateString("en-GB");
      };
      const rows = Array.isArray(data)
        ? data
        : Array.isArray(data.data)
        ? data.data
        : [];

      const wsData = [
        [
          "S.No",
          "Group Name",
          "Auction No",
          "Auction Date",
          "Dividend per Person",
        ],
        ...rows.map((r, index) => [
          index + 1,
          r.chit_id || "-",
          r.auction_no ?? "-",
          fmtDate(r.auction_date),
          Number(r.dividend_per_person || 0),
        ]),
      ];

      const totalDividend = rows.reduce(
        (sum, r) => sum + Number(r.dividend_per_person || 0),
        0
      );

      wsData.push(["", "", "", "Total", totalDividend]);

      const sheet = XLSX.utils.aoa_to_sheet(wsData);
      const book = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(book, sheet, "AuctionPerformance");

      XLSX.writeFile(
        book,
        `AuctionPerformance_${formData.chit_id || "report"}.xlsx`
      );

      return { success: true };
    } catch (err) {
      console.error("Excel Error:", err);
      return { success: false };
    }
  }

  static getFilenameFromResponse(response) {
    const contentDisposition = response.headers.get("content-disposition");
    if (contentDisposition) {
      const filenameMatch = contentDisposition.match(/filename="(.+)"/);
      return filenameMatch ? filenameMatch[1] : null;
    }
    return null;
  }

  static downloadFile(blob, filename) {
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
  }

  static validateFormData(subModule, reportValue, formData) {
    const errors = [];

    if (!subModule) errors.push("Sub module is required");
    if (!reportValue) errors.push("Report type is required");

    if (subModule === "Development" && reportValue === "Canvasser Report") {
      if (!formData.from_date) errors.push("From Date is required");
      if (!formData.to_date) errors.push("To Date is required");
      if (!formData.branch) errors.push("Branch is required");

      if (formData.from_date && formData.to_date) {
        const fromDate = new Date(formData.from_date);
        const toDate = new Date(formData.to_date);
        if (fromDate > toDate) {
          errors.push("From Date must be before To Date");
        }
      }
    }

    switch (subModule) {
      case "Account Transation":
        if (["General Ledger", "General Ledger V2"].includes(reportValue)) {
          if (!formData.ledger_name) errors.push("Ledger Name is required");
        }
        break;
      case "Application":
        if (reportValue === "Application List") {
          if (!formData.branch) errors.push("Branch is required");
        }
        break;
      case "Auction":
        if (!formData.chit_id)
          errors.push("Chit ID is required for auction reports");
        break;
    }

    return {
      isValid: errors.length === 0,
      errors,
    };
  }
}

export default ReportAPI;
