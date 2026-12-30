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
import { ledgerReceiptPDF } from "../../utills/templates/ledgerReceipt.js";
import ExcelJS from "exceljs";
import html2pdf from "html2pdf.js";
import { generateTenderReceiveInvalidBylot } from "./AuctionTenderReceiveInvalidBylot.js";
import { generateOrdinaryTenderAuction } from "./OrdinaryTenderAuction.js";
import { generateIndividualLedgerExcel } from "./IndividualLedgerExcel.js";
import { generateTenderReceiveByLot } from "./AuctionTenderReceiveByLot.js";
import { generateRetentionListExcel } from "./RetentionListExcel.js";
import { generateOrdinaryTenderAuctionExcel } from "./OrdinaryTenderAuctionExcel.js";
import { generateAuctionSpinnerSameBidExcel } from "./AuctionSameBidExcel.js";
import { generatePassbookExcel } from "./PassbookExcel.js";
import {
  generateConfirmationPaymentTemplate as generateConfirmationPaymentTemplateFn,
  buildReportFilename,
} from "./ConfirmationPaymentPdf.js";
import { generateConfirmationPaymentExcel } from "./ConfirmationPaymentExcel.js";
// import { generateGroupwiseAuctionSummaryTemplate } from "./GroupwiseAuctionSummary.js";
// import { DUMMY_GROUPWISE_PAYMENT_SUMMARY_DATA } from "./Dummygroupwisedata.js";
import { generateGroupwisePaymentSummaryTemplate } from "./GroupwisePaymentSummary.js";
import generateCollectionDueTemplate from "./CollectionDue.js";
import generateCollectionPaidTemplate from "./CollectionPaid.js";
import generateDayBookTemplate from "./DayBook.js";
import generateMemoTemplate from "./MemoTemplate.js";
import { generateCollectionPaidExcel } from "./CollectionPaidExcel.js";
import { generateCollectionDueExcel } from "./CollectionDueExcel.js";
import Cookies from "universal-cookie";
import moment from "moment";
import generateFutureClosedGroupExcel from "./FutureClosedGroupExcel.js";
import generateSubscriberAddressListExcel from "./SubscriberAddresslistExcel.js";
import generateGroupwisePaymentSummaryExcel from "./GroupwisePaymentSummaryExcel.js";
import generateAuctionMinutesMemo from "./AuctionMinutesMemo.js";
import generateMemoTemplateExcel from "./MemoTemplateExcel.js";
import generatePendingPrizedDetailsTemplate from "./PendingPrizedDetails.js";
import generatePendingPrizedDetailsExcel from "./PendingPrizedDetailsExcel.js";
import Helpers from "../../utills/Helpers.js";
import generateDayBookExcel from "./DayBookExcel.js";
import { generateGroupwiseReceiptSummary } from "./GroupwiseReceiptSummary .js";
import { generateGroupwiseReceiptSummaryExcel } from "./GroupwiseReceiptSummaryExcel.js";
import generateTransferModel from "./TransferModel.js";
import generateSubstituteModel from "./SubstituteModel.js";
import { generateTransferExcel } from "./TransferExcel.js";
import generateSubstituteExcel from "./SubstituteExcel.js";
import logoImage from "../../components/assets/Images/xlsLogo.png";
import generateCommencedReport from "./CommencedGroups.js";
import generateClosedReport from "./ClosedGroups.js";
import generateCommencedGroupsExcel from "./CommencedGroupsExcel.js";
import generateClosedGroupsExcel from "./ClosedGroupsExcel.js";
import generateAuctionMinutesExcel from "./AuctionMinutesExcel.js";
import { generateTenderNotReceiveBYLOTAuctionExcel } from "./TenderNotReceiveBYLOTAuctionExcel.js";
import generateTenderNotReceiveBYLOTMinutesExcel from "./TenderNotReceiveBYLOTMinutesExcel.js";
import { generateTenderReceiveBYLOTAuctionExcel } from "./TenderReceiveBYLOTAuctionExcel.js";
import { generateMinimumSlabExcel } from "./TenderMinimumSlabExcel.js";
import { generateTenderReceiveBYLOTMinutesExcel } from "./TenderReceiveBYLOTMinutesExcel.js";
import generatePaymentGstTemplate from "./PaymentGstTemplate.js";
import generateGroupListTemplate from "./GroupListTemplate.js";
import generateSubscriberStatementTemplate from "./BranchwiseSubscriber";
import generateBranchwiseSubScriberExcel, {
  downloadBranchwiseSubScriberExcel,
  previewAndPrintBranchwiseSubScriberExcel,
} from "./BranchWiseSubscriberExcel.js";
import { generateDailyCanvasserReport } from "./DailyCanvasserReport.js";
import { generateDailyCanvasserExcel } from "./DailyCanvasserExcel.js";
import generateMinimumSlabMinutes from "./MinimumSlabMinutes.js";
import { generateTenderFinalPaymentAuctionExcel } from "./TenderFinalPaymentAuctionExcel.js";
import generateTenderFinalPaymentMinutesExcel from "./TenderFinalPaymentAuctionMinutes.js";
import { generateAuctionStatementExcel } from "./AuctionStatementXLS.js";
import { generateAuctionStatementPdf } from "./AuctionStatementPDF.js";
import { generateSTATEMENTOFSUBSCRIPTIONSCOLLECTEDExcel } from "./StatementOfSubscriptionXLS.js";
import { generateSTATEMENTOFSUBSCRIPTIONSCOLLECTEDPdf } from "./StatementOfSubscriptionPDF.js";
import generateMainBalanceSheet from "./MainBalanceSheetXLS.js";
import generateMainBalanceSheetPDF from "./MainBalanceSheetPDF.js";
import { generatePNRSheetTemplate } from "./PNRSheetPDF.js";
import generatePNRExcel from "./PNRSheetXLS.js";
import generateMonthlyCollectionPDF from "./MonthlyCollectionPDF.js";
import generateMonthlyCollectionExcel from "./MonthlyCollectionExcel.js";

const getImageBuffer = async (url) => {
  try {
    const response = await fetch(url);
    const blob = await response.blob();
    return await blob.arrayBuffer();
  } catch (err) {
    console.error("Failed to load logo for Excel:", err);
    return null;
  }
};
const cookies = new Cookies();

const formatIncome = (income) => {
  if (income === null || income === undefined || income === "") return income;
  const numMatch = String(income).match(/\d+(\.\d+)?/);
  if (!numMatch) return income;
  const formattedNum = Number(numMatch[0]).toLocaleString("en-IN");
  return String(income).replace(numMatch[0], formattedNum);
};

const removeName = (str) => str?.split(" - (")[0]?.trim();

const loadScriptOnce = (src) =>
  new Promise((resolve, reject) => {
    if (document.querySelector(`script[src="${src}"]`)) {
      resolve();
      return;
    }
    const script = document.createElement("script");
    script.src = src;
    script.onload = resolve;
    script.onerror = reject;
    document.head.appendChild(script);
  });

const htmlToA4PdfBlob = async (html) => {
  await loadScriptOnce(
    "https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js",
  );
  await loadScriptOnce(
    "https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js",
  );
  if (!window.html2canvas || !window.jspdf) {
    throw new Error("Required libraries failed to load");
  }

  const PAGE_W = 794; // A4 @ 96dpi
  const PAGE_H = 1123;
  const MARGIN = 10;
  const SCALE = 2;
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));

  const iframe = document.createElement("iframe");
  iframe.style.cssText = `position:absolute;left:-9999px;top:0;width:${PAGE_W}px;height:10px;border:0;`;
  document.body.appendChild(iframe);

  try {
    const doc = iframe.contentDocument || iframe.contentWindow.document;
    doc.open();
    doc.write(html);
    doc.close();

    await wait(600);
    if (doc.fonts?.ready) await doc.fonts.ready;
    await Promise.all(
      Array.from(doc.images || []).map((img) =>
        img.complete
          ? null
          : new Promise((res) => {
              img.onload = img.onerror = res;
            }),
      ),
    );

    // 1) Make the iframe as wide as the content really is
    let w = Math.max(doc.documentElement.scrollWidth, doc.body.scrollWidth);
    if (w > PAGE_W) {
      iframe.style.width = `${w}px`;
      await wait(250);
      w = Math.max(doc.documentElement.scrollWidth, doc.body.scrollWidth);
    }
    w = Math.max(w, PAGE_W);

    // 2) Full content height
    const h = Math.max(doc.documentElement.scrollHeight, doc.body.scrollHeight);

    // 3) Find safe page-break positions (bottom of every table row)
    const headEl = doc.querySelector("thead") || doc.querySelector("table tr");
    const rows = Array.from(doc.querySelectorAll("tr")).filter(
      (tr) => tr !== headEl && !tr.closest("thead"),
    );
    const boundaries = rows
      .map((tr) => Math.ceil(tr.getBoundingClientRect().bottom))
      .filter((b) => b > 0 && b <= h)
      .sort((a, b) => a - b);

    let hdr = null;
    if (headEl) {
      const r = headEl.getBoundingClientRect();
      hdr = { top: Math.floor(r.top), bottom: Math.ceil(r.bottom) };
    }

    // 4) Capture the whole document once
    const canvas = await window.html2canvas(doc.documentElement, {
      scale: SCALE,
      useCORS: true,
      backgroundColor: "#ffffff",
      width: w,
      height: h,
      windowWidth: w,
      windowHeight: h,
      logging: false,
    });

    const sliceToImg = (y0, y1) => {
      const c = document.createElement("canvas");
      c.width = canvas.width;
      c.height = Math.max(1, Math.round((y1 - y0) * SCALE));
      const ctx = c.getContext("2d");
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, c.width, c.height);
      ctx.drawImage(
        canvas,
        0,
        Math.round(y0 * SCALE),
        canvas.width,
        c.height,
        0,
        0,
        c.width,
        c.height,
      );
      return c.toDataURL("image/jpeg", 0.9);
    };

    // 5) Build the PDF page by page
    const { jsPDF } = window.jspdf;
    const pdf = new jsPDF({
      orientation: "portrait",
      unit: "px",
      format: [PAGE_W, PAGE_H],
    });

    const k = (PAGE_W - 2 * MARGIN) / w; // content px -> pdf px
    const usableH = (PAGE_H - 2 * MARGIN) / k; // content px per page

    let y = 0;
    let page = 0;
    while (y < h - 1) {
      const headH = page > 0 && hdr ? hdr.bottom - hdr.top : 0;
      const room = usableH - headH;

      let end;
      if (h - y <= room) {
        end = h;
      } else {
        const candidates = boundaries.filter(
          (b) => b > y + 20 && b <= y + room,
        );
        end = candidates.length ? candidates[candidates.length - 1] : y + room;
      }

      if (page > 0) pdf.addPage([PAGE_W, PAGE_H]);

      let drawY = MARGIN;
      if (headH) {
        pdf.addImage(
          sliceToImg(hdr.top, hdr.bottom),
          "JPEG",
          MARGIN,
          drawY,
          w * k,
          headH * k,
        );
        drawY += headH * k;
      }
      pdf.addImage(
        sliceToImg(y, end),
        "JPEG",
        MARGIN,
        drawY,
        w * k,
        (end - y) * k,
      );

      y = end;
      page++;
    }

    return pdf.output("blob");
  } finally {
    document.body.removeChild(iframe);
  }
};

const formatedDate = (dateStr) => {
  if (!dateStr) return "";
  const date = new Date(dateStr);
  if (isNaN(date.getTime())) return "";
  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const year = date.getFullYear();
  return `${year}-${month}-${day}`;
};

