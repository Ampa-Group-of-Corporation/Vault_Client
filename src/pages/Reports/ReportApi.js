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
import generateSubscriberAddressList from "./SubscribersAddressList.js";
// import { dummyIndividualLedgerResponse } from "./dummyIndividualLedgerData.js";
import { ledgerReceiptPDF } from "../../utills/templates/ledgerReceipt.js";
import { generateOrdinaryTenderAuction } from "./OrdinaryTenderAuction.js";
import html2pdf from "html2pdf.js";

class ReportAPI {
  static async generateReport(
    subModule,
    reportValue,
    formData,
    exportType = "PDF",
  ) {
    try {
      if (subModule === "Development") {
        if (reportValue === "Canvasser Report") {
          return await this.generateCanvasserReport(formData, exportType);
        }
        if (reportValue === "Individual Canvasser List") {
          return await this.generateIndividualCanvasserReport(
            formData,
            exportType,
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
        if (reportValue === "Subscribers Address List") {
          return await this.generateSubscribersAddressListReport(
            formData,
            exportType,
          );
        }
        if (reportValue === "Future Closed Group Summery") {
          return await this.generatedFutureClosedGroupReport(
            formData,
            exportType,
          );
        }
      }

      if (subModule === "Ledger") {
        if (reportValue === "Passbook report") {
          return await this.generatePassbookReport(formData, exportType);
        }
        if (reportValue === "Individual ledger") {
          return await this.generateIndividualLedgerReport(
            formData,
            exportType,
          );
        }
      }
      if (subModule === "Auction") {
        if (reportValue === "Auction Performance Report") {
          return await this.generateAuctionPerformanceReport(
            formData,
            exportType,
          );
        }
        if (reportValue === "Ordinary Tender Auction") {
          return await this.generateOrdinaryTenderAuctionReport(
            formData,
            exportType,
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
          "_",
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
          formData,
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
          "From Date and To Date are required for Canvasser Report",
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

        // Remove any existing print iframe
        const existingIframe = document.getElementById("print-iframe");
        if (existingIframe) {
          existingIframe.remove();
        }

        // Create a hidden iframe for printing
        const iframe = document.createElement("iframe");
        iframe.id = "print-iframe";
        iframe.style.position = "fixed";
        iframe.style.right = "0";
        iframe.style.bottom = "0";
        iframe.style.width = "0";
        iframe.style.height = "0";
        iframe.style.border = "none";
        document.body.appendChild(iframe);

        // Write content to iframe
        const iframeDoc =
          iframe.contentDocument || iframe.contentWindow.document;
        iframeDoc.open();
        iframeDoc.write(htmlContent);
        iframeDoc.close();

        // Wait for content to load, then print
        iframe.onload = () => {
          try {
            iframe.contentWindow.focus();
            iframe.contentWindow.print();

            // Clean up after a delay (to allow print dialog to open)
            setTimeout(() => {
              if (iframe && iframe.parentNode) {
                iframe.remove();
              }
            }, 1000);
          } catch (printError) {
            console.error("Print error:", printError);
            iframe.remove();
          }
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
        branch: formData.branch || "Mayiladuturai Head Office",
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

        // Generate filename
        const date = fmt(formData.date).replace(/\//g, "-");
        const branch = (formData.branch || "Mayiladuturai_Head_Office").replace(
          /\s+/g,
          "_",
        );
        const filename = `Future_Closed_Group_Report_${branch}_${date}.pdf`;

        // Remove any existing print iframe
        const existingIframe = document.getElementById("print-iframe-future");
        if (existingIframe) {
          existingIframe.remove();
        }

        // Create a hidden iframe for printing
        const iframe = document.createElement("iframe");
        iframe.id = "print-iframe-future";
        iframe.style.position = "fixed";
        iframe.style.right = "0";
        iframe.style.bottom = "0";
        iframe.style.width = "0";
        iframe.style.height = "0";
        iframe.style.border = "none";
        document.body.appendChild(iframe);

        // Write content to iframe
        const iframeDoc =
          iframe.contentDocument || iframe.contentWindow.document;

        // Add title tag for PDF filename suggestion
        const htmlWithTitle = html.replace(
          "<head>",
          `<head><title>${filename}</title>`,
        );

        iframeDoc.open();
        iframeDoc.write(htmlWithTitle);
        iframeDoc.close();

        // Wait for content to load, then print
        iframe.onload = () => {
          try {
            // Set the document title
            iframeDoc.title = filename;

            iframe.contentWindow.focus();
            setTimeout(() => {
              iframe.contentWindow.print();
            }, 300);

            // Clean up after a delay
            setTimeout(() => {
              if (iframe && iframe.parentNode) {
                iframe.remove();
              }
            }, 1000);
          } catch (printError) {
            console.error("Print error:", printError);
            iframe.remove();
          }
        };

        return { success: true, filename };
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
        "Failed to generate Future Closed Group Excel: " + err.message,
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

        // Generate filename
        const fromDate = fmt(formData.from_date).replace(/\//g, "-");
        const toDate = fmt(formData.to_date).replace(/\//g, "-");
        const refCode = formData.ref_code?.split(" ")[1] || "Unknown";
        const branch = (formData.branch || "Head_Office").replace(/\s+/g, "_");
        const filename = `Individual_Canvasser_Report_${refCode}_${branch}_${fromDate}_to_${toDate}.pdf`;

        // Remove any existing print iframe
        const existingIframe = document.getElementById(
          "print-iframe-individual",
        );
        if (existingIframe) {
          existingIframe.remove();
        }

        // Create a hidden iframe for printing
        const iframe = document.createElement("iframe");
        iframe.id = "print-iframe-individual";
        iframe.style.position = "fixed";
        iframe.style.right = "0";
        iframe.style.bottom = "0";
        iframe.style.width = "0";
        iframe.style.height = "0";
        iframe.style.border = "none";
        document.body.appendChild(iframe);

        // Write content to iframe
        const iframeDoc =
          iframe.contentDocument || iframe.contentWindow.document;

        // Add title tag for PDF filename suggestion
        const htmlWithTitle = html.replace(
          "<head>",
          `<head><title>${filename}</title>`,
        );

        iframeDoc.open();
        iframeDoc.write(htmlWithTitle);
        iframeDoc.close();

        // Wait for content to load, then print
        iframe.onload = () => {
          try {
            // Set the document title
            iframeDoc.title = filename;

            iframe.contentWindow.focus();
            setTimeout(() => {
              iframe.contentWindow.print();
            }, 300);

            // Clean up after a delay
            setTimeout(() => {
              if (iframe && iframe.parentNode) {
                iframe.remove();
              }
            }, 1000);
          } catch (printError) {
            console.error("Print error:", printError);
            iframe.remove();
          }
        };

        return { success: true, filename };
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
        formData.from_date,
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
        formData.to_date,
      )}.xlsx`;
      XLSX.writeFile(workbook, filename);

      return { success: true };
    } catch (error) {
      console.error("Retention List Excel error:", error);
      return { success: false, error: error.message };
    }
  }
  static async generateSubscribersAddressListReport(formData, exportType) {
    try {
      const baseUrl = getApiBaseUrl();

      const params = new URLSearchParams({
        chit_id: formData.chit_id,
      });

      const url = `${baseUrl}/subscriberAddressList?${params.toString()}`;

      const response = await fetch(url);
      const json = await response.json();

      if (!json?.data || !Array.isArray(json.data)) {
        alert("No data found");
        return;
      }

      // ✅ PDF
      if (exportType === "PDF") {
        const html = generateSubscriberAddressList(json.data, formData);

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

      // ✅ EXCEL
      if (exportType === "XLS") {
        return await this.generateSubscriberAddressListExcel(
          json.data,
          formData,
        );
      }
    } catch (error) {
      console.error("Subscriber Address List error:", error);
      return { success: false };
    }
  }
  static async generateSubscriberAddressListExcel(data, formData) {
    try {
      if (!Array.isArray(data)) {
        throw new Error("Invalid API response format");
      }

      const wsData = [
        ["S.No", "Full Name", "Father / Spouse Name", "Address", "Mobile No"],
        ...data.map((item, index) => {
          const relation =
            item.marital_status === "married"
              ? `W/o ${item.spouse_name || ""}`
              : `S/o ${item.father_name || ""}`;

          const fullAddress = [
            item.address,
            item.city,
            item.state,
            item.country,
            item.pincode,
          ]
            .filter(Boolean)
            .join(", ");

          return [
            index + 1,
            item.full_name || "-",
            relation || "-",
            fullAddress,
            item.mobile_no || "-",
          ];
        }),
      ];

      const worksheet = XLSX.utils.aoa_to_sheet(wsData);
      const workbook = XLSX.utils.book_new();

      XLSX.utils.book_append_sheet(
        workbook,
        worksheet,
        "Subscriber Address List",
      );

      const filename = `Subscriber_Address_List_${formData.chit_id}.xlsx`;
      XLSX.writeFile(workbook, filename);

      return { success: true };
    } catch (error) {
      console.error("Subscriber Address List Excel error:", error);
      return { success: false, error: error.message };
    }
  }

  // static async generatePassbookReport(formData, exportType) {
  //   try {
  //     const baseUrl = getApiBaseUrl();

  //     const params = new URLSearchParams({
  //       applicant_id: formData.applicant_id,
  //       chit_id: formData.chit_id,
  //       export_type: exportType === "PDF" ? "pdf" : "excel",
  //     });

  //     const url = `${baseUrl}/chitStatementReport?${params.toString()}`;

  //     const response = await fetch(url);
  //     const json = await response.json();

  //     if (!json?.data) {
  //       alert("No data found");
  //       return;
  //     }

  //     if (exportType === "PDF") {
  //       const html = generatePassbookTemplate(json.data, formData);

  //       const popup = window.open("", "_blank");
  //       popup.document.write(html);
  //       popup.document.close();

  //       popup.onload = () => {
  //         popup.focus();
  //         setTimeout(() => popup.print(), 300);
  //       };
  //       return { success: true };
  //     }

  //     if (exportType === "XLS") {
  //       return await this.generatePassbookExcel(json.data, formData);
  //     }
  //   } catch (error) {
  //     console.error("Passbook Report Error:", error);
  //   }
  // }

  // Remove the useSelector hook from the static method
  // Instead, pass the applications data as a parameter

  // Remove the useSelector hook from the static method
  // Instead, pass the applications data as a parameter

  static async generatePassbookReport(
    formData,
    exportType,
    applications = null,
  ) {
    try {
      const baseUrl = getApiBaseUrl();

      if (!formData.applicant_id || !formData.chit_id) {
        return {
          success: false,
          error: "Applicant ID and Chit ID are required",
        };
      }

      let applicantId = formData.applicant_id;

      if (applications && formData.applicant_id.includes(" - ")) {
        applicantId = formData.applicant_id.split(" - ")[0].trim();
      }

      const params = new URLSearchParams({
        applicant_id: applicantId,
        chit_id: formData.chit_id,
        export_type: exportType === "PDF" ? "pdf" : "excel",
      });

      const url = `${baseUrl}/chitStatementReport?${params.toString()}`;

      const response = await fetch(url);

      if (!response.ok) {
        return {
          success: false,
          error: `Server error: ${response.status} ${response.statusText}`,
        };
      }

      const json = await response.json();

      // Check if data exists
      if (!json?.data) {
        return {
          success: false,
          error: "No data found for the selected criteria",
        };
      }

      if (exportType === "PDF") {
        const html = generatePassbookTemplate(json.data, formData);

        if (!html) {
          return {
            success: false,
            error: "Failed to generate PDF template",
          };
        }

        // Use blob URL to avoid popup blocking
        const blob = new Blob([html], { type: "text/html" });
        const blobUrl = URL.createObjectURL(blob);
        const newWindow = window.open(blobUrl, "_blank");

        if (newWindow) {
          newWindow.onload = () => {
            setTimeout(() => {
              newWindow.print();
              URL.revokeObjectURL(blobUrl);
            }, 500);
          };
          return { success: true };
        } else {
          // If popup blocked, download file
          const link = document.createElement("a");
          link.href = blobUrl;
          link.download = `passbook_${formData.chit_id}_${formData.applicant_id}.html`;
          link.click();
          URL.revokeObjectURL(blobUrl);

          return {
            success: true,
            message: "PDF downloaded. Open the file and print.",
          };
        }
      }

      if (exportType === "XLS") {
        const result = await this.generatePassbookExcel(json.data, formData);

        if (!result) {
          return {
            success: false,
            error: "Failed to generate Excel file",
          };
        }

        return result;
      }

      return {
        success: false,
        error: `Unsupported export type: ${exportType}`,
      };
    } catch (error) {
      console.error("Passbook Report Error:", error);

      return {
        success: false,
        error:
          error.message ||
          "An unexpected error occurred while generating the report",
      };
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

  static async generateIndividualLedgerReport(
    formData,
    exportType,
    applications = null,
  ) {
    try {
      const baseUrl = getApiBaseUrl();

      const params = new URLSearchParams();

      params.append("chit_id", formData.chit_id);
      params.append("lot_no", formData.lot_no);
      params.append("export_type", exportType === "PDF" ? "pdf" : "excel");

      const url = `${baseUrl}/individualLedger?${params.toString()}`;

      const response = await fetch(url);
      if (!response.ok) {
        return {
          success: false,
          error: `Server error: ${response.status} ${response.statusText}`,
        };
      }

      const json = await response.json();
      if (!json || json.length === 0) {
        return {
          success: false,
          error: "No data found for the selected criteria",
        };
      }

      // let getSubData = json.Entry_section.filter(
      //   (data) =>
      //     data.amount_type == "SUB" &&
      //     data.ins_no !== 0 &&
      //     data.ins_paid == "paid",
      // ).sort((a, b) => a.ins_no - b.ins_no);
      // let getDivData = json.Entry_section.filter(
      //   (data) => data.amount_type == "DIV",
      // );
      // let getPrizeData = json.Entry_section.filter(
      //   (data) => data.amount_type == "PRIZE AMOUNT PAID (MC to FD)",
      // );

      // let formatData = [];
      // getSubData.forEach((insData) => {
      //   let checkDivIns = getDivData.filter(
      //     (data) => data.auction_no == insData.ins_no,
      //   );
      //   let checkPrizeData = getPrizeData.filter(
      //     (data) => data.auction_no == insData.ins_no,
      //   );
      //   formatData.push(insData);
      //   if (checkDivIns?.length !== 0) {
      //     formatData.push(checkDivIns[0]);
      //   }
      //   if (checkPrizeData?.length !== 0) {
      //     formatData.push(checkPrizeData[0]);
      //   }
      // });
      // json.Entry_section = formatData;

      // ================= PDF EXPORT =================
      if (exportType === "PDF") {
        const result = await ledgerReceiptPDF(json, formData);

        const htmlContent =
          typeof result === "string" ? result : result?.html || "";

        if (!htmlContent) {
          console.error("PDF function returned:", result);
          return {
            success: true,
            error: "Invalid PDF template",
          };
        }

        const container = document.createElement("div");
        container.style.position = "fixed";
        container.style.left = "-9999px";
        container.innerHTML = htmlContent;

        document.body.appendChild(container);

        const opt = {
          margin: 5,
          filename: `individualLedger_${formData.chit_id}_${formData.lot_no}.pdf`,
          image: { type: "jpeg", quality: 1 },
          html2canvas: { scale: 2 },
          jsPDF: { unit: "mm", format: "a4", orientation: "portrait" },
        };

        await html2pdf().set(opt).from(container).save();

        document.body.removeChild(container);

        return {
          success: true,
          message: "PDF downloaded successfully",
        };
      }
      // ================= EXCEL EXPORT =================
      // if (exportType === "XLS") {
      //   return await this.generateIndividualLedgerExcel(
      //     ledgerData.transactions || [],
      //     formData,
      //   );
      // }

      return {
        success: false,
        error: "Unsupported export type",
      };
    } catch (error) {
      console.error("Individual Ledger Report error:", error);
      return {
        success: false,
        error: error.message || "Failed to generate report",
      };
    }
  }
  static async generateIndividualLedgerExcel(transactions, formData) {
    try {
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

      const wsData = [
        [
          "Date",
          "Installment No",
          "Account",
          "Amount Paid",
          "Subscription",
          "Dividend Due",
          "Amount Received",
          "Total",
          "Receipt No",
          "Date of Realisation",
          "Day Book No",
          "Remarks",
        ],
        ...transactions.map((txn) => [
          fmtDate(txn.date),
          txn.installmentNo || txn.no || "-",
          txn.account || "-",
          txn.amountPaid || txn.interest || "0",
          txn.subscriptionAmount || txn.subscription || "0",
          txn.dividendDue || txn.dividend || "0",
          txn.amountReceivedBack || txn.received || "0",
          txn.total || "0",
          txn.receiptNo || txn.voucher || "-",
          fmtDate(txn.dateOfRealisation || txn.date),
          txn.dayBookNo || txn.balance || "-",
          txn.remarks || "-",
        ]),
      ];

      const sheet = XLSX.utils.aoa_to_sheet(wsData);
      const book = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(book, sheet, "Individual Ledger");

      XLSX.writeFile(
        book,
        `Individual_Ledger_${formData.chit_id}_${formData.applicant_id}.xlsx`,
      );

      return { success: true };
    } catch (error) {
      console.error("Excel generation error:", error);
      return {
        success: false,
        error: error.message,
      };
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
        0,
      );

      wsData.push(["", "", "", "Total", totalDividend]);

      const sheet = XLSX.utils.aoa_to_sheet(wsData);
      const book = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(book, sheet, "AuctionPerformance");

      XLSX.writeFile(
        book,
        `AuctionPerformance_${formData.chit_id || "report"}.xlsx`,
      );

      return { success: true };
    } catch (err) {
      console.error("Excel Error:", err);
      return { success: false };
    }
  }

  static async generateOrdinaryTenderAuctionReport(formData, exportType) {
    try {
      const baseUrl = getApiBaseUrl();

      const params = new URLSearchParams({
        chit_id: formData.chit_id,
        auction_no: formData.auction_no,
        export_type: exportType === "PDF" ? "pdf" : "excel",
      });

      const apiUrl = `${baseUrl}/regularAuctionReport?${params.toString()}`;
      const response = await fetch(apiUrl);

      if (!response.ok && response.status !== 304) {
        return { success: false, error: `Server error: ${response.status}` };
      }
      const json = await response.json();

      if (exportType === "PDF") {
        const html = generateOrdinaryTenderAuction(json, formData);

        return new Promise((resolve) => {
          const iframe = document.createElement("iframe");
          iframe.style.position = "fixed";
          iframe.style.right = "0";
          iframe.style.bottom = "0";
          iframe.style.width = "0";
          iframe.style.height = "0";
          iframe.style.border = "none";

          document.body.appendChild(iframe);

          iframe.onload = () => {
            try {
              iframe.contentWindow.focus();
              iframe.contentWindow.print();
              setTimeout(() => {
                document.body.removeChild(iframe);
              }, 1000);

              resolve({ success: true, type: "print" });
            } catch (err) {
              console.error("Print error:", err);
              document.body.removeChild(iframe);
              resolve({ success: false, error: err.message });
            }
          };

          iframe.srcdoc = html;
        });
      }

      if (exportType === "XLS") {
        return await this.generateOrdinaryTenderAuctionExcel(
          json.data,
          formData,
        );
      }
    } catch (error) {
      console.error("Ordinary Tender Auction Report error:", error);
      return { success: false, error: error.message };
    }
  }
  static async generateOrdinaryTenderAuctionExcel(data, formData) {
    try {
      const participants = data?.tenders || [];
      const group = data?.group || {};
      const auction = data?.auction || {};
      const dividend = data?.dividend || {};

      const rows = participants.map((p, i) => ({
        "S.No": i + 1,
        "C.No": p.lot_no || p.c_no || "-",
        Name: p.full_name || p.subscriber_name || "-",
        Branch: p.branch || "-",
        "Discount Rs.": p.bid_amount || "0",
        Winner: p.is_winner ? "Yes" : "No",
      }));

      const summaryRows = [
        {},
        {
          "S.No": "Prize Amount",
          "C.No": "",
          Name: "",
          Branch: "Rs.",
          "Discount Rs.": auction.prize_amount || 0,
        },
        {
          "S.No": "Commission",
          "C.No": "Rs.",
          Name: "",
          Branch: "",
          "Discount Rs.": dividend.commission || 0,
        },
        {
          "S.No": "Dividend",
          "C.No": "Rs.",
          Name: "",
          Branch: "",
          "Discount Rs.": dividend.dividend || 0,
        },
        {
          "S.No": "Round Off A/C",
          "C.No": "Rs.",
          Name: "",
          Branch: "",
          "Discount Rs.": dividend.round_off || 0,
        },
        {
          "S.No": "Discount",
          "C.No": "",
          Name: "",
          Branch: "Rs.",
          "Discount Rs.": auction.discount || 0,
        },
        {
          "S.No": "Auction Amount",
          "C.No": "",
          Name: "",
          Branch: "Rs.",
          "Discount Rs.": group.amount || 0,
        },
        {},
        {
          "S.No": "Dividend Distributable",
          "C.No": "Rs.",
          Name: "",
          Branch: "",
          "Discount Rs.": dividend.dividend_distributable || 0,
        },
        {
          "S.No": "Dividend for each Subscriber",
          "C.No": "Rs.",
          Name: "",
          Branch: "",
          "Discount Rs.": dividend.dividend_per_subscriber || 0,
        },
      ];

      const allRows = [...rows, ...summaryRows];
      const headers = Object.keys(allRows[0] || {});

      const csvContent = [
        headers.join(","),
        ...allRows.map((row) =>
          headers.map((h) => `"${row[h] ?? ""}"`).join(","),
        ),
      ].join("\n");

      const blob = new Blob([csvContent], { type: "text/csv" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `OrdinaryTenderAuction_${formData.chit_id || "report"}.csv`;
      a.click();
      URL.revokeObjectURL(url);

      return { success: true, type: "file" };
    } catch (error) {
      console.error("Excel generation error:", error);
      return { success: false, error: error.message };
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