const USE_DUMMY_DATA = true;
const PAGE_W = 1123;
const PAGE_H = 794;
const loadScript = (src) => {
  return new Promise((resolve, reject) => {
    if (document.querySelector(`script[src="${src.trim()}"]`)) {
      resolve();
      return;
    }
    const script = document.createElement("script");
    script.src = src.trim();
    script.onload = resolve;
    script.onerror = reject;
    document.head.appendChild(script);
  });
};
class ReportAPI {
  static htmlToPreviewBlob(htmlContent) {
    return htmlContent;
  }
  static async generateReport(
    subModule,
    reportValue,
    formData,
    exportType = "PDF",
    returnBlob = false,
  ) {
    try {
      if (subModule === "Development") {
        if (reportValue === "Canvasser Report") {
          return await this.generateCanvasserReport(
            formData,
            exportType,
            returnBlob,
          );
        }
        if (reportValue === "Individual Canvasser List") {
          return await this.generateIndividualCanvasserReport(
            formData,
            exportType,
            returnBlob,
          );
        }
        if (reportValue === "Arrear Member List") {
          return await this.generateArrearsMembersReport(
            formData,
            exportType,
            returnBlob,
          );
        }
        if (reportValue === "Budget Report") {
          return await this.generateBudgetReport(
            formData,
            exportType,
            returnBlob,
          );
        }
        if (reportValue === "Commenced Groups") {
          return await this.generateCommencedGroupsReport(
            formData,
            exportType,
            returnBlob,
          );
        }
        if (reportValue === "Closed Groups") {
          return await this.generateClosedGroupsReport(
            formData,
            exportType,
            returnBlob,
          );
        }
        if (reportValue === "Application List") {
          return await this.generateApplicationListReport(
            formData,
            exportType,
            returnBlob,
          );
        }
        if (reportValue === "Retention List") {
          return await this.generateRetentionListReport(
            formData,
            exportType,
            returnBlob,
          );
        }
        if (reportValue === "Subscribers Address List") {
          return await this.generateSubscribersAddressListReport(
            formData,
            exportType,
            returnBlob,
          );
        }
        if (reportValue === "Future Closed Group Summery") {
          return await this.generatedFutureClosedGroupReport(
            formData,
            exportType,
            returnBlob,
          );
        }
        if (reportValue === "Substitute") {
          return await this.generatedSubstituteReport(
            formData,
            exportType,
            returnBlob,
          );
        }
        if (reportValue === "Transfer") {
          return await this.generatedTransferReport(
            formData,
            exportType,
            returnBlob,
          );
        }
        if (reportValue === "PNL Sheet Report") {
          return await this.generatePNLSheetReport(
            formData,
            exportType,
            returnBlob,
          );
        }
      }
      if (subModule === "Group") {
        if (reportValue === "Groupwise subscribers payments summary") {
          return await this.generateGroupwisePaymentsSummaryReport(
            formData,
            exportType,
            returnBlob,
          );
        }
        if (reportValue === "Branchwise Subscriber Statement") {
          return await this.generateSubscriberStatement(
            formData,
            exportType,
            returnBlob,
          );
        }
        if (reportValue === "Group List") {
          return await this.generateGrouplistReport(
            formData,
            exportType,
            returnBlob,
          );
        }
        if (reportValue === "Groupwise subscribers pending payments summary") {
          return await this.generateGroupwisePendingPaymentsSummaryReport(
            formData,
            exportType,
            returnBlob,
          );
        }
        if (reportValue === "Groupwise subscribers Receipts summary") {
          return await this.generateGroupwiseReceiptsSummaryReport(
            formData,
            exportType,
            returnBlob,
          );
        }
        if (reportValue === "Subscription Statement") {
          return await this.generateStatementOfSubscriptionReport(
            formData,
            exportType,
            returnBlob,
          );
        }
        if (reportValue === "Main balance sheet") {
          return await this.generateMainBalanceReport(
            formData,
            exportType,
            returnBlob,
          );
        }
      }
      if (subModule === "Ledger") {
        if (reportValue === "Passbook report") {
          return await this.generatePassbookReport(
            formData,
            exportType,
            returnBlob,
          );
        }
        if (reportValue === "Individual ledger") {
          return await this.generateIndividualLedgerReport(
            formData,
            exportType,
            returnBlob,
          );
        }
        if (reportValue === "Removal Individual ledger") {
          return await this.generateRemovalIndividualLedgerReport(
            formData,
            exportType,
            returnBlob,
          );
        }
      }
      if (subModule === "Receipt") {
        if (reportValue === "Collection due details") {
          return await this.generateCollectionDueDetailsReport(
            formData,
            exportType,
            returnBlob,
          );
        }
        if (reportValue === "Collection paid details") {
          return await this.generateCollectionPaidDetailsReport(
            formData,
            exportType,
            returnBlob,
          );
        }
        if (reportValue === "Monthly Collection details") {
          return await this.generateMonthlyCollectionDetailsReport(
            formData,
            exportType,
            returnBlob,
          );
        }
      }
      if (subModule === "Canvasser") {
        if (reportValue === "Daily Canvasser Report") {
          return await this.generateDailyCanvasserReport(
            formData,
            exportType,
            returnBlob,
          );
        }
      }
      if (subModule === "Payments") {
        if (reportValue === "Memo") {
          return await this.generateMemoReport(
            formData,
            exportType,
            returnBlob,
          );
        }
        if (reportValue === "Pending Prize Amount Details") {
          return await this.generatePendingPrizeAmountDetailsReport(
            formData,
            exportType,
            returnBlob,
          );
        }

        if (reportValue === "Payment GST Report") {
          return await this.generatePaymentGstReport(
            {
              ...formData,
              report_type: "payment",
            },
            exportType,
            returnBlob,
          );
        }
        if (reportValue === "Groupwise subscribers payments summary") {
          return await this.generateGroupwisePaymentsSummaryReport(
            formData,
            exportType,
            returnBlob,
          );
        }
        if (reportValue === "Groupwise subscribers pending payments summary") {
          return await this.generateGroupwisePendingPaymentsSummaryReport(
            formData,
            exportType,
            returnBlob,
          );
        }
      }
      if (subModule === "Account Transation") {
        if (reportValue === "Daybook Report") {
          return await this.generateDayBookReport(
            formData,
            exportType,
            returnBlob,
          );
        }
        if (reportValue === "Accounts GST Report") {
          return await this.generateAccountsGstReport(
            {
              ...formData,
              report_type: "account",
            },
            exportType,
            returnBlob,
          );
        }
      }
      if (subModule === "Payments(Confirmation)") {
        const confirmationReports = [
          "SIP Guarantee Surety",
          "Personal Surety",
          "IT Assessee Surety",
          "House Property Surety",
          "Vacant Site Property Surety",
          "Husband Wife and Son Surety",
          "LIC Policy Surety",
          "Own Signature Surety",
          "Sufficient Surety",
          "Building Form Surety",
        ];

        if (confirmationReports.includes(reportValue)) {
          return await this.generateConfirmationReport(
            formData,
            exportType,
            returnBlob,
            reportValue, // Pass report type
          );
        }
      }
      if (subModule === "Auction") {
        if (reportValue === "Auction Statement") {
          return await this.generateAuctionStatementReport(
            formData,
            exportType,
            returnBlob,
          );
        }
        if (reportValue === "Auction Performance Report") {
          return await this.generateAuctionPerformanceReport(
            formData,
            exportType,
            returnBlob,
          );
        }
        if (reportValue === "Groupwise Auction Summary") {
          return await this.generateGroupwiseAuctionSummaryReport(
            formData,
            exportType,
            returnBlob,
          );
        }
        if (reportValue === "Ordinary Tender Auction") {
          return await this.generateOrdinaryTenderAuctionReport(
            formData,
            exportType,
            returnBlob,
          );
        }
        if (reportValue === "Spinner(Same-Bid)") {
          return await this.generateAuctionSpinnerSameBidReport(
            formData,
            exportType,
            returnBlob,
          );
        }
        if (reportValue === "Spinner(By-Lot)") {
          return await this.generateAuctionSpinnerByLotReport(
            formData,
            exportType,
            returnBlob,
          );
        }
        if (reportValue === "Tender Receive ByLot Auction") {
          return await this.generateTenderReceiveByLotReport(
            formData,
            exportType,
            returnBlob,
          );
        }
        if (
          reportValue === "Tender Not Receive Bylot (Percentage based auction)"
        ) {
          return await this.generateMinimumSlabReport(
            formData,
            exportType,
            returnBlob,
          );
        }
        if (reportValue === "Tender Not Receive Bylot Auction") {
          return await this.generateTenderReceiveInvalidBylotReport(
            formData,
            exportType,
            returnBlob,
          );
        }
        if (reportValue === "Final Payment Auction") {
          return await this.generateFinalpaymentAuctionReport(
            formData,
            exportType,
            returnBlob,
          );
        }
      }

      if (subModule === "Forms") {
        if (reportValue === "Ordinary Tender In Minutes") {
          return await this.generateOrdinaryTenderInMinutesReport(
            formData,
            exportType,
            returnBlob,
          );
        }
        if (reportValue === "Tender Not Recd In Minutes") {
          return await this.generateTenderNotReceivedInMinutesReport(
            formData,
            exportType,
            returnBlob,
          );
        }
        if (reportValue === "Tender Rect Bylot In Minutes") {
          return await this.generateTenderReceivedInMinutesReport(
            formData,
            exportType,
            returnBlob,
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

  static async generateDailyCanvasserReport(
    formData,
    exportType,
    returnBlob = false,
  ) {
    try {
      if (!formData?.branch || !formData?.from_date || !formData?.to_date) {
        throw new Error("All fields are required");
      }

      // If canvasser type is not "all", employee is required
      if (!formData?.canvasser_type && !formData?.ref_code) {
        throw new Error("All fields are required");
      }

      const baseUrl = getApiBaseUrl();

      const loggedEmpID = cookies.get("emp_id");
      const loggedInBranch = cookies.get("branch");

      const HEAD_OFFICE_BRANCHES = ["Mayiladuturai", "Head Office"];

      const branch = HEAD_OFFICE_BRANCHES.includes(loggedInBranch)
        ? HEAD_OFFICE_BRANCHES.includes(formData?.branch)
          ? "All"
          : formData?.branch
        : loggedInBranch;

      const params = new URLSearchParams({
        branch: branch,
        canvasser_type: formData?.canvasser_type ? "all" : "",
        employee_id: formData?.ref_code?.split(" ")[0] || "",
        from_date: moment(formData?.from_date).format("YYYY-MM-DD"),
        to_date: moment(formData?.to_date).format("YYYY-MM-DD"),
      });

      const apiUrl = `${baseUrl}/allCanvasserActivitiesReport?${params.toString()}`;

      const response = await fetch(apiUrl, {
        method: "GET",
        headers: {
          "Employee-ID": loggedEmpID,
        },
      });

      const json = await response.json();

      if (!response.ok) {
        throw new Error(json?.message || "No data found");
      }

      if (!Array.isArray(json?.data) || json.data.length === 0) {
        throw new Error(json?.message || "No data found");
      }

      // ---------- PDF ----------
      if (exportType === "PDF") {
        const html = await generateDailyCanvasserReport(json.data, formData);

        if (returnBlob) {
          return {
            success: true,
            data: {
              html: html,
              type: "html",
            },
          };
        }

        const printWindow = window.open("", "_blank");

        if (!printWindow) {
          throw new Error("Unable to open print window");
        }

        printWindow.document.open();
        printWindow.document.write(html);
        printWindow.document.close();

        printWindow.onload = () => {
          printWindow.print();
        };

        return {
          success: true,
        };
      }

      // ---------- EXCEL ----------
      if (exportType === "XLS") {
        return await generateDailyCanvasserExcel(
          json.data,
          formData,
          returnBlob,
        );
      }

      return {
        success: false,
        error: "Invalid export type",
      };
    } catch (err) {
      console.error("Daily Canvasser Report Error:", err);

      return {
        success: false,
        error: err?.message || "No data found",
      };
    }
  }

  static async generateApplicationListReport(
    formData,
    exportType,
    returnBlob = false,
  ) {
    try {
      if (!formData?.chit_id || formData?.chit_id.trim() === "") {
        throw new Error("Chit Id is required");
      }
      const rawChitId = String(formData?.chit_id ?? "").trim();

      // if (!rawChitId) {
      //   throw new Error("Chit Id is required");
      // }

      const chitId = rawChitId.toLowerCase() === "all" ? "all" : rawChitId;
      const baseUrl = getApiBaseUrl();

      const loggedInBranch = cookies.get("branch");
      const HEAD_OFFICE_BRANCHES = ["Mayiladuturai", "Head Office"];
      const branch = HEAD_OFFICE_BRANCHES.includes(loggedInBranch)
        ? HEAD_OFFICE_BRANCHES.includes(formData?.branch)
          ? "All"
          : formData?.branch
        : loggedInBranch;

      const params = new URLSearchParams({
        // branch: branch,
        chit_id: formData.chit_id || "all",
        from_date: moment(formData.from_date).isValid()
          ? moment(formData.from_date).format("YYYY-MM-DD")
          : "",
        to_date: moment(formData.to_date).isValid()
          ? moment(formData.to_date).format("YYYY-MM-DD")
          : "",
      });

      const apiUrl = `${baseUrl}/applicationReport?${params.toString()}`;

      const loggedEmpID = cookies.get("emp_id");
      const response = await fetch(apiUrl, {
        method: "GET",
        headers: {
          "Employee-ID": loggedEmpID,
        },
      });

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

        if (returnBlob) {
          return {
            success: true,
            data: { html: html, type: "html" }, // ✅ html string
          };
        }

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
        return await this.generateApplicationListExcel(
          json.data,
          formData,
          returnBlob,
        );
      }
    } catch (err) {
      console.error("Application List Error:", err);
      return { success: false, error: err.message };
    }
  }

  static async generateApplicationListExcel(
    data,
    formData,
    returnBlob = false,
  ) {
    const workbook = new ExcelJS.Workbook();
    const sheet = workbook.addWorksheet("Application List");

    const imageResponse = await fetch(
      "https://image2url.com/r2/default/images/1770786421577-89a26e99-dc5a-4a92-8321-73687c84461e.png",
    );
    const imageBuffer = await imageResponse.arrayBuffer();

    const logoId = workbook.addImage({
      buffer: imageBuffer,
      extension: "png",
    });

    sheet.addImage(logoId, {
      tl: { col: 3.5, row: 0 },
      ext: { width: 150, height: 90 },
    });

    sheet.mergeCells("C1:K1");
    sheet.getCell("C1").value = "THE MAYAVARAM FINANCIAL CHIT CORPORATION LTD";
    sheet.getCell("C1").font = { bold: true, size: 14 };
    sheet.getCell("C1").alignment = { horizontal: "center" };

    sheet.mergeCells("C2:K2");
    sheet.getCell("C2").value =
      "13 - A1, Cutchery Road, MAYILADUTURAI - 609 001";
    sheet.getCell("C2").alignment = { horizontal: "center" };

    sheet.mergeCells("C3:K3");
    sheet.getCell("C3").value = "Ph. 04364 - 223132, 223360";
    sheet.getCell("C3").alignment = { horizontal: "center" };

    sheet.mergeCells("A5:K5");
    sheet.getCell("A5").value = "Application List";
    sheet.getCell("A5").font = { bold: true, underline: true };
    sheet.getCell("A5").alignment = { horizontal: "center" };

    sheet.mergeCells("A6:K6");
    sheet.getCell("A6").value = `Chit ID:${formData.chit_id}`;
    sheet.getCell("A6").font = { bold: true };
    sheet.getCell("A6").alignment = { horizontal: "center" };

    const headerRowIndex = 7;
    const headerRow = sheet.getRow(headerRowIndex);

    headerRow.values = [
      "BRANCH",
      "CHIT ID",
      "CHIT VALUE",
      "LOT NO",
      "APPLICANT ID",
      "FULL NAME",
      "AGE",
      "OCCUPATION",
      "MOBILE NUMBER",
      "INCOME",
      "Introducer Name 1",
      "Introducer Name 2",
      "STATUS",
      "OPERATIVE STATUS",
      "DATE OF JOINING",
    ];

    headerRow.height = 30;

    headerRow.eachCell((cell) => {
      cell.font = { bold: true };
      cell.alignment = {
        horizontal: "center",
        vertical: "middle",
        wrapText: true,
      };
      cell.border = {
        top: { style: "thin" },
        left: { style: "thin" },
        bottom: { style: "thin" },
        right: { style: "thin" },
      };
    });

    data
      ?.sort((a, b) => {
        const lotA = parseInt(a.lot_no.match(/\d+/)?.[0] || 0, 10);
        const lotB = parseInt(b.lot_no.match(/\d+/)?.[0] || 0, 10);
        return lotA - lotB;
      })
      ?.forEach((item, index) => {
        const row = sheet.getRow(headerRowIndex + index + 1);

        row.values = [
          item.branch || "-",
          item.chit_id,
          item.amount,
          item.lot_no,
          item.application_id,
          item.full_name,
          item.age,
          item.occupation,
          item.mobile_no,
          formatIncome(item.income),
          item.introducer_name_1,
          item.introducer_name_2,
          item.status,
          item.operativeStatus,
          item.doj ? moment(item.doj).format("DD-MM-YYYY") : "",
        ];

        row.eachCell((cell, colNumber) => {
          cell.alignment = {
            vertical: "middle",
            horizontal: "center",
            wrapText: true,
          };

          if (colNumber === 11) {
            cell.numFmt = "dd.mm.yyyy";
          }

          cell.border = {
            top: { style: "thin" },
            left: { style: "thin" },
            bottom: { style: "thin" },
            right: { style: "thin" },
          };
        });
      });

    sheet.columns = [
      { width: 20 },
      { width: 24 },
      { width: 10 },
      { width: 28 },
      { width: 10 },
      { width: 20 },
      { width: 14 },
      { width: 32 },
      { width: 32 },
      { width: 20 },
      { width: 22 },
      { width: 18 },
    ];

    const buffer = await workbook.xlsx.writeBuffer();

    const blob = new Blob([buffer], {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    });

    const filename = `Application_List_${new Date()
      .toLocaleDateString("en-IN")
      .replace(/\//g, "-")}.xlsx`;

    return {
      success: true,
      type: "file",
      data: {
        blob,
        filename,
        type: "xlsx",
      },
    };
  }
  static async generateArrearsMembersReport(
    formData,
    exportType,
    returnBlob = false,
  ) {
    if (!formData?.to_date || formData?.to_date.trim() === "") {
      throw new Error("To Date is required");
    }
    try {
      const baseUrl = getApiBaseUrl();
      const loggedInBranch = cookies.get("branch");
      const HEAD_OFFICE_BRANCHES = ["Mayiladuturai", "Head Office"];
      const branch = HEAD_OFFICE_BRANCHES.includes(loggedInBranch)
        ? formData?.branch === "Head Office"
          ? "All"
          : formData?.branch
        : loggedInBranch;

      const formatDate = (d) => {
        if (!d) return d;
        const date = new Date(d);
        if (isNaN(date.getTime())) return d;
        const y = date.getFullYear();
        const m = String(date.getMonth() + 1).padStart(2, "0");
        const day = String(date.getDate()).padStart(2, "0");
        return `${y}-${m}-${day}`;
      };

      const params = new URLSearchParams({
        chit_id: formData.chit_id || "",
        branch: branch,
        from_date: moment(formData.from_date).isValid()
          ? moment(formData.from_date).format("YYYY-MM-DD")
          : "",
        to_date: formatDate(formData.to_date),
      });

      const apiUrl = `${baseUrl}/arrearsMembersReport?${params.toString()}`;

      const loggedEmpID = cookies.get("emp_id");
      const response = await fetch(apiUrl, {
        method: "GET",
        headers: {
          "Employee-ID": loggedEmpID,
        },
      });
      if (!response.ok) throw new Error("Failed to fetch arrears members");

      const jsonData = await response.json();
      if (!jsonData.data || jsonData.data.length === 0)
        throw new Error("No arrears members found for the selected period");

      if (exportType === "PDF") {
        const htmlContent = generateArrearsMembersTemplate(
          jsonData.data,
          formData,
          branch,
        );

        if (returnBlob) {
          return {
            success: true,
            data: { html: htmlContent, type: "html" },
          };
        }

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
        return await this.generateArrearsMembersExcel(
          jsonData.data,
          formData,
          returnBlob,
        );
      }
    } catch (error) {
      console.error("Arrears Members error:", error);
      return { success: false, error: error.message };
    }
  }
  static async generateArrearsMembersExcel(data, formData, returnBlob = false) {
    const workbook = new ExcelJS.Workbook();
    const sheet = workbook.addWorksheet("Arrears Members");
    const totalPendingDue = data?.reduce(
      (sum, item) => sum + Number(item.total_pending_due || 0),
      0,
    );

    const imageResponse = await fetch(
      "https://image2url.com/r2/default/images/1770786421577-89a26e99-dc5a-4a92-8321-73687c84461e.png",
    );
    const imageBuffer = await imageResponse.arrayBuffer();

    const logoId = workbook.addImage({
      buffer: imageBuffer,
      extension: "png",
    });

    sheet.addImage(logoId, {
      tl: { col: 0.2, row: 0.2 },
      ext: { width: 100, height: 90 },
    });

    sheet.mergeCells("C1:H1");
    sheet.getCell("C1").value = "THE MAYAVARAM FINANCIAL CHIT CORPORATION LTD";
    sheet.getCell("C1").font = { bold: true, size: 14 };
    sheet.getCell("C1").alignment = { horizontal: "center" };

    sheet.mergeCells("C2:H2");
    sheet.getCell("C2").value =
      "13 - A1, Cutchery Road, MAYILADUTURAI - 609 001";
    sheet.getCell("C2").alignment = { horizontal: "center" };

    sheet.mergeCells("C3:H3");
    sheet.getCell("C3").value = "Ph. 04364 - 223132, 223360";
    sheet.getCell("C3").alignment = { horizontal: "center" };

    // Report Title
    sheet.mergeCells("A5:F5");
    sheet.getCell("A5").value = "Arrears Members Report";
    sheet.getCell("A5").font = { bold: true, size: 14 };
    sheet.getCell("A5").alignment = {
      horizontal: "center",
      vertical: "middle",
    };

    // Branch
    sheet.mergeCells("A6:F6");
    sheet.getCell("A6").value = `Branch : ${formData?.branch || "All"}`;
    sheet.getCell("A6").font = { bold: true };
    sheet.getCell("A6").alignment = {
      horizontal: "left",
      vertical: "middle",
    };

    // From Date
    sheet.mergeCells("A7:F7");
    sheet.getCell("A7").value = `From Date : ${
      formData?.from_date
        ? moment(formData.from_date).format("DD-MM-YYYY")
        : "-"
    }`;
    sheet.getCell("A7").font = { bold: true };
    sheet.getCell("A7").alignment = {
      horizontal: "left",
      vertical: "middle",
    };

    // To Date
    sheet.mergeCells("A8:F8");
    sheet.getCell("A8").value = `To Date : ${
      formData?.to_date ? moment(formData.to_date).format("DD-MM-YYYY") : "-"
    }`;
    sheet.getCell("A8").font = { bold: true };
    sheet.getCell("A8").alignment = {
      horizontal: "left",
      vertical: "middle",
    };

    // Header row starts after the filter rows
    const headerRowIndex = 10;
    const headerRow = sheet.getRow(headerRowIndex);

    headerRow.values = [
      "Branch",
      "Chit ID",
      "Full Name",
      "Lot No",
      "Monthly Subscribtion",
      "Mobile Number",
      "Introducer Name 1",
      "Introducer Name 2",
      "Total Pending Due",
    ];

    headerRow.height = 30;

    headerRow.eachCell((cell) => {
      cell.font = { bold: true };
      cell.alignment = {
        horizontal: "center",
        vertical: "middle",
        wrapText: true,
      };
      cell.border = {
        top: { style: "thin" },
        left: { style: "thin" },
        bottom: { style: "thin" },
        right: { style: "thin" },
      };
    });

    data.forEach((item, index) => {
      const row = sheet.getRow(headerRowIndex + index + 1);

      row.values = [
        item.branch || "-",
        item.chit_id,
        item.full_name,
        item.lot_no,
        item.monthly_subscription,
        item.mobile_no,
        item.employee_name_1,
        item.employee_name_2,
        Helpers.priceFormate(item.total_pending_due),
      ];

      row.eachCell((cell) => {
        cell.alignment = {
          vertical: "middle",
          horizontal: "center",
          wrapText: true,
        };

        cell.border = {
          top: { style: "thin" },
          left: { style: "thin" },
          bottom: { style: "thin" },
          right: { style: "thin" },
        };
      });
    });
    const totalRow = sheet.getRow(headerRowIndex + data.length + 1);

    totalRow.values = [
      "",
      "",
      "",
      "",
      "",
      "",
      "Total",
      Helpers.priceFormate(totalPendingDue),
    ];

    totalRow.height = 25;

    totalRow.eachCell((cell) => {
      cell.font = {
        bold: true,
      };

      cell.alignment = {
        vertical: "middle",
        horizontal: "center",
      };

      cell.border = {
        top: { style: "thin" },
        left: { style: "thin" },
        bottom: { style: "thin" },
        right: { style: "thin" },
      };
    });

    sheet.columns = [
      { width: 22 },
      { width: 20 },
      { width: 20 },
      { width: 28 },
      { width: 12 },
      { width: 20 },
    ];

    const buffer = await workbook.xlsx.writeBuffer();
    const blob = new Blob([buffer], {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    });

    const filename = "ArrearsMembers_List.xlsx";

    if (returnBlob) {
      return {
        success: true,
        data: {
          blob,
          type: "xlsx",
          filename,
        },
      };
    }

    // const link = document.createElement("a");
    // link.href = URL.createObjectURL(blob);
    // link.download = filename;
    // link.click();
    // URL.revokeObjectURL(link.href);

    return {
      success: true,
      type: "file",
      data: {
        blob,
        filename,
      },
    };
  }
  static async generateGrouplistReport(
    formData,
    exportType,
    returnBlob = false,
  ) {
    if (
      !(formData?.group_status && formData?.duration_type) ||
      (formData?.group_status && formData?.duration_type).trim() === ""
    ) {
      throw new Error("Duration Type & Group Status is required");
    }
    try {
      const baseUrl = getApiBaseUrl();
      const params = new URLSearchParams({
        duration_type: formData.duration_type,
        active_status: formData.group_status,
        from_date: formatedDate(formData.from_date),
        to_date: formatedDate(formData.to_date),
      });

      const apiUrl = `${baseUrl}/groupListReport?${params.toString()}`;

      const loggedEmpID = cookies.get("emp_id");
      const response = await fetch(apiUrl, {
        method: "GET",
        headers: {
          "Employee-ID": loggedEmpID,
        },
      });
      if (!response.ok) throw new Error("Failed to fetch group list");

      const json = await response.json();

      const sortedList = json.data.sort(
        (a, b) =>
          moment(a.commencement_date, "YYYY-MM-DD").valueOf() -
          moment(b.commencement_date, "YYYY-MM-DD").valueOf(),
      );
      if (!sortedList || sortedList.length === 0)
        throw new Error("No Group List found for the selected period");

      if (exportType === "PDF") {
        const htmlContent = generateGroupListTemplate(sortedList, formData);

        if (returnBlob) {
          return {
            success: true,
            data: { html: htmlContent, type: "html" },
          };
        }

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
        return await this.generateGroupListExcel(
          sortedList,
          formData,
          returnBlob,
        );
      }
    } catch (error) {
      console.error("Group List error:", error);
      return { success: false, error: error.message };
    }
  }
  static async generateGroupListExcel(data, formData, returnBlob = false) {
    const workbook = new ExcelJS.Workbook();
    const sheet = workbook.addWorksheet("Group List");

    const imageResponse = await fetch(
      "https://image2url.com/r2/default/images/1770786421577-89a26e99-dc5a-4a92-8321-73687c84461e.png",
    );
    const imageBuffer = await imageResponse.arrayBuffer();

    const logoId = workbook.addImage({
      buffer: imageBuffer,
      extension: "png",
    });

    sheet.addImage(logoId, {
      tl: { col: 0.2, row: 0.2 },
      ext: { width: 100, height: 90 },
    });

    sheet.mergeCells("C1:H1");
    sheet.getCell("C1").value = "THE MAYAVARAM FINANCIAL CHIT CORPORATION LTD";
    sheet.getCell("C1").font = { bold: true, size: 14 };
    sheet.getCell("C1").alignment = { horizontal: "center" };

    sheet.mergeCells("C2:H2");
    sheet.getCell("C2").value =
      "13 - A1, Cutchery Road, MAYILADUTURAI - 609 001";
    sheet.getCell("C2").alignment = { horizontal: "center" };

    sheet.mergeCells("C3:H3");
    sheet.getCell("C3").value = "Ph. 04364 - 223132, 223360";
    sheet.getCell("C3").alignment = { horizontal: "center" };

    // Report Title
    sheet.mergeCells("A5:F5");
    sheet.getCell("A5").value = "Group List";
    sheet.getCell("A5").font = { bold: true, size: 14 };
    sheet.getCell("A5").alignment = {
      horizontal: "center",
      vertical: "middle",
    };

    // Duration
    sheet.mergeCells("A6:F6");
    sheet.getCell("A6").value = `Duration : ${formData?.duration_type}`;
    sheet.getCell("A6").font = { bold: true };
    sheet.getCell("A6").alignment = {
      horizontal: "left",
      vertical: "middle",
    };

    // Status
    sheet.mergeCells("A7:F7");
    sheet.getCell("A7").value = `Status : ${formData?.group_status}`;
    sheet.getCell("A7").font = { bold: true };
    sheet.getCell("A7").alignment = {
      horizontal: "left",
      vertical: "middle",
    };

    // From Date
    sheet.mergeCells("A8:F8");
    sheet.getCell("A8").value = `From Date : ${
      formData?.from_date
        ? moment(formData.from_date).format("DD-MM-YYYY")
        : "-"
    }`;
    sheet.getCell("A8").font = { bold: true };
    sheet.getCell("A8").alignment = {
      horizontal: "left",
      vertical: "middle",
    };

    // To Date
    sheet.mergeCells("A9:F9");
    sheet.getCell("A9").value = `To Date : ${
      formData?.to_date ? moment(formData.to_date).format("DD-MM-YYYY") : "-"
    }`;
    sheet.getCell("A9").font = { bold: true };
    sheet.getCell("A9").alignment = {
      horizontal: "left",
      vertical: "middle",
    };

    // Header row starts after the filter rows
    const headerRowIndex = 10;
    const headerRow = sheet.getRow(headerRowIndex);

    headerRow.values = [
      "S.No",
      "Chit ID",
      "Amount",
      "Duration",
      "Start Date",
      "End Date",
      "Completed Auctions",
    ];

    headerRow.height = 30;

    headerRow.eachCell((cell) => {
      cell.font = { bold: true };
      cell.alignment = {
        horizontal: "center",
        vertical: "middle",
        wrapText: true,
      };
      cell.border = {
        top: { style: "thin" },
        left: { style: "thin" },
        bottom: { style: "thin" },
        right: { style: "thin" },
      };
    });

    data.forEach((item, index) => {
      const row = sheet.getRow(headerRowIndex + index + 1);

      row.values = [
        index + 1,
        item.chit_id,
        Helpers.priceFormate(item.chit_value) ?? 0,
        item.member,
        moment(item.commencement_date).isValid()
          ? moment(item.commencement_date).format("DD-MM-YYYY")
          : "-",
        moment(item.termination_date).isValid()
          ? moment(item.termination_date).format("DD-MM-YYYY")
          : "-",
        item.auction_no ?? "-",
      ];

      row.eachCell((cell) => {
        cell.alignment = {
          vertical: "middle",
          horizontal: "center",
          wrapText: true,
        };

        cell.border = {
          top: { style: "thin" },
          left: { style: "thin" },
          bottom: { style: "thin" },
          right: { style: "thin" },
        };
      });
    });

    sheet.columns = [
      { width: 22 },
      { width: 20 },
      { width: 20 },
      { width: 28 },
      { width: 12 },
      { width: 20 },
    ];

    const buffer = await workbook.xlsx.writeBuffer();
    const blob = new Blob([buffer], {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    });

    const filename = "Group_List.xlsx";

    if (returnBlob) {
      return {
        success: true,
        data: {
          blob,
          type: "xlsx",
          filename,
        },
      };
    }

    // const link = document.createElement("a");
    // link.href = URL.createObjectURL(blob);
    // link.download = filename;
    // link.click();
    // URL.revokeObjectURL(link.href);

    return {
      success: true,
      type: "file",
      data: {
        blob,
        filename,
      },
    };
  }
  static async generateSubscriberStatement(
    formData,
    exportType,
    returnBlob = false,
  ) {
    if (!formData?.chit_id || formData?.chit_id.trim() === "") {
      throw new Error("Chit ID is required");
    }
    try {
      const baseUrl = getApiBaseUrl();
      const params = new URLSearchParams({
        chit_id: formData.chit_id,
      });

      const apiUrl = `${baseUrl}/branchwisesubscribersStatementReport?${params.toString()}`;

      const loggedEmpID = cookies.get("emp_id");
      const response = await fetch(apiUrl, {
        method: "GET",
        headers: {
          "Employee-ID": loggedEmpID,
        },
      });
      if (!response.ok) throw new Error("Failed to fetch group list");

      const json = await response.json();

      const sortedList = json.data.sort((a, b) => a.branch - b.branch);
      if (!sortedList || sortedList.length === 0)
        throw new Error("No Group List found for the selected period");

      if (exportType === "PDF") {
        const htmlContent = generateSubscriberStatementTemplate(
          sortedList,
          formData,
        );

        if (returnBlob) {
          return { success: true, data: { html: htmlContent, type: "html" } };
        }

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

      if (exportType === "XLS_PREVIEW") {
        return previewAndPrintBranchwiseSubScriberExcel(
          sortedList,
          formData,
          returnBlob,
        );
      }

      if (exportType === "XLS") {
        return await downloadBranchwiseSubScriberExcel(
          sortedList,
          formData,
          returnBlob,
        );
      }
    } catch (error) {
      console.error("Group List error:", error);
      return { success: false, error: error.message };
    }
  }
  static async generatePaymentGstReport(
    formData,
    exportType,
    returnBlob = false,
  ) {
    if (
      !formData?.from_date ||
      !formData?.to_date ||
      !String(formData.from_date).trim() ||
      !String(formData.to_date).trim()
    ) {
      throw new Error("From Date & To Date is required");
    }

    try {
      const baseUrl = getApiBaseUrl();
      const loggedInBranch = cookies.get("branch");
      const HEAD_OFFICE_BRANCHES = ["Mayiladuturai", "Head Office"];

      const branch = HEAD_OFFICE_BRANCHES.includes(loggedInBranch)
        ? formData?.branch === "Head Office"
          ? "All"
          : formData?.branch
        : loggedInBranch;

      const formatDate = (d) => {
        if (!d) return d;

        const date = new Date(d);

        if (isNaN(date.getTime())) return d;

        const y = date.getFullYear();
        const m = String(date.getMonth() + 1).padStart(2, "0");
        const day = String(date.getDate()).padStart(2, "0");

        return `${y}-${m}-${day}`;
      };

      const params = new URLSearchParams({
        branch: branch || "",
        from_date: formatDate(formData.from_date),
        to_date: formatDate(formData.to_date),
        report_type: formData.report_type || "",
      });

      const apiUrl = `${baseUrl}/gstDetailsReport?${params.toString()}`;

      const loggedEmpID = cookies.get("emp_id");

      const response = await fetch(apiUrl, {
        method: "GET",
        headers: {
          "Employee-ID": loggedEmpID,
        },
      });

      if (!response.ok) {
        throw new Error("Failed to fetch Payment GST Report");
      }

      const jsonData = await response.json();

      const responseData =
        jsonData?.data?.data?.data ||
        jsonData?.data?.data ||
        jsonData?.data ||
        jsonData;

      // Safely handle API response arrays
      const incidentalCharges = Array.isArray(responseData?.incidental_charges)
        ? responseData.incidental_charges
        : [];

      const propertyAdvocateCharges = Array.isArray(
        responseData?.property_advocate_charges,
      )
        ? responseData.property_advocate_charges
        : [];

      const toList = (v) => (Array.isArray(v) ? v : []);

      const combinedCharge = Array.isArray(responseData)
        ? responseData
        : [
            ...toList(responseData?.incidental_charges),
            ...toList(responseData?.property_advocate_charges),
          ];

      if (exportType === "PDF") {
        const htmlContent = generatePaymentGstTemplate(
          combinedCharge,
          formData,
          branch,
        );

        if (returnBlob) {
          return {
            success: true,
            data: { html: htmlContent, type: "html" },
          };
        }

        const printWindow = window.open("", "_blank");

        if (!printWindow) {
          throw new Error("Unable to open print window. Please allow pop-ups.");
        }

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
        return await this.generatePaymentGstExcel(
          combinedCharge,
          formData,
          returnBlob,
        );
      }

      throw new Error("Invalid export type");
    } catch (error) {
      console.error("Payment GST Report error:", error);

      return {
        success: false,
        error: error.message,
      };
    }
  }
  static async generatePaymentGstExcel(data, formData, returnBlob = false) {
    const workbook = new ExcelJS.Workbook();
    const sheet = workbook.addWorksheet("Payment GST Report");
    const totalBasicDue = data?.reduce(
      (total, row) => total + Number(row.basic_amt || 0),
      0,
    );

    const totalCGSTDue = data?.reduce(
      (total, row) => total + Number(row.cgst_amt || 0),
      0,
    );
    const totalSGSTDue = data?.reduce(
      (total, row) => total + Number(row.sgst_amt || 0),
      0,
    );
    const totalIGSTDue = data?.reduce(
      (total, row) => total + Number(row.igst_amt || 0),
      0,
    );
    const totalDue = data?.reduce(
      (total, row) => total + Number(row.total_amt || 0),
      0,
    );

    const imageResponse = await fetch(
      "https://image2url.com/r2/default/images/1770786421577-89a26e99-dc5a-4a92-8321-73687c84461e.png",
    );
    const imageBuffer = await imageResponse.arrayBuffer();

    const logoId = workbook.addImage({
      buffer: imageBuffer,
      extension: "png",
    });

    sheet.addImage(logoId, {
      tl: { col: 0.2, row: 0.2 },
      ext: { width: 100, height: 90 },
    });

    sheet.mergeCells("C1:H1");
    sheet.getCell("C1").value = "THE MAYAVARAM FINANCIAL CHIT CORPORATION LTD";
    sheet.getCell("C1").font = { bold: true, size: 14 };
    sheet.getCell("C1").alignment = { horizontal: "center" };

    sheet.mergeCells("C2:H2");
    sheet.getCell("C2").value =
      "13 - A1, Cutchery Road, MAYILADUTURAI - 609 001";
    sheet.getCell("C2").alignment = { horizontal: "center" };

    sheet.mergeCells("C3:H3");
    sheet.getCell("C3").value = "Ph. 04364 - 223132, 223360";
    sheet.getCell("C3").alignment = { horizontal: "center" };

    // Report Title
    sheet.mergeCells("A5:F5");
    sheet.getCell("A5").value = "Payment Charges GST Report";
    sheet.getCell("A5").font = { bold: true, size: 14 };
    sheet.getCell("A5").alignment = {
      horizontal: "center",
      vertical: "middle",
    };

    // Branch
    sheet.mergeCells("A6:F6");
    sheet.getCell("A6").value = `Branch : ${formData?.branch || "All"}`;
    sheet.getCell("A6").font = { bold: true };
    sheet.getCell("A6").alignment = {
      horizontal: "left",
      vertical: "middle",
    };

    // From Date
    sheet.mergeCells("A7:F7");
    sheet.getCell("A7").value = `From Date : ${
      formData?.from_date
        ? moment(formData.from_date).format("DD-MM-YYYY")
        : "-"
    }`;
    sheet.getCell("A7").font = { bold: true };
    sheet.getCell("A7").alignment = {
      horizontal: "left",
      vertical: "middle",
    };

    // To Date
    sheet.mergeCells("A8:F8");
    sheet.getCell("A8").value = `To Date : ${
      formData?.to_date ? moment(formData.to_date).format("DD-MM-YYYY") : "-"
    }`;
    sheet.getCell("A8").font = { bold: true };
    sheet.getCell("A8").alignment = {
      horizontal: "left",
      vertical: "middle",
    };

    // Header row starts after the filter rows
    const headerRowIndex = 10;
    const headerRow = sheet.getRow(headerRowIndex);

    headerRow.values = [
      "S.No",
      "Branch",
      "Date",
      "Full Name",
      "Chit ID",
      "Lot No",
      "Receipt Number",
      "Name Of Account",
      "Amount",
      "CGST 9%",
      "SGST 9%",
      "IGST 18%",
      "Total",
    ];

    headerRow.height = 30;

    headerRow.eachCell((cell) => {
      cell.font = { bold: true };
      cell.alignment = {
        horizontal: "center",
        vertical: "middle",
        wrapText: true,
      };
      cell.border = {
        top: { style: "thin" },
        left: { style: "thin" },
        bottom: { style: "thin" },
        right: { style: "thin" },
      };
    });

    data.forEach((item, index) => {
      const row = sheet.getRow(headerRowIndex + index + 1);

      row.values = [
        index + 1,
        item.branch ?? "-",
        moment(item.date).format("DD-MM-YYYY") || "-",
        item.full_name,
        item.chit_id,
        item.lot_no,
        item.receipt_no,
        Helpers.transformString(item.charge_type),
        Helpers.priceFormate(item.basic_amt) ?? 0,
        Helpers.priceFormate(item.sgst_amt) ?? 0,
        Helpers.priceFormate(item.cgst_amt) ?? 0,
        Helpers.priceFormate(item.igst_amt) ?? 0,
        Helpers.priceFormate(item.total_amt) ?? 0,
      ];

      row.eachCell((cell) => {
        cell.alignment = {
          vertical: "middle",
          horizontal: "center",
          wrapText: true,
        };

        cell.border = {
          top: { style: "thin" },
          left: { style: "thin" },
          bottom: { style: "thin" },
          right: { style: "thin" },
        };
      });
    });
    const totalRow = sheet.getRow(headerRowIndex + data.length + 1);

    totalRow.values = [
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "Total",
      Helpers.priceFormate(totalBasicDue),
      Helpers.priceFormate(totalCGSTDue),
      Helpers.priceFormate(totalSGSTDue),
      Helpers.priceFormate(totalIGSTDue),
      Helpers.priceFormate(totalDue),
    ];

    totalRow.height = 25;

    totalRow.eachCell((cell) => {
      cell.font = {
        bold: true,
      };

      cell.alignment = {
        vertical: "middle",
        horizontal: "center",
      };

      cell.border = {
        top: { style: "thin" },
        left: { style: "thin" },
        bottom: { style: "thin" },
        right: { style: "thin" },
      };
    });

    sheet.columns = [
      { width: 22 },
      { width: 20 },
      { width: 20 },
      { width: 28 },
      { width: 12 },
      { width: 20 },
    ];

    const buffer = await workbook.xlsx.writeBuffer();
    const blob = new Blob([buffer], {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    });

    const filename = "Payment_GST_Report.xlsx";

    if (returnBlob) {
      return {
        success: true,
        data: {
          blob,
          type: "xlsx",
          filename,
        },
      };
    }

    return {
      success: true,
      type: "file",
      data: {
        blob,
        filename,
      },
    };
  }

  static async generateAccountsGstReport(
    formData,
    exportType,
    returnBlob = false,
  ) {
    if (
      !formData?.from_date ||
      !formData?.to_date ||
      !String(formData.from_date).trim() ||
      !String(formData.to_date).trim()
    ) {
      throw new Error("From Date & To Date is required");
    }

    try {
      const baseUrl = getApiBaseUrl();
      const loggedInBranch = cookies.get("branch");
      const HEAD_OFFICE_BRANCHES = ["Mayiladuturai", "Head Office"];

      const branch = HEAD_OFFICE_BRANCHES.includes(loggedInBranch)
        ? formData?.branch === "Head Office"
          ? "All"
          : formData?.branch
        : loggedInBranch;

      const formatDate = (d) => {
        if (!d) return d;

        const date = new Date(d);

        if (isNaN(date.getTime())) return d;

        const y = date.getFullYear();
        const m = String(date.getMonth() + 1).padStart(2, "0");
        const day = String(date.getDate()).padStart(2, "0");

        return `${y}-${m}-${day}`;
      };

      const params = new URLSearchParams({
        branch: branch || "",
        from_date: formatDate(formData.from_date),
        to_date: formatDate(formData.to_date),
        report_type: formData.report_type || "",
      });

      const apiUrl = `${baseUrl}/gstDetailsReport?${params.toString()}`;

      const loggedEmpID = cookies.get("emp_id");

      const response = await fetch(apiUrl, {
        method: "GET",
        headers: {
          "Employee-ID": loggedEmpID,
        },
      });

      if (!response.ok) {
        throw new Error("Failed to fetch Payment GST Report");
      }

      const jsonData = await response.json();

      const responseData =
        jsonData?.data?.data?.data ||
        jsonData?.data?.data ||
        jsonData?.data ||
        jsonData;

      console.log("Payment GST Report Data:", responseData);

      // Safely handle API response arrays
      const incidentalCharges = Array.isArray(responseData?.incidental_charges)
        ? responseData.incidental_charges
        : [];

      const propertyAdvocateCharges = Array.isArray(
        responseData?.property_advocate_charges,
      )
        ? responseData.property_advocate_charges
        : [];

      const toList = (v) => (Array.isArray(v) ? v : []);

      // const combinedCharge = [...incidentalCharges, ...propertyAdvocateCharges];

      const combinedCharge = Array.isArray(responseData)
        ? responseData
        : [
            ...toList(responseData?.incidental_charges),
            ...toList(responseData?.property_advocate_charges),
          ];

      // if (combinedCharge.length === 0) {
      //   throw new Error("No Payment GST found for the selected period");
      // }

      if (exportType === "PDF") {
        const htmlContent = generatePaymentGstTemplate(
          combinedCharge,
          formData,
          branch,
        );

        if (returnBlob) {
          return {
            success: true,
            data: { html: htmlContent, type: "html" },
          };
        }

        const printWindow = window.open("", "_blank");

        if (!printWindow) {
          throw new Error("Unable to open print window. Please allow pop-ups.");
        }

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
        return await this.generateAccountGstExcel(
          combinedCharge,
          formData,
          returnBlob,
        );
      }

      throw new Error("Invalid export type");
    } catch (error) {
      console.error("Payment GST Report error:", error);

      return {
        success: false,
        error: error.message,
      };
    }
  }
  static async generateAccountGstExcel(data, formData, returnBlob = false) {
    const workbook = new ExcelJS.Workbook();
    const sheet = workbook.addWorksheet("Account GST Report");
    const totalBasicDue = data?.reduce(
      (total, row) => total + Number(row.basic_amt || 0),
      0,
    );

    const totalCGSTDue = data?.reduce(
      (total, row) => total + Number(row.cgst_amt || 0),
      0,
    );
    const totalSGSTDue = data?.reduce(
      (total, row) => total + Number(row.sgst_amt || 0),
      0,
    );
    const totalIGSTDue = data?.reduce(
      (total, row) => total + Number(row.igst_amt || 0),
      0,
    );
    const totalDue = data?.reduce(
      (total, row) => total + Number(row.total_amt || 0),
      0,
    );

    const imageResponse = await fetch(
      "https://image2url.com/r2/default/images/1770786421577-89a26e99-dc5a-4a92-8321-73687c84461e.png",
    );
    const imageBuffer = await imageResponse.arrayBuffer();

    const logoId = workbook.addImage({
      buffer: imageBuffer,
      extension: "png",
    });

    sheet.addImage(logoId, {
      tl: { col: 0.2, row: 0.2 },
      ext: { width: 100, height: 90 },
    });

    sheet.mergeCells("C1:H1");
    sheet.getCell("C1").value = "THE MAYAVARAM FINANCIAL CHIT CORPORATION LTD";
    sheet.getCell("C1").font = { bold: true, size: 14 };
    sheet.getCell("C1").alignment = { horizontal: "center" };

    sheet.mergeCells("C2:H2");
    sheet.getCell("C2").value =
      "13 - A1, Cutchery Road, MAYILADUTURAI - 609 001";
    sheet.getCell("C2").alignment = { horizontal: "center" };

    sheet.mergeCells("C3:H3");
    sheet.getCell("C3").value = "Ph. 04364 - 223132, 223360";
    sheet.getCell("C3").alignment = { horizontal: "center" };

    // Report Title
    sheet.mergeCells("A5:F5");
    sheet.getCell("A5").value = "Account GST Report";
    sheet.getCell("A5").font = { bold: true, size: 14 };
    sheet.getCell("A5").alignment = {
      horizontal: "center",
      vertical: "middle",
    };

    // Branch
    sheet.mergeCells("A6:F6");
    sheet.getCell("A6").value = `Branch : ${formData?.branch || "All"}`;
    sheet.getCell("A6").font = { bold: true };
    sheet.getCell("A6").alignment = {
      horizontal: "left",
      vertical: "middle",
    };

    // From Date
    sheet.mergeCells("A7:F7");
    sheet.getCell("A7").value = `From Date : ${
      formData?.from_date
        ? moment(formData.from_date).format("DD-MM-YYYY")
        : "-"
    }`;
    sheet.getCell("A7").font = { bold: true };
    sheet.getCell("A7").alignment = {
      horizontal: "left",
      vertical: "middle",
    };

    // To Date
    sheet.mergeCells("A8:F8");
    sheet.getCell("A8").value = `To Date : ${
      formData?.to_date ? moment(formData.to_date).format("DD-MM-YYYY") : "-"
    }`;
    sheet.getCell("A8").font = { bold: true };
    sheet.getCell("A8").alignment = {
      horizontal: "left",
      vertical: "middle",
    };

    // Header row starts after the filter rows
    const headerRowIndex = 10;
    const headerRow = sheet.getRow(headerRowIndex);

    headerRow.values = [
      "S.No",
      "Branch",
      "Date",
      "Full Name",
      "Chit ID",
      "Lot No",
      "Receipt Number",
      "Name Of Account",
      "Amount",
      "CGST 9%",
      "SGST 9%",
      "IGST 18%",
      "Total",
    ];

    headerRow.height = 30;

    headerRow.eachCell((cell) => {
      cell.font = { bold: true };
      cell.alignment = {
        horizontal: "center",
        vertical: "middle",
        wrapText: true,
      };
      cell.border = {
        top: { style: "thin" },
        left: { style: "thin" },
        bottom: { style: "thin" },
        right: { style: "thin" },
      };
    });

    data.forEach((item, index) => {
      const row = sheet.getRow(headerRowIndex + index + 1);

      row.values = [
        index + 1,
        item.branch ?? "-",
        moment(item.date).format("DD-MM-YYYY") || "-",
        item.full_name,
        item.chit_id,
        item.lot_no,
        item.receipt_no,
        Helpers.transformString(item.charge_type),
        Helpers.priceFormate(item.basic_amt) ?? 0,
        Helpers.priceFormate(item.sgst_amt) ?? 0,
        Helpers.priceFormate(item.cgst_amt) ?? 0,
        Helpers.priceFormate(item.igst_amt) ?? 0,
        Helpers.priceFormate(item.total_amt) ?? 0,
      ];

      row.eachCell((cell) => {
        cell.alignment = {
          vertical: "middle",
          horizontal: "center",
          wrapText: true,
        };

        cell.border = {
          top: { style: "thin" },
          left: { style: "thin" },
          bottom: { style: "thin" },
          right: { style: "thin" },
        };
      });
    });
    const totalRow = sheet.getRow(headerRowIndex + data.length + 1);

    totalRow.values = [
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "Total",
      Helpers.priceFormate(totalBasicDue),
      Helpers.priceFormate(totalCGSTDue),
      Helpers.priceFormate(totalSGSTDue),
      Helpers.priceFormate(totalIGSTDue),
      Helpers.priceFormate(totalDue),
    ];

    totalRow.height = 25;

    totalRow.eachCell((cell) => {
      cell.font = {
        bold: true,
      };

      cell.alignment = {
        vertical: "middle",
        horizontal: "center",
      };

      cell.border = {
        top: { style: "thin" },
        left: { style: "thin" },
        bottom: { style: "thin" },
        right: { style: "thin" },
      };
    });

    sheet.columns = [
      { width: 22 },
      { width: 20 },
      { width: 20 },
      { width: 28 },
      { width: 12 },
      { width: 20 },
    ];

    const buffer = await workbook.xlsx.writeBuffer();
    const blob = new Blob([buffer], {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    });

    const filename = "Account_GST_Report.xlsx";

    if (returnBlob) {
      return {
        success: true,
        data: {
          blob,
          type: "xlsx",
          filename,
        },
      };
    }

    return {
      success: true,
      type: "file",
      data: {
        blob,
        filename,
      },
    };
  }
  static async generateCanvasserReport(
    formData,
    exportType,
    returnBlob = false,
  ) {
    try {
      if (!formData?.branch || formData?.branch.trim() === "") {
        throw new Error("Branch is required");
      } else if (!formData.financial_year) {
        throw new Error("Financial Year is required");
      } else if (!formData.order_by_topper) {
        throw new Error("Order By Topper is required");
      } else if (!formData.from_date) {
        throw new Error("From Date is required");
      } else if (!formData.to_date) {
        throw new Error("To Date is required");
      }

      const formatDate = (d) => {
        if (!d) return d;
        const date = new Date(d);
        if (isNaN(date.getTime())) return d;
        const y = date.getFullYear();
        const m = String(date.getMonth() + 1).padStart(2, "0");
        const day = String(date.getDate()).padStart(2, "0");
        return `${y}-${m}-${day}`;
      };

      const baseUrl = getApiBaseUrl();

      const loggedInBranch = cookies.get("branch");
      const HEAD_OFFICE_BRANCHES = ["Head Office", "Mayiladuturai"];
      const branch = HEAD_OFFICE_BRANCHES.includes(loggedInBranch)
        ? formData?.branch === "Head Office"
          ? "All"
          : formData?.branch
        : loggedInBranch;

      const params = new URLSearchParams({
        branch: branch,
        from_date: formatDate(formData.from_date),
        to_date: formatDate(formData.to_date),
        financial_year: formData.financial_year,
        orderby_topper: formData.order_by_topper,
      });

      const apiUrl = `${baseUrl}/canvasserReport?${params.toString()}`;

      const loggedEmpID = cookies.get("emp_id");
      const dataResponse = await fetch(apiUrl, {
        method: "GET",
        headers: {
          "Employee-ID": loggedEmpID,
        },
      });

      if (!dataResponse.ok) {
        throw new Error("Failed to fetch report data");
      }

      const jsonData = await dataResponse.json();

      if (!jsonData.data || jsonData.data.length === 0) {
        throw new Error("No data available for the selected date range");
      }

      if (exportType === "PDF") {
        const htmlContent = generateCanvasserTemplate(jsonData.data, formData);

        if (returnBlob) {
          return {
            success: true,
            data: { html: htmlContent, type: "html" },
          };
        }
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
        return await this.generateCanvasserExcel(
          jsonData.data,
          formData,
          returnBlob,
        );
      }
    } catch (error) {
      console.error("Canvasser report error:", error);
      return { success: false, error: error.message };
    }
  }
  static async generateCanvasserExcel(data, formData, returnBlob = false) {
    try {
      const workbook = new ExcelJS.Workbook();
      const sheet = workbook.addWorksheet("Canvasser Report");

      // Define where your content will actually start after padding for centering
      const CONTENT_START_COL_OFFSET = 2; // This means content starts from column C (A, B are blank)
      const getColLetter = (colIndex) => String.fromCharCode(64 + colIndex); // Helper to get A, B, C...

      let currentRow = 1; // Start from row 1

      try {
        const imageResponse = await fetch(
          "https://image2url.com/r2/default/images/1770786421577-89a26e99-dc5a-4a92-8321-73687c84461e.png",
        );

        if (!imageResponse.ok) {
          throw new Error(
            `Logo fetch failed with status ${imageResponse.status}`,
          );
        }

        const imageBuffer = await imageResponse.arrayBuffer();

        if (!imageBuffer || imageBuffer.byteLength === 0) {
          throw new Error("Logo fetch returned an empty response");
        }

        const logoId = workbook.addImage({
          buffer: imageBuffer,
          extension: "png",
        });

        sheet.addImage(logoId, {
          tl: { col: 1, row: 0 },
          ext: { width: 100, height: 60 },
        });
      } catch (e) {
        console.warn("[generateCanvasserExcel] Could not load logo image:", e);
      }

      /* ---------- HEADER ---------- */
      // Calculate new merge range for header, considering the offset
      const headerStartCol = CONTENT_START_COL_OFFSET + 1; // C
      const headerEndCol = headerStartCol + 5; // C+5 = H (Canvasser Name, Branch, Old, New, Total, Secured Business = 6 columns)
      const headerEndColLetter = getColLetter(headerEndCol);

      sheet.mergeCells(
        `${getColLetter(headerStartCol)}${currentRow}:${headerEndColLetter}${currentRow}`,
      );
      sheet.getCell(`${getColLetter(headerStartCol)}${currentRow}`).value =
        "THE MAYAVARAM FINANCIAL CHIT CORPORATION LTD";
      sheet.getCell(`${getColLetter(headerStartCol)}${currentRow}`).font = {
        bold: true,
        size: 14,
      };
      sheet.getCell(`${getColLetter(headerStartCol)}${currentRow}`).alignment =
        { horizontal: "center" };
      currentRow++;

      sheet.mergeCells(
        `${getColLetter(headerStartCol)}${currentRow}:${headerEndColLetter}${currentRow}`,
      );
      sheet.getCell(`${getColLetter(headerStartCol)}${currentRow}`).value =
        "13 - A1, Cutchery Road, MAYILADUTURAI - 609 001";
      sheet.getCell(`${getColLetter(headerStartCol)}${currentRow}`).alignment =
        { horizontal: "center" };
      currentRow++;

      sheet.mergeCells(
        `${getColLetter(headerStartCol)}${currentRow}:${headerEndColLetter}${currentRow}`,
      );
      sheet.getCell(`${getColLetter(headerStartCol)}${currentRow}`).value =
        "Ph. 04364 - 223132, 223360";
      sheet.getCell(`${getColLetter(headerStartCol)}${currentRow}`).alignment =
        { horizontal: "center" };
      currentRow += 2;

      /* ---------- TITLE ---------- */
      // Calculate new merge range for title
      const titleStartCol = CONTENT_START_COL_OFFSET + 1; // C
      const titleEndCol = CONTENT_START_COL_OFFSET + 6; // C + 6-1 = H (Covers 6 columns of data)
      const titleEndColLetter = getColLetter(titleEndCol);

      // Financial Year
      sheet.mergeCells(
        `${getColLetter(headerStartCol)}${currentRow}:${headerEndColLetter}${currentRow}`,
      );
      sheet.getCell(`${getColLetter(headerStartCol)}${currentRow}`).value =
        `Financial Year : ${formData?.financial_year}`;
      sheet.getCell(`${getColLetter(headerStartCol)}${currentRow}`).font = {
        bold: true,
      };
      sheet.getCell(`${getColLetter(headerStartCol)}${currentRow}`).alignment =
        {
          horizontal: "left",
          vertical: "middle",
        };
      currentRow++;

      // Branch
      sheet.mergeCells(
        `${getColLetter(headerStartCol)}${currentRow}:${headerEndColLetter}${currentRow}`,
      );
      sheet.getCell(`${getColLetter(headerStartCol)}${currentRow}`).value =
        `Branch : ${formData?.branch || "All"}`;
      sheet.getCell(`${getColLetter(headerStartCol)}${currentRow}`).font = {
        bold: true,
      };
      sheet.getCell(`${getColLetter(headerStartCol)}${currentRow}`).alignment =
        {
          horizontal: "left",
          vertical: "left",
        };
      currentRow++;

      // From Date
      sheet.mergeCells(
        `${getColLetter(headerStartCol)}${currentRow}:${headerEndColLetter}${currentRow}`,
      );
      sheet.getCell(`${getColLetter(headerStartCol)}${currentRow}`).value =
        `From Date : ${
          formData?.from_date
            ? moment(formData.from_date).format("DD-MM-YYYY")
            : "-"
        }`;
      sheet.getCell(`${getColLetter(headerStartCol)}${currentRow}`).font = {
        bold: true,
      };
      sheet.getCell(`${getColLetter(headerStartCol)}${currentRow}`).alignment =
        {
          horizontal: "left",
          vertical: "left",
        };
      currentRow++;

      // To Date
      sheet.mergeCells(
        `${getColLetter(headerStartCol)}${currentRow}:${headerEndColLetter}${currentRow}`,
      );
      sheet.getCell(`${getColLetter(headerStartCol)}${currentRow}`).value =
        `To Date : ${
          formData?.to_date
            ? moment(formData.to_date).format("DD-MM-YYYY")
            : "-"
        }`;
      sheet.getCell(`${getColLetter(headerStartCol)}${currentRow}`).font = {
        bold: true,
      };
      sheet.getCell(`${getColLetter(headerStartCol)}${currentRow}`).alignment =
        {
          horizontal: "left",
          vertical: "left",
        };
      currentRow++;

      sheet.mergeCells(
        `${getColLetter(titleStartCol)}${currentRow}:${titleEndColLetter}${currentRow}`,
      );
      sheet.getCell(`${getColLetter(titleStartCol)}${currentRow}`).value =
        "Canvasser Report";
      sheet.getCell(`${getColLetter(titleStartCol)}${currentRow}`).font = {
        bold: true,
        underline: true,
      };
      sheet.getCell(`${getColLetter(titleStartCol)}${currentRow}`).alignment = {
        horizontal: "center",
      };
      currentRow += 2;

      /* ---------- TABLE HEADER ---------- */
      const headerRowIndex = currentRow;
      const headerRow = sheet.getRow(headerRowIndex);

      // Add empty strings for the blank columns at the start
      headerRow.values = [
        ...Array(CONTENT_START_COL_OFFSET).fill(""), // Blank cells for padding
        "Canvasser Name",
        "Branch",
        "Old",
        "New",
        "Total",
        "Secured Business",
      ];

      headerRow.height = 30;

      // Iterate starting from the first actual data column (CONTENT_START_COL_OFFSET + 1)
      for (let i = 1; i <= 6; i++) {
        // There are 6 actual table columns
        const cell = headerRow.getCell(CONTENT_START_COL_OFFSET + i);
        cell.font = { bold: true };
        cell.alignment = {
          horizontal: "center",
          vertical: "middle",
          wrapText: true,
        };
        cell.border = {
          top: { style: "thin" },
          left: { style: "thin" },
          bottom: { style: "thin" },
          right: { style: "thin" },
        };
      }
      currentRow++;

      /* ---------- DATA ROWS ---------- */
      let totalOld = 0,
        totalNew = 0,
        totalTotal = 0,
        totalBusiness = 0;

      data.forEach((item) => {
        // Removed index as it's not directly used here
        const old = Number(item.old || 0);
        const newVal = Number(item.new || 0);
        const total = Number(item.total || 0);
        const business = Number(item.secured_business || 0);

        totalOld += old;
        totalNew += newVal;
        totalTotal += total;
        totalBusiness += business;

        const row = sheet.getRow(currentRow);

        // Add empty strings for the blank columns at the start
        row.values = [
          ...Array(CONTENT_START_COL_OFFSET).fill(""), // Blank cells for padding
          item.canvasser_name || "-",
          item.branch || "-",
          old,
          newVal,
          total,
          business,
        ];

        // Iterate starting from the first actual data column
        for (let i = 1; i <= 6; i++) {
          const cell = row.getCell(CONTENT_START_COL_OFFSET + i);
          cell.alignment = {
            horizontal: "center",
            vertical: "middle",
          };
          cell.border = {
            top: { style: "thin" },
            left: { style: "thin" },
            bottom: { style: "thin" },
            right: { style: "thin" },
          };
        }
        currentRow++;
      });

      /* ---------- GRAND TOTAL ROW ---------- */
      const totalRowIndex = currentRow; // This is now the current row after all data rows
      const totalRow = sheet.getRow(totalRowIndex);

      // Add empty strings for the blank columns at the start
      totalRow.values = [
        ...Array(CONTENT_START_COL_OFFSET).fill(""), // Blank cells for padding
        "Grand Total",
        "", // This cell will be merged with "Grand Total"
        totalOld,
        totalNew,
        totalTotal,
        totalBusiness,
      ];

      // Merge "Grand Total" across the first two data columns (C and D in this case)
      sheet.mergeCells(
        `${getColLetter(CONTENT_START_COL_OFFSET + 1)}${totalRowIndex}:${getColLetter(CONTENT_START_COL_OFFSET + 2)}${totalRowIndex}`,
      );

      // Apply styles starting from the first data column (CONTENT_START_COL_OFFSET + 1)
      for (let i = 1; i <= 6; i++) {
        const cell = totalRow.getCell(CONTENT_START_COL_OFFSET + i);
        cell.font = { bold: true };
        cell.alignment = { horizontal: "center", vertical: "middle" };
        cell.border = {
          top: { style: "thin" },
          left: { style: "thin" },
          bottom: { style: "thin" },
          right: { style: "thin" },
        };
      }
      currentRow++; // Move to the next row after grand total

      /* ---------- COLUMN WIDTH ---------- */
      sheet.columns = [
        { width: 5 }, // Blank Column A
        { width: 5 }, // Blank Column B
        { width: 28 }, // Canvasser Name (now C)
        { width: 20 }, // Branch (now D)
        { width: 12 }, // Old (now E)
        { width: 12 }, // New (now F)
        { width: 14 }, // Total (now G)
        { width: 20 }, // Secured Business (now H)
      ];

      /* ---------- DOWNLOAD ---------- */
      const buffer = await workbook.xlsx.writeBuffer();
      const blob = new Blob([buffer], {
        type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      });

      const filename = "canvasser_report.xlsx";

      if (returnBlob) {
        return {
          success: true,
          data: {
            blob,
            type: "xlsx",
            filename,
          },
        };
      }

      // const link = document.createElement("a");
      // link.href = URL.createObjectURL(blob);
      // link.download = filename;
      // link.click();
      // URL.revokeObjectURL(link.href);

      return {
        success: true,
        type: "file",
        data: {
          blob,
          filename,
        },
      };
    } catch (error) {
      console.error("Failed to generate Excel file:", error);
      throw new Error("Failed to generate Excel file: " + error.message);
    }
  }
  static async generateBudgetReport(formData, exportType, returnBlob = false) {
    if (!formData?.branch || formData?.branch.trim() === "") {
      throw new Error("Branch is required");
    } else if (!formData.from_date) {
      throw new Error("From Date is required");
    } else if (!formData.to_date) {
      throw new Error("To Date is required");
    }
    try {
      const baseUrl = getApiBaseUrl();
      const formatDate = (date) => {
        if (!date) return "";
        return new Date(date).toISOString().split("T")[0];
      };

      const loggedInBranch = cookies.get("branch");
      const HEAD_OFFICE_BRANCHES = ["Head Office", "Mayiladuturai"];
      const branch = HEAD_OFFICE_BRANCHES.includes(loggedInBranch)
        ? formData?.branch === "Head Office"
          ? "All"
          : formData?.branch
        : loggedInBranch;

      const params = new URLSearchParams({
        branch: branch,
        from_date: moment(formData.from_date).format("YYYY-MM-DD"),
        to_date: moment(formData.to_date).format("YYYY-MM-DD"),
        export_type: exportType === "PDF" ? "pdf" : "excel",
      });

      const apiUrl = `${baseUrl}/groupReport?${params.toString()}`;

      const loggedEmpID = cookies.get("emp_id");
      const response = await fetch(apiUrl, {
        method: "GET",
        headers: {
          "Employee-ID": loggedEmpID,
        },
      });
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

        if (returnBlob) {
          return {
            success: true,
            data: { html: html, type: "html" },
          };
        }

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
        return await this.generateBudgetExcel(json.data, formData, returnBlob);
      }
    } catch (error) {
      console.error("Budget report error:", error);
      return { success: false, error: error.message };
    }
  }
  static async generateBudgetExcel(data, formData, returnBlob = false) {
    try {
      const workbook = new ExcelJS.Workbook();
      const sheet = workbook.addWorksheet("Budget Report");

      const headerFont = { bold: true, size: 14, color: { argb: "FF000000" } };
      const centerAlignment = {
        horizontal: "center",
        vertical: "middle",
        wrapText: true,
      };
      const leftAlignment = {
        horizontal: "left",
        vertical: "middle",
        wrapText: true,
      };
      const thinBorder = {
        top: { style: "thin" },
        left: { style: "thin" },
        bottom: { style: "thin" },
        right: { style: "thin" },
      };
      const sectionTitleFont = { bold: true, underline: true, size: 12 };
      const tableHeaderFont = { bold: true, size: 10 };
      const totalRowFont = { bold: true, size: 10 };
      const lightGrayFill = {
        type: "pattern",
        pattern: "solid",
        fgColor: { argb: "FFF2F2F2" },
      }; // Light gray for header

      let currentRow = 1; // Start from row 1

      /* ---------- LOGO ---------- */
      try {
        const imageResponse = await fetch(
          "https://image2url.com/r2/default/images/1770786421577-89a26e99-dc5a-4a92-8321-73687c84461e.png",
        );
        const imageBuffer = await imageResponse.arrayBuffer();

        const logoId = workbook.addImage({
          buffer: imageBuffer,
          extension: "png",
        });

        sheet.addImage(logoId, {
          tl: { col: 1, row: currentRow - 1 }, // Adjust based on currentRow
          ext: { width: 100, height: 60 },
        });
      } catch (e) {
        console.warn("Could not load logo image:", e);
      }

      /* ---------- HEADER ---------- */
      sheet.mergeCells(`C${currentRow}:H${currentRow}`);
      sheet.getCell(`C${currentRow}`).value =
        "THE MAYAVARAM FINANCIAL CHIT CORPORATION LIMITED";
      sheet.getCell(`C${currentRow}`).font = headerFont;
      sheet.getCell(`C${currentRow}`).alignment = centerAlignment;
      currentRow++;

      sheet.mergeCells(`C${currentRow}:H${currentRow}`);
      sheet.getCell(`C${currentRow}`).value =
        "13 - A1, Cutchery Road, MAYILADUTURAI - 609 001, Tamil Nadu";
      sheet.getCell(`C${currentRow}`).alignment = centerAlignment;
      currentRow++;

      sheet.mergeCells(`C${currentRow}:H${currentRow}`);
      sheet.getCell(`C${currentRow}`).value = "Ph. 04364 - 223132, 223360";
      sheet.getCell(`C${currentRow}`).alignment = centerAlignment;
      currentRow += 2; // Add space after header

      /* ---------- MAIN REPORT TITLE ---------- */
      sheet.mergeCells(`A${currentRow}:H${currentRow}`);
      sheet.getCell(`A${currentRow}`).value = "BUDGET REPORT";
      sheet.getCell(`A${currentRow}`).font = {
        bold: true,
        size: 16,
        underline: true,
      };
      sheet.getCell(`A${currentRow}`).alignment = centerAlignment;
      currentRow += 2; // Space after main title

      /* ---------- Date Range (Optional, if you want to add it like in PDF header) ---------- */
      sheet.mergeCells(`A${currentRow}:B${currentRow}`);
      sheet.getCell(`A${currentRow}`).value =
        `Branch: ${formData.branch || "All"}`;
      sheet.getCell(`A${currentRow}`).font = { bold: true };
      currentRow++;

      sheet.mergeCells(`A${currentRow}:B${currentRow}`);
      sheet.getCell(`A${currentRow}`).value =
        `From Date:${formData.from_date ? new Date(formData.from_date).toLocaleDateString("en-GB") : ""}`;
      sheet.getCell(`A${currentRow}`).font = { bold: true };
      currentRow++;

      sheet.mergeCells(`A${currentRow}:B${currentRow}`);
      sheet.getCell(`A${currentRow}`).value =
        `To Date:${formData.to_date ? new Date(formData.to_date).toLocaleDateString("en-GB") : ""}`;
      sheet.getCell(`A${currentRow}`).font = { bold: true };
      currentRow += 2; // Space after dates

      /* ---------- Closed Groups FY Report ---------- */
      sheet.mergeCells(`A${currentRow}:H${currentRow}`);
      sheet.getCell(`A${currentRow}`).value = "Closed Groups FY Report";
      sheet.getCell(`A${currentRow}`).font = sectionTitleFont;
      sheet.getCell(`A${currentRow}`).alignment = leftAlignment;
      currentRow++;

      if (data.terminationGroup && data.terminationGroup.length > 0) {
        const closedHeaders = [
          "Closed DATE",
          "Status",
          "Groups/Chit ID",
          "Monthly Subscription",
          "Members",
          "Chit Value",
        ];
        const closedHeaderRow = sheet.getRow(currentRow);
        closedHeaderRow.values = closedHeaders;
        closedHeaderRow.eachCell((cell) => {
          cell.font = tableHeaderFont;
          cell.alignment = centerAlignment;
          cell.border = thinBorder;
          cell.fill = lightGrayFill;
        });
        closedHeaderRow.height = 25;
        currentRow++;

        let totalClosedMembers = 0;
        let totalClosedValue = 0;

        data.terminationGroup
          .sort(
            (a, b) =>
              moment(a.termination_date).valueOf() -
              moment(b.termination_date).valueOf(),
          )
          .forEach((item) => {
            const row = sheet.getRow(currentRow);
            row.values = [
              item.termination_date
                ? moment(item.termination_date).format("DD-MM-YYYY")
                : "",
              "Closed" || "",
              item.chit_id || "", // Corrected field name
              Helpers.priceFormate(item.monthly_due) || "", // Corrected field name
              item.member || "", // Corrected field name
              Helpers.priceFormate(item.amount) || 0, // Corrected field name
            ];
            row.eachCell((cell) => {
              cell.alignment = centerAlignment;
              cell.border = thinBorder;
            });
            totalClosedMembers += parseInt(item.member || 0); // Parse to int for calculation
            totalClosedValue += parseFloat(item.amount || 0); // Parse to float for calculation
            currentRow++;
          });

        // Total row for Closed Groups
        sheet.mergeCells(`A${currentRow}:D${currentRow}`);
        sheet.getCell(`A${currentRow}`).value = ""; // Empty cell for alignment with PDF
        sheet.mergeCells(`E${currentRow}:F${currentRow}`); // Merge for total text and value
        sheet.getCell(`E${currentRow}`).value =
          `Total Members: ${totalClosedMembers} | Total Value: ₹${totalClosedValue.toLocaleString("en-IN")}`;
        sheet.getCell(`E${currentRow}`).font = totalRowFont;
        sheet.getCell(`E${currentRow}`).alignment = centerAlignment;
        sheet.getCell(`A${currentRow}`).border = thinBorder; // Border for merged cells
        sheet.getCell(`D${currentRow}`).border = thinBorder;
        sheet.getCell(`E${currentRow}`).border = thinBorder;
        sheet.getCell(`F${currentRow}`).border = thinBorder;
        sheet.getRow(currentRow).fill = lightGrayFill;
        currentRow += 2; // Space after table
      } else {
        sheet.mergeCells(`A${currentRow}:H${currentRow}`);
        sheet.getCell(`A${currentRow}`).value = "No records available.";
        sheet.getCell(`A${currentRow}`).alignment = centerAlignment;
        sheet.getCell(`A${currentRow}`).font = { italic: true };
        currentRow += 2;
      }

      /* ---------- Proposed Groups Report ---------- */
      sheet.mergeCells(`A${currentRow}:H${currentRow}`);
      sheet.getCell(`A${currentRow}`).value = "Proposed Groups Report";
      sheet.getCell(`A${currentRow}`).font = sectionTitleFont;
      sheet.getCell(`A${currentRow}`).alignment = leftAlignment;
      currentRow++;

      if (data.proposedGroup && data.proposedGroup.length > 0) {
        // Headers for Proposed Groups (similar to Closed Groups, adjust if different)
        const proposedHeaders = [
          "PROPOSED DATE",
          "Status",
          "Monthly Subscription",
          "Members",
          "Chit Value",
        ];
        const proposedHeaderRow = sheet.getRow(currentRow);
        proposedHeaderRow.values = proposedHeaders;
        proposedHeaderRow.eachCell((cell) => {
          cell.font = tableHeaderFont;
          cell.alignment = centerAlignment;
          cell.border = thinBorder;
          cell.fill = lightGrayFill;
        });
        proposedHeaderRow.height = 25;
        currentRow++;

        let totalProposedMembers = 0;
        let totalProposedValue = 0;

        data.proposedGroup
          .sort(
            (a, b) =>
              moment(a.proposed_date).valueOf() -
              moment(b.proposed_date).valueOf(),
          )
          .forEach((item) => {
            const row = sheet.getRow(currentRow);
            row.values = [
              item.proposed_date
                ? moment(item.proposed_date).format("DD-MM-YYYY")
                : "", // Assuming a proposed_date field
              "Proposed",
              Helpers.priceFormate(
                Number(item.amount) / Number(item.members),
              ) || "",
              item.members || "",
              `${Helpers.priceFormate(Number(item.amount))}` || 0,
            ];
            row.eachCell((cell) => {
              cell.alignment = centerAlignment;
              cell.border = thinBorder;
            });
            totalProposedMembers += parseInt(item.members || 0);
            totalProposedValue += parseFloat(item.amount || 0);
            currentRow++;
          });

        // Total row for Proposed Groups
        sheet.mergeCells(`A${currentRow}:C${currentRow}`);
        sheet.getCell(`A${currentRow}`).value = "";
        sheet.mergeCells(`D${currentRow}:E${currentRow}`);
        sheet.getCell(`D${currentRow}`).value =
          `Total Members: ${totalProposedMembers} | Total Value: ₹${totalProposedValue.toLocaleString("en-IN")}`;
        sheet.getCell(`E${currentRow}`).font = totalRowFont;
        sheet.getCell(`E${currentRow}`).alignment = centerAlignment;
        sheet.getCell(`A${currentRow}`).border = thinBorder;
        sheet.getCell(`D${currentRow}`).border = thinBorder;
        sheet.getRow(currentRow).fill = lightGrayFill;
        currentRow += 2; // Space after table
      } else {
        sheet.mergeCells(`A${currentRow}:H${currentRow}`);
        sheet.getCell(`A${currentRow}`).value = "No records available.";
        sheet.getCell(`A${currentRow}`).alignment = centerAlignment;
        sheet.getCell(`A${currentRow}`).font = { italic: true };
        currentRow += 2;
      }

      /* ---------- Commenced Groups Report ---------- */
      sheet.mergeCells(`A${currentRow}:H${currentRow}`);
      sheet.getCell(`A${currentRow}`).value = "Commenced Groups Report";
      sheet.getCell(`A${currentRow}`).font = sectionTitleFont;
      sheet.getCell(`A${currentRow}`).alignment = leftAlignment;
      currentRow++;

      if (data.commencementGroup && data.commencementGroup.length > 0) {
        const commencedHeaders = [
          "COMMENCEMENT DATE",
          "Status",
          "Groups/Chit ID",
          "Monthly Subscription",
          "Members",
          "Chit Value",
        ];
        const commencedHeaderRow = sheet.getRow(currentRow);
        commencedHeaderRow.values = commencedHeaders;
        commencedHeaderRow.eachCell((cell) => {
          cell.font = tableHeaderFont;
          cell.alignment = centerAlignment;
          cell.border = thinBorder;
          cell.fill = lightGrayFill;
        });
        commencedHeaderRow.height = 25;
        currentRow++;

        let totalCommencedMembers = 0;
        let totalCommencedValue = 0;

        data.commencementGroup
          .sort(
            (a, b) =>
              moment(a.commencement_date).valueOf() -
              moment(b.commencement_date).valueOf(),
          )
          .forEach((item) => {
            const row = sheet.getRow(currentRow);
            row.values = [
              item.commencement_date
                ? new Date(item.commencement_date).toLocaleDateString("en-GB")
                : "",
              item.active_status || "",
              item.chit_id || "",
              Helpers.priceFormate(item.monthly_due) || "",
              item.member || "",
              Helpers.priceFormate(item.amount) || 0,
            ];
            row.eachCell((cell) => {
              cell.alignment = centerAlignment;
              cell.border = thinBorder;
            });
            totalCommencedMembers += parseInt(item.member || 0);
            totalCommencedValue += parseFloat(item.amount || 0);
            currentRow++;
          });

        // Total row for Commenced Groups
        sheet.mergeCells(`A${currentRow}:D${currentRow}`);
        sheet.getCell(`A${currentRow}`).value = "";
        sheet.mergeCells(`E${currentRow}:F${currentRow}`);
        sheet.getCell(`E${currentRow}`).value =
          `Total Members: ${totalCommencedMembers} | Total Value: ₹${totalCommencedValue.toLocaleString("en-IN")}`;
        sheet.getCell(`E${currentRow}`).font = totalRowFont;
        sheet.getCell(`E${currentRow}`).alignment = centerAlignment;
        sheet.getCell(`A${currentRow}`).border = thinBorder;
        sheet.getCell(`D${currentRow}`).border = thinBorder;
        sheet.getCell(`E${currentRow}`).border = thinBorder;
        sheet.getCell(`F${currentRow}`).border = thinBorder;
        sheet.getRow(currentRow).fill = lightGrayFill;
        currentRow += 2; // Space after table
      } else {
        sheet.mergeCells(`A${currentRow}:H${currentRow}`);
        sheet.getCell(`A${currentRow}`).value = "No records available.";
        sheet.getCell(`A${currentRow}`).alignment = centerAlignment;
        sheet.getCell(`A${currentRow}`).font = { italic: true };
        currentRow += 2;
      }

      /* ---------- COLUMN WIDTH ---------- */
      sheet.columns = [
        { width: 22 }, // Date
        { width: 25 }, // Groups/Chit ID
        { width: 20 }, // Monthly Subscription
        { width: 15 }, // Members
        { width: 18 }, // Status
        { width: 20 }, // Chit Value
        { width: 10 }, // Extra space
        { width: 10 }, // Extra space
      ];

      const buffer = await workbook.xlsx.writeBuffer();
      const blob = new Blob([buffer], {
        type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      });

      const filename = "Budget_Report.xlsx";

      if (returnBlob) {
        return {
          success: true,
          data: {
            blob,
            type: "xlsx",
            filename,
          },
        };
      }

      return {
        success: true,
        type: "file",
        data: {
          blob,
          filename,
        },
      };
    } catch (error) {
      console.error("Failed to generate Budget Excel:", error);
      throw new Error("Failed to generate Budget Excel: " + error.message);
    }
  }

  static async generateCommencedGroupsReport(
    formData,
    exportType,
    returnBlob = false,
  ) {
    if (!formData?.branch || formData?.branch.trim() === "") {
      throw new Error("Branch is required");
    } else if (!formData.from_date) {
      throw new Error("From Date is required");
    } else if (!formData.to_date) {
      throw new Error("To Date is required");
    }
    try {
      const baseUrl = getApiBaseUrl();
      const formatDate = (date) => {
        if (!date) return "";
        return new Date(date).toISOString().split("T")[0];
      };

      const loggedInBranch = cookies.get("branch");
      const HEAD_OFFICE_BRANCHES = ["Head Office", "Mayiladuturai"];
      const branch = HEAD_OFFICE_BRANCHES.includes(loggedInBranch)
        ? formData?.branch === "Head Office"
          ? "All"
          : formData?.branch
        : loggedInBranch;

      const params = new URLSearchParams({
        branch: branch,
        from_date: moment(formData.from_date).format("YYYY-MM-DD"),
        to_date: moment(formData.to_date).format("YYYY-MM-DD"),
        export_type: exportType === "PDF" ? "pdf" : "excel",
      });

      const apiUrl = `${baseUrl}/groupReport?${params.toString()}`;

      const loggedEmpID = cookies.get("emp_id");
      const response = await fetch(apiUrl, {
        method: "GET",
        headers: {
          "Employee-ID": loggedEmpID,
        },
      });
      if (!response.ok) {
        throw new Error("Failed to fetch Budget Report data");
      }

      const json = await response.json();
      if (!json.data || json.data.length === 0) {
        throw new Error("No data found for selected date range");
      }

      // ---------- PDF ----------
      if (exportType === "PDF") {
        try {
          const html = await generateCommencedReport(json?.data, formData);

          await loadScript(
            "https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js",
          );
          await loadScript(
            "https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js",
          );
          await loadScript(
            "https://cdnjs.cloudflare.com/ajax/libs/jspdf-autotable/3.8.2/jspdf.plugin.autotable.min.js",
          );
          await new Promise((resolve) => setTimeout(resolve, 200));

          if (!window.html2canvas || !window.jspdf)
            throw new Error("Required libraries failed to load");

          if (typeof window.jspdf.jsPDF.API.autoTable !== "function")
            throw new Error("autoTable plugin failed to attach to jsPDF");

          const iframe = document.createElement("iframe");
          iframe.style.cssText = `
          position: absolute;
          left: -9999px;
          top: -9999px;
          width: 1400px;
          height: auto;
          border: none;
          visibility: hidden;
        `;
          document.body.appendChild(iframe);

          const iframeDoc =
            iframe.contentDocument || iframe.contentWindow.document;
          iframeDoc.open();
          iframeDoc.write(html);
          iframeDoc.close();

          await new Promise((resolve) => setTimeout(resolve, 1500));

          const tableEl = iframeDoc.getElementById("collectionTable");

          if (!tableEl) {
            document.body.removeChild(iframe);
            throw new Error(
              'Table with id "collectionTable" not found in template',
            );
          }

          const headerCells = Array.from(
            tableEl.querySelectorAll(
              "thead tr:last-child th, thead tr:last-child td",
            ),
          );
          const tableHeaders = headerCells.map((th) => th.textContent.trim());

          const bodyRows = Array.from(tableEl.querySelectorAll("tbody tr"));
          const tableBody = bodyRows.map((tr) =>
            Array.from(tr.querySelectorAll("td")).map((td) =>
              td.textContent.trim(),
            ),
          );

          // ── ✅ FIX applied here ──────────────────────────────────────
          let headerImgData = null;
          let headerImgRatio = 1;
          const headerContainer = iframeDoc.createElement("div");
          Array.from(iframeDoc.body.childNodes).forEach((node) => {
            if (node === tableEl || node.contains?.(tableEl)) return;
            headerContainer.appendChild(node.cloneNode(true));
          });

          if (headerContainer.childNodes.length) {
            const tempWrapper = iframeDoc.createElement("div");
            tempWrapper.style.cssText =
              "position:absolute; top:-99999px; left:0; width:1400px; background:#ffffff;";
            tempWrapper.appendChild(headerContainer);
            iframeDoc.body.appendChild(tempWrapper);

            const headerCanvas = await window.html2canvas(tempWrapper, {
              scale: window.devicePixelRatio > 2 ? 2 : 3,
              useCORS: true,
              allowTaint: true,
              backgroundColor: "#ffffff",
              logging: false,
            });

            headerImgData = headerCanvas.toDataURL("image/png");
            headerImgRatio = headerCanvas.height / headerCanvas.width;

            iframeDoc.body.removeChild(tempWrapper);
          }
          // ── end fix ──────────────────────────────────────────────────

          document.body.removeChild(iframe);

          const { jsPDF } = window.jspdf;
          const pdf = new jsPDF({
            orientation: "landscape",
            unit: "px",
            format: [PAGE_W, PAGE_H],
          });

          const ROWS_PER_PAGE = 50;
          const margin = { top: 24, left: 24, right: 24, bottom: 24 };

          let startY = margin.top;

          if (headerImgData) {
            const headerImgWidth = PAGE_W - margin.left - margin.right;
            const headerImgHeight = headerImgWidth * headerImgRatio;
            pdf.addImage(
              headerImgData,
              "PNG",
              margin.left,
              startY,
              headerImgWidth,
              headerImgHeight,
              undefined,
              "FAST",
            );
            startY += headerImgHeight + 16;
          }

          const rowChunks = [];
          for (let i = 0; i < tableBody.length; i += ROWS_PER_PAGE) {
            rowChunks.push(tableBody.slice(i, i + ROWS_PER_PAGE));
          }

          if (rowChunks.length === 0) {
            rowChunks.push([]);
          }

          rowChunks.forEach((chunk, chunkIndex) => {
            pdf.autoTable({
              head: [tableHeaders],
              body: chunk,
              startY: chunkIndex === 0 ? startY : margin.top,
              margin: {
                left: margin.left,
                right: margin.right,
                bottom: margin.bottom,
              },
              startNewPage: chunkIndex > 0,
              styles: {
                fontSize: 7.5,
                cellPadding: 4,
                overflow: "linebreak",
              },
              headStyles: {
                fillColor: [230, 230, 230],
                textColor: [0, 0, 0],
                fontStyle: "bold",
                fontSize: 7.5,
              },
              didDrawPage: () => {
                const pageCount = pdf.internal.getNumberOfPages();
                pdf.setFontSize(8);
                pdf.text(
                  `Page ${pageCount}`,
                  PAGE_W - margin.right - 40,
                  PAGE_H - 10,
                );
              },
            });

            if (chunkIndex < rowChunks.length - 1) {
              pdf.addPage();
            }
          });

          if (returnBlob) {
            const blob = pdf.output("blob");
            return { success: true, data: { blob, type: "pdf" } };
          }

          pdf.save(`commenced-group-${Date.now()}.pdf`);
          return { success: true };
        } catch (err) {
          console.error("PDF generation failed:", err.message);
          console.error(err.stack);
          return { success: false, error: err.message };
        }
      }

      // ---------- EXCEL ----------
      if (exportType === "XLS") {
        return await generateCommencedGroupsExcel(
          json.data,
          formData,
          returnBlob,
        );
      }
    } catch (error) {
      console.error("Budget report error:", error);
      return { success: false, error: error.message };
    }
  }

  static async generateClosedGroupsReport(
    formData,
    exportType,
    returnBlob = false,
  ) {
    if (!formData?.branch || formData?.branch.trim() === "") {
      throw new Error("Branch is required");
    } else if (!formData.from_date) {
      throw new Error("From Date is required");
    } else if (!formData.to_date) {
      throw new Error("To Date is required");
    }
    try {
      const baseUrl = getApiBaseUrl();
      const formatDate = (date) => {
        if (!date) return "";
        return new Date(date).toISOString().split("T")[0];
      };

      const loggedInBranch = cookies.get("branch");
      const HEAD_OFFICE_BRANCHES = ["Head Office", "Mayiladuturai"];
      const branch = HEAD_OFFICE_BRANCHES.includes(loggedInBranch)
        ? formData?.branch === "Head Office"
          ? "All"
          : formData?.branch
        : loggedInBranch;

      const params = new URLSearchParams({
        branch: branch,
        from_date: moment(formData.from_date).format("YYYY-MM-DD"),
        to_date: moment(formData.to_date).format("YYYY-MM-DD"),
        export_type: exportType === "PDF" ? "pdf" : "excel",
      });

      const apiUrl = `${baseUrl}/groupReport?${params.toString()}`;

      const loggedEmpID = cookies.get("emp_id");
      const response = await fetch(apiUrl, {
        method: "GET",
        headers: {
          "Employee-ID": loggedEmpID,
        },
      });
      if (!response.ok) {
        throw new Error("Failed to fetch Budget Report data");
      }

      const json = await response.json();
      if (!json.data || json.data.length === 0) {
        throw new Error("No data found for selected date range");
      }

      // ---------- PDF ----------
      if (exportType === "PDF") {
        try {
          const html = await generateClosedReport(json?.data, formData);

          await loadScript(
            "https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js",
          );
          await loadScript(
            "https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js",
          );
          await loadScript(
            "https://cdnjs.cloudflare.com/ajax/libs/jspdf-autotable/3.8.2/jspdf.plugin.autotable.min.js",
          );
          await new Promise((resolve) => setTimeout(resolve, 200));

          if (!window.html2canvas || !window.jspdf)
            throw new Error("Required libraries failed to load");

          if (typeof window.jspdf.jsPDF.API.autoTable !== "function")
            throw new Error("autoTable plugin failed to attach to jsPDF");

          const iframe = document.createElement("iframe");
          iframe.style.cssText = `
          position: absolute;
          left: -9999px;
          top: -9999px;
          width: 1400px;
          height: auto;
          border: none;
          visibility: hidden;
        `;
          document.body.appendChild(iframe);

          const iframeDoc =
            iframe.contentDocument || iframe.contentWindow.document;
          iframeDoc.open();
          iframeDoc.write(html);
          iframeDoc.close();

          await new Promise((resolve) => setTimeout(resolve, 1500));

          const tableEl = iframeDoc.getElementById("collectionTable");

          if (!tableEl) {
            document.body.removeChild(iframe);
            throw new Error(
              'Table with id "collectionTable" not found in template',
            );
          }

          const headerCells = Array.from(
            tableEl.querySelectorAll(
              "thead tr:last-child th, thead tr:last-child td",
            ),
          );
          const tableHeaders = headerCells.map((th) => th.textContent.trim());

          const bodyRows = Array.from(tableEl.querySelectorAll("tbody tr"));
          const tableBody = bodyRows.map((tr) =>
            Array.from(tr.querySelectorAll("td")).map((td) =>
              td.textContent.trim(),
            ),
          );

          // ── ✅ FIX applied here ──────────────────────────────────────
          let headerImgData = null;
          let headerImgRatio = 1;
          const headerContainer = iframeDoc.createElement("div");
          Array.from(iframeDoc.body.childNodes).forEach((node) => {
            if (node === tableEl || node.contains?.(tableEl)) return;
            headerContainer.appendChild(node.cloneNode(true));
          });

          if (headerContainer.childNodes.length) {
            const tempWrapper = iframeDoc.createElement("div");
            tempWrapper.style.cssText =
              "position:absolute; top:-99999px; left:0; width:1400px; background:#ffffff;";
            tempWrapper.appendChild(headerContainer);
            iframeDoc.body.appendChild(tempWrapper);

            const headerCanvas = await window.html2canvas(tempWrapper, {
              scale: window.devicePixelRatio > 2 ? 2 : 3,
              useCORS: true,
              allowTaint: true,
              backgroundColor: "#ffffff",
              logging: false,
            });

            headerImgData = headerCanvas.toDataURL("image/png");
            headerImgRatio = headerCanvas.height / headerCanvas.width;

            iframeDoc.body.removeChild(tempWrapper);
          }
          // ── end fix ──────────────────────────────────────────────────

          document.body.removeChild(iframe);

          const { jsPDF } = window.jspdf;
          const pdf = new jsPDF({
            orientation: "landscape",
            unit: "px",
            format: [PAGE_W, PAGE_H],
          });

          const ROWS_PER_PAGE = 50;
          const margin = { top: 24, left: 24, right: 24, bottom: 24 };

          let startY = margin.top;

          if (headerImgData) {
            const headerImgWidth = PAGE_W - margin.left - margin.right;
            const headerImgHeight = headerImgWidth * headerImgRatio;
            pdf.addImage(
              headerImgData,
              "PNG",
              margin.left,
              startY,
              headerImgWidth,
              headerImgHeight,
              undefined,
              "FAST",
            );
            startY += headerImgHeight + 16;
          }

          const rowChunks = [];
          for (let i = 0; i < tableBody.length; i += ROWS_PER_PAGE) {
            rowChunks.push(tableBody.slice(i, i + ROWS_PER_PAGE));
          }

          if (rowChunks.length === 0) {
            rowChunks.push([]);
          }

          rowChunks.forEach((chunk, chunkIndex) => {
            pdf.autoTable({
              head: [tableHeaders],
              body: chunk,
              startY: chunkIndex === 0 ? startY : margin.top,
              margin: {
                left: margin.left,
                right: margin.right,
                bottom: margin.bottom,
              },
              startNewPage: chunkIndex > 0,
              styles: {
                fontSize: 7.5,
                cellPadding: 4,
                overflow: "linebreak",
              },
              headStyles: {
                fillColor: [230, 230, 230],
                textColor: [0, 0, 0],
                fontStyle: "bold",
                fontSize: 7.5,
              },
              didDrawPage: () => {
                const pageCount = pdf.internal.getNumberOfPages();
                pdf.setFontSize(8);
                pdf.text(
                  `Page ${pageCount}`,
                  PAGE_W - margin.right - 40,
                  PAGE_H - 10,
                );
              },
            });

            if (chunkIndex < rowChunks.length - 1) {
              pdf.addPage();
            }
          });

          if (returnBlob) {
            const blob = pdf.output("blob");
            return { success: true, data: { blob, type: "pdf" } };
          }

          pdf.save(`closed-group-${Date.now()}.pdf`);
          return { success: true };
        } catch (err) {
          console.error("PDF generation failed:", err.message);
          console.error(err.stack);
          return { success: false, error: err.message };
        }
      }

      // ---------- EXCEL ----------
      if (exportType === "XLS") {
        return await generateClosedGroupsExcel(json.data, formData, returnBlob);
      }
    } catch (error) {
      console.error("Budget report error:", error);
      return { success: false, error: error.message };
    }
  }

  static async generatedFutureClosedGroupReport(
    formData,
    exportType,
    returnBlob = false,
  ) {
    try {
      if (!formData.date) {
        throw new Error("Date is required");
      }

      const baseUrl = getApiBaseUrl();
      const formatDate = (d) => {
        if (!d) return d;
        const date = new Date(d);
        if (isNaN(date.getTime())) return d;
        const y = date.getFullYear();
        const m = String(date.getMonth() + 1).padStart(2, "0");
        const day = String(date.getDate()).padStart(2, "0");
        return `${y}-${m}-${day}`;
      };

      const loggedInBranch = cookies.get("branch");
      const HEAD_OFFICE_BRANCHES = ["Head Office", "Mayiladuturai"];
      const branch = HEAD_OFFICE_BRANCHES.includes(loggedInBranch)
        ? formData?.branch === "Head Office"
          ? "All"
          : formData?.branch
        : loggedInBranch;

      const params = new URLSearchParams({
        branch: branch,
        date: formatDate(formData.date),
        export_type: exportType === "PDF" ? "pdf" : "excel",
      });

      const apiUrl = `${baseUrl}/futureCloseReport?${params.toString()}`;
      const loggedEmpID = cookies.get("emp_id");
      const res = await fetch(apiUrl, {
        method: "GET",
        headers: {
          "Employee-ID": loggedEmpID,
        },
      });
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

        if (returnBlob) {
          return {
            success: true,
            data: { html: html, type: "html" },
          };
        }

        // Generate filename
        const date = formatDate(formData.date).replace(/\//g, "-");
        // const branch = (formData.branch || "Mayiladuturai_Head_Office").replace(
        //   /\s+/g,
        //   "_",
        // );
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
        return await generateFutureClosedGroupExcel(json, formData, returnBlob);
      }

      return { success: true };
    } catch (err) {
      console.error("Future Closed Group report error:", err);
      return { success: false, error: err.message };
    }
  }

  static async generateIndividualCanvasserReport(
    formData,
    exportType,
    returnBlob = false,
  ) {
    const baseUrl = getApiBaseUrl();

    try {
      if (!formData.from_date) {
        throw new Error("From Date is required");
      } else if (!formData.to_date) {
        throw new Error("To Date is required");
      }

      const formatDate = (d) => {
        if (!d) return d;
        const date = new Date(d);
        if (isNaN(date.getTime())) return d;
        const y = date.getFullYear();
        const m = String(date.getMonth() + 1).padStart(2, "0");
        const day = String(date.getDate()).padStart(2, "0");
        return `${y}-${m}-${day}`;
      };

      const loggedInBranch = cookies.get("branch");
      const HEAD_OFFICE_BRANCHES = ["Mayiladuturai", "Head Office"];
      const branch = HEAD_OFFICE_BRANCHES.includes(loggedInBranch)
        ? formData?.branch === "Head Office"
          ? "All"
          : formData?.branch
        : loggedInBranch;
      const refCode = formData.ref_code?.split(" ").pop() || "";
      const applicationBranch = formData?.applicant_branch || "All";
      const params = new URLSearchParams({
        branch: branch,
        ref_code: refCode || "",
        applicant_branch: applicationBranch,
        from_date: formatDate(formData.from_date),
        to_date: formatDate(formData.to_date),
        status_filter:
          formData.status_filter === "All" ? "lets_start" : "started_completed",
      });

      const apiUrl = `${baseUrl}/individualCanvasserReport?${params.toString()}`;

      const loggedEmpID = cookies.get("emp_id");
      const res = await fetch(apiUrl, {
        method: "GET",
        headers: {
          "Employee-ID": loggedEmpID,
        },
      });

      if (!res.ok) {
        throw new Error(`Network response ${res.status}`);
      }
      const json = await res.json();

      if (!json || !Array.isArray(json.data)) {
        throw new Error("No data found for selected filters");
      }

      if (exportType === "PDF") {
        try {
          // Template is async (base64 logo conversion)
          const html = await generateIndividualCanvasserReport(json, formData);

          // ── Load libraries ───────────────────────────────────────────
          await loadScript(
            "https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js",
          );
          await loadScript(
            "https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js",
          );
          await loadScript(
            "https://cdnjs.cloudflare.com/ajax/libs/jspdf-autotable/3.8.2/jspdf.plugin.autotable.min.js",
          );
          await new Promise((resolve) => setTimeout(resolve, 200));

          if (!window.html2canvas || !window.jspdf)
            throw new Error("Required libraries failed to load");

          if (typeof window.jspdf.jsPDF.API.autoTable !== "function")
            throw new Error("autoTable plugin failed to attach to jsPDF");

          // ── iframe: render full HTML so we can read the real table rows ──
          const iframe = document.createElement("iframe");
          iframe.style.cssText = `
          position: absolute;
          left: -9999px;
          top: -9999px;
          width: 1400px;
          height: auto;
          border: none;
          visibility: hidden;
        `;
          document.body.appendChild(iframe);

          const iframeDoc =
            iframe.contentDocument || iframe.contentWindow.document;
          iframeDoc.open();
          iframeDoc.write(html);
          iframeDoc.close();

          // Wait for render — large datasets need more time
          await new Promise((resolve) => setTimeout(resolve, 1500));

          const tableEl = iframeDoc.getElementById("collectionTable");

          if (!tableEl) {
            document.body.removeChild(iframe);
            throw new Error(
              'Table with id "collectionTable" not found in template',
            );
          }

          // ── Extract headers + rows directly from the DOM (no canvas involved) ──
          const headerCells = Array.from(
            tableEl.querySelectorAll(
              "thead tr:last-child th, thead tr:last-child td",
            ),
          );
          const tableHeaders = headerCells.map((th) => th.textContent.trim());

          const bodyRows = Array.from(tableEl.querySelectorAll("tbody tr"));
          const tableBody = bodyRows.map((tr) =>
            Array.from(tr.querySelectorAll("td")).map((td) =>
              td.textContent.trim(),
            ),
          );

          let headerImgData = null;
          let headerImgRatio = 1;
          const headerContainer = iframeDoc.createElement("div");

          // ✅ FIX: was querying `.page` which doesn't exist in this template —
          // iterate iframeDoc.body's direct children instead (header-row, rule,
          // meta, section-title — everything before the table).
          Array.from(iframeDoc.body.childNodes).forEach((node) => {
            if (node === tableEl || node.contains?.(tableEl)) return;
            headerContainer.appendChild(node.cloneNode(true));
          });

          if (headerContainer.childNodes.length) {
            const tempWrapper = iframeDoc.createElement("div");
            tempWrapper.style.cssText =
              "position:absolute; top:-99999px; left:0; width:1400px; background:#ffffff;";
            tempWrapper.appendChild(headerContainer);
            iframeDoc.body.appendChild(tempWrapper);

            const headerCanvas = await window.html2canvas(tempWrapper, {
              scale: window.devicePixelRatio > 2 ? 2 : 3,
              useCORS: true,
              allowTaint: true,
              backgroundColor: "#ffffff",
              logging: false,
            });

            headerImgData = headerCanvas.toDataURL("image/png");
            headerImgRatio = headerCanvas.height / headerCanvas.width;

            iframeDoc.body.removeChild(tempWrapper);
          }

          document.body.removeChild(iframe);

          // ── Build PDF with autoTable, 50 rows per page ────────────
          const { jsPDF } = window.jspdf;
          const pdf = new jsPDF({
            orientation: "landscape",
            unit: "px",
            format: [PAGE_W, PAGE_H],
          });

          const ROWS_PER_PAGE = 50;
          const margin = { top: 24, left: 24, right: 24, bottom: 24 };

          let startY = margin.top;

          if (headerImgData) {
            const headerImgWidth = PAGE_W - margin.left - margin.right;
            const headerImgHeight = headerImgWidth * headerImgRatio;
            pdf.addImage(
              headerImgData,
              "PNG",
              margin.left,
              startY,
              headerImgWidth,
              headerImgHeight,
              undefined,
              "FAST",
            );
            startY += headerImgHeight + 16;
          }

          const rowChunks = [];
          for (let i = 0; i < tableBody.length; i += ROWS_PER_PAGE) {
            rowChunks.push(tableBody.slice(i, i + ROWS_PER_PAGE));
          }

          if (rowChunks.length === 0) {
            rowChunks.push([]);
          }

          rowChunks.forEach((chunk, chunkIndex) => {
            pdf.autoTable({
              head: [tableHeaders],
              body: chunk,
              startY: chunkIndex === 0 ? startY : margin.top,
              margin: {
                left: margin.left,
                right: margin.right,
                bottom: margin.bottom,
              },
              startNewPage: chunkIndex > 0,
              styles: {
                fontSize: 7.5,
                cellPadding: 4,
                overflow: "linebreak",
              },
              headStyles: {
                fillColor: [230, 230, 230],
                textColor: [0, 0, 0],
                fontStyle: "bold",
                fontSize: 7.5,
              },
              didDrawPage: () => {
                const pageCount = pdf.internal.getNumberOfPages();
                pdf.setFontSize(8);
                pdf.text(
                  `Page ${pageCount}`,
                  PAGE_W - margin.right - 40,
                  PAGE_H - 10,
                );
              },
            });

            if (chunkIndex < rowChunks.length - 1) {
              pdf.addPage();
            }
          });

          // ✅ Preview — return blob
          if (returnBlob) {
            const blob = pdf.output("blob");
            return { success: true, data: { blob, type: "pdf" } };
          }

          // ✅ Export — direct save
          pdf.save(`Individual_Canvasser_Report-${Date.now()}.pdf`);
          return { success: true };
        } catch (err) {
          console.error("PDF generation failed:", err.message);
          console.error(err.stack);
          return { success: false, error: err.message };
        }
      }

      if (exportType === "XLS") {
        return await this.generateIndividualCanvasserExcel(
          json.data,
          formData,
          returnBlob,
        );
      }

      return { success: true };
    } catch (error) {
      console.error("Individual Canvasser report error:", error);
      return { success: false, error: error.message };
    }
  }

  static async generateIndividualCanvasserExcel(
    data,
    formData,
    returnBlob = false,
  ) {
    try {
      if (!Array.isArray(data)) {
        throw new Error("Invalid API response format");
      }

      const workbook = new ExcelJS.Workbook();
      const sheet = workbook.addWorksheet("Individual Report", {
        pageSetup: { paperSize: 9, orientation: "landscape", fitToPage: true },
      });

      const headers = [
        "S.No",
        "Branch",
        "Canvasser Name",
        "Chit ID",
        "Chit Value",
        "Total Months",
        "Lot No",
        "Subscriber Name",
        "Prized",
        "Surety Type",
        "Status",
        "Applicant Status",
        "Phone Number",
        "Group Status",
        "Date of joining",
      ];

      sheet.columns = [
        { width: 6 }, // S.No
        { width: 18 }, // Chit ID
        { width: 15 }, // Chit Value
        { width: 10 }, // Duration
        { width: 10 }, // Lot No
        { width: 16 }, // Branch
        { width: 12 }, // Prized
        { width: 16 }, // Surety Type
        { width: 14 }, // Status
        { width: 12 }, // Arrear
        { width: 22 }, // Subscriber Name
        { width: 20 }, // DOB
      ];
      const formatDate = (d) => {
        if (!d) return d;

        const date = new Date(d);
        if (isNaN(date.getTime())) return d;

        const day = String(date.getDate()).padStart(2, "0");
        const month = String(date.getMonth() + 1).padStart(2, "0");
        const year = date.getFullYear();

        return `${day}-${month}-${year}`;
      };
      const totalCols = headers.length;
      let r = 1;

      // ── LOGO + COMPANY NAME HEADER ──────────────────────────────────
      const imageBuffer = await getImageBuffer(logoImage);
      let logoRowSpan = 0;

      if (imageBuffer) {
        const imageId = workbook.addImage({
          buffer: imageBuffer,
          extension: "png",
        });
        // Place logo in top-left, spanning a few rows tall
        sheet.addImage(imageId, {
          tl: { col: 0.1, row: 0.1 },
          ext: { width: 60, height: 60 },
        });
        logoRowSpan = 3; // reserve 3 rows of height for the logo
      }

      sheet.mergeCells(`B${r}:${sheet.getColumn(totalCols).letter}${r}`);
      sheet.getCell(`B${r}`).value =
        "THE MAYAVARAM FINANCIAL CHIT CORPORATION LIMITED";
      sheet.getCell(`B${r}`).font = { bold: true, size: 14 };
      sheet.getCell(`B${r}`).alignment = {
        horizontal: "center",
        vertical: "middle",
      };
      sheet.getRow(r).height = 20;
      r++;

      sheet.mergeCells(`B${r}:${sheet.getColumn(totalCols).letter}${r}`);
      sheet.getCell(`B${r}`).value =
        "13 - A1, Cutchery Road, MAYILADUTURAI - 609 001, Tamil Nadu";
      sheet.getCell(`B${r}`).font = { size: 10 };
      sheet.getCell(`B${r}`).alignment = {
        horizontal: "center",
        vertical: "middle",
      };
      sheet.getRow(r).height = 18;
      r++;

      sheet.mergeCells(`B${r}:${sheet.getColumn(totalCols).letter}${r}`);
      sheet.getCell(`B${r}`).value =
        "LEDGER TO BE MAINTAINED UNDER SECTION 23 OF THE CHIT FUNDS ACT 1982 (ACT 40/82) AND RULE 25 OF THE TAMILNADU CHIT FUNDS RULES 1984";
      sheet.getCell(`B${r}`).font = { size: 9, italic: true };
      sheet.getCell(`B${r}`).alignment = {
        horizontal: "center",
        vertical: "middle",
        wrapText: true,
      };
      sheet.getRow(r).height = 18;
      r++;

      // Make sure the logo has enough vertical room even if text rows above were short
      r = Math.max(r, logoRowSpan + 1);
      r++;

      // ── META INFO (Branch / From Date / To Date / Ref Code) ────────
      sheet.mergeCells(`A${r}:${sheet.getColumn(totalCols).letter}${r}`);
      sheet.getCell(`A${r}`).value = {
        richText: [
          { text: "Branch: ", font: { bold: true, size: 10 } },
          {
            text: `${formData.branch || "Head Office"}    `,
            font: { size: 10 },
          },
          { text: "From Date: ", font: { bold: true, size: 10 } },
          {
            text: `${formatDate(formData.from_date || "-")}    `,
            font: { size: 10 },
          },
          { text: "To Date: ", font: { bold: true, size: 10 } },
          {
            text: `${formatDate(formData.to_date || "-")}    `,
            font: { size: 10 },
          },
          { text: "Reference Code: ", font: { bold: true, size: 10 } },
          { text: `${formData.ref_code || "-"}`, font: { size: 10 } },
        ],
      };
      r += 2;

      // ── SECTION TITLE ─────────────────────────────────────────────
      sheet.mergeCells(`A${r}:${sheet.getColumn(totalCols).letter}${r}`);
      sheet.getCell(`A${r}`).value = "INDIVIDUAL CANVASSER REPORT";
      sheet.getCell(`A${r}`).font = { bold: true, size: 12 };
      sheet.getCell(`A${r}`).alignment = { horizontal: "center" };
      sheet.getCell(`A${r}`).fill = {
        type: "pattern",
        pattern: "solid",
        fgColor: { argb: "FFECEFF1" },
      };
      r += 2;

      // ── TABLE HEADER ─────────────────────────────────────────────
      const headerRow = sheet.getRow(r);
      headers.forEach((h, i) => {
        const cell = headerRow.getCell(i + 1);
        cell.value = h;
        cell.font = { bold: true, size: 10.5 };
        cell.alignment = { horizontal: "center", vertical: "middle" };
        cell.fill = {
          type: "pattern",
          pattern: "solid",
          fgColor: { argb: "FFCFD8DC" },
        };
        cell.border = {
          top: { style: "thin" },
          bottom: { style: "thin" },
          left: { style: "thin" },
          right: { style: "thin" },
        };
      });
      headerRow.height = 20;
      r++;

      // ── TABLE ROWS ───────────────────────────────────────────────
      let totalArrears = 0;
      data.forEach((item, index) => {
        const dataRow = sheet.getRow(r);
        const values = [
          index + 1,
          item.branch || "-",
          item.canvasser_name || "-",
          item.chit_id || "-",
          item.amount || "-",
          item.duration || "-",
          item.lot_no || "-",
          item.full_name || "-",
          item.is_auction_winner ? "Winner" : "Non-Winner",
          item.surety_type || "-",
          item.app_status || "-",
          item.applicant_status || "-",
          item.mobile_no || "-",
          item.group_status || "-",
          moment(item.createdAt).format("DD-MM-YYYY") || "-",
        ];

        values.forEach((v, idx) => {
          const cell = dataRow.getCell(idx + 1);
          cell.value = v;
          cell.font = { size: 10 };
          cell.alignment = { horizontal: "center", vertical: "middle" };
          cell.border = {
            top: { style: "thin", color: { argb: "FFB9C0CC" } },
            bottom: { style: "thin", color: { argb: "FFB9C0CC" } },
            left: { style: "thin", color: { argb: "FFB9C0CC" } },
            right: { style: "thin", color: { argb: "FFB9C0CC" } },
          };
          if (idx === 7) cell.numFmt = "₹#,##0"; // Arrear column
        });
        r++;
      });

      // ── TOTAL ROW ────────────────────────────────────────────────
      const totalRow = sheet.getRow(r);
      sheet.mergeCells(`A${r}:G${r}`);
      sheet.getCell(`A${r}`).font = { bold: true, size: 10.5 };
      sheet.getCell(`A${r}`).alignment = { horizontal: "right" };
      sheet.getCell(`A${r}`).fill = {
        type: "pattern",
        pattern: "solid",
        fgColor: { argb: "FFEEF6EE" },
      };

      // const totalValCell = totalRow.getCell(8);
      // totalValCell.value = totalArrears;
      // totalValCell.numFmt = "₹#,##0";
      // totalValCell.font = { bold: true, size: 10.5 };
      // totalValCell.alignment = { horizontal: "center" };
      // totalValCell.fill = {
      //   type: "pattern",
      //   pattern: "solid",
      //   fgColor: { argb: "FFEEF6EE" },
      // };

      sheet.getCell(`I${r}`).fill = {
        type: "pattern",
        pattern: "solid",
        fgColor: { argb: "FFEEF6EE" },
      };

      // ── OUTPUT ───────────────────────────────────────────────────
      const buffer = await workbook.xlsx.writeBuffer();
      const blob = new Blob([buffer], {
        type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      });

      const filename = "Individual_Canvasser_Report.xlsx";

      if (returnBlob) {
        return { success: true, data: { blob, type: "xlsx", filename } };
      }

      const link = document.createElement("a");
      link.href = URL.createObjectURL(blob);
      link.download = filename;
      link.click();
      URL.revokeObjectURL(link.href);

      return { success: true };
    } catch (error) {
      console.error("Individual Canvasser Excel report error:", error);
      return { success: false, error: error.message };
    }
  }
  static async generateRetentionListReport(
    formData,
    exportType,
    returnBlob = false,
  ) {
    try {
      const baseUrl = getApiBaseUrl();

      const formatDate = (d) => {
        if (!d) return d;
        const date = new Date(d);
        if (isNaN(date.getTime())) return d;
        const y = date.getFullYear();
        const m = String(date.getMonth() + 1).padStart(2, "0");
        const day = String(date.getDate()).padStart(2, "0");
        return `${y}-${m}-${day}`;
      };

      const loggedInBranch = cookies.get("branch");
      const HEAD_OFFICE_BRANCHES = ["Head Office", "Mayiladuturai"];
      const branch = HEAD_OFFICE_BRANCHES.includes(loggedInBranch)
        ? formData?.branch === "Head Office"
          ? "All"
          : formData?.branch
        : loggedInBranch;

      const params = new URLSearchParams({
        branch: branch,
      });

      const url = `${baseUrl}/retentionList?${params.toString()}`;

      const loggedEmpID = cookies.get("emp_id");
      const response = await fetch(url, {
        method: "GET",
        headers: {
          "Employee-ID": loggedEmpID,
        },
      });

      const json = await response.json();

      if (!json?.data) {
        alert("No data found");
        return;
      }

      if (exportType === "PDF") {
        const html = generateRetentionListReport(json, formData);

        if (returnBlob) {
          return {
            success: true,
            data: { html: html, type: "html" },
          };
        }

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
        return await generateRetentionListExcel(
          json.data,
          formData,
          returnBlob,
        );
      }
    } catch (error) {
      console.error("Retention report error:", error);
    }
  }
  static async generateSubscribersAddressListReport(
    formData,
    exportType,
    returnBlob = false,
  ) {
    try {
      if (!formData.chit_id) {
        throw new Error("Chit Id is required");
      }
      const baseUrl = getApiBaseUrl();

      const params = new URLSearchParams({
        chit_id: formData.chit_id,
      });

      const url = `${baseUrl}/subscriberAddressList?${params.toString()}`;

      const loggedEmpID = cookies.get("emp_id");
      const response = await fetch(url, {
        method: "GET",
        headers: {
          "Employee-ID": loggedEmpID,
        },
      });
      const json = await response.json();

      if (!json?.data || !Array.isArray(json.data)) {
        alert("No data found");
        return;
      }

      // ✅ PDF
      if (exportType === "PDF") {
        const html = generateSubscriberAddressList(json.data, formData);

        if (returnBlob) {
          return {
            success: true,
            data: { html: html, type: "html" },
          };
        }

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
        return await generateSubscriberAddressListExcel(
          json.data,
          formData,
          returnBlob,
        );
      }
    } catch (error) {
      console.error("Subscriber Address List error:", error);
      return { success: false };
    }
  }

  static async generatedSubstituteReport(
    formData,
    exportType,
    returnBlob = false,
  ) {
    try {
      const baseUrl = getApiBaseUrl();

      const lotNoOnly = formData.lot_no
        ? formData.lot_no.split(" - (")[0].trim()
        : formData.lot_no;

      const loggedInBranch = cookies.get("branch");
      const HEAD_OFFICE_BRANCHES = ["Head Office", "Mayiladuturai"];
      const branch = HEAD_OFFICE_BRANCHES.includes(loggedInBranch)
        ? formData?.branch === "Head Office"
          ? "All"
          : formData?.branch
        : loggedInBranch;

      const params = new URLSearchParams({
        branch: branch,
        chit_id: formData.chit_id,
        from_date: formatedDate(formData.from_date),
        to_date: formatedDate(formData.to_date),
        type: "substitute",
      });

      const url = `${baseUrl}/substituteandtransferdetailsreport?${params.toString()}`;
      const loggedEmpID = cookies.get("emp_id");
      const response = await fetch(url, {
        method: "GET",
        headers: {
          "Employee-ID": loggedEmpID,
        },
      });

      const json = await response.json();

      // FIX: `json?.data == []` never works (array reference comparison is always
      // false). Use a proper length check instead.
      if (!json?.data || json.data.length === 0) {
        alert("No data found");
        return;
      }

      if (exportType === "PDF") {
        try {
          const html = await generateSubstituteModel(json?.data, formData);

          // ── Load libraries ───────────────────────────────────────────
          await loadScript(
            "https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js",
          );
          await loadScript(
            "https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js",
          );
          await loadScript(
            "https://cdnjs.cloudflare.com/ajax/libs/jspdf-autotable/3.8.2/jspdf.plugin.autotable.min.js",
          );
          await new Promise((resolve) => setTimeout(resolve, 200));

          if (!window.html2canvas || !window.jspdf)
            throw new Error("Required libraries failed to load");

          if (typeof window.jspdf.jsPDF.API.autoTable !== "function")
            throw new Error("autoTable plugin failed to attach to jsPDF");

          // ── iframe: render full HTML so we can read the real table rows ──
          const iframe = document.createElement("iframe");
          iframe.style.cssText = `
          position: absolute;
          left: -9999px;
          top: -9999px;
          width: 1400px;
          height: auto;
          border: none;
          visibility: hidden;
        `;
          document.body.appendChild(iframe);

          const iframeDoc =
            iframe.contentDocument || iframe.contentWindow.document;
          iframeDoc.open();
          iframeDoc.write(html);
          iframeDoc.close();

          // Wait for render — large datasets need more time
          await new Promise((resolve) => setTimeout(resolve, 1500));

          const tableEl = iframeDoc.getElementById("collectionTable");

          if (!tableEl) {
            document.body.removeChild(iframe);
            throw new Error(
              'Table with id "collectionTable" not found in template',
            );
          }

          // ── Extract headers + rows directly from the DOM (no canvas involved) ──
          const headerCells = Array.from(
            tableEl.querySelectorAll(
              "thead tr:last-child th, thead tr:last-child td",
            ),
          );
          const tableHeaders = headerCells.map((th) => th.textContent.trim());

          const bodyRows = Array.from(tableEl.querySelectorAll("tbody tr"));
          const tableBody = bodyRows.map((tr) =>
            Array.from(tr.querySelectorAll("td")).map((td) =>
              td.textContent.trim(),
            ),
          );

          let headerImgData = null;
          let headerImgRatio = 1;
          const headerContainer = iframeDoc.createElement("div");
          Array.from(
            iframeDoc.body.querySelector(".page")?.childNodes || [],
          ).forEach((node) => {
            if (node === tableEl || node.contains?.(tableEl)) return;
            headerContainer.appendChild(node.cloneNode(true));
          });

          if (headerContainer.childNodes.length) {
            const tempWrapper = iframeDoc.createElement("div");
            tempWrapper.style.cssText =
              "position:absolute; top:-99999px; left:0; width:1400px; background:#ffffff;";
            tempWrapper.appendChild(headerContainer);
            iframeDoc.body.appendChild(tempWrapper);

            const headerCanvas = await window.html2canvas(tempWrapper, {
              scale: window.devicePixelRatio > 2 ? 2 : 3,
              useCORS: true,
              allowTaint: true,
              backgroundColor: "#ffffff",
              logging: false,
            });

            headerImgData = headerCanvas.toDataURL("image/png");
            headerImgRatio = headerCanvas.height / headerCanvas.width;

            iframeDoc.body.removeChild(tempWrapper);
          }

          document.body.removeChild(iframe);

          // ── Build PDF with autoTable, 50 rows per page ────────────
          const { jsPDF } = window.jspdf;
          const pdf = new jsPDF({
            orientation: "landscape",
            unit: "px",
            format: [PAGE_W, PAGE_H],
          });

          const ROWS_PER_PAGE = 50;
          const margin = { top: 24, left: 24, right: 24, bottom: 24 };

          let startY = margin.top;

          if (headerImgData) {
            const headerImgWidth = PAGE_W - margin.left - margin.right;
            const headerImgHeight = headerImgWidth * headerImgRatio;
            pdf.addImage(
              headerImgData,
              "PNG",
              margin.left,
              startY,
              headerImgWidth,
              headerImgHeight,
              undefined,
              "FAST",
            );
            startY += headerImgHeight + 16;
          }

          const rowChunks = [];
          for (let i = 0; i < tableBody.length; i += ROWS_PER_PAGE) {
            rowChunks.push(tableBody.slice(i, i + ROWS_PER_PAGE));
          }

          if (rowChunks.length === 0) {
            rowChunks.push([]);
          }

          rowChunks.forEach((chunk, chunkIndex) => {
            pdf.autoTable({
              head: [tableHeaders],
              body: chunk,
              startY: chunkIndex === 0 ? startY : margin.top,
              margin: {
                left: margin.left,
                right: margin.right,
                bottom: margin.bottom,
              },
              startNewPage: chunkIndex > 0,
              styles: {
                fontSize: 7.5,
                cellPadding: 4,
                overflow: "linebreak",
              },
              headStyles: {
                fillColor: [230, 230, 230],
                textColor: [0, 0, 0],
                fontStyle: "bold",
                fontSize: 7.5,
              },
              didDrawPage: () => {
                const pageCount = pdf.internal.getNumberOfPages();
                pdf.setFontSize(8);
                pdf.text(
                  `Page ${pageCount}`,
                  PAGE_W - margin.right - 40,
                  PAGE_H - 10,
                );
              },
            });

            if (chunkIndex < rowChunks.length - 1) {
              pdf.addPage();
            }
          });

          // ✅ Preview — return blob
          if (returnBlob) {
            const blob = pdf.output("blob");
            return { success: true, data: { blob, type: "pdf" } };
          }

          // ✅ Export — direct save
          pdf.save(`SubstituteReport-Report-${Date.now()}.pdf`);
          return { success: true };
        } catch (err) {
          console.error("PDF generation failed:", err.message);
          console.error(err.stack);
          return { success: false, error: err.message };
        }
      }

      if (exportType === "XLS") {
        return await generateSubstituteExcel(json.data, formData, returnBlob);
      }
      return { success: true };
    } catch (error) {
      console.error("Groupwise Payments Summary Report error:", error);
    }
  }
  static async generatedTransferReport(
    formData,
    exportType,
    returnBlob = false,
  ) {
    try {
      const baseUrl = getApiBaseUrl();

      const lotNoOnly = formData.lot_no
        ? formData.lot_no.split(" - (")[0].trim()
        : formData.lot_no;

      const loggedInBranch = cookies.get("branch");
      const HEAD_OFFICE_BRANCHES = ["Head Office", "Mayiladuturai"];
      const branch = HEAD_OFFICE_BRANCHES.includes(loggedInBranch)
        ? formData?.branch === "Head Office"
          ? "All"
          : formData?.branch
        : loggedInBranch;

      const params = new URLSearchParams({
        branch: branch,
        chit_id: formData.chit_id,
        from_date: formatedDate(formData.from_date),
        to_date: formatedDate(formData.to_date),
        type: "transfer",
      });

      const url = `${baseUrl}/substituteandtransferdetailsreport?${params.toString()}`;
      const loggedEmpID = cookies.get("emp_id");
      const response = await fetch(url, {
        method: "GET",
        headers: {
          "Employee-ID": loggedEmpID,
        },
      });

      const json = await response.json();

      // FIX: `json?.data == []` never works (array reference comparison is always
      // false). Use a proper length check instead.
      if (!json?.data || json.data.length === 0) {
        alert("No data found");
        return;
      }

      if (exportType === "PDF") {
        try {
          const html = await generateTransferModel(json?.data, formData);

          // ── Load libraries ───────────────────────────────────────────
          await loadScript(
            "https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js",
          );
          await loadScript(
            "https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js",
          );
          await loadScript(
            "https://cdnjs.cloudflare.com/ajax/libs/jspdf-autotable/3.8.2/jspdf.plugin.autotable.min.js",
          );
          await new Promise((resolve) => setTimeout(resolve, 200));

          if (!window.html2canvas || !window.jspdf)
            throw new Error("Required libraries failed to load");

          if (typeof window.jspdf.jsPDF.API.autoTable !== "function")
            throw new Error("autoTable plugin failed to attach to jsPDF");

          // ── iframe: render full HTML so we can read the real table rows ──
          const iframe = document.createElement("iframe");
          iframe.style.cssText = `
          position: absolute;
          left: -9999px;
          top: -9999px;
          width: 1400px;
          height: auto;
          border: none;
          visibility: hidden;
        `;
          document.body.appendChild(iframe);

          const iframeDoc =
            iframe.contentDocument || iframe.contentWindow.document;
          iframeDoc.open();
          iframeDoc.write(html);
          iframeDoc.close();

          // Wait for render — large datasets need more time
          await new Promise((resolve) => setTimeout(resolve, 1500));

          const tableEl = iframeDoc.getElementById("collectionTable");

          if (!tableEl) {
            document.body.removeChild(iframe);
            throw new Error(
              'Table with id "collectionTable" not found in template',
            );
          }

          // ── Extract headers + rows directly from the DOM (no canvas involved) ──
          const headerCells = Array.from(
            tableEl.querySelectorAll(
              "thead tr:last-child th, thead tr:last-child td",
            ),
          );
          const tableHeaders = headerCells.map((th) => th.textContent.trim());

          const bodyRows = Array.from(tableEl.querySelectorAll("tbody tr"));
          const tableBody = bodyRows.map((tr) =>
            Array.from(tr.querySelectorAll("td")).map((td) =>
              td.textContent.trim(),
            ),
          );

          let headerImgData = null;
          let headerImgRatio = 1;
          const headerContainer = iframeDoc.createElement("div");
          Array.from(
            iframeDoc.body.querySelector(".page")?.childNodes || [],
          ).forEach((node) => {
            if (node === tableEl || node.contains?.(tableEl)) return;
            headerContainer.appendChild(node.cloneNode(true));
          });

          if (headerContainer.childNodes.length) {
            const tempWrapper = iframeDoc.createElement("div");
            tempWrapper.style.cssText =
              "position:absolute; top:-99999px; left:0; width:1400px; background:#ffffff;";
            tempWrapper.appendChild(headerContainer);
            iframeDoc.body.appendChild(tempWrapper);

            const headerCanvas = await window.html2canvas(tempWrapper, {
              scale: window.devicePixelRatio > 2 ? 2 : 3,
              useCORS: true,
              allowTaint: true,
              backgroundColor: "#ffffff",
              logging: false,
            });

            headerImgData = headerCanvas.toDataURL("image/png");
            headerImgRatio = headerCanvas.height / headerCanvas.width;

            iframeDoc.body.removeChild(tempWrapper);
          }

          document.body.removeChild(iframe);

          // ── Build PDF with autoTable, 50 rows per page ────────────
          const { jsPDF } = window.jspdf;
          const pdf = new jsPDF({
            orientation: "landscape",
            unit: "px",
            format: [PAGE_W, PAGE_H],
          });

          const ROWS_PER_PAGE = 50;
          const margin = { top: 24, left: 24, right: 24, bottom: 24 };

          let startY = margin.top;

          if (headerImgData) {
            const headerImgWidth = PAGE_W - margin.left - margin.right;
            const headerImgHeight = headerImgWidth * headerImgRatio;
            pdf.addImage(
              headerImgData,
              "PNG",
              margin.left,
              startY,
              headerImgWidth,
              headerImgHeight,
              undefined,
              "FAST",
            );
            startY += headerImgHeight + 16;
          }

          const rowChunks = [];
          for (let i = 0; i < tableBody.length; i += ROWS_PER_PAGE) {
            rowChunks.push(tableBody.slice(i, i + ROWS_PER_PAGE));
          }

          if (rowChunks.length === 0) {
            rowChunks.push([]);
          }

          rowChunks.forEach((chunk, chunkIndex) => {
            pdf.autoTable({
              head: [tableHeaders],
              body: chunk,
              startY: chunkIndex === 0 ? startY : margin.top,
              margin: {
                left: margin.left,
                right: margin.right,
                bottom: margin.bottom,
              },
              startNewPage: chunkIndex > 0,
              styles: {
                fontSize: 7.5,
                cellPadding: 4,
                overflow: "linebreak",
              },
              headStyles: {
                fillColor: [230, 230, 230],
                textColor: [0, 0, 0],
                fontStyle: "bold",
                fontSize: 7.5,
              },
              didDrawPage: () => {
                const pageCount = pdf.internal.getNumberOfPages();
                pdf.setFontSize(8);
                pdf.text(
                  `Page ${pageCount}`,
                  PAGE_W - margin.right - 40,
                  PAGE_H - 10,
                );
              },
            });

            if (chunkIndex < rowChunks.length - 1) {
              pdf.addPage();
            }
          });

          // ✅ Preview — return blob
          if (returnBlob) {
            const blob = pdf.output("blob");
            return { success: true, data: { blob, type: "pdf" } };
          }

          // ✅ Export — direct save
          pdf.save(`TransferReport-Report-${Date.now()}.pdf`);
          return { success: true };
        } catch (err) {
          console.error("PDF generation failed:", err.message);
          console.error(err.stack);
          return { success: false, error: err.message };
        }
      }

      if (exportType === "XLS") {
        return await generateTransferExcel(json.data, formData, returnBlob);
      }
      return { success: true };
    } catch (error) {
      console.error("Groupwise Payments Summary Report error:", error);
    }
  }

  static async generatePNLSheetReport(
    formData,
    exportType,
    returnBlob = false,
  ) {
    try {
      const baseUrl = getApiBaseUrl();

      const params = new URLSearchParams({
        chit_id: formData.chit_id,
        from_date: formatedDate(formData.from_date),
        to_date: formatedDate(formData.to_date),
      });

      const url = `${baseUrl}/pnlReport?${params.toString()}`;
      const loggedEmpID = cookies.get("emp_id");

      const response = await fetch(url, {
        method: "GET",
        headers: { "Employee-ID": loggedEmpID },
      });

      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }

      const json = await response.json();

      // data is an OBJECT keyed by branch: { Mayiladuturai: { May: 1250, ... }, ... }
      const data = json?.data;
      const hasData =
        data && typeof data === "object" && Object.keys(data).length > 0;

      if (!hasData) {
        return { success: false, error: "No data found" };
      }

      // Prefer the dates the API actually used
      const templateForm = {
        ...formData,
        chit_id: json.chit_id || formData.chit_id,
        from_date: json.from_date || formData.from_date,
        to_date: json.to_date || formData.to_date,
      };

      if (exportType === "PDF") {
        let iframe;
        try {
          const html = generatePNRSheetTemplate(data, templateForm);

          await loadScript(
            "https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js",
          );
          await loadScript(
            "https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js",
          );
          await loadScript(
            "https://cdnjs.cloudflare.com/ajax/libs/jspdf-autotable/3.8.2/jspdf.plugin.autotable.min.js",
          );
          await new Promise((resolve) => setTimeout(resolve, 200));

          if (!window.html2canvas || !window.jspdf) {
            throw new Error("Required libraries failed to load");
          }
          if (typeof window.jspdf.jsPDF.API.autoTable !== "function") {
            throw new Error("autoTable plugin failed to attach to jsPDF");
          }

          // Render the template in a hidden iframe so we can read the table + header
          iframe = document.createElement("iframe");
          iframe.style.cssText =
            "position:absolute;left:-9999px;top:0;width:1400px;height:800px;border:0;opacity:0;pointer-events:none;";
          document.body.appendChild(iframe);

          const iframeDoc =
            iframe.contentDocument || iframe.contentWindow.document;
          iframeDoc.open();
          iframeDoc.write(html);
          iframeDoc.close();

          await new Promise((resolve) => setTimeout(resolve, 800));
          await Promise.all(
            Array.from(iframeDoc.images || []).map((img) =>
              img.complete
                ? null
                : new Promise((res) => {
                    img.onload = img.onerror = res;
                  }),
            ),
          );

          const tableEl = iframeDoc.getElementById("collectionTable");
          const headerEl = iframeDoc.getElementById("reportHeader");
          if (!tableEl)
            throw new Error("collectionTable not found in template");

          // ── Table text straight from the DOM ──
          const tableHeaders = Array.from(
            tableEl.querySelectorAll("thead tr:last-child th"),
          ).map((th) => th.textContent.trim());

          const tableBody = Array.from(
            tableEl.querySelectorAll("tbody tr"),
          ).map((tr) =>
            Array.from(tr.querySelectorAll("td")).map((td) =>
              td.textContent.trim(),
            ),
          );

          // ── Header block (logo + titles) as an image ──
          let headerImg = null;
          let headerRatio = 0;
          if (headerEl) {
            const headerCanvas = await window.html2canvas(headerEl, {
              scale: 2,
              useCORS: true,
              allowTaint: true,
              backgroundColor: "#ffffff",
              logging: false,
            });
            headerImg = headerCanvas.toDataURL("image/png");
            headerRatio = headerCanvas.height / headerCanvas.width;
          }

          // ── Build PDF: A4 landscape in px ──
          const PDF_W = 1123;
          const PDF_H = 794;
          const margin = { top: 24, left: 24, right: 24, bottom: 30 };

          const { jsPDF } = window.jspdf;
          const pdf = new jsPDF({
            orientation: "landscape",
            unit: "px",
            format: [PDF_W, PDF_H],
          });

          let startY = margin.top;
          if (headerImg) {
            const w = PDF_W - margin.left - margin.right;
            const h = w * headerRatio;
            pdf.addImage(headerImg, "PNG", margin.left, startY, w, h);
            startY += h + 12;
          }

          // One autoTable call: it paginates itself and repeats the header row
          pdf.autoTable({
            head: [tableHeaders],
            body: tableBody,
            startY,
            margin,
            theme: "grid",
            showHead: "everyPage",
            rowPageBreak: "avoid",
            styles: {
              fontSize: 9,
              cellPadding: 5,
              halign: "center",
              valign: "middle",
              textColor: [0, 0, 0],
              lineColor: [136, 136, 136],
              lineWidth: 0.5,
            },
            headStyles: {
              fillColor: [208, 215, 219],
              textColor: [0, 0, 0],
              fontStyle: "bold",
            },
            // Bold + shaded Total row (found by its label, not by position)
            didParseCell: (hook) => {
              if (hook.section !== "body") return;
              const isTotalRow = tableBody[hook.row.index]?.[0] === "Total";
              if (isTotalRow) {
                hook.cell.styles.fontStyle = "bold";
                hook.cell.styles.fillColor = [236, 239, 241];
                hook.cell.styles.textColor = [0, 0, 0];
              }
            },
          });

          // Page numbers
          const totalPages = pdf.internal.getNumberOfPages();
          for (let i = 1; i <= totalPages; i++) {
            pdf.setPage(i);
            pdf.setFontSize(9);
            pdf.text(
              `Page ${i} of ${totalPages}`,
              PDF_W - margin.right,
              PDF_H - 10,
              {
                align: "right",
              },
            );
          }

          if (returnBlob) {
            const blob = pdf.output("blob");
            return { success: true, data: { blob, type: "pdf" } };
          }

          pdf.save(
            `P&LSheetReport-${formData.chit_id || ""}-${Date.now()}.pdf`,
          );
          return { success: true };
        } catch (err) {
          console.error("PNL PDF generation failed:", err);
          return { success: false, error: err.message };
        } finally {
          if (iframe && iframe.parentNode) document.body.removeChild(iframe);
        }
      }

      if (exportType === "XLS") {
        return await generatePNRExcel(json.data, templateForm, returnBlob);
      }

      return {
        success: false,
        error: `Unsupported exportType: "${exportType}"`,
      };
    } catch (error) {
      console.error("PNL Sheet Report error:", error);
      return { success: false, error: error?.message || "Unknown error" };
    }
  }

  static async generateGroupwisePaymentsSummaryReport(
    formData,
    exportType,
    returnBlob = false,
  ) {
    if (!formData?.branch) {
      throw new Error("Branch is required");
    } else if (!formData.from_date) {
      throw new Error("From Date is required");
    } else if (!formData.to_date) {
      throw new Error("To Date is required");
    }
    try {
      const baseUrl = getApiBaseUrl();

      const lotNoOnly = formData.lot_no
        ? formData.lot_no.split(" - (")[0].trim()
        : formData.lot_no;

      const formatDate = (d) => {
        if (!d) return d;
        const date = new Date(d);
        if (isNaN(date.getTime())) return d;
        const y = date.getFullYear();
        const m = String(date.getMonth() + 1).padStart(2, "0");
        const day = String(date.getDate()).padStart(2, "0");
        return `${y}-${m}-${day}`;
      };

      const loggedInBranch = cookies.get("branch");
      const HEAD_OFFICE_BRANCHES = ["Head Office", "Mayiladuturai"];
      const branch = HEAD_OFFICE_BRANCHES.includes(loggedInBranch)
        ? formData?.branch === "Head Office"
          ? "All"
          : formData?.branch
        : loggedInBranch;

      const params = new URLSearchParams({
        branch: branch,
        chit_id: formData.chit_id,
        from_date: moment(formData.from_date).format("YYYY-MM-DD"),
        to_date: moment(formData.to_date).format("YYYY-MM-DD"),
      });

      const url = `${baseUrl}/generateGroupwisePaymentsSummaryReport?${params.toString()}`;
      const loggedEmpID = cookies.get("emp_id");
      const response = await fetch(url, {
        method: "GET",
        headers: {
          "Employee-ID": loggedEmpID,
        },
      });

      const json = await response.json();

      // FIX: `json?.data == []` never works (array reference comparison is always
      // false). Use a proper length check instead.
      if (!json?.data || json.data.length === 0) {
        alert("No data found");
        return;
      }

      if (exportType === "PDF") {
        try {
          const html = await generateGroupwisePaymentSummaryTemplate(
            json?.data,
            formData,
            "payment_summery",
          );

          // ── Load libraries ───────────────────────────────────────────
          await loadScript(
            "https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js",
          );
          await loadScript(
            "https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js",
          );
          await loadScript(
            "https://cdnjs.cloudflare.com/ajax/libs/jspdf-autotable/3.8.2/jspdf.plugin.autotable.min.js",
          );
          await new Promise((resolve) => setTimeout(resolve, 200));

          if (!window.html2canvas || !window.jspdf)
            throw new Error("Required libraries failed to load");

          if (typeof window.jspdf.jsPDF.API.autoTable !== "function")
            throw new Error("autoTable plugin failed to attach to jsPDF");

          // ── iframe: render full HTML so we can read the real table rows ──
          const iframe = document.createElement("iframe");
          iframe.style.cssText = `
          position: absolute;
          left: -9999px;
          top: -9999px;
          width: 1400px;
          height: auto;
          border: none;
          visibility: hidden;
        `;
          document.body.appendChild(iframe);

          const iframeDoc =
            iframe.contentDocument || iframe.contentWindow.document;
          iframeDoc.open();
          iframeDoc.write(html);
          iframeDoc.close();

          // Wait for render — large datasets need more time
          await new Promise((resolve) => setTimeout(resolve, 1500));

          const tableEl = iframeDoc.getElementById("collectionTable");

          if (!tableEl) {
            document.body.removeChild(iframe);
            throw new Error(
              'Table with id "collectionTable" not found in template',
            );
          }

          // ── Extract headers + rows directly from the DOM (no canvas involved) ──
          const headerCells = Array.from(
            tableEl.querySelectorAll(
              "thead tr:last-child th, thead tr:last-child td",
            ),
          );
          const tableHeaders = headerCells.map((th) => th.textContent.trim());

          const bodyRows = Array.from(tableEl.querySelectorAll("tbody tr"));
          const tableBody = bodyRows.map((tr) =>
            Array.from(tr.querySelectorAll("td")).map((td) =>
              td.textContent.trim(),
            ),
          );

          let headerImgData = null;
          let headerImgRatio = 1;
          const headerContainer = iframeDoc.createElement("div");
          Array.from(
            iframeDoc.body.querySelector(".page")?.childNodes || [],
          ).forEach((node) => {
            if (node === tableEl || node.contains?.(tableEl)) return;
            headerContainer.appendChild(node.cloneNode(true));
          });

          if (headerContainer.childNodes.length) {
            const tempWrapper = iframeDoc.createElement("div");
            tempWrapper.style.cssText =
              "position:absolute; top:-99999px; left:0; width:1400px; background:#ffffff;";
            tempWrapper.appendChild(headerContainer);
            iframeDoc.body.appendChild(tempWrapper);

            const headerCanvas = await window.html2canvas(tempWrapper, {
              scale: window.devicePixelRatio > 2 ? 2 : 3,
              useCORS: true,
              allowTaint: true,
              backgroundColor: "#ffffff",
              logging: false,
            });

            headerImgData = headerCanvas.toDataURL("image/png");
            headerImgRatio = headerCanvas.height / headerCanvas.width;

            iframeDoc.body.removeChild(tempWrapper);
          }

          document.body.removeChild(iframe);

          // ── Build PDF with autoTable, 50 rows per page ────────────
          const { jsPDF } = window.jspdf;
          const pdf = new jsPDF({
            orientation: "landscape",
            unit: "px",
            format: [PAGE_W, PAGE_H],
          });

          const ROWS_PER_PAGE = 50;
          const margin = { top: 24, left: 24, right: 24, bottom: 24 };

          let startY = margin.top;

          if (headerImgData) {
            const headerImgWidth = PAGE_W - margin.left - margin.right;
            const headerImgHeight = headerImgWidth * headerImgRatio;
            pdf.addImage(
              headerImgData,
              "PNG",
              margin.left,
              startY,
              headerImgWidth,
              headerImgHeight,
              undefined,
              "FAST",
            );
            startY += headerImgHeight + 16;
          }

          const rowChunks = [];
          for (let i = 0; i < tableBody.length; i += ROWS_PER_PAGE) {
            rowChunks.push(tableBody.slice(i, i + ROWS_PER_PAGE));
          }

          if (rowChunks.length === 0) {
            rowChunks.push([]);
          }

          rowChunks.forEach((chunk, chunkIndex) => {
            pdf.autoTable({
              head: [tableHeaders],
              body: chunk,
              startY: chunkIndex === 0 ? startY : margin.top,
              margin: {
                left: margin.left,
                right: margin.right,
                bottom: margin.bottom,
              },
              startNewPage: chunkIndex > 0,
              styles: {
                fontSize: 7.5,
                cellPadding: 4,
                overflow: "linebreak",
              },
              headStyles: {
                fillColor: [230, 230, 230],
                textColor: [0, 0, 0],
                fontStyle: "bold",
                fontSize: 7.5,
              },
              didDrawPage: () => {
                const pageCount = pdf.internal.getNumberOfPages();
                pdf.setFontSize(8);
                pdf.text(
                  `Page ${pageCount}`,
                  PAGE_W - margin.right - 40,
                  PAGE_H - 10,
                );
              },
            });

            if (chunkIndex < rowChunks.length - 1) {
              pdf.addPage();
            }
          });

          // ✅ Preview — return blob
          if (returnBlob) {
            const blob = pdf.output("blob");
            return { success: true, data: { blob, type: "pdf" } };
          }

          // ✅ Export — direct save
          pdf.save(`Payments-Summary-Report-${Date.now()}.pdf`);
          return { success: true };
        } catch (err) {
          console.error("PDF generation failed:", err.message);
          console.error(err.stack);
          return { success: false, error: err.message };
        }
      }

      if (exportType === "XLS") {
        return await generateGroupwisePaymentSummaryExcel(
          json.data,
          formData,
          returnBlob,
          "payment_summery",
        );
      }
      return { success: true };
    } catch (error) {
      console.error("Groupwise Payments Summary Report error:", error);
    }
  }
  static async generateGroupwisePendingPaymentsSummaryReport(
    formData,
    exportType,
    returnBlob = false,
  ) {
    if (!formData?.branch) {
      throw new Error("Branch is required");
    } else if (!formData.from_date) {
      throw new Error("From Date is required");
    } else if (!formData.to_date) {
      throw new Error("To Date is required");
    }
    try {
      const baseUrl = getApiBaseUrl();

      const lotNoOnly = formData.lot_no
        ? formData.lot_no.split(" - (")[0].trim()
        : formData.lot_no;

      const formatDate = (d) => {
        if (!d) return d;
        const date = new Date(d);
        if (isNaN(date.getTime())) return d;
        const y = date.getFullYear();
        const m = String(date.getMonth() + 1).padStart(2, "0");
        const day = String(date.getDate()).padStart(2, "0");
        return `${y}-${m}-${day}`;
      };

      const loggedInBranch = cookies.get("branch");
      const HEAD_OFFICE_BRANCHES = ["Head Office", "Mayiladuturai"];
      const branch = HEAD_OFFICE_BRANCHES.includes(loggedInBranch)
        ? formData?.branch === "Head Office"
          ? "All"
          : formData?.branch
        : loggedInBranch;

      const params = new URLSearchParams({
        branch: branch,
        chit_id: formData.chit_id,
        from_date: moment(formData.from_date).format("YYYY-MM-DD"),
        to_date: moment(formData.to_date).format("YYYY-MM-DD"),
      });

      const url = `${baseUrl}/generateGroupwisePaymentsSummaryReport?${params.toString()}`;
      const loggedEmpID = cookies.get("emp_id");
      const response = await fetch(url, {
        method: "GET",
        headers: {
          "Employee-ID": loggedEmpID,
        },
      });

      const json = await response.json();

      if (!json?.data || json.data.length === 0) {
        alert("No data found");
        return;
      }

      const filteredWithdrawan = json?.data?.filter(
        (item) =>
          Array.isArray(item.trans_details) &&
          item.trans_details.some((detail) => detail.withdrawan_date === null),
      );
      if (exportType === "PDF") {
        try {
          const html = await generateGroupwisePaymentSummaryTemplate(
            filteredWithdrawan,
            formData,
            "pending_payment_summery",
          );

          // ── Load libraries ───────────────────────────────────────────
          await loadScript(
            "https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js",
          );
          await loadScript(
            "https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js",
          );
          await loadScript(
            "https://cdnjs.cloudflare.com/ajax/libs/jspdf-autotable/3.8.2/jspdf.plugin.autotable.min.js",
          );
          await new Promise((resolve) => setTimeout(resolve, 200));

          if (!window.html2canvas || !window.jspdf)
            throw new Error("Required libraries failed to load");

          if (typeof window.jspdf.jsPDF.API.autoTable !== "function")
            throw new Error("autoTable plugin failed to attach to jsPDF");

          // ── iframe: render full HTML so we can read the real table rows ──
          const iframe = document.createElement("iframe");
          iframe.style.cssText = `
          position: absolute;
          left: -9999px;
          top: -9999px;
          width: 1400px;
          height: auto;
          border: none;
          visibility: hidden;
        `;
          document.body.appendChild(iframe);

          const iframeDoc =
            iframe.contentDocument || iframe.contentWindow.document;
          iframeDoc.open();
          iframeDoc.write(html);
          iframeDoc.close();

          // Wait for render — large datasets need more time
          await new Promise((resolve) => setTimeout(resolve, 1500));

          const tableEl = iframeDoc.getElementById("collectionTable");

          if (!tableEl) {
            document.body.removeChild(iframe);
            throw new Error(
              'Table with id "collectionTable" not found in template',
            );
          }

          // ── Extract headers + rows directly from the DOM (no canvas involved) ──
          const headerCells = Array.from(
            tableEl.querySelectorAll(
              "thead tr:last-child th, thead tr:last-child td",
            ),
          );
          const tableHeaders = headerCells.map((th) => th.textContent.trim());

          const bodyRows = Array.from(tableEl.querySelectorAll("tbody tr"));
          const tableBody = bodyRows.map((tr) =>
            Array.from(tr.querySelectorAll("td")).map((td) =>
              td.textContent.trim(),
            ),
          );

          let headerImgData = null;
          let headerImgRatio = 1;
          const headerContainer = iframeDoc.createElement("div");
          Array.from(
            iframeDoc.body.querySelector(".page")?.childNodes || [],
          ).forEach((node) => {
            if (node === tableEl || node.contains?.(tableEl)) return;
            headerContainer.appendChild(node.cloneNode(true));
          });

          if (headerContainer.childNodes.length) {
            const tempWrapper = iframeDoc.createElement("div");
            tempWrapper.style.cssText =
              "position:absolute; top:-99999px; left:0; width:1400px; background:#ffffff;";
            tempWrapper.appendChild(headerContainer);
            iframeDoc.body.appendChild(tempWrapper);

            const headerCanvas = await window.html2canvas(tempWrapper, {
              scale: window.devicePixelRatio > 2 ? 2 : 3,
              useCORS: true,
              allowTaint: true,
              backgroundColor: "#ffffff",
              logging: false,
            });

            headerImgData = headerCanvas.toDataURL("image/png");
            headerImgRatio = headerCanvas.height / headerCanvas.width;

            iframeDoc.body.removeChild(tempWrapper);
          }

          document.body.removeChild(iframe);

          // ── Build PDF with autoTable, 50 rows per page ────────────
          const { jsPDF } = window.jspdf;
          const pdf = new jsPDF({
            orientation: "landscape",
            unit: "px",
            format: [PAGE_W, PAGE_H],
          });

          const ROWS_PER_PAGE = 50;
          const margin = { top: 24, left: 24, right: 24, bottom: 24 };

          let startY = margin.top;

          if (headerImgData) {
            const headerImgWidth = PAGE_W - margin.left - margin.right;
            const headerImgHeight = headerImgWidth * headerImgRatio;
            pdf.addImage(
              headerImgData,
              "PNG",
              margin.left,
              startY,
              headerImgWidth,
              headerImgHeight,
              undefined,
              "FAST",
            );
            startY += headerImgHeight + 16;
          }

          const rowChunks = [];
          for (let i = 0; i < tableBody.length; i += ROWS_PER_PAGE) {
            rowChunks.push(tableBody.slice(i, i + ROWS_PER_PAGE));
          }

          if (rowChunks.length === 0) {
            rowChunks.push([]);
          }

          rowChunks.forEach((chunk, chunkIndex) => {
            pdf.autoTable({
              head: [tableHeaders],
              body: chunk,
              startY: chunkIndex === 0 ? startY : margin.top,
              margin: {
                left: margin.left,
                right: margin.right,
                bottom: margin.bottom,
              },
              startNewPage: chunkIndex > 0,
              styles: {
                fontSize: 7.5,
                cellPadding: 4,
                overflow: "linebreak",
              },
              headStyles: {
                fillColor: [230, 230, 230],
                textColor: [0, 0, 0],
                fontStyle: "bold",
                fontSize: 7.5,
              },
              didDrawPage: () => {
                const pageCount = pdf.internal.getNumberOfPages();
                pdf.setFontSize(8);
                pdf.text(
                  `Page ${pageCount}`,
                  PAGE_W - margin.right - 40,
                  PAGE_H - 10,
                );
              },
            });

            if (chunkIndex < rowChunks.length - 1) {
              pdf.addPage();
            }
          });

          // ✅ Preview — return blob
          if (returnBlob) {
            const blob = pdf.output("blob");
            return { success: true, data: { blob, type: "pdf" } };
          }

          // ✅ Export — direct save
          pdf.save(`Payments-Summary-Report-${Date.now()}.pdf`);
          return { success: true };
        } catch (err) {
          console.error("PDF generation failed:", err.message);
          console.error(err.stack);
          return { success: false, error: err.message };
        }
      }

      if (exportType === "XLS") {
        return await generateGroupwisePaymentSummaryExcel(
          filteredWithdrawan,
          formData,
          returnBlob,
          "pending_payment_summery",
        );
      }
      return { success: true };
    } catch (error) {
      console.error("Groupwise Payments Summary Report error:", error);
    }
  }
  static async generateGroupwiseReceiptsSummaryReport(
    formData,
    exportType,
    returnBlob = false,
  ) {
    // ─────────────────────────────────────────────
    // Validation
    // ─────────────────────────────────────────────
    if (!formData?.branch) {
      return {
        success: false,
        error: "Branch is required",
      };
    }

    if (!formData?.date) {
      return {
        success: false,
        error: "Date is required",
      };
    }

    try {
      const baseUrl = getApiBaseUrl();

      // ─────────────────────────────────────────────
      // Lot number
      // ─────────────────────────────────────────────
      const lotNoOnly = formData.lot_no
        ? formData.lot_no.split(" - (")[0].trim()
        : formData.lot_no;

      // Keep this if you need it later
      const formatDate = (d) => {
        if (!d) return d;

        const date = new Date(d);

        if (isNaN(date.getTime())) {
          return d;
        }

        const y = date.getFullYear();
        const m = String(date.getMonth() + 1).padStart(2, "0");
        const day = String(date.getDate()).padStart(2, "0");

        return `${y}-${m}-${day}`;
      };

      // Prevent unused-variable warning if needed
      void lotNoOnly;
      void formatDate;

      // ─────────────────────────────────────────────
      // Branch
      // ─────────────────────────────────────────────
      const loggedInBranch = cookies.get("branch");

      const HEAD_OFFICE_BRANCHES = ["Head Office", "Mayiladuturai"];

      const branch = HEAD_OFFICE_BRANCHES.includes(loggedInBranch)
        ? formData?.branch === "Head Office"
          ? "All"
          : formData?.branch
        : loggedInBranch;

      // ─────────────────────────────────────────────
      // Query params
      // ─────────────────────────────────────────────
      const params = new URLSearchParams({
        branch: branch ?? "",
        chit_id: formData?.chit_id ?? "",
        date: formData?.date ? moment(formData.date).format("YYYY-MM-DD") : "",
      });

      const url = `${baseUrl}/subscribersreceiptsummary?${params.toString()}`;

      const loggedEmpID = cookies.get("emp_id");

      // ─────────────────────────────────────────────
      // API call
      // ─────────────────────────────────────────────
      const response = await fetch(url, {
        method: "GET",
        headers: {
          "Employee-ID": loggedEmpID || "",
        },
      });

      // HTTP error
      if (!response.ok) {
        let errorMessage = `Request failed with status ${response.status}`;

        try {
          const errorJson = await response.json();

          errorMessage = errorJson?.message || errorJson?.error || errorMessage;
        } catch (e) {
          // Ignore JSON parsing error
        }

        return {
          success: false,
          error: errorMessage,
        };
      }

      // ─────────────────────────────────────────────
      // Parse response
      // ─────────────────────────────────────────────
      const json = await response.json();

      // ─────────────────────────────────────────────
      // No data
      // ─────────────────────────────────────────────
      if (!Array.isArray(json?.data) || json.data.length === 0) {
        alert("No data found");

        return {
          success: false,
          error: "No data found",
          data: [],
        };
      }

      // ─────────────────────────────────────────────
      // PDF
      // ─────────────────────────────────────────────
      if (exportType === "PDF") {
        try {
          const html = await generateGroupwiseReceiptSummary(
            json.data,
            formData,
          );

          // ─────────────────────────────────────────
          // Load libraries
          // ─────────────────────────────────────────
          await loadScript(
            "https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js",
          );

          await loadScript(
            "https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js",
          );

          await loadScript(
            "https://cdnjs.cloudflare.com/ajax/libs/jspdf-autotable/3.8.2/jspdf.plugin.autotable.min.js",
          );

          await new Promise((resolve) => setTimeout(resolve, 200));

          // ─────────────────────────────────────────
          // Validate libraries
          // ─────────────────────────────────────────
          if (!window.html2canvas || !window.jspdf) {
            throw new Error("Required PDF libraries failed to load");
          }

          if (typeof window.jspdf.jsPDF?.API?.autoTable !== "function") {
            throw new Error("autoTable plugin failed to attach to jsPDF");
          }

          // ─────────────────────────────────────────
          // Create iframe
          // ─────────────────────────────────────────
          const iframe = document.createElement("iframe");

          iframe.style.cssText = `
          position: absolute;
          left: -9999px;
          top: -9999px;
          width: 1400px;
          height: auto;
          border: none;
          visibility: hidden;
        `;

          document.body.appendChild(iframe);

          try {
            const iframeDoc =
              iframe.contentDocument || iframe.contentWindow.document;

            iframeDoc.open();
            iframeDoc.write(html);
            iframeDoc.close();

            // Wait for HTML rendering
            await new Promise((resolve) => setTimeout(resolve, 1500));

            // ───────────────────────────────────────
            // Find table
            // ───────────────────────────────────────
            const tableEl = iframeDoc.getElementById("collectionTable");

            if (!tableEl) {
              throw new Error(
                'Table with id "collectionTable" not found in template',
              );
            }

            // ───────────────────────────────────────
            // Headers
            // ───────────────────────────────────────
            const headerCells = Array.from(
              tableEl.querySelectorAll(
                "thead tr:last-child th, thead tr:last-child td",
              ),
            );

            const tableHeaders = headerCells.map((th) => th.textContent.trim());

            // ───────────────────────────────────────
            // Body
            // ───────────────────────────────────────
            const bodyRows = Array.from(tableEl.querySelectorAll("tbody tr"));

            const tableBody = bodyRows.map((tr) =>
              Array.from(tr.querySelectorAll("td")).map((td) =>
                td.textContent.trim(),
              ),
            );

            // ───────────────────────────────────────
            // Header image
            // ───────────────────────────────────────
            let headerImgData = null;
            let headerImgRatio = 1;

            const headerContainer = iframeDoc.createElement("div");

            const header = iframeDoc.querySelector(".header-container");

            const title = iframeDoc.querySelector(".section-title");

            if (header) {
              headerContainer.appendChild(header.cloneNode(true));
            }

            if (title) {
              headerContainer.appendChild(title.cloneNode(true));
            }

            if (headerContainer.childNodes.length) {
              const tempWrapper = iframeDoc.createElement("div");

              tempWrapper.style.cssText = `
              position:absolute;
              top:-99999px;
              left:0;
              width:1400px;
              background:#ffffff;
            `;

              tempWrapper.appendChild(headerContainer);

              iframeDoc.body.appendChild(tempWrapper);

              try {
                const headerCanvas = await window.html2canvas(tempWrapper, {
                  scale: window.devicePixelRatio > 2 ? 2 : 3,
                  useCORS: true,
                  allowTaint: true,
                  backgroundColor: "#ffffff",
                  logging: false,
                });

                headerImgData = headerCanvas.toDataURL("image/png");

                headerImgRatio = headerCanvas.height / headerCanvas.width;
              } finally {
                if (tempWrapper.parentNode) {
                  tempWrapper.parentNode.removeChild(tempWrapper);
                }
              }
            }

            // ─────────────────────────────────────────
            // Build PDF
            // ─────────────────────────────────────────
            const { jsPDF } = window.jspdf;

            const pdf = new jsPDF({
              orientation: "landscape",
              unit: "px",
              format: [PAGE_W, PAGE_H],
            });

            const ROWS_PER_PAGE = 50;

            const margin = {
              top: 24,
              left: 24,
              right: 24,
              bottom: 24,
            };

            let startY = margin.top;

            // ─────────────────────────────────────────
            // Header image
            // ─────────────────────────────────────────
            if (headerImgData) {
              const headerImgWidth = PAGE_W - margin.left - margin.right;

              const headerImgHeight = headerImgWidth * headerImgRatio;

              pdf.addImage(
                headerImgData,
                "PNG",
                margin.left,
                startY,
                headerImgWidth,
                headerImgHeight,
                undefined,
                "FAST",
              );

              startY = startY + headerImgHeight + 16;
            }

            // ─────────────────────────────────────────
            // Split rows
            // ─────────────────────────────────────────
            const rowChunks = [];

            for (let i = 0; i < tableBody.length; i += ROWS_PER_PAGE) {
              rowChunks.push(tableBody.slice(i, i + ROWS_PER_PAGE));
            }

            if (rowChunks.length === 0) {
              rowChunks.push([]);
            }

            // ─────────────────────────────────────────
            // Add tables
            // ─────────────────────────────────────────
            rowChunks.forEach((chunk, chunkIndex) => {
              pdf.autoTable({
                head: [tableHeaders],
                body: chunk,

                startY: chunkIndex === 0 ? startY : margin.top,

                margin: {
                  left: margin.left,
                  right: margin.right,
                  bottom: margin.bottom,
                },

                startNewPage: chunkIndex > 0,

                styles: {
                  fontSize: 7.5,
                  cellPadding: 4,
                  overflow: "linebreak",
                },

                headStyles: {
                  fillColor: [230, 230, 230],
                  textColor: [0, 0, 0],
                  fontStyle: "bold",
                  fontSize: 7.5,
                },

                didDrawPage: () => {
                  const pageCount = pdf.internal.getNumberOfPages();

                  pdf.setFontSize(8);

                  pdf.text(
                    `Page ${pageCount}`,
                    PAGE_W - margin.right - 40,
                    PAGE_H - 10,
                  );
                },
              });
            });

            // ─────────────────────────────────────────
            // Return Blob for Preview
            // ─────────────────────────────────────────
            if (returnBlob) {
              const blob = pdf.output("blob");

              return {
                success: true,
                type: "file",
                data: {
                  blob,
                  type: "pdf",
                  filename: `Groupwise-Receipt-SummaryReport-${Date.now()}.pdf`,
                },
              };
            }

            // ─────────────────────────────────────────
            // Direct download
            // ─────────────────────────────────────────
            const filename = `Groupwise-Receipt-SummaryReport-${Date.now()}.pdf`;

            pdf.save(filename);

            return {
              success: true,
              type: "file",
              data: {
                filename,
                type: "pdf",
              },
            };
          } finally {
            // Always remove iframe
            if (iframe && iframe.parentNode) {
              iframe.parentNode.removeChild(iframe);
            }
          }
        } catch (err) {
          console.error("PDF generation failed:", err);

          return {
            success: false,
            error: err?.message || "PDF generation failed",
          };
        }
      }

      // ─────────────────────────────────────────────
      // XLS
      // ─────────────────────────────────────────────
      if (exportType === "XLS") {
        try {
          const result = await generateGroupwiseReceiptSummaryExcel(
            json.data,
            formData,
            returnBlob,
          );

          // In case Excel function accidentally
          // returns undefined
          if (!result) {
            return {
              success: false,
              error: "Excel generation returned no result",
            };
          }

          return result;
        } catch (err) {
          console.error("XLS generation failed:", err);

          return {
            success: false,
            error: err?.message || "Excel generation failed",
          };
        }
      }

      // ─────────────────────────────────────────────
      // Unsupported / other export type
      // ─────────────────────────────────────────────
      return {
        success: true,
        data: json.data,
      };
    } catch (error) {
      // ─────────────────────────────────────────────
      // IMPORTANT:
      // Always return an object from catch
      // ─────────────────────────────────────────────
      console.error("Groupwise Payments Summary Report error:", error);

      return {
        success: false,
        error:
          error?.message ||
          "Failed to generate Groupwise Payments Summary Report",
      };
    }
  }
  static async generateCollectionDueDetailsReport(
    formData,
    exportType,
    returnBlob = false,
  ) {
    if (!formData?.branch) {
      throw new Error("Branch is required");
    } else if (!formData.date) {
      throw new Error("Date is required");
    }
    try {
      const baseUrl = getApiBaseUrl();

      const lotNoOnly = formData.lot_no
        ? formData.lot_no.split(" - (")[0].trim()
        : formData.lot_no;

      const formatDate = (d) => {
        if (!d) return d;
        const date = new Date(d);
        if (isNaN(date.getTime())) return d;
        const y = date.getFullYear();
        const m = String(date.getMonth() + 1).padStart(2, "0");
        const day = String(date.getDate()).padStart(2, "0");
        return `${y}-${m}-${day}`;
      };

      const loggedInBranch = cookies.get("branch");
      const HEAD_OFFICE_BRANCHES = ["Head Office", "Mayiladuturai"];
      const branch = HEAD_OFFICE_BRANCHES.includes(loggedInBranch)
        ? formData?.branch === "Head Office"
          ? ""
          : formData?.branch
        : loggedInBranch;

      const params = new URLSearchParams({
        branch: branch,
        chit_id: formData.chit_id,
        lot_no: lotNoOnly,
        date: moment(formData.date).format("YYYY-MM-DD"),
      });

      const url = `${baseUrl}/collectionDueReport?${params.toString()}`;
      const loggedEmpID = cookies.get("emp_id");
      const response = await fetch(url, {
        method: "GET",
        headers: {
          "Employee-ID": loggedEmpID,
        },
      });

      const json = await response.json();

      if (!json?.data || json.data.length === 0) {
        alert("No data found");
        return;
      }

      if (exportType === "PDF") {
        try {
          // Template is async (base64 logo conversion)
          const html = await generateCollectionDueTemplate(
            json?.data,
            formData,
          );

          // ── Load libraries ───────────────────────────────────────────
          await loadScript(
            "https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js",
          );
          await loadScript(
            "https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js",
          );
          await loadScript(
            "https://cdnjs.cloudflare.com/ajax/libs/jspdf-autotable/3.8.2/jspdf.plugin.autotable.min.js",
          );
          await new Promise((resolve) => setTimeout(resolve, 200));

          if (!window.html2canvas || !window.jspdf)
            throw new Error("Required libraries failed to load");

          if (typeof window.jspdf.jsPDF.API.autoTable !== "function")
            throw new Error("autoTable plugin failed to attach to jsPDF");

          // ── iframe: render full HTML so we can read the real table rows ──
          const iframe = document.createElement("iframe");
          iframe.style.cssText = `
          position: absolute;
          left: -9999px;
          top: -9999px;
          width: 1400px;
          height: auto;
          border: none;
          visibility: hidden;
        `;
          document.body.appendChild(iframe);

          const iframeDoc =
            iframe.contentDocument || iframe.contentWindow.document;
          iframeDoc.open();
          iframeDoc.write(html);
          iframeDoc.close();

          // Wait for render — large datasets need more time
          await new Promise((resolve) => setTimeout(resolve, 1500));

          const tableEl = iframeDoc.getElementById("collectionTable");

          if (!tableEl) {
            document.body.removeChild(iframe);
            throw new Error(
              'Table with id "collectionTable" not found in template',
            );
          }

          // ── Extract headers + rows directly from the DOM (no canvas involved) ──
          const headerCells = Array.from(
            tableEl.querySelectorAll(
              "thead tr:last-child th, thead tr:last-child td",
            ),
          );
          const tableHeaders = headerCells.map((th) => th.textContent.trim());

          const bodyRows = Array.from(tableEl.querySelectorAll("tbody tr"));
          const tableBody = bodyRows.map((tr) =>
            Array.from(tr.querySelectorAll("td")).map((td) =>
              td.textContent.trim(),
            ),
          );

          let headerImgData = null;
          let headerImgRatio = 1;
          const headerContainer = iframeDoc.createElement("div");
          Array.from(
            iframeDoc.body.querySelector(".page")?.childNodes || [],
          ).forEach((node) => {
            if (node === tableEl || node.contains?.(tableEl)) return;
            headerContainer.appendChild(node.cloneNode(true));
          });

          if (headerContainer.childNodes.length) {
            const tempWrapper = iframeDoc.createElement("div");
            tempWrapper.style.cssText =
              "position:absolute; top:-99999px; left:0; width:1400px; background:#ffffff;";
            tempWrapper.appendChild(headerContainer);
            iframeDoc.body.appendChild(tempWrapper);

            const headerCanvas = await window.html2canvas(tempWrapper, {
              scale: window.devicePixelRatio > 2 ? 2 : 3,
              useCORS: true,
              allowTaint: true,
              backgroundColor: "#ffffff",
              logging: false,
            });

            headerImgData = headerCanvas.toDataURL("image/png");
            headerImgRatio = headerCanvas.height / headerCanvas.width;

            iframeDoc.body.removeChild(tempWrapper);
          }

          document.body.removeChild(iframe);

          // ── Build PDF with autoTable, 50 rows per page ────────────
          const { jsPDF } = window.jspdf;
          const pdf = new jsPDF({
            orientation: "landscape",
            unit: "px",
            format: [PAGE_W, PAGE_H],
          });

          const ROWS_PER_PAGE = 50;
          const margin = { top: 24, left: 24, right: 24, bottom: 24 };

          let startY = margin.top;

          if (headerImgData) {
            const headerImgWidth = PAGE_W - margin.left - margin.right;
            const headerImgHeight = headerImgWidth * headerImgRatio;
            pdf.addImage(
              headerImgData,
              "PNG",
              margin.left,
              startY,
              headerImgWidth,
              headerImgHeight,
              undefined,
              "FAST",
            );
            startY += headerImgHeight + 16;
          }

          const rowChunks = [];
          for (let i = 0; i < tableBody.length; i += ROWS_PER_PAGE) {
            rowChunks.push(tableBody.slice(i, i + ROWS_PER_PAGE));
          }

          if (rowChunks.length === 0) {
            rowChunks.push([]);
          }

          rowChunks.forEach((chunk, chunkIndex) => {
            pdf.autoTable({
              head: [tableHeaders],
              body: chunk,
              startY: chunkIndex === 0 ? startY : margin.top,
              margin: {
                left: margin.left,
                right: margin.right,
                bottom: margin.bottom,
              },
              startNewPage: chunkIndex > 0,
              styles: {
                fontSize: 7.5,
                cellPadding: 4,
                overflow: "linebreak",
              },
              headStyles: {
                fillColor: [230, 230, 230],
                textColor: [0, 0, 0],
                fontStyle: "bold",
                fontSize: 7.5,
              },
              didDrawPage: () => {
                const pageCount = pdf.internal.getNumberOfPages();
                pdf.setFontSize(8);
                pdf.text(
                  `Page ${pageCount}`,
                  PAGE_W - margin.right - 40,
                  PAGE_H - 10,
                );
              },
            });

            if (chunkIndex < rowChunks.length - 1) {
              pdf.addPage();
            }
          });

          // ✅ Preview — return blob
          if (returnBlob) {
            const blob = pdf.output("blob");
            return { success: true, data: { blob, type: "pdf" } };
          }

          // ✅ Export — direct save
          pdf.save(`collection-due-${Date.now()}.pdf`);
          return { success: true };
        } catch (err) {
          console.error("PDF generation failed:", err.message);
          console.error(err.stack);
          return { success: false, error: err.message };
        }
      }

      if (exportType === "XLS") {
        return await generateCollectionDueExcel(json.data, formData);
      }
      return { success: true };
    } catch (error) {
      console.error("Groupwise Payments Summary Report error:", error);
    }
  }
   static async generateCollectionPaidDetailsReport(
    formData,
    exportType,
    returnBlob = false,
  ) {
    if (!formData?.branch) {
      throw new Error("Branch is required");
    } else if (!formData.from_date) {
      throw new Error("From Date is required");
    } else if (!formData.to_date) {
      throw new Error("To Date is required");
    }
    try {
      const baseUrl = getApiBaseUrl();

      const lotNoOnly = formData.lot_no
        ? formData.lot_no.split(" - (")[0].trim()
        : formData.lot_no;

      const formatDate = (d) => {
        if (!d) return d;
        const date = new Date(d);
        if (isNaN(date.getTime())) return d;
        const y = date.getFullYear();
        const m = String(date.getMonth() + 1).padStart(2, "0");
        const day = String(date.getDate()).padStart(2, "0");
        return `${y}-${m}-${day}`;
      };
      const loggedInBranch = cookies.get("branch");
      const HEAD_OFFICE_BRANCHES = ["Head Office", "Mayiladuturai"];
      const branch = HEAD_OFFICE_BRANCHES.includes(loggedInBranch)
        ? formData?.branch === "Head Office"
          ? "All"
          : formData?.branch
        : loggedInBranch;

      const params = new URLSearchParams({
        branch: branch,
        chit_id: formData.chit_id,
        lot_no: lotNoOnly,
        from_date: formatDate(formData.from_date),
        to_date: formatDate(formData.to_date),
        report_type: "PAID_REPORT",
      });

      const url = `${baseUrl}/dailyCollectionReport?${params.toString()}`;

      const loggedEmpID = cookies.get("emp_id");
      const response = await fetch(url, {
        method: "GET",
        headers: {
          "Employee-ID": loggedEmpID,
        },
      });
      const json = await response.json();

      if (!json?.data || json.data.length === 0) {
        alert("No data found");
        return;
      }

      if (exportType === "PDF") {
        try {
          // Template is async now (base64 logo conversion)
          const html = await generateCollectionPaidTemplate(
            json.data,
            formData,
          );

          // ── Load libraries ───────────────────────────────────────────
          await loadScript(
            "https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js",
          );
          await loadScript(
            "https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js",
          );
          await loadScript(
            "https://cdnjs.cloudflare.com/ajax/libs/jspdf-autotable/3.8.2/jspdf.plugin.autotable.min.js",
          );
          await new Promise((resolve) => setTimeout(resolve, 200));

          if (!window.html2canvas || !window.jspdf)
            throw new Error("Required libraries failed to load");

          if (typeof window.jspdf.jsPDF.API.autoTable !== "function")
            throw new Error("autoTable plugin failed to attach to jsPDF");

          // ── iframe: render full HTML so we can read the real table rows ──
          const iframe = document.createElement("iframe");
          iframe.style.cssText = `
          position: absolute;
          left: -9999px;
          top: -9999px;
          width: 1400px;
          height: auto;
          border: none;
          visibility: hidden;
        `;
          document.body.appendChild(iframe);

          const iframeDoc =
            iframe.contentDocument || iframe.contentWindow.document;
          iframeDoc.open();
          iframeDoc.write(html);
          iframeDoc.close();

          // Wait for render — larger dataset, give it more time
          await new Promise((resolve) => setTimeout(resolve, 1500));

          const tableEl = iframeDoc.getElementById("collectionTable");

          if (!tableEl) {
            document.body.removeChild(iframe);
            throw new Error(
              'Table with id "collectionTable" not found in template',
            );
          }

          // ── Extract headers + rows directly from the DOM (no canvas involved) ──
          const headerCells = Array.from(
            tableEl.querySelectorAll(
              "thead tr:last-child th, thead tr:last-child td",
            ),
          );
          const tableHeaders = headerCells.map((th) => th.textContent.trim());

          const bodyRows = Array.from(tableEl.querySelectorAll("tbody tr"));
          const tableBody = bodyRows.map((tr) =>
            Array.from(tr.querySelectorAll("td")).map((td) =>
              td.textContent.trim(),
            ),
          );

          let headerImgData = null;
          let headerImgRatio = 1;
          const headerContainer = iframeDoc.createElement("div");
          Array.from(
            iframeDoc.body.querySelector(".page")?.childNodes || [],
          ).forEach((node) => {
            if (node === tableEl || node.contains?.(tableEl)) return;
            headerContainer.appendChild(node.cloneNode(true));
          });

          if (headerContainer.childNodes.length) {
            const tempWrapper = iframeDoc.createElement("div");
            tempWrapper.style.cssText =
              "position:absolute; top:-99999px; left:0; width:1400px; background:#ffffff;";
            tempWrapper.appendChild(headerContainer);
            iframeDoc.body.appendChild(tempWrapper);

            const headerCanvas = await window.html2canvas(tempWrapper, {
              scale: window.devicePixelRatio > 2 ? 2 : 3,
              useCORS: true,
              allowTaint: true,
              backgroundColor: "#ffffff",
              logging: false,
            });

            headerImgData = headerCanvas.toDataURL("image/png");
            headerImgRatio = headerCanvas.height / headerCanvas.width;

            iframeDoc.body.removeChild(tempWrapper);
          }

          document.body.removeChild(iframe);

          // ── Build PDF with autoTable, 50 rows per page ────────────
          const { jsPDF } = window.jspdf;
          const pdf = new jsPDF({
            orientation: "landscape",
            unit: "px",
            format: [PAGE_W, PAGE_H],
          });

          const ROWS_PER_PAGE = 50;
          const margin = { top: 24, left: 24, right: 24, bottom: 24 };

          let startY = margin.top;

          if (headerImgData) {
            const headerImgWidth = PAGE_W - margin.left - margin.right;
            const headerImgHeight = headerImgWidth * headerImgRatio;
            pdf.addImage(
              headerImgData,
              "PNG",
              margin.left,
              startY,
              headerImgWidth,
              headerImgHeight,
              undefined,
              "FAST",
            );
            startY += headerImgHeight + 16;
          }

          const rowChunks = [];
          for (let i = 0; i < tableBody.length; i += ROWS_PER_PAGE) {
            rowChunks.push(tableBody.slice(i, i + ROWS_PER_PAGE));
          }

          if (rowChunks.length === 0) {
            rowChunks.push([]);
          }

          rowChunks.forEach((chunk, chunkIndex) => {
            pdf.autoTable({
              head: [tableHeaders],
              body: chunk,
              startY: chunkIndex === 0 ? startY : margin.top,
              margin: {
                left: margin.left,
                right: margin.right,
                bottom: margin.bottom,
              },
              startNewPage: chunkIndex > 0,
              styles: {
                fontSize: 6.5,
                cellPadding: 3,
                overflow: "linebreak",
              },
              headStyles: {
                fillColor: [240, 242, 245],
                textColor: [0, 0, 0],
                fontStyle: "bold",
                fontSize: 6.5,
              },
              didDrawPage: () => {
                const pageCount = pdf.internal.getNumberOfPages();
                pdf.setFontSize(8);
                pdf.text(
                  `Page ${pageCount}`,
                  PAGE_W - margin.right - 40,
                  PAGE_H - 10,
                );
              },
            });

            if (chunkIndex < rowChunks.length - 1) {
              pdf.addPage();
            }
          });

          // ✅ Preview — return blob
          if (returnBlob) {
            const blob = pdf.output("blob");
            return { success: true, data: { blob, type: "pdf" } };
          }

          // ✅ Export — direct save
          pdf.save(`collection-paid-${Date.now()}.pdf`);
          return { success: true };
        } catch (err) {
          console.error("PDF generation failed:", err.message);
          console.error(err.stack);
          return { success: false, error: err.message };
        }
      }

      if (exportType === "XLS") {
        return await generateCollectionPaidExcel(json.data, formData);
      }
    } catch (error) {
      console.error("Collection Paid Report error:", error);
    }
  }
  static async generateMonthlyCollectionDetailsReport(
    formData,
    exportType,
    returnBlob = false,
  ) {
    if (!formData?.branch) {
      throw new Error("Branch is required");
    } else if (!formData.from_date) {
      throw new Error("From Date is required");
    } else if (!formData.to_date) {
      throw new Error("To Date is required");
    }

    try {
      const baseUrl = getApiBaseUrl();

      const formatDate = (d) => {
        if (!d) return d;
        const date = new Date(d);
        if (isNaN(date.getTime())) return d;
        const y = date.getFullYear();
        const m = String(date.getMonth() + 1).padStart(2, "0");
        const day = String(date.getDate()).padStart(2, "0");
        return `${y}-${m}-${day}`;
      };

      const loggedInBranch = cookies.get("branch");
      const HEAD_OFFICE_BRANCHES = ["Head Office", "Mayiladuturai"];
      const branch = HEAD_OFFICE_BRANCHES.includes(loggedInBranch)
        ? formData.branch === "Head Office"
          ? "All"
          : formData.branch
        : loggedInBranch;

      const refCode = formData.ref_code?.split(" ").pop() || "";

      const params = new URLSearchParams({
        branch,
        ref_code: refCode,
        from_date: formatDate(formData.from_date),
        to_date: formatDate(formData.to_date),
      });

      const response = await fetch(
        `${baseUrl}/collectiondetailsreport?${params.toString()}`,
        {
          method: "GET",
          headers: { "Employee-ID": cookies.get("emp_id") },
        },
      );
      if (!response.ok) {
        throw new Error(`Report API failed (${response.status})`);
      }
      const json = await response.json();

      if (!json?.data || json.data.length === 0) {
        alert("No data found");
        return;
      }

      // Print the branch that was actually requested
      const reportInfo = { ...formData, branch };

      if (exportType === "PDF") {
        return await generateMonthlyCollectionPDF(
          json.data,
          reportInfo,
          returnBlob,
        );
      }

      if (exportType === "XLS") {
        return await generateMonthlyCollectionExcel(json.data, reportInfo);
      }
    } catch (error) {
      console.error("Monthly Collection Report error:", error);
      return { success: false, error: error.message };
    }
  }
  static async generateDayBookReport(formData, exportType, returnBlob = false) {
    if (!formData?.branch) {
      throw new Error("Branch is required");
    } else if (!formData.from_date) {
      throw new Error("From Date is required");
    } else if (!formData.to_date) {
      throw new Error("To Date is required");
    }
    try {
      const baseUrl = getApiBaseUrl();

      const lotNoOnly = formData.lot_no
        ? formData.lot_no.split(" - (")[0].trim()
        : formData.lot_no;

      const formatDate = (d) => {
        if (!d) return d;
        const date = new Date(d);
        if (isNaN(date.getTime())) return d;
        const y = date.getFullYear();
        const m = String(date.getMonth() + 1).padStart(2, "0");
        const day = String(date.getDate()).padStart(2, "0");
        return `${y}-${m}-${day}`;
      };
      const loggedInBranch = cookies.get("branch");
      const HEAD_OFFICE_BRANCHES = ["Head Office", "Mayiladuturai"];
      const branch = HEAD_OFFICE_BRANCHES.includes(loggedInBranch)
        ? formData?.branch === "Head Office"
          ? "All"
          : formData?.branch
        : loggedInBranch;

      const params = new URLSearchParams({
        branch: branch,
        chit_id: formData.chit_id,
        lot_no: lotNoOnly,
        from_date: formatDate(formData.from_date),
        to_date: formatDate(formData.to_date),
        report_type: "DAY_BOOK",
      });

      const url = `${baseUrl}/dailyCollectionReport?${params.toString()}`;

      const loggedEmpID = cookies.get("emp_id");
      const response = await fetch(url, {
        method: "GET",
        headers: {
          "Employee-ID": loggedEmpID,
        },
      });
      const json = await response.json();

      if (!json?.data || json.data.length === 0) {
        alert("No data found");
        return;
      }

      if (exportType === "PDF") {
        try {
          // Template is async now (base64 logo conversion)
          const html = await generateDayBookTemplate(json.data, formData);

          // ── Load libraries ───────────────────────────────────────────
          await loadScript(
            "https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js",
          );
          await loadScript(
            "https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js",
          );
          await loadScript(
            "https://cdnjs.cloudflare.com/ajax/libs/jspdf-autotable/3.8.2/jspdf.plugin.autotable.min.js",
          );
          await new Promise((resolve) => setTimeout(resolve, 200));

          if (!window.html2canvas || !window.jspdf)
            throw new Error("Required libraries failed to load");

          if (typeof window.jspdf.jsPDF.API.autoTable !== "function")
            throw new Error("autoTable plugin failed to attach to jsPDF");

          // ── iframe: render full HTML so we can read the real table rows ──
          const iframe = document.createElement("iframe");
          iframe.style.cssText = `
          position: absolute;
          left: -9999px;
          top: -9999px;
          width: 1400px;
          height: auto;
          border: none;
          visibility: hidden;
        `;
          document.body.appendChild(iframe);

          const iframeDoc =
            iframe.contentDocument || iframe.contentWindow.document;
          iframeDoc.open();
          iframeDoc.write(html);
          iframeDoc.close();

          // Wait for render — larger dataset, give it more time
          await new Promise((resolve) => setTimeout(resolve, 1500));

          const tableEl = iframeDoc.getElementById("collectionTable");

          if (!tableEl) {
            document.body.removeChild(iframe);
            throw new Error(
              'Table with id "collectionTable" not found in template',
            );
          }

          // ── Extract headers + rows directly from the DOM (no canvas involved) ──
          const headerCells = Array.from(
            tableEl.querySelectorAll(
              "thead tr:last-child th, thead tr:last-child td",
            ),
          );
          const tableHeaders = headerCells.map((th) => th.textContent.trim());

          const bodyRows = Array.from(tableEl.querySelectorAll("tbody tr"));
          const tableBody = bodyRows.map((tr) =>
            Array.from(tr.querySelectorAll("td")).map((td) =>
              td.textContent.trim(),
            ),
          );

          let headerImgData = null;
          let headerImgRatio = 1;
          const headerContainer = iframeDoc.createElement("div");
          Array.from(
            iframeDoc.body.querySelector(".page")?.childNodes || [],
          ).forEach((node) => {
            if (node === tableEl || node.contains?.(tableEl)) return;
            headerContainer.appendChild(node.cloneNode(true));
          });

          if (headerContainer.childNodes.length) {
            const tempWrapper = iframeDoc.createElement("div");
            tempWrapper.style.cssText =
              "position:absolute; top:-99999px; left:0; width:1400px; background:#ffffff;";
            tempWrapper.appendChild(headerContainer);
            iframeDoc.body.appendChild(tempWrapper);

            const headerCanvas = await window.html2canvas(tempWrapper, {
              scale: window.devicePixelRatio > 2 ? 2 : 3,
              useCORS: true,
              allowTaint: true,
              backgroundColor: "#ffffff",
              logging: false,
            });

            headerImgData = headerCanvas.toDataURL("image/png");
            headerImgRatio = headerCanvas.height / headerCanvas.width;

            iframeDoc.body.removeChild(tempWrapper);
          }

          document.body.removeChild(iframe);

          // ── Build PDF with autoTable, 50 rows per page ────────────
          const { jsPDF } = window.jspdf;
          const pdf = new jsPDF({
            orientation: "landscape",
            unit: "px",
            format: [PAGE_W, PAGE_H],
          });

          const ROWS_PER_PAGE = 50;
          const margin = { top: 24, left: 24, right: 24, bottom: 24 };

          let startY = margin.top;

          if (headerImgData) {
            const headerImgWidth = PAGE_W - margin.left - margin.right;
            const headerImgHeight = headerImgWidth * headerImgRatio;
            pdf.addImage(
              headerImgData,
              "PNG",
              margin.left,
              startY,
              headerImgWidth,
              headerImgHeight,
              undefined,
              "FAST",
            );
            startY += headerImgHeight + 16;
          }

          const rowChunks = [];
          for (let i = 0; i < tableBody.length; i += ROWS_PER_PAGE) {
            rowChunks.push(tableBody.slice(i, i + ROWS_PER_PAGE));
          }

          if (rowChunks.length === 0) {
            rowChunks.push([]);
          }

          rowChunks.forEach((chunk, chunkIndex) => {
            pdf.autoTable({
              head: [tableHeaders],
              body: chunk,
              startY: chunkIndex === 0 ? startY : margin.top,
              margin: {
                left: margin.left,
                right: margin.right,
                bottom: margin.bottom,
              },
              startNewPage: chunkIndex > 0,
              styles: {
                fontSize: 6.5,
                cellPadding: 3,
                overflow: "linebreak",
              },
              headStyles: {
                fillColor: [240, 242, 245],
                textColor: [0, 0, 0],
                fontStyle: "bold",
                fontSize: 6.5,
              },
              didDrawPage: () => {
                const pageCount = pdf.internal.getNumberOfPages();
                pdf.setFontSize(8);
                pdf.text(
                  `Page ${pageCount}`,
                  PAGE_W - margin.right - 40,
                  PAGE_H - 10,
                );
              },
            });

            if (chunkIndex < rowChunks.length - 1) {
              pdf.addPage();
            }
          });

          // ✅ Preview — return blob
          if (returnBlob) {
            const blob = pdf.output("blob");
            return { success: true, data: { blob, type: "pdf" } };
          }

          // ✅ Export — direct save
          pdf.save(`day-book-${Date.now()}.pdf`);
          return { success: true };
        } catch (err) {
          console.error("PDF generation failed:", err.message);
          console.error(err.stack);
          return { success: false, error: err.message };
        }
      }

      if (exportType === "XLS") {
        return await generateDayBookExcel(json.data, formData);
      }
    } catch (error) {
      console.error("Collection Paid Report error:", error);
    }
  }
  static async generatePassbookReport(
    formData,
    exportType,
    returnBlob = false,
  ) {
    const lotValue = formData?.lot_no || "";
    const lot_no = lotValue.split(" - ")[0].trim();
    const full_name = lotValue.match(/\((.*?)\)/)?.[1]?.trim() || "";
    try {
      const baseUrl = getApiBaseUrl();

      const params = new URLSearchParams({
        lot_no,
        chit_id: formData?.chit_id || "",
        full_name,
      });

      const url = `${baseUrl}/chitStatementReport?${params.toString()}`;

      const loggedEmpID = cookies.get("emp_id");
      const response = await fetch(url, {
        method: "GET",
        headers: {
          "Employee-ID": loggedEmpID,
        },
      });

      if (!response.ok) {
        const errorData = await response.json();
        return {
          success: false,
          error:
            errorData?.message ||
            `Server error: ${response.status} ${response.statusText}`,
        };
      }
      const json = await response.json();

      if (json?.Entry_section?.length === 0) {
        return {
          success: false,
          error: "No data found for the selected criteria",
        };
      }

      // if (exportType === "PDF") {
      //   const htmlContent = await generatePassbookTemplate(json, formData);

      //   const printWindow = window.open("", "_blank");
      //   printWindow.document.open();
      //   printWindow.document.write(htmlContent);
      //   printWindow.document.close();

      //   printWindow.onload = () => {
      //     printWindow.focus();
      //     printWindow.print();
      //   };

      //   return { success: true };
      // }

      if (exportType === "PDF") {
        try {
          const htmlContent = await generatePassbookTemplate(json, formData);

          // ── Load libraries ───────────────────────────────────────────
          await loadScript(
            "https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js",
          );
          await loadScript(
            "https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js",
          );
          await loadScript(
            "https://cdnjs.cloudflare.com/ajax/libs/jspdf-autotable/3.8.2/jspdf.plugin.autotable.min.js",
          );
          await new Promise((resolve) => setTimeout(resolve, 200));

          if (!window.html2canvas || !window.jspdf)
            throw new Error("Required libraries failed to load");

          if (typeof window.jspdf.jsPDF.API.autoTable !== "function")
            throw new Error("autoTable plugin failed to attach to jsPDF");

          // ── iframe: render full HTML so we can read the real table rows ──
          const iframe = document.createElement("iframe");
          iframe.style.cssText = `
      position: absolute;
      left: -9999px;
      top: -9999px;
      width: 1050px;
      height: auto;
      border: none;
      visibility: hidden;
    `;
          document.body.appendChild(iframe);

          const iframeDoc =
            iframe.contentDocument || iframe.contentWindow.document;
          iframeDoc.open();
          iframeDoc.write(htmlContent);
          iframeDoc.close();

          // Wait for render (logo image, layout)
          await new Promise((resolve) => setTimeout(resolve, 800));

          const tableEl = iframeDoc.querySelector("table");
          if (!tableEl) {
            document.body.removeChild(iframe);
            throw new Error("Passbook table not found in template");
          }

          // ── Extract headers + body rows from the DOM ──
          const headerCells = Array.from(tableEl.querySelectorAll("thead th"));
          const tableHeaders = headerCells.map((th) => th.textContent.trim());

          const bodyRows = Array.from(tableEl.querySelectorAll("tbody tr"));
          const tableBody = bodyRows.map((tr) =>
            Array.from(tr.querySelectorAll("td")).map((td) =>
              td.textContent.trim(),
            ),
          );

          // Footer (TOTAL row) — render as an extra styled row via autoTable's foot option
          const footRow = tableEl.querySelector("tfoot tr");
          const footCells = footRow
            ? Array.from(footRow.querySelectorAll("td")).map((td) =>
                td.textContent.trim(),
              )
            : null;

          // ── Render everything above the table (logo, title, info section) as an image ──
          let headerImgData = null;
          let headerImgRatio = 1;
          const container = iframeDoc.querySelector(".container");
          const headerContainer = iframeDoc.createElement("div");

          Array.from(container?.childNodes || []).forEach((node) => {
            if (node === tableEl || node.contains?.(tableEl)) return;
            headerContainer.appendChild(node.cloneNode(true));
          });

          if (headerContainer.childNodes.length) {
            const tempWrapper = iframeDoc.createElement("div");
            tempWrapper.style.cssText =
              "position:absolute; top:-99999px; left:0; width:1000px; background:#ffffff; padding:10px;";
            tempWrapper.appendChild(headerContainer);
            iframeDoc.body.appendChild(tempWrapper);

            const headerCanvas = await window.html2canvas(tempWrapper, {
              scale: window.devicePixelRatio > 2 ? 2 : 3,
              useCORS: true,
              allowTaint: true,
              backgroundColor: "#ffffff",
              logging: false,
            });

            headerImgData = headerCanvas.toDataURL("image/png");
            headerImgRatio = headerCanvas.height / headerCanvas.width;

            iframeDoc.body.removeChild(tempWrapper);
          }

          // ── Render the "Excess Amount" block (after the table) as an image too ──
          let footerImgData = null;
          let footerImgRatio = 1;
          const afterTableNodes = [];
          let foundTable = false;
          Array.from(container?.childNodes || []).forEach((node) => {
            if (node === tableEl) {
              foundTable = true;
              return;
            }
            if (foundTable) afterTableNodes.push(node);
          });

          if (afterTableNodes.length) {
            const footerWrapper = iframeDoc.createElement("div");
            footerWrapper.style.cssText =
              "position:absolute; top:-99999px; left:0; width:1000px; background:#ffffff; padding:10px;";
            afterTableNodes.forEach((n) =>
              footerWrapper.appendChild(n.cloneNode(true)),
            );
            iframeDoc.body.appendChild(footerWrapper);

            const footerCanvas = await window.html2canvas(footerWrapper, {
              scale: window.devicePixelRatio > 2 ? 2 : 3,
              useCORS: true,
              allowTaint: true,
              backgroundColor: "#ffffff",
              logging: false,
            });

            footerImgData = footerCanvas.toDataURL("image/png");
            footerImgRatio = footerCanvas.height / footerCanvas.width;

            iframeDoc.body.removeChild(footerWrapper);
          }

          document.body.removeChild(iframe);

          // ── Build PDF ────────────────────────────
          const { jsPDF } = window.jspdf;
          const pdf = new jsPDF({
            orientation: "portrait",
            unit: "px",
            format: "a4",
          });

          const pageWidth = pdf.internal.pageSize.getWidth();
          const margin = { top: 24, left: 24, right: 24, bottom: 24 };
          let startY = margin.top;

          if (headerImgData) {
            const imgWidth = pageWidth - margin.left - margin.right;
            const imgHeight = imgWidth * headerImgRatio;
            pdf.addImage(
              headerImgData,
              "PNG",
              margin.left,
              startY,
              imgWidth,
              imgHeight,
              undefined,
              "FAST",
            );
            startY += imgHeight + 12;
          }

          pdf.autoTable({
            head: [tableHeaders],
            body: tableBody,
            foot: footCells ? [footCells] : undefined,
            startY,
            margin: {
              left: margin.left,
              right: margin.right,
              bottom: margin.bottom,
            },
            styles: { fontSize: 7, cellPadding: 3, overflow: "linebreak" },
            headStyles: {
              fillColor: [207, 216, 220],
              textColor: [0, 0, 0],
              fontStyle: "bold",
              fontSize: 7,
            },
            footStyles: {
              fillColor: [209, 231, 221],
              textColor: [0, 0, 0],
              fontStyle: "bold",
              fontSize: 7,
            },
            didDrawPage: () => {
              const pageCount = pdf.internal.getNumberOfPages();
              pdf.setFontSize(8);
              pdf.text(
                `Page ${pageCount}`,
                pageWidth - margin.right - 40,
                pdf.internal.pageSize.getHeight() - 10,
              );
            },
          });

          let finalY = pdf.lastAutoTable.finalY + 12;

          if (footerImgData) {
            const imgWidth = 250;
            const imgHeight = imgWidth * footerImgRatio;
            // check page overflow
            if (
              finalY + imgHeight >
              pdf.internal.pageSize.getHeight() - margin.bottom
            ) {
              pdf.addPage();
              finalY = margin.top;
            }
            pdf.addImage(
              footerImgData,
              "PNG",
              margin.left,
              finalY,
              imgWidth,
              imgHeight,
              undefined,
              "FAST",
            );
          }

          if (returnBlob) {
            const blob = pdf.output("blob");
            return { success: true, type: "file", data: { blob, type: "pdf" } };
          }

          const blob = pdf.output("blob");
          return {
            success: true,
            type: "file",
            data: {
              blob,
              filename: `Passbook_${full_name || lot_no}_${Date.now()}.pdf`,
            },
          };
        } catch (err) {
          console.error("Passbook PDF generation failed:", err.message);
          console.error(err.stack);
          return { success: false, error: err.message };
        }
      }

      if (exportType === "XLS") {
        const xlsResult = await generatePassbookExcel(
          json,
          formData,
          returnBlob,
        );
        return { success: true, ...xlsResult };
      }

      return {
        success: false,
        error: "Unsupported export type",
      };
    } catch (error) {
      console.error("Passbook Report Error:", error);
    }
  }
  static async generateIndividualLedgerReport(
    formData,
    exportType,
    returnBlob = false,
  ) {
    const full_name = formData.lot_no.match(/\((.*?)\)/)?.[1] || "";
    const lot_no = formData.lot_no.split(" - ")[0];
    try {
      const baseUrl = getApiBaseUrl();

      const params = new URLSearchParams();

      params.append("chit_id", formData.chit_id);
      params.append("lot_no", lot_no);
      params.append("full_name", full_name);

      const url = `${baseUrl}/individualLedger?${params.toString()}`;

      const loggedEmpID = cookies.get("emp_id");
      const response = await fetch(url, {
        method: "GET",
        headers: {
          "Employee-ID": loggedEmpID,
        },
      });
      if (!response.ok) {
        const errorData = await response.json();
        return {
          success: false,
          error:
            errorData?.message ||
            `Server error: ${response.status} ${response.statusText}`,
        };
      }

      const json = await response.json();

      if (!json || json.length === 0) {
        return {
          success: false,
          error: "No data found for the selected criteria",
        };
      }

      // ================= PDF EXPORT =================
      if (exportType === "PDF") {
        let pdfBlob = null;

        try {
          const result = await ledgerReceiptPDF(json, {
            ...json.Entry_section,
            returnBlob: returnBlob,
          });

          if (!result.success) {
            return {
              success: false,
              error: result.error || "PDF generation failed",
            };
          }

          if (returnBlob && result.blob) {
            return {
              success: true,
              data: { blob: result.blob, type: "pdf" },
            };
          }

          return { success: true, message: "PDF downloaded successfully" };
        } catch (err) {
          console.error("ledgerReceiptPDF error:", err);
          return { success: false, error: `Template error: ${err.message}` };
        }
      }
      // if (exportType === "XLS") {
      //   return await generateIndividualLedgerExcel(json, formData);
      // }
      if (exportType === "XLS") {
        if (returnBlob) {
          const result = await generateIndividualLedgerExcel(
            json,
            formData,
            true,
          );
          return result;
        }
        return await generateIndividualLedgerExcel(json, formData);
      }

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

  static async generateRemovalIndividualLedgerReport(
    formData,
    exportType,
    returnBlob = false,
  ) {
    const full_name = formData.lot_no.match(/\((.*?)\)/)?.[1] || "";
    const lot_no = formData.lot_no.split(" - ")[0];
    try {
      const baseUrl = getApiBaseUrl();

      const params = new URLSearchParams();

      params.append("chit_id", formData.chit_id);
      params.append("lot_no", lot_no);
      params.append("full_name", full_name);

      const url = `${baseUrl}/removalIndividualLedgerReport?${params.toString()}`;

      const loggedEmpID = cookies.get("emp_id");
      const response = await fetch(url, {
        method: "GET",
        headers: {
          "Employee-ID": loggedEmpID,
        },
      });
      if (!response.ok) {
        const errorData = await response.json();
        return {
          success: false,
          error:
            errorData?.message ||
            `Server error: ${response.status} ${response.statusText}`,
        };
      }

      const json = await response.json();
      if (!json || json.length === 0) {
        return {
          success: false,
          error: "No data found for the selected criteria",
        };
      }

      // ================= PDF EXPORT =================
      if (exportType === "PDF") {
        let pdfBlob = null;

        try {
          const result = await ledgerReceiptPDF(json, {
            ...json.Entry_section,
            returnBlob: returnBlob,
          });

          if (!result.success) {
            return {
              success: false,
              error: result.error || "PDF generation failed",
            };
          }

          if (returnBlob && result.blob) {
            return {
              success: true,
              data: { blob: result.blob, type: "pdf" },
            };
          }

          return { success: true, message: "PDF downloaded successfully" };
        } catch (err) {
          console.error("ledgerReceiptPDF error:", err);
          return { success: false, error: `Template error: ${err.message}` };
        }
      }
      // if (exportType === "XLS") {
      //   return await generateIndividualLedgerExcel(json, formData);
      // }
      if (exportType === "XLS") {
        if (returnBlob) {
          const result = await generateIndividualLedgerExcel(
            json,
            formData,
            true,
          );
          return result;
        }
        return await generateIndividualLedgerExcel(json, formData);
      }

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

  static async generateMemoReport(formData, exportType, returnBlob = false) {
    try {
      const baseUrl = getApiBaseUrl();

      const lotNoOnly = formData.lot_no
        ? formData.lot_no.split(" - (")[0].trim()
        : formData.lot_no;

      const loggedInBranch = cookies.get("branch");
      const HEAD_OFFICE_BRANCHES = ["Head Office", "Mayiladuturai"];
      const branch = HEAD_OFFICE_BRANCHES.includes(loggedInBranch)
        ? HEAD_OFFICE_BRANCHES.includes(formData?.branch)
          ? "All"
          : formData?.branch
        : loggedInBranch;

      const params = new URLSearchParams({
        chit_id: formData.chit_id,
        lot_no: removeName(formData.lot_no),
        auction_no: formData.auction_no,
        from_date: formatedDate(formData.from_date),
        to_date: formatedDate(formData.to_date),
      });

      const url = `${baseUrl}/generatePaymentMemoReport?${params.toString()}`;

      const loggedEmpID = cookies.get("emp_id");
      const response = await fetch(url, {
        method: "GET",
        headers: {
          "Employee-ID": loggedEmpID,
        },
      });
      const json = await response.json();

      if (!json?.data || json.data.length === 0) {
        alert("No data found");
        return;
      }

      if (exportType === "PDF") {
        const html = await generateMemoTemplate(json.data, formData);

        // ── Load libraries ───────────────────────────────────────────
        await loadScript(
          "https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js",
        );
        await loadScript(
          "https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js",
        );
        await new Promise((resolve) => setTimeout(resolve, 200));

        if (!window.html2canvas || !window.jspdf)
          throw new Error("Required libraries failed to load");

        // ── iframe — match .print-page width (1122px) exactly ────────
        // Using PAGE_W * 2 was causing the left-alignment issue.
        const MEMO_PAGE_W = 1122;

        const iframe = document.createElement("iframe");
        iframe.style.cssText = `
          position: absolute;
          left: -9999px;
          top: -9999px;
          width: ${MEMO_PAGE_W}px;
          height: auto;
          border: none;
          visibility: hidden;
        `;
        document.body.appendChild(iframe);

        const iframeDoc =
          iframe.contentDocument || iframe.contentWindow.document;
        iframeDoc.open();
        iframeDoc.write(html);
        iframeDoc.close();

        // Wait for all memo blocks to finish rendering
        await new Promise((resolve) => setTimeout(resolve, 1500));

        // ── Find all individual memo page blocks ─────────────────────
        const printPages = Array.from(
          iframeDoc.querySelectorAll(".print-page"),
        );

        if (printPages.length === 0) {
          document.body.removeChild(iframe);
          throw new Error("No .print-page elements found in memo template");
        }

        // ── Build PDF: one page per memo block, no slicing ──────────
        const { jsPDF } = window.jspdf;
        const PAGE_W = 794; // A4 Portrait width (px @96dpi)
        const PAGE_H = 1123; // A4 Portrait height

        const pdf = new jsPDF({
          orientation: "portrait",
          unit: "px",
          format: [PAGE_W, PAGE_H],
        });
        for (let i = 0; i < printPages.length; i++) {
          const pageEl = printPages[i];

          // Measure this memo's actual rendered size
          const elW = pageEl.scrollWidth || MEMO_PAGE_W;
          const elH = pageEl.scrollHeight || pageEl.offsetHeight;

          // Capture ONLY this memo block — no slicing needed
          const canvas = await window.html2canvas(pageEl, {
            scale: 1.8,
            useCORS: true,
            allowTaint: true,
            backgroundColor: "#ffffff",
            logging: false,
            scrollX: 0,
            scrollY: 0,
            width: elW,
            height: elH,
            windowWidth: elW,
            windowHeight: elH,
          });

          if (i > 0) {
            pdf.addPage([PAGE_W, PAGE_H], "portrait");
          }

          const margin = 12;

          const maxWidth = PAGE_W - margin * 2;
          const maxHeight = PAGE_H - margin * 2;

          const ratio = Math.min(
            maxWidth / canvas.width,
            maxHeight / canvas.height,
          );

          const imgWidth = canvas.width * ratio;
          const imgHeight = canvas.height * ratio;

          // Center horizontally & vertically
          const x = (PAGE_W - imgWidth) / 2;
          const y = (PAGE_H - imgHeight) / 2;

          pdf.addImage(
            canvas.toDataURL("image/jpeg", 1.0),
            "JPEG",
            x,
            y,
            imgWidth,
            imgHeight,
            undefined,
            "FAST",
          );
        }

        document.body.removeChild(iframe);

        // ✅ Preview — return blob
        if (returnBlob) {
          const blob = pdf.output("blob");
          return { success: true, data: { blob, type: "pdf" } };
        }

        // ✅ Export — direct save
        pdf.save(`Payment_Memo_-${Date.now()}.pdf`);
        return { success: true };
      }

      if (exportType === "XLS") {
        return await generateMemoTemplateExcel(
          json.data,
          formData,
          (returnBlob = true),
        );
      }
    } catch (error) {
      console.error("Memo Report error:", error);
      return { success: false, error: error.message };
    }
  }
  static async generatePendingPrizeAmountDetailsReport(
    formData,
    exportType,
    returnBlob = false,
  ) {
    try {
      const baseUrl = getApiBaseUrl();

      const lotNoOnly = formData.lot_no
        ? formData.lot_no.split(" - (")[0].trim()
        : formData.lot_no;

      const formatDate = (d) => {
        if (!d) return "";
        const date = new Date(d);
        if (isNaN(date.getTime())) return "";
        const y = date.getFullYear();
        const m = String(date.getMonth() + 1).padStart(2, "0");
        const day = String(date.getDate()).padStart(2, "0");
        return `${y}-${m}-${day}`;
      };
      const loggedInBranch = cookies.get("branch");
      const HEAD_OFFICE_BRANCHES = ["Head Office", "Mayiladuturai"];
      const branch = HEAD_OFFICE_BRANCHES.includes(loggedInBranch)
        ? formData?.branch === "Head Office"
          ? "All"
          : formData?.branch
        : loggedInBranch;

      const params = new URLSearchParams({
        from_date: moment(formData.from_date).isValid()
          ? moment(formData.from_date).format("YYYY-MM-DD")
          : "",
        to_date: moment(formData.to_date).isValid()
          ? moment(formData.to_date).format("YYYY-MM-DD")
          : "",
      });

      const url = `${baseUrl}/auctionWinnerPendingPaymentReport?${params.toString()}`;

      const loggedEmpID = cookies.get("emp_id");
      const response = await fetch(url, {
        method: "GET",
        headers: {
          "Employee-ID": loggedEmpID,
        },
      });
      const json = await response.json();

      if (!json?.data || json.data.length === 0) {
        alert("No data found");
        return;
      }
      if (exportType === "PDF") {
        const html = await generatePendingPrizedDetailsTemplate(
          json.data,
          formData,
        );

        // ── Load libraries ───────────────────────────────────────────
        await loadScript(
          "https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js",
        );
        await loadScript(
          "https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js",
        );
        await new Promise((resolve) => setTimeout(resolve, 200));

        if (!window.html2canvas || !window.jspdf)
          throw new Error("Required libraries failed to load");

        // ── iframe: start with auto height to measure real content ──
        const iframe = document.createElement("iframe");
        iframe.style.cssText = `
        position: absolute;
        left: -9999px;
        top: -9999px;
        width: ${PAGE_W * 2}px;
        height: auto;
        border: none;
        visibility: hidden;
      `;
        document.body.appendChild(iframe);

        const iframeDoc =
          iframe.contentDocument || iframe.contentWindow.document;
        iframeDoc.open();
        iframeDoc.write(html);
        iframeDoc.close();

        // Wait for full render
        await new Promise((resolve) => setTimeout(resolve, 1200));

        // ── Measure actual content height ────────────────────────────
        const contentHeight = Math.max(
          iframeDoc.body.scrollHeight,
          iframeDoc.documentElement.scrollHeight,
          iframeDoc.body.offsetHeight,
        );

        // Set iframe to exact content height so nothing is clipped
        iframe.style.height = `${contentHeight}px`;
        await new Promise((resolve) => setTimeout(resolve, 300));

        // ── Capture FULL canvas at actual content height ─────────────
        const canvas = await window.html2canvas(iframeDoc.body, {
          scale: window.devicePixelRatio > 2 ? 2 : 3,
          useCORS: true,
          allowTaint: true,
          backgroundColor: "#ffffff",
          logging: false,
          letterRendering: true,
          imageTimeout: 0,
          removeContainer: true,
          scrollX: 0,
          scrollY: 0,
          width: iframeDoc.documentElement.scrollWidth,
          height: iframeDoc.documentElement.scrollHeight,
          windowWidth: iframeDoc.documentElement.scrollWidth,
          windowHeight: iframeDoc.documentElement.scrollHeight,
        });

        document.body.removeChild(iframe);

        // ── Split full canvas into A4 Landscape pages ────────────────
        const { jsPDF } = window.jspdf;
        const pdf = new jsPDF({
          orientation: "landscape",
          unit: "px",
          format: [PAGE_W, PAGE_H],
        });

        const canvasWidth = canvas.width;
        const canvasHeight = canvas.height;

        // How many canvas-px correspond to one PDF page height?
        const scale = canvasWidth / PAGE_W; // canvas px per pdf px
        const pageSliceH = Math.floor(PAGE_H * scale); // canvas rows per page
        const totalPages = Math.ceil(canvasHeight / pageSliceH);

        for (let page = 0; page < totalPages; page++) {
          if (page > 0) pdf.addPage([PAGE_W, PAGE_H], "landscape");

          const srcY = page * pageSliceH;
          const sliceH = Math.min(pageSliceH, canvasHeight - srcY);

          // Create a per-page slice canvas
          const slice = document.createElement("canvas");
          slice.width = canvasWidth;
          slice.height = sliceH;
          const ctx = slice.getContext("2d");
          ctx.drawImage(
            canvas,
            0,
            srcY,
            canvasWidth,
            sliceH,
            0,
            0,
            canvasWidth,
            sliceH,
          );

          const sliceImg = slice.toDataURL("image/jpeg");
          const renderedH = sliceH / scale; // pdf px height of this slice

          pdf.addImage(
            sliceImg,
            "PNG",
            0,
            0,
            PAGE_W,
            renderedH,
            undefined,
            "NONE",
          );
        }
        if (returnBlob) {
          const blob = pdf.output("blob");
          return { success: true, data: { blob, type: "pdf" } };
        }

        // ✅ Export — direct save
        pdf.save(`Pending_Prized_Details_-${Date.now()}.pdf`);
        return { success: true };
      }

      if (exportType === "XLS") {
        return await generatePendingPrizedDetailsExcel(json.data, formData);
      }
    } catch (error) {
      console.error("Groupwise Payments Summary Report error:", error);
    }
  }

  static async generateConfirmationReport(
    formData,
    exportType,
    returnBlob = false,
    reportValue,
  ) {
    const suretyTypeMap = {
      "House Property Surety": "property_security",
      "Vacant Site Property Surety": "property_security",
      "SIP Guarantee Surety": "others",
      "Own Signature Surety": "others",
      "LIC Policy Surety": "others",
      "Personal Surety": "personal_surety",
      "IT Assessee Surety": "personal_surety",
      "Husband Wife and Son Surety": "personal_surety",
      "Sufficient Surety": "all",
      "Building Form Surety": "property_security",
    };

    const surety_type = suretyTypeMap[reportValue] || "";

    try {
      const baseUrl = getApiBaseUrl();

      const loggedInBranch = cookies.get("branch");
      const HEAD_OFFICE_BRANCHES = ["Head Office", "Mayiladuturai"];
      const branch = HEAD_OFFICE_BRANCHES.includes(loggedInBranch)
        ? formData?.branch === "Head Office"
          ? "All"
          : formData?.branch
        : loggedInBranch;

      const fromDate = moment(formData.from_date).isValid()
        ? moment(formData.from_date).format("YYYY-MM-DD")
        : "";
      const toDate = moment(formData.to_date).isValid()
        ? moment(formData.to_date).format("YYYY-MM-DD")
        : "";

      const params = new URLSearchParams({
        chit_id: formData.chit_id ?? "",
        auction_no: formData.auction_no ?? "",
        lot_no: removeName(formData.lot_no) ?? "",
        from_date: fromDate ?? "",
        to_date: toDate ?? "",
        surety_type: surety_type ?? "",
      });

      const url = `${baseUrl}/generatePaymentConfirmationReport?${params.toString()}`;
      const loggedEmpID = cookies.get("emp_id");

      const response = await fetch(url, {
        method: "GET",
        headers: {
          "Employee-ID": loggedEmpID,
        },
      });

      if (!response.ok) {
        const errorText = await response.text().catch(() => "");
        throw new Error(
          `Server responded with ${response.status}${errorText ? `: ${errorText}` : ""}`,
        );
      }

      const json = await response.json();

      const is_sip =
        json?.data?.filter(
          (item) =>
            item.surety_type === "others" &&
            item.other_surety_type === "sip_guarantee",
        ) || [];

      const is_housing_property =
        json?.data?.filter(
          (item) =>
            item.surety_type === "property_security" &&
            item.property_type === "house_property",
        ) || [];

      const is_vecant_property =
        json?.data?.filter(
          (item) =>
            item.surety_type === "property_security" &&
            item.property_type === "vacant_site",
        ) || [];

      const is_building =
        json?.data
          ?.filter(
            (item) =>
              item.surety_type === "property_security" &&
              Number(item.future_due) <= 300000,
          )
          ?.map((item) => ({
            ...item,
            building_form: "yes",
          })) || [];

      const is_sufficient =
        json?.data
          ?.filter((item) => item?.surety_type)
          ?.map((item) => ({
            ...item,
            sufficient_amt: "yes",
          })) || [];

      const is_lic_policy =
        json?.data?.filter(
          (item) =>
            item.surety_type === "others" &&
            item.other_surety_type === "lic_policy",
        ) || [];

      const is_own_sign =
        json?.data?.filter(
          (item) =>
            item.surety_type === "others" &&
            item.other_surety_type === "own_signature",
        ) || [];

      const is_employee_surety =
        json?.data?.filter(
          (item) =>
            item.surety_type === "personal_surety" &&
            item.personal_surety_type === "employee_surety",
        ) || [];

      const is_business_surety =
        json?.data?.filter(
          (item) =>
            item.surety_type === "personal_surety" &&
            item.personal_surety_type === "business_surety",
        ) || [];

      const is_spouse_surety =
        json?.data?.filter(
          (item) =>
            item.surety_type === "personal_surety" &&
            item.personal_surety_type === "spouse_surety",
        ) || [];

      switch (exportType) {
        case "PDF": {
          const reportDataMap = {
            "SIP Guarantee Surety": is_sip,
            "House Property Surety": is_housing_property,
            "Vacant Site Property Surety": is_vecant_property,
            "Sufficient Surety": is_sufficient,
            "Building Form Surety": is_building,
            "Own Signature Surety": is_own_sign,
            "LIC Policy Surety": is_lic_policy,
            "Personal Surety": is_employee_surety,
            "IT Assessee Surety": is_business_surety,
            "Husband Wife and Son Surety": is_spouse_surety,
          };

          const reportData = reportDataMap[reportValue];

          if (!reportData) {
            throw new Error("Invalid report type");
          }

          // Builds the full HTML (all ".print-page" divs, one per record)
          const html = await generateConfirmationPaymentTemplateFn(
            reportData,
            formData,
          );

          await loadScript(
            "https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js",
          );
          await loadScript(
            "https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js",
          );
          await new Promise((resolve) => setTimeout(resolve, 200));

          if (!window.html2canvas || !window.jspdf) {
            throw new Error("Required libraries failed to load");
          }

          const A4_WIDTH_MM = 210;
          const A4_HEIGHT_MM = 297;
          const MARGIN_MM = 5;
          const RENDER_WIDTH_PX = 800;

          const iframe = document.createElement("iframe");
          iframe.style.cssText = `
            position: absolute;
            left: -9999px;
            top: -9999px;
            width: ${RENDER_WIDTH_PX}px;
            height: auto;
            border: none;
            visibility: hidden;
          `;
          document.body.appendChild(iframe);

          const iframeDoc =
            iframe.contentDocument || iframe.contentWindow.document;

          iframeDoc.open();
          iframeDoc.write(html);
          iframeDoc.close();

          // Give the browser time to lay out fonts/images before capture
          await new Promise((resolve) => setTimeout(resolve, 1500));

          const printPages = Array.from(
            iframeDoc.querySelectorAll(".print-page"),
          );

          if (printPages.length === 0) {
            document.body.removeChild(iframe);
            throw new Error("No .print-page elements found.");
          }

          const { jsPDF } = window.jspdf;

          // Create the PDF as true A4 portrait (in millimetres)
          const pdf = new jsPDF({
            orientation: "portrait",
            unit: "mm",
            format: [A4_WIDTH_MM, A4_HEIGHT_MM],
          });

          for (let i = 0; i < printPages.length; i++) {
            const pageEl = printPages[i];

            const elW = pageEl.scrollWidth || RENDER_WIDTH_PX;
            const elH = pageEl.scrollHeight || pageEl.offsetHeight;

            // Screenshot this one page's HTML into a canvas image
            const canvas = await window.html2canvas(pageEl, {
              scale: 1.8,
              useCORS: true,
              allowTaint: true,
              backgroundColor: "#ffffff",
              logging: false,
              scrollX: 0,
              scrollY: 0,
              width: elW,
              height: elH,
              windowWidth: elW,
              windowHeight: elH,
            });

            if (i > 0) {
              pdf.addPage([A4_WIDTH_MM, A4_HEIGHT_MM], "portrait");
            }

            const maxWidth = A4_WIDTH_MM - MARGIN_MM * 2;
            const maxHeight = A4_HEIGHT_MM - MARGIN_MM * 2;

            const ratio = Math.min(
              maxWidth / canvas.width,
              maxHeight / canvas.height,
            );

            const imgWidth = canvas.width * ratio;
            const imgHeight = canvas.height * ratio;

            // Center the image on the page
            const x = (A4_WIDTH_MM - imgWidth) / 2;
            const y = (A4_HEIGHT_MM - imgHeight) / 2;

            pdf.addImage(
              canvas.toDataURL("image/jpeg", 1.0),
              "JPEG",
              x,
              y,
              imgWidth,
              imgHeight,
              undefined,
              "FAST",
            );
          }

          document.body.removeChild(iframe);
          const filename = buildReportFilename(reportData, reportValue);

          if (returnBlob) {
            const blob = pdf.output("blob");
            return {
              success: true,
              data: {
                blob,
                type: "pdf",
                filename, // <-- passed along for the preview screen to use
              },
            };
          }

          pdf.save(filename);

          return {
            success: true,
            filename,
          };
        }

        case "XLS": {
          if (reportValue === "SIP Guarantee Surety") {
            return await generateConfirmationPaymentExcel(is_sip, formData);
          }
          if (reportValue === "House Property Surety") {
            return await generateConfirmationPaymentExcel(
              is_housing_property,
              formData,
            );
          }
          if (reportValue === "Vacant Site Property Surety") {
            return await generateConfirmationPaymentExcel(
              is_vecant_property,
              formData,
            );
          }
          if (reportValue === "Sufficient Surety") {
            return await generateConfirmationPaymentExcel(
              is_sufficient,
              formData,
            );
          }
          if (reportValue === "Building Form Surety") {
            return await generateConfirmationPaymentExcel(
              is_building,
              formData,
            );
          }
          if (reportValue === "Own Signature Surety") {
            return await generateConfirmationPaymentExcel(
              is_own_sign,
              formData,
            );
          }
          if (reportValue === "LIC Policy Surety") {
            return await generateConfirmationPaymentExcel(
              is_lic_policy,
              formData,
            );
          }
          if (reportValue === "Personal Surety") {
            return await generateConfirmationPaymentExcel(
              is_employee_surety,
              formData,
            );
          }
          if (reportValue === "IT Assessee Surety") {
            return await generateConfirmationPaymentExcel(
              is_business_surety,
              formData,
            );
          }
          if (reportValue === "Husband Wife and Son Surety") {
            return await generateConfirmationPaymentExcel(
              is_spouse_surety,
              formData,
            );
          }
        }

        default:
          throw new Error(`Unsupported export type: ${exportType}`);
      }
    } catch (error) {
      console.error("Groupwise Payments Summary Report error:", error);
      alert(`Failed to generate report: ${error.message}`);
      return { success: false, error: error.message };
    }
  }
  static async generateAuctionPerformanceReport(
    formData,
    exportType,
    returnBlob = false,
  ) {
    try {
      if (!formData?.chit_id || formData?.chit_id.trim() === "") {
        throw new Error("Chit Id is required");
      } else if (!formData?.from_date) {
        throw new Error("From Date is required");
      } else if (!formData?.to_date) {
        throw new Error("To Date is required");
      }
      const baseUrl = getApiBaseUrl();

      const loggedInBranch = cookies.get("branch");
      const HEAD_OFFICE_BRANCHES = ["Head Office", "Mayiladuturai"];
      const branch = HEAD_OFFICE_BRANCHES.includes(loggedInBranch)
        ? HEAD_OFFICE_BRANCHES.includes(formData?.branch)
          ? "All"
          : formData?.branch
        : loggedInBranch;

      const params = new URLSearchParams({
        branch: branch,
        chit_id: formData.chit_id,
        from_date: formData.from_date,
        to_date: formData.to_date,
        export_type: exportType === "PDF" ? "pdf" : "excel",
      });

      const apiUrl = `${baseUrl}/acutionPerformanceReport?${params.toString()}`;
      const loggedEmpID = cookies.get("emp_id");
      const response = await fetch(apiUrl, {
        method: "GET",
        headers: {
          "Employee-ID": loggedEmpID,
        },
      });
      const json = await response.json();

      if (exportType === "PDF") {
        const html = generateAuctionPerformance(json.data, formData);

        // Preview -> real multi-page PDF blob
        if (returnBlob) {
          const blob = await htmlToA4PdfBlob(html);
          return { success: true, data: { blob, type: "pdf" } };
        }

        // Export -> browser print dialog (unchanged)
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
  static async generateAuctionStatementReport(
    formData,
    exportType,
    returnBlob = false,
  ) {
    try {
      if (!formData?.chit_id || formData?.chit_id.trim() === "") {
        throw new Error("Chit Id is required");
      } else if (!formData?.months) {
        throw new Error("Months is required");
      }
      const baseUrl = getApiBaseUrl();

      const params = new URLSearchParams({
        chit_id: formData.chit_id,
        months: formData.months,
        to_date: formData.to_date,
      });

      const apiUrl = `${baseUrl}/auctionstatementreport?${params.toString()}`;
      const loggedEmpID = cookies.get("emp_id");
      const response = await fetch(apiUrl, {
        method: "GET",
        headers: {
          "Employee-ID": loggedEmpID,
        },
      });

      if (!response.ok) {
        throw new Error(
          `Request failed with status ${response.status}: ${response.statusText}`,
        );
      }

      const json = await response.json();

      if (exportType === "PDF") {
        const html = generateAuctionStatementPdf(json, formData);

        // Preview -> real multi-page PDF blob
        if (returnBlob) {
          const blob = await htmlToA4PdfBlob(html);
          return { success: true, data: { blob, type: "pdf" } };
        }

        // Export -> browser print dialog (unchanged)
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
        return await generateAuctionStatementExcel(json, formData, returnBlob);
      }
      return {
        success: false,
        error: `Unsupported exportType: "${exportType}"`,
      };
    } catch (error) {
      console.error("Auction Statement Report error:", error);
      return { success: false, error: error?.message || "Unknown error" };
    }
  }

  static async generateStatementOfSubscriptionReport(
    formData,
    exportType,
    returnBlob = false,
  ) {
    try {
      if (!formData?.chit_id || formData?.chit_id.trim() === "") {
        throw new Error("Chit Id is required");
      } else if (!formData?.months || formData?.months.trim() === "") {
        throw new Error("Months is required");
      }
      const baseUrl = getApiBaseUrl();

      const params = new URLSearchParams({
        chit_id: formData.chit_id,
        months: formData.months,
        to_date: formData.to_date,
      });

      const apiUrl = `${baseUrl}/subscriberStatementReport?${params.toString()}`;
      const loggedEmpID = cookies.get("emp_id");
      const response = await fetch(apiUrl, {
        method: "GET",
        headers: {
          "Employee-ID": loggedEmpID,
        },
      });

      if (!response.ok) {
        throw new Error(
          `Request failed with status ${response.status}: ${response.statusText}`,
        );
      }

      const json = await response.json();

      if (exportType === "PDF") {
        const html = generateSTATEMENTOFSUBSCRIPTIONSCOLLECTEDPdf(
          json,
          formData,
        );

        // Preview -> real multi-page PDF blob
        if (returnBlob) {
          const blob = await htmlToA4PdfBlob(html);
          return { success: true, data: { blob, type: "pdf" } };
        }

        // Export -> browser print dialog (unchanged)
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
        return await generateSTATEMENTOFSUBSCRIPTIONSCOLLECTEDExcel(
          json,
          formData,
          returnBlob,
        );
      }

      return {
        success: false,
        error: `Unsupported exportType: "${exportType}"`,
      };
    } catch (error) {
      console.error(
        "Auction Statement of Subscriptions Collected Report error:",
        error,
      );
      return { success: false, error: error?.message || "Unknown error" };
    }
  }
  static async generateMainBalanceReport(
    formData,
    exportType,
    returnBlob = false,
  ) {
    try {
      // if (!formData?.chit_id || formData?.chit_id.trim() === "") {
      //   throw new Error("Chit Id is required");
      // } else if (!formData?.months || formData?.months.trim() === "") {
      //   throw new Error("Months is required");
      // }
      const baseUrl = getApiBaseUrl();

      const params = new URLSearchParams({
        chit_id: formData.chit_id,
        months: formData.months,
        to_date: formData.to_date,
      });

      const apiUrl = `${baseUrl}/mainbalanceReport?${params.toString()}`;
      const loggedEmpID = cookies.get("emp_id");
      const response = await fetch(apiUrl, {
        method: "GET",
        headers: {
          "Employee-ID": loggedEmpID,
        },
      });

      if (!response.ok) {
        throw new Error(
          `Request failed with status ${response.status}: ${response.statusText}`,
        );
      }

      const json = await response.json();

      if (exportType === "PDF") {
        const html = generateMainBalanceSheetPDF(json, formData);

        // Preview -> real multi-page PDF blob
        if (returnBlob) {
          const blob = await htmlToA4PdfBlob(html);
          return { success: true, data: { blob, type: "pdf" } };
        }

        // Export -> browser print dialog (unchanged)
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
        return await generateMainBalanceSheet(json, formData, returnBlob);
      }

      return {
        success: false,
        error: `Unsupported exportType: "${exportType}"`,
      };
    } catch (error) {
      console.error(
        "Auction Statement of Subscriptions Collected Report error:",
        error,
      );
      return { success: false, error: error?.message || "Unknown error" };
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
  // static async generateGroupwiseAuctionSummaryReport(
  //   formData,
  //   exportType,
  //   returnBlob = false,
  // ) {
  //   try {
  //     // chit_id is the selector for this report (dropdown / autocomplete value)
  //     if (!formData?.chit_id || formData?.chit_id.trim() === "") {
  //       throw new Error("Chit Id is required");
  //     }

  //     let data;

  //     if (USE_DUMMY_DATA) {
  //       // ── Dummy data path (no network call) ──────────────────────
  //       // Optionally filter by chit_id so the preview reacts to the selection,
  //       // same as a real API would. Remove the filter if you want to always
  //       // see the full dummy table regardless of chit_id.
  //       data = DUMMY_GROUPWISE_PAYMENT_SUMMARY_DATA.filter(
  //         (row) =>
  //           !formData.chit_id ||
  //           row.chit_id.toLowerCase() === formData.chit_id.toLowerCase(),
  //       );
  //       // fallback: if nothing matches the selected chit_id, just show all
  //       // dummy rows so you can still see the design while testing
  //       if (data.length === 0) data = DUMMY_GROUPWISE_PAYMENT_SUMMARY_DATA;
  //     } else {
  //       // ── Real API path ───────────────────────────────────────────
  //       const baseUrl = getApiBaseUrl();
  //       const params = new URLSearchParams({
  //         chit_id: formData.chit_id,
  //         export_type: exportType === "PDF" ? "pdf" : "excel",
  //       });
  //       const apiUrl = `${baseUrl}/groupwiseAuctionSummaryReport?${params.toString()}`;
  //       const response = await fetch(apiUrl);
  //       const json = await response.json();
  //       data = json.data;
  //     }

  //     if (exportType === "PDF") {
  //       const html = generateGroupwiseAuctionSummaryTemplate(data, formData);

  //       const loadScript = (src) => {
  //         return new Promise((resolve, reject) => {
  //           if (document.querySelector(`script[src="${src.trim()}"]`)) {
  //             resolve();
  //             return;
  //           }
  //           const script = document.createElement("script");
  //           script.src = src.trim();
  //           script.onload = resolve;
  //           script.onerror = reject;
  //           document.head.appendChild(script);
  //         });
  //       };
  //       // ── Load libraries ─────────────────────────────────────────
  //       await loadScript(
  //         "https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js",
  //       );
  //       await loadScript(
  //         "https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js",
  //       );
  //       await new Promise((resolve) => setTimeout(resolve, 200));

  //       if (!window.html2canvas || !window.jspdf)
  //         throw new Error("Required libraries failed to load");

  //       const iframe = document.createElement("iframe");
  //       iframe.style.position = "absolute";
  //       iframe.style.left = "-9999px";
  //       iframe.style.top = "-9999px";
  //       iframe.style.width = "794px";
  //       iframe.style.height = "1123px";
  //       document.body.appendChild(iframe);

  //       const iframeDoc =
  //         iframe.contentDocument || iframe.contentWindow.document;
  //       iframeDoc.open();
  //       iframeDoc.write(html);
  //       iframeDoc.close();

  //       await new Promise((resolve) => setTimeout(resolve, 1000));

  //       const { jsPDF } = window.jspdf;
  //       const pdf = new jsPDF({
  //         orientation: "portrait",
  //         unit: "px",
  //         format: [794, 1123],
  //       });

  //       const canvas = await window.html2canvas(iframeDoc.body, {
  //         scale: window.devicePixelRatio > 2 ? window.devicePixelRatio : 3,
  //         useCORS: true,
  //         allowTaint: true,
  //         backgroundColor: "#ffffff",
  //         logging: false,
  //         imageTimeout: 0,

  //         width: iframeDoc.body.scrollWidth,
  //         height: iframeDoc.body.scrollHeight,

  //         windowWidth: iframeDoc.body.scrollWidth,
  //         windowHeight: iframeDoc.body.scrollHeight,
  //       });

  //       const imgData = canvas.toDataURL("image/jpeg");
  //       const pageWidth = pdf.internal.pageSize.getWidth();
  //       const pageHeight = pdf.internal.pageSize.getHeight();

  //       pdf.addImage(
  //         imgData,
  //         "PNG",
  //         0,
  //         0,
  //         pageWidth,
  //         pageHeight,
  //         undefined,
  //         "NONE",
  //       );
  //       document.body.removeChild(iframe);

  //       const filename = `GroupwiseAuctionSummary_${formData?.chit_id || ""}_${new Date()
  //         .toLocaleDateString("en-IN")
  //         .replace(/\//g, "-")}.pdf`;

  //       if (returnBlob) {
  //         const blob = pdf.output("blob");
  //         return { success: true, data: { blob, type: "pdf" } };
  //       }

  //       // ✅ Export — popup print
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
  //       return await this.generateGroupwiseAuctionSummaryExcel(data, formData);
  //     }
  //   } catch (error) {
  //     console.error("Groupwise Auction Summary Report error:", error);
  //   }
  // }
  // static async generateAuctionSpinnerSameBidReport(
  //   formData,
  //   exportType,
  //   returnBlob = false,
  // ) {
  //   if (!formData.chit_id) {
  //     throw new Error("Chit Id is required");
  //   } else if (!formData.auction_no) {
  //     throw new Error("Auction No is required");
  //   }
  //   try {
  //     const baseUrl = getApiBaseUrl();

  //     const loggedInBranch = cookies.get("branch");
  //     const HEAD_OFFICE_BRANCHES = ["Head Office", "Mayiladuturai"];
  //     const branch = HEAD_OFFICE_BRANCHES.includes(loggedInBranch)
  //       ? ""
  //       : loggedInBranch;

  //     const params = new URLSearchParams({
  //       branch: branch,
  //       chit_id: formData.chit_id,
  //       auction_no: formData.auction_no,
  //     });

  //     const apiUrl = `${baseUrl}/regularAuctionReport?${params.toString()}`;
  //     const loggedEmpID = cookies.get("emp_id");
  //     const response = await fetch(apiUrl, {
  //       method: "GET",
  //       headers: {
  //         "Employee-ID": loggedEmpID,
  //       },
  //     });
  //     const json = await response.json();

  //     if (exportType === "PDF") {
  //       const html = generateAuctionSpinnerSameBid(json, formData);
  //       if (returnBlob) {
  //         return { success: true, data: { html: html, type: "html" } };
  //       }
  //       // ── Load libraries ─────────────────────────────────────────
  //       const loadScript = (src) => {
  //         return new Promise((resolve, reject) => {
  //           if (document.querySelector(`script[src="${src.trim()}"]`)) {
  //             resolve();
  //             return;
  //           }
  //           const script = document.createElement("script");
  //           script.src = src.trim();
  //           script.onload = resolve;
  //           script.onerror = reject;
  //           document.head.appendChild(script);
  //         });
  //       };

  //       await loadScript(
  //         "https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js",
  //       );
  //       await loadScript(
  //         "https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js",
  //       );
  //       await new Promise((resolve) => setTimeout(resolve, 200));

  //       if (!window.html2canvas || !window.jspdf)
  //         throw new Error("Required libraries failed to load");

  //       // ── Render HTML in hidden iframe ───────────────────────────
  //       const iframe = document.createElement("iframe");
  //       iframe.style.position = "absolute";
  //       iframe.style.left = "-9999px";
  //       iframe.style.top = "-9999px";
  //       iframe.style.width = "794px"; // A4 width in px (210mm)
  //       iframe.style.height = "1123px"; // A4 height in px (297mm)
  //       document.body.appendChild(iframe);

  //       const iframeDoc =
  //         iframe.contentDocument || iframe.contentWindow.document;
  //       iframeDoc.open();
  //       iframeDoc.write(html);
  //       iframeDoc.close();

  //       await new Promise((resolve) => setTimeout(resolve, 1000));

  //       // ── Generate PDF ───────────────────────────────────────────
  //       const { jsPDF } = window.jspdf;
  //       const pdf = new jsPDF({
  //         orientation: "portrait",
  //         unit: "px",
  //         format: [794, 1123],
  //       });

  //       const canvas = await window.html2canvas(iframeDoc.body, {
  //         scale: 1.8,
  //         useCORS: true,
  //         backgroundColor: "#ffffff",
  //         width: 794,
  //         height: 1123,
  //         logging: false,
  //       });

  //       const imgData = canvas.toDataURL("image/jpeg", 0.82);
  //       pdf.addImage(imgData, "JPEG", 0, 0, 794, 1123, undefined, "FAST");

  //       document.body.removeChild(iframe);

  //       const filename = `SpinnerSameBid_${formData?.chit_id || ""}_${formData?.auction_no || ""}_${new Date()
  //         .toLocaleDateString("en-IN")
  //         .replace(/\//g, "-")}.pdf`;
  //       pdf.save(filename);

  //       return { success: true };
  //     }
  //     if (exportType === "XLS") {
  //       return await generateAuctionSpinnerSameBidExcel(json, formData);
  //     }
  //   } catch (error) {
  //     console.error("Auction Performance Report error:", error);
  //   }
  // }

  static async generateTenderReceiveInvalidBylotReport(
    formData,
    exportType,
    returnBlob = false,
  ) {
    if (!formData.chit_id) {
      throw new Error("Chit Id is required");
    } else if (!formData.auction_no) {
      throw new Error("Auction No is required");
    }
    try {
      const baseUrl = getApiBaseUrl();

      const params = new URLSearchParams({
        chit_id: formData.chit_id,
        auction_no: formData.auction_no,
      });

      const apiUrl = `${baseUrl}/regularAuctionReport?${params.toString()}`;
      const loggedEmpID = cookies.get("emp_id");
      const response = await fetch(apiUrl, {
        method: "GET",
        headers: { "Employee-ID": loggedEmpID },
      });
      if (!response.ok && response.status !== 304) {
        return { success: false, error: `Server error: ${response.status}` };
      }
      const json = await response.json();

      if (exportType === "PDF") {
        // ── Load libraries (once) ─────────────────────────────────
        const loadScript = (src) => {
          return new Promise((resolve, reject) => {
            if (document.querySelector(`script[src="${src.trim()}"]`)) {
              resolve();
              return;
            }
            const script = document.createElement("script");
            script.src = src.trim();
            script.onload = resolve;
            script.onerror = reject;
            document.head.appendChild(script);
          });
        };

        await loadScript(
          "https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js",
        );
        await loadScript(
          "https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js",
        );
        await new Promise((resolve) => setTimeout(resolve, 200));

        if (!window.html2canvas || !window.jspdf)
          throw new Error("Required libraries failed to load");

        // ── Reusable: html string -> jsPDF instance ────────────────
        const htmlToPdf = async (htmlString) => {
          const iframe = document.createElement("iframe");
          iframe.style.position = "absolute";
          iframe.style.left = "-9999px";
          iframe.style.top = "-9999px";
          iframe.style.width = "794px";
          iframe.style.height = "1123px";
          document.body.appendChild(iframe);

          const iframeDoc =
            iframe.contentDocument || iframe.contentWindow.document;
          iframeDoc.open();
          iframeDoc.write(htmlString);
          iframeDoc.close();

          await new Promise((resolve) => setTimeout(resolve, 1000));

          const { jsPDF } = window.jspdf;
          const pdf = new jsPDF({
            orientation: "portrait",
            unit: "px",
            format: [794, 1123],
          });

          const canvas = await window.html2canvas(iframeDoc.body, {
            scale: 1.8,
            useCORS: true,
            backgroundColor: "#ffffff",
            width: 794,
            height: 1123,
            logging: false,
          });

          const imgData = canvas.toDataURL("image/jpeg", 0.82);
          pdf.addImage(imgData, "JPEG", 0, 0, 794, 1123, undefined, "FAST");

          document.body.removeChild(iframe);
          return pdf;
        };

        const dateTag = new Date()
          .toLocaleDateString("en-IN")
          .replace(/\//g, "-");

        // ── 1️⃣ Auction Proceedings Memo ────────────────────────────
        const memoHtml = generateTenderReceiveInvalidBylot(json, formData);
        const memoPdf = await htmlToPdf(memoHtml);
        const memoFilename = `AuctionSpinnerByLot_${formData?.chit_id || ""}_${formData?.auction_no || ""}_${dateTag}.pdf`;

        // ── 2️⃣ Minutes of Auction Proceedings (same data) ─────────
        const minutesHtml = generateAuctionMinutesMemo(json, formData);
        const minutesPdf = await htmlToPdf(minutesHtml);
        const minutesFilename = `AuctionMinutes_${formData?.chit_id || ""}_${formData?.auction_no || ""}_${dateTag}.pdf`;

        // ✅ Preview mode — return both blobs, don't download
        if (returnBlob) {
          return {
            success: true,
            data: [
              {
                blob: memoPdf.output("blob"),
                type: "pdf",
                filename: memoFilename,
              },
              {
                blob: minutesPdf.output("blob"),
                type: "pdf",
                filename: minutesFilename,
              },
            ],
          };
        }

        // ✅ Export mode — download both, one after the other
        memoPdf.save(memoFilename);
        minutesPdf.save(minutesFilename);

        return { success: true };
      }

      if (exportType === "XLS") {
        const ordinaryExcel = await generateTenderNotReceiveBYLOTAuctionExcel(
          json,
          formData,
          true,
        );

        const minutesExcel = await generateTenderNotReceiveBYLOTMinutesExcel(
          json,
          formData,
          true,
        );

        if (returnBlob) {
          return {
            success: true,
            data: [
              {
                ...ordinaryExcel.data,
                type: "xlsx",
              },
              {
                ...minutesExcel.data,
                type: "xlsx",
              },
            ],
          };
        }

        const downloadFile = ({ blob, filename }) => {
          const url = URL.createObjectURL(blob);

          const a = document.createElement("a");
          a.href = url;
          a.download = filename;

          document.body.appendChild(a);
          a.click();
          a.remove();

          setTimeout(() => URL.revokeObjectURL(url), 1000);
        };

        downloadFile(ordinaryExcel.data);

        // Small delay so browsers don't ignore the second download
        setTimeout(() => {
          downloadFile(minutesExcel.data);
        }, 300);

        return { success: true };
      }
    } catch (error) {
      console.error("Ordinary Tender Auction Report error:", error);
      return { success: false, error: error.message };
    }
  }
  static async generateOrdinaryTenderAuctionReport(
    formData,
    exportType,
    returnBlob = false,
  ) {
    if (!formData.chit_id) {
      throw new Error("Chit Id is required");
    } else if (!formData.auction_no) {
      throw new Error("Auction No is required");
    }
    try {
      const baseUrl = getApiBaseUrl();

      const params = new URLSearchParams({
        chit_id: formData.chit_id,
        auction_no: formData.auction_no,
      });

      const apiUrl = `${baseUrl}/regularAuctionReport?${params.toString()}`;
      const loggedEmpID = cookies.get("emp_id");
      const response = await fetch(apiUrl, {
        method: "GET",
        headers: { "Employee-ID": loggedEmpID },
      });
      if (!response.ok && response.status !== 304) {
        return { success: false, error: `Server error: ${response.status}` };
      }
      const json = await response.json();

      if (exportType === "PDF") {
        // ── Load libraries (once) ─────────────────────────────────
        const loadScript = (src) => {
          return new Promise((resolve, reject) => {
            if (document.querySelector(`script[src="${src.trim()}"]`)) {
              resolve();
              return;
            }
            const script = document.createElement("script");
            script.src = src.trim();
            script.onload = resolve;
            script.onerror = reject;
            document.head.appendChild(script);
          });
        };

        await loadScript(
          "https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js",
        );
        await loadScript(
          "https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js",
        );
        await new Promise((resolve) => setTimeout(resolve, 200));

        if (!window.html2canvas || !window.jspdf)
          throw new Error("Required libraries failed to load");

        // ── Reusable: html string -> jsPDF instance ────────────────
        const htmlToPdf = async (htmlString) => {
          const iframe = document.createElement("iframe");
          iframe.style.position = "absolute";
          iframe.style.left = "-9999px";
          iframe.style.top = "-9999px";
          iframe.style.width = "794px";
          iframe.style.height = "1123px";
          document.body.appendChild(iframe);

          const iframeDoc =
            iframe.contentDocument || iframe.contentWindow.document;
          iframeDoc.open();
          iframeDoc.write(htmlString);
          iframeDoc.close();

          await new Promise((resolve) => setTimeout(resolve, 1000));

          const { jsPDF } = window.jspdf;
          const pdf = new jsPDF({
            orientation: "portrait",
            unit: "px",
            format: [794, 1123],
          });

          const canvas = await window.html2canvas(iframeDoc.body, {
            scale: 1.8,
            useCORS: true,
            backgroundColor: "#ffffff",
            width: 794,
            height: 1123,
            logging: false,
          });

          const imgData = canvas.toDataURL("image/jpeg", 0.82);
          pdf.addImage(imgData, "JPEG", 0, 0, 794, 1123, undefined, "FAST");

          document.body.removeChild(iframe);
          return pdf;
        };

        const dateTag = new Date()
          .toLocaleDateString("en-IN")
          .replace(/\//g, "-");

        // ── 1️⃣ Auction Proceedings Memo ────────────────────────────
        const memoHtml = generateOrdinaryTenderAuction(json, formData);
        const memoPdf = await htmlToPdf(memoHtml);
        const memoFilename = `OrdinaryTender_${formData?.chit_id || ""}_${formData?.auction_no || ""}_${dateTag}.pdf`;

        // ── 2️⃣ Minutes of Auction Proceedings (same data) ─────────
        const minutesHtml = generateAuctionMinutesMemo(json, formData);
        const minutesPdf = await htmlToPdf(minutesHtml);
        const minutesFilename = `AuctionMinutes_${formData?.chit_id || ""}_${formData?.auction_no || ""}_${dateTag}.pdf`;

        // ✅ Preview mode — return both blobs, don't download
        if (returnBlob) {
          return {
            success: true,
            data: [
              {
                blob: memoPdf.output("blob"),
                type: "pdf",
                filename: memoFilename,
              },
              {
                blob: minutesPdf.output("blob"),
                type: "pdf",
                filename: minutesFilename,
              },
            ],
          };
        }

        // ✅ Export mode — download both, one after the other
        memoPdf.save(memoFilename);
        minutesPdf.save(minutesFilename);

        return { success: true };
      }

      if (exportType === "XLS") {
        const ordinaryExcel = await generateOrdinaryTenderAuctionExcel(
          json,
          formData,
          true,
        );

        const minutesExcel = await generateAuctionMinutesExcel(
          json,
          formData,
          true,
        );

        if (returnBlob) {
          return {
            success: true,
            data: [
              {
                ...ordinaryExcel.data,
                type: "xlsx",
              },
              {
                ...minutesExcel.data,
                type: "xlsx",
              },
            ],
          };
        }

        const downloadFile = ({ blob, filename }) => {
          const url = URL.createObjectURL(blob);

          const a = document.createElement("a");
          a.href = url;
          a.download = filename;

          document.body.appendChild(a);
          a.click();
          a.remove();

          setTimeout(() => URL.revokeObjectURL(url), 1000);
        };

        downloadFile(ordinaryExcel.data);

        // Small delay so browsers don't ignore the second download
        setTimeout(() => {
          downloadFile(minutesExcel.data);
        }, 300);

        return { success: true };
      }
    } catch (error) {
      console.error("Ordinary Tender Auction Report error:", error);
      return { success: false, error: error.message };
    }
  }
  // static async generateAuctionSpinnerByLotReport(
  //   formData,
  //   exportType,
  //   returnBlob = false,
  // ) {
  //   if (!formData.chit_id) {
  //     throw new Error("Chit Id is required");
  //   } else if (!formData.auction_no) {
  //     throw new Error("Auction No is required");
  //   }
  //   try {
  //     const baseUrl = getApiBaseUrl();

  //     const loggedInBranch = cookies.get("branch");
  //     const HEAD_OFFICE_BRANCHES = ["Head Office", "Mayiladuturai"];
  //     const branch = HEAD_OFFICE_BRANCHES.includes(loggedInBranch)
  //       ? ""
  //       : loggedInBranch;

  //     const params = new URLSearchParams({
  //       branch: branch,
  //       chit_id: formData.chit_id,
  //       auction_no: formData.auction_no,
  //     });

  //     const apiUrl = `${baseUrl}/regularAuctionReport?${params.toString()}`;
  //     const loggedEmpID = cookies.get("emp_id");
  //     const response = await fetch(apiUrl, {
  //       method: "GET",
  //       headers: { "Employee-ID": loggedEmpID },
  //     });
  //     if (!response.ok && response.status !== 304) {
  //       return { success: false, error: `Server error: ${response.status}` };
  //     }
  //     const json = await response.json();

  //     if (exportType === "PDF") {
  //       // ── Load libraries (once) ─────────────────────────────────
  //       const loadScript = (src) => {
  //         return new Promise((resolve, reject) => {
  //           if (document.querySelector(`script[src="${src.trim()}"]`)) {
  //             resolve();
  //             return;
  //           }
  //           const script = document.createElement("script");
  //           script.src = src.trim();
  //           script.onload = resolve;
  //           script.onerror = reject;
  //           document.head.appendChild(script);
  //         });
  //       };

  //       await loadScript(
  //         "https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js",
  //       );
  //       await loadScript(
  //         "https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js",
  //       );
  //       await new Promise((resolve) => setTimeout(resolve, 200));

  //       if (!window.html2canvas || !window.jspdf)
  //         throw new Error("Required libraries failed to load");

  //       // ── Reusable: html string -> jsPDF instance ────────────────
  //       const htmlToPdf = async (htmlString) => {
  //         const iframe = document.createElement("iframe");
  //         iframe.style.position = "absolute";
  //         iframe.style.left = "-9999px";
  //         iframe.style.top = "-9999px";
  //         iframe.style.width = "794px";
  //         iframe.style.height = "1123px";
  //         document.body.appendChild(iframe);

  //         const iframeDoc =
  //           iframe.contentDocument || iframe.contentWindow.document;
  //         iframeDoc.open();
  //         iframeDoc.write(htmlString);
  //         iframeDoc.close();

  //         await new Promise((resolve) => setTimeout(resolve, 1000));

  //         const { jsPDF } = window.jspdf;
  //         const pdf = new jsPDF({
  //           orientation: "portrait",
  //           unit: "px",
  //           format: [794, 1123],
  //         });

  //         const canvas = await window.html2canvas(iframeDoc.body, {
  //           scale: 1.8,
  //           useCORS: true,
  //           backgroundColor: "#ffffff",
  //           width: 794,
  //           height: 1123,
  //           logging: false,
  //         });

  //         const imgData = canvas.toDataURL("image/jpeg", 0.82);
  //         pdf.addImage(imgData, "JPEG", 0, 0, 794, 1123, undefined, "FAST");

  //         document.body.removeChild(iframe);
  //         return pdf;
  //       };

  //       const dateTag = new Date()
  //         .toLocaleDateString("en-IN")
  //         .replace(/\//g, "-");

  //       // ── 1️⃣ Auction Proceedings Memo ────────────────────────────
  //       const memoHtml = generateAuctionSpinnerByLot(json, formData);
  //       const memoPdf = await htmlToPdf(memoHtml);
  //       const memoFilename = `AuctionSpinnerByLot_${formData?.chit_id || ""}_${formData?.auction_no || ""}_${dateTag}.pdf`;

  //       // ── 2️⃣ Minutes of Auction Proceedings (same data) ─────────
  //       const minutesHtml = generateAuctionMinutesMemo(json, formData);
  //       const minutesPdf = await htmlToPdf(minutesHtml);
  //       const minutesFilename = `AuctionMinutes_${formData?.chit_id || ""}_${formData?.auction_no || ""}_${dateTag}.pdf`;

  //       // ✅ Preview mode — return both blobs, don't download
  //       if (returnBlob) {
  //         return {
  //           success: true,
  //           data: [
  //             {
  //               blob: memoPdf.output("blob"),
  //               type: "pdf",
  //               filename: memoFilename,
  //             },
  //             {
  //               blob: minutesPdf.output("blob"),
  //               type: "pdf",
  //               filename: minutesFilename,
  //             },
  //           ],
  //         };
  //       }

  //       // ✅ Export mode — download both, one after the other
  //       memoPdf.save(memoFilename);
  //       minutesPdf.save(minutesFilename);

  //       return { success: true };
  //     }

  //     if (exportType === "XLS") {
  //       return await generateOrdinaryTenderAuctionExcel(json, formData);
  //     }
  //   } catch (error) {
  //     console.error("Ordinary Tender Auction Report error:", error);
  //     return { success: false, error: error.message };
  //   }
  // }
  static async generateTenderReceiveByLotReport(
    formData,
    exportType,
    returnBlob = false,
  ) {
    if (!formData.chit_id) {
      throw new Error("Chit Id is required");
    } else if (!formData.auction_no) {
      throw new Error("Auction No is required");
    }
    try {
      const baseUrl = getApiBaseUrl();

      const params = new URLSearchParams({
        chit_id: formData.chit_id,
        auction_no: formData.auction_no,
      });

      const apiUrl = `${baseUrl}/regularAuctionReport?${params.toString()}`;
      const loggedEmpID = cookies.get("emp_id");
      const response = await fetch(apiUrl, {
        method: "GET",
        headers: { "Employee-ID": loggedEmpID },
      });
      if (!response.ok && response.status !== 304) {
        return { success: false, error: `Server error: ${response.status}` };
      }
      const json = await response.json();

      if (exportType === "PDF") {
        // ── Load libraries (once) ─────────────────────────────────
        const loadScript = (src) => {
          return new Promise((resolve, reject) => {
            if (document.querySelector(`script[src="${src.trim()}"]`)) {
              resolve();
              return;
            }
            const script = document.createElement("script");
            script.src = src.trim();
            script.onload = resolve;
            script.onerror = reject;
            document.head.appendChild(script);
          });
        };

        await loadScript(
          "https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js",
        );
        await loadScript(
          "https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js",
        );
        await new Promise((resolve) => setTimeout(resolve, 200));

        if (!window.html2canvas || !window.jspdf)
          throw new Error("Required libraries failed to load");

        // ── Reusable: html string -> jsPDF instance ────────────────
        const htmlToPdf = async (htmlString) => {
          const iframe = document.createElement("iframe");
          iframe.style.position = "absolute";
          iframe.style.left = "-9999px";
          iframe.style.top = "-9999px";
          iframe.style.width = "794px";
          iframe.style.height = "1123px";
          document.body.appendChild(iframe);

          const iframeDoc =
            iframe.contentDocument || iframe.contentWindow.document;
          iframeDoc.open();
          iframeDoc.write(htmlString);
          iframeDoc.close();

          await new Promise((resolve) => setTimeout(resolve, 1000));

          const { jsPDF } = window.jspdf;
          const pdf = new jsPDF({
            orientation: "portrait",
            unit: "px",
            format: [794, 1123],
          });

          const canvas = await window.html2canvas(iframeDoc.body, {
            scale: 1.8,
            useCORS: true,
            backgroundColor: "#ffffff",
            width: 794,
            height: 1123,
            logging: false,
          });

          const imgData = canvas.toDataURL("image/jpeg", 0.82);
          pdf.addImage(imgData, "JPEG", 0, 0, 794, 1123, undefined, "FAST");

          document.body.removeChild(iframe);
          return pdf;
        };

        const dateTag = new Date()
          .toLocaleDateString("en-IN")
          .replace(/\//g, "-");

        // ── 1️⃣ Auction Proceedings Memo ────────────────────────────
        const memoHtml = generateOrdinaryTenderAuction(json, formData);
        const memoPdf = await htmlToPdf(memoHtml);
        const memoFilename = `OrdinaryTender_${formData?.chit_id || ""}_${formData?.auction_no || ""}_${dateTag}.pdf`;

        // ── 2️⃣ Minutes of Auction Proceedings (same data) ─────────
        const minutesHtml = generateAuctionMinutesMemo(json, formData);
        const minutesPdf = await htmlToPdf(minutesHtml);
        const minutesFilename = `AuctionMinutes_${formData?.chit_id || ""}_${formData?.auction_no || ""}_${dateTag}.pdf`;

        // ✅ Preview mode — return both blobs, don't download
        if (returnBlob) {
          return {
            success: true,
            data: [
              {
                blob: memoPdf.output("blob"),
                type: "pdf",
                filename: memoFilename,
              },
              {
                blob: minutesPdf.output("blob"),
                type: "pdf",
                filename: minutesFilename,
              },
            ],
          };
        }

        // ✅ Export mode — download both, one after the other
        memoPdf.save(memoFilename);
        minutesPdf.save(minutesFilename);

        return { success: true };
      }

      if (exportType === "XLS") {
        const ordinaryExcel = await generateTenderReceiveBYLOTAuctionExcel(
          json,
          formData,
          true,
        );

        const minutesExcel = await generateTenderReceiveBYLOTMinutesExcel(
          json,
          formData,
          true,
        );

        if (returnBlob) {
          return {
            success: true,
            data: [
              {
                ...ordinaryExcel.data,
                type: "xlsx",
              },
              {
                ...minutesExcel.data,
                type: "xlsx",
              },
            ],
          };
        }

        const downloadFile = ({ blob, filename }) => {
          const url = URL.createObjectURL(blob);

          const a = document.createElement("a");
          a.href = url;
          a.download = filename;

          document.body.appendChild(a);
          a.click();
          a.remove();

          setTimeout(() => URL.revokeObjectURL(url), 1000);
        };

        downloadFile(ordinaryExcel.data);

        // Small delay so browsers don't ignore the second download
        setTimeout(() => {
          downloadFile(minutesExcel.data);
        }, 300);

        return { success: true };
      }
    } catch (error) {
      console.error("Ordinary Tender Auction Report error:", error);
      return { success: false, error: error.message };
    }
  }

  static async generateMinimumSlabReport(
    formData,
    exportType,
    returnBlob = false,
  ) {
    if (!formData.chit_id) {
      throw new Error("Chit Id is required");
    } else if (!formData.auction_no) {
      throw new Error("Auction No is required");
    }
    try {
      const baseUrl = getApiBaseUrl();

      const params = new URLSearchParams({
        chit_id: formData.chit_id,
        auction_no: formData.auction_no,
      });

      const apiUrl = `${baseUrl}/regularAuctionReport?${params.toString()}`;
      const loggedEmpID = cookies.get("emp_id");
      const response = await fetch(apiUrl, {
        method: "GET",
        headers: { "Employee-ID": loggedEmpID },
      });
      if (!response.ok && response.status !== 304) {
        return { success: false, error: `Server error: ${response.status}` };
      }
      const json = await response.json();

      if (exportType === "PDF") {
        // ── Load libraries (once) ─────────────────────────────────
        const loadScript = (src) => {
          return new Promise((resolve, reject) => {
            if (document.querySelector(`script[src="${src.trim()}"]`)) {
              resolve();
              return;
            }
            const script = document.createElement("script");
            script.src = src.trim();
            script.onload = resolve;
            script.onerror = reject;
            document.head.appendChild(script);
          });
        };

        await loadScript(
          "https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js",
        );
        await loadScript(
          "https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js",
        );
        await new Promise((resolve) => setTimeout(resolve, 200));

        if (!window.html2canvas || !window.jspdf)
          throw new Error("Required libraries failed to load");

        // ── Reusable: html string -> jsPDF instance ────────────────
        const htmlToPdf = async (htmlString) => {
          const iframe = document.createElement("iframe");
          iframe.style.position = "absolute";
          iframe.style.left = "-9999px";
          iframe.style.top = "-9999px";
          iframe.style.width = "794px";
          iframe.style.height = "1123px";
          document.body.appendChild(iframe);

          const iframeDoc =
            iframe.contentDocument || iframe.contentWindow.document;
          iframeDoc.open();
          iframeDoc.write(htmlString);
          iframeDoc.close();

          await new Promise((resolve) => setTimeout(resolve, 1000));

          const { jsPDF } = window.jspdf;
          const pdf = new jsPDF({
            orientation: "portrait",
            unit: "px",
            format: [794, 1123],
          });

          const canvas = await window.html2canvas(iframeDoc.body, {
            scale: 1.8,
            useCORS: true,
            backgroundColor: "#ffffff",
            width: 794,
            height: 1123,
            logging: false,
          });

          const imgData = canvas.toDataURL("image/jpeg", 0.82);
          pdf.addImage(imgData, "JPEG", 0, 0, 794, 1123, undefined, "FAST");

          document.body.removeChild(iframe);
          return pdf;
        };

        const dateTag = new Date()
          .toLocaleDateString("en-IN")
          .replace(/\//g, "-");

        // ── 1️⃣ Auction Proceedings Memo ────────────────────────────
        const memoHtml = generateOrdinaryTenderAuction(json, formData);
        const memoPdf = await htmlToPdf(memoHtml);
        const memoFilename = `OrdinaryTender_${formData?.chit_id || ""}_${formData?.auction_no || ""}_${dateTag}.pdf`;

        // ── 2️⃣ Minutes of Auction Proceedings (same data) ─────────
        const minutesHtml = generateAuctionMinutesMemo(json, formData);
        const minutesPdf = await htmlToPdf(minutesHtml);
        const minutesFilename = `AuctionMinutes_${formData?.chit_id || ""}_${formData?.auction_no || ""}_${dateTag}.pdf`;

        // ✅ Preview mode — return both blobs, don't download
        if (returnBlob) {
          return {
            success: true,
            data: [
              {
                blob: memoPdf.output("blob"),
                type: "pdf",
                filename: memoFilename,
              },
              {
                blob: minutesPdf.output("blob"),
                type: "pdf",
                filename: minutesFilename,
              },
            ],
          };
        }

        // ✅ Export mode — download both, one after the other
        memoPdf.save(memoFilename);
        minutesPdf.save(minutesFilename);

        return { success: true };
      }

      if (exportType === "XLS") {
        const ordinaryExcel = await generateMinimumSlabExcel(
          json,
          formData,
          true,
        );

        const minutesExcel = await generateMinimumSlabMinutes(
          json,
          formData,
          true,
        );

        if (returnBlob) {
          return {
            success: true,
            data: [
              {
                ...ordinaryExcel.data,
                type: "xlsx",
              },
              {
                ...minutesExcel.data,
                type: "xlsx",
              },
            ],
          };
        }

        const downloadFile = ({ blob, filename }) => {
          const url = URL.createObjectURL(blob);

          const a = document.createElement("a");
          a.href = url;
          a.download = filename;

          document.body.appendChild(a);
          a.click();
          a.remove();

          setTimeout(() => URL.revokeObjectURL(url), 1000);
        };

        downloadFile(ordinaryExcel.data);

        // Small delay so browsers don't ignore the second download
        setTimeout(() => {
          downloadFile(minutesExcel.data);
        }, 300);

        return { success: true };
      }
    } catch (error) {
      console.error("Ordinary Tender Auction Report error:", error);
      return { success: false, error: error.message };
    }
  }

  static async generateFinalpaymentAuctionReport(
    formData,
    exportType,
    returnBlob = false,
  ) {
    if (!formData.chit_id) {
      throw new Error("Chit Id is required");
    } else if (!formData.auction_no) {
      throw new Error("Auction No is required");
    }
    try {
      const baseUrl = getApiBaseUrl();

      const params = new URLSearchParams({
        chit_id: formData.chit_id,
        auction_no: formData.auction_no,
      });

      const apiUrl = `${baseUrl}/regularAuctionReport?${params.toString()}`;
      const loggedEmpID = cookies.get("emp_id");
      const response = await fetch(apiUrl, {
        method: "GET",
        headers: { "Employee-ID": loggedEmpID },
      });
      if (!response.ok && response.status !== 304) {
        return { success: false, error: `Server error: ${response.status}` };
      }
      const json = await response.json();

      if (exportType === "PDF") {
        // ── Load libraries (once) ─────────────────────────────────
        const loadScript = (src) => {
          return new Promise((resolve, reject) => {
            if (document.querySelector(`script[src="${src.trim()}"]`)) {
              resolve();
              return;
            }
            const script = document.createElement("script");
            script.src = src.trim();
            script.onload = resolve;
            script.onerror = reject;
            document.head.appendChild(script);
          });
        };

        await loadScript(
          "https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js",
        );
        await loadScript(
          "https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js",
        );
        await new Promise((resolve) => setTimeout(resolve, 200));

        if (!window.html2canvas || !window.jspdf)
          throw new Error("Required libraries failed to load");

        // ── Reusable: html string -> jsPDF instance ────────────────
        const htmlToPdf = async (htmlString) => {
          const iframe = document.createElement("iframe");
          iframe.style.position = "absolute";
          iframe.style.left = "-9999px";
          iframe.style.top = "-9999px";
          iframe.style.width = "794px";
          iframe.style.height = "1123px";
          document.body.appendChild(iframe);

          const iframeDoc =
            iframe.contentDocument || iframe.contentWindow.document;
          iframeDoc.open();
          iframeDoc.write(htmlString);
          iframeDoc.close();

          await new Promise((resolve) => setTimeout(resolve, 1000));

          const { jsPDF } = window.jspdf;
          const pdf = new jsPDF({
            orientation: "portrait",
            unit: "px",
            format: [794, 1123],
          });

          const canvas = await window.html2canvas(iframeDoc.body, {
            scale: 1.8,
            useCORS: true,
            backgroundColor: "#ffffff",
            width: 794,
            height: 1123,
            logging: false,
          });

          const imgData = canvas.toDataURL("image/jpeg", 0.82);
          pdf.addImage(imgData, "JPEG", 0, 0, 794, 1123, undefined, "FAST");

          document.body.removeChild(iframe);
          return pdf;
        };

        const dateTag = new Date()
          .toLocaleDateString("en-IN")
          .replace(/\//g, "-");

        // ── 1️⃣ Auction Proceedings Memo ────────────────────────────
        const memoHtml = generateTenderReceiveInvalidBylot(json, formData);
        const memoPdf = await htmlToPdf(memoHtml);
        const memoFilename = `AuctionSpinnerByLot_${formData?.chit_id || ""}_${formData?.auction_no || ""}_${dateTag}.pdf`;

        // ── 2️⃣ Minutes of Auction Proceedings (same data) ─────────
        const minutesHtml = generateAuctionMinutesMemo(json, formData);
        const minutesPdf = await htmlToPdf(minutesHtml);
        const minutesFilename = `AuctionMinutes_${formData?.chit_id || ""}_${formData?.auction_no || ""}_${dateTag}.pdf`;

        // ✅ Preview mode — return both blobs, don't download
        if (returnBlob) {
          return {
            success: true,
            data: [
              {
                blob: memoPdf.output("blob"),
                type: "pdf",
                filename: memoFilename,
              },
              {
                blob: minutesPdf.output("blob"),
                type: "pdf",
                filename: minutesFilename,
              },
            ],
          };
        }

        // ✅ Export mode — download both, one after the other
        memoPdf.save(memoFilename);
        minutesPdf.save(minutesFilename);

        return { success: true };
      }

      if (exportType === "XLS") {
        const ordinaryExcel = await generateTenderFinalPaymentAuctionExcel(
          json,
          formData,
          true,
        );

        const minutesExcel = await generateTenderFinalPaymentMinutesExcel(
          json,
          formData,
          true,
        );

        if (returnBlob) {
          return {
            success: true,
            data: [
              {
                ...ordinaryExcel.data,
                type: "xlsx",
              },
              {
                ...minutesExcel.data,
                type: "xlsx",
              },
            ],
          };
        }

        const downloadFile = ({ blob, filename }) => {
          const url = URL.createObjectURL(blob);

          const a = document.createElement("a");
          a.href = url;
          a.download = filename;

          document.body.appendChild(a);
          a.click();
          a.remove();

          setTimeout(() => URL.revokeObjectURL(url), 1000);
        };

        downloadFile(ordinaryExcel.data);

        setTimeout(() => {
          downloadFile(minutesExcel.data);
        }, 300);

        return { success: true };
      }
    } catch (error) {
      console.error("Ordinary Tender Auction Report error:", error);
      return { success: false, error: error.message };
    }
  }

  // static async generateAuctionSpinnerByLotReport(
  //     formData,
  //     exportType,
  //     returnBlob = false,
  //   ) {
  //     if (!formData.chit_id) {
  //       throw new Error("Chit Id is required");
  //     } else if (!formData.auction_no) {
  //       throw new Error("Auction No is required");
  //     }
  //     try {
  //       const baseUrl = getApiBaseUrl();

  //       const loggedInBranch = cookies.get("branch");
  //       const HEAD_OFFICE_BRANCHES = ["Head Office", "Mayiladuturai"];
  //       const branch = HEAD_OFFICE_BRANCHES.includes(loggedInBranch)
  //         ? ""
  //         : loggedInBranch;

  //       const params = new URLSearchParams({
  //         branch: branch,
  //         chit_id: formData.chit_id,
  //         auction_no: formData.auction_no,
  //       });

  //       const apiUrl = `${baseUrl}/regularAuctionReport?${params.toString()}`;
  //       const loggedEmpID = cookies.get("emp_id");
  //       const response = await fetch(apiUrl, {
  //         method: "GET",
  //         headers: {
  //           "Employee-ID": loggedEmpID,
  //         },
  //       });
  //       const json = await response.json();

  //       if (exportType === "PDF") {
  //         const html = generateAuctionSpinnerByLot(json, formData);

  //         if (returnBlob) {
  //           return { success: true, data: { html: html, type: "html" } };
  //         }

  //         // ── Load libraries ─────────────────────────────────────────
  //         const loadScript = (src) => {
  //           return new Promise((resolve, reject) => {
  //             if (document.querySelector(`script[src="${src.trim()}"]`)) {
  //               resolve();
  //               return;
  //             }
  //             const script = document.createElement("script");
  //             script.src = src.trim();
  //             script.onload = resolve;
  //             script.onerror = reject;
  //             document.head.appendChild(script);
  //           });
  //         };

  //         await loadScript(
  //           "https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js",
  //         );
  //         await loadScript(
  //           "https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js",
  //         );
  //         await new Promise((resolve) => setTimeout(resolve, 200));

  //         if (!window.html2canvas || !window.jspdf)
  //           throw new Error("Required libraries failed to load");

  //         // ── Render HTML in hidden iframe ───────────────────────────
  //         const iframe = document.createElement("iframe");
  //         iframe.style.position = "absolute";
  //         iframe.style.left = "-9999px";
  //         iframe.style.top = "-9999px";
  //         iframe.style.width = "794px";
  //         iframe.style.height = "1123px";
  //         document.body.appendChild(iframe);

  //         const iframeDoc =
  //           iframe.contentDocument || iframe.contentWindow.document;
  //         iframeDoc.open();
  //         iframeDoc.write(html);
  //         iframeDoc.close();

  //         await new Promise((resolve) => setTimeout(resolve, 1000));

  //         // ── Generate PDF ───────────────────────────────────────────
  //         const { jsPDF } = window.jspdf;
  //         const pdf = new jsPDF({
  //           orientation: "portrait",
  //           unit: "px",
  //           format: [794, 1123],
  //         });

  //         const canvas = await window.html2canvas(iframeDoc.body, {
  //           scale: 1.8,
  //           useCORS: true,
  //           backgroundColor: "#ffffff",
  //           width: 794,
  //           height: 1123,
  //           logging: false,
  //         });

  //         const imgData = canvas.toDataURL("image/jpeg", 0.82);
  //         pdf.addImage(imgData, "JPEG", 0, 0, 794, 1123, undefined, "FAST");

  //         document.body.removeChild(iframe);

  //         const filename = `SpinnerByLot_${formData?.chit_id || ""}_${formData?.auction_no || ""}_${new Date()
  //           .toLocaleDateString("en-IN")
  //           .replace(/\//g, "-")}.pdf`;
  //         pdf.save(filename);

  //         return { success: true };
  //       }
  //       if (exportType === "XLS") {
  //         return await this.generateAuctionSpinnerByLotExcel(json.data, formData);
  //       }
  //     } catch (error) {
  //       console.error("Auction Performance Report error:", error);
  //     }
  //   }
  static async generateAuctionSpinnerByLotExcel(data, formData) {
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
  static async generateOrdinaryTenderInMinutesReport(
    formData,
    exportType,
    returnBlob = false,
  ) {
    if (!formData.chit_id) {
      throw new Error("Chit Id is required");
    } else if (!formData.auction_no) {
      throw new Error("Auction No is required");
    }
    try {
      const baseUrl = getApiBaseUrl();

      const params = new URLSearchParams({
        chit_id: formData.chit_id,
        auction_no: formData.auction_no,
      });

      const apiUrl = `${baseUrl}/regularAuctionReport?${params.toString()}`;
      const loggedEmpID = cookies.get("emp_id");
      const response = await fetch(apiUrl, {
        method: "GET",
        headers: { "Employee-ID": loggedEmpID },
      });
      if (!response.ok && response.status !== 304) {
        return { success: false, error: `Server error: ${response.status}` };
      }
      const json = await response.json();

      if (exportType === "XLS") {
        return await generateAuctionMinutesExcel(json, formData);
      }
    } catch (error) {
      console.error("Ordinary Tender Auction Report error:", error);
      return { success: false, error: error.message };
    }
  }
  static async generateTenderNotReceivedInMinutesReport(
    formData,
    exportType,
    returnBlob = false,
  ) {
    if (!formData.chit_id) {
      throw new Error("Chit Id is required");
    } else if (!formData.auction_no) {
      throw new Error("Auction No is required");
    }
    try {
      const baseUrl = getApiBaseUrl();

      const params = new URLSearchParams({
        chit_id: formData.chit_id,
        auction_no: formData.auction_no,
      });

      const apiUrl = `${baseUrl}/regularAuctionReport?${params.toString()}`;
      const loggedEmpID = cookies.get("emp_id");
      const response = await fetch(apiUrl, {
        method: "GET",
        headers: { "Employee-ID": loggedEmpID },
      });
      if (!response.ok && response.status !== 304) {
        return { success: false, error: `Server error: ${response.status}` };
      }
      const json = await response.json();
      const not_recived = true;

      if (exportType === "XLS") {
        return await generateTenderNotReceiveBYLOTMinutesExcel(
          json,
          not_recived,
          formData,
        );
      }
    } catch (error) {
      console.error("Ordinary Tender Auction Report error:", error);
      return { success: false, error: error.message };
    }
  }
  static async generateTenderReceivedInMinutesReport(
    formData,
    exportType,
    returnBlob = false,
  ) {
    if (!formData.chit_id) {
      throw new Error("Chit Id is required");
    } else if (!formData.auction_no) {
      throw new Error("Auction No is required");
    }
    try {
      const baseUrl = getApiBaseUrl();

      const params = new URLSearchParams({
        chit_id: formData.chit_id,
        auction_no: formData.auction_no,
      });

      const apiUrl = `${baseUrl}/regularAuctionReport?${params.toString()}`;
      const loggedEmpID = cookies.get("emp_id");
      const response = await fetch(apiUrl, {
        method: "GET",
        headers: { "Employee-ID": loggedEmpID },
      });
      if (!response.ok && response.status !== 304) {
        return { success: false, error: `Server error: ${response.status}` };
      }
      const json = await response.json();

      if (exportType === "XLS") {
        return await generateTenderReceiveBYLOTMinutesExcel(json, formData);
      }
    } catch (error) {
      console.error("Ordinary Tender Auction Report error:", error);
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

    if (
      subModule === "Development" &&
      reportValue === "Subscribers Address List"
    ) {
      if (!formData.chit_id) errors.push("Chit ID is required");
    }

    if (subModule === "Development" && reportValue === "Budget Report") {
      if (!formData.from_date) {
        errors.push("From Date is required");
      } else if (!formData.to_date) {
        errors.push("To Date is required");
      }
    }
    if (subModule === "Development" && reportValue === "Canvasser Report") {
      if (!formData.from_date) {
        errors.push("From Date is required");
      } else if (!formData.to_date) {
        errors.push("To Date is required");
      }
    }

    if (subModule === "Payments(Confirmation)") {
      const confirmationReports = [
        "Subscriber List",
        "SIP Guarantee Surety",
        "Personal Surety",
        "IT Assessee Surety",
        "House Property Surety",
        "Vacant Site Property Surety",
        "Husband Wife and Son Surety",
        "LIC Policy Surety",
        "Own Signature Surety",
        "Sufficient Surety",
        "Building Form Surety",
      ];

      if (
        confirmationReports.includes(reportValue) &&
        !formData.chit_id?.trim()
      ) {
        errors.push("Chit ID is required");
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
        if (reportValue === "Auction Performance Report") {
          if (!formData.chit_id || formData.chit_id.trim() === "") {
            errors.push("Chit ID is required");
          }
          if (!formData.from_date) {
            errors.push("From Date is required");
          }
          if (!formData.to_date) {
            errors.push("To Date is required");
          }
          if (formData.from_date && formData.to_date) {
            const fromDate = new Date(formData.from_date);
            const toDate = new Date(formData.to_date);
            if (fromDate > toDate) {
              errors.push("From Date must be before To Date");
            }
          }
        } else if (reportValue === "Groupwise Auction Summary") {
          if (!formData.chit_id || formData.chit_id.trim() === "") {
            errors.push("Chit ID is required");
          }
        }
        break;
    }

    return {
      isValid: errors.length === 0,
      errors,
    };
  }
}

export default ReportAPI;
