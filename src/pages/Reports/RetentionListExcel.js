import ExcelJS from "exceljs";
import { saveAs } from "file-saver";
import logoImage from "../../components/assets/Images/xlsLogo.png";

async function getLogoBase64(src) {
  try {
    const response = await fetch(src);
    const blob = await response.blob();
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64 = reader.result.split(",")[1];
        resolve({ base64, ext: blob.type.includes("png") ? "png" : "jpeg" });
      };
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });
  } catch (e) {
    console.warn("Logo load failed:", e);
    return null;
  }
}

export async function generateRetentionListExcel(
  data,
  formData,
  returnBlob = false,
) {
  try {
    if (!Array.isArray(data) || data.length === 0) {
      alert("No data to export");
      return { success: false };
    }

    // ── Date formatter ────────────────────────────────────────────
    const fmtDate = (d) => {
      if (!d) return "";
      const dt = new Date(d);
      return isNaN(dt.getTime()) ? "" : dt.toLocaleDateString("en-GB");
    };

    // ── Load logo ─────────────────────────────────────────────────
    const logoData = await getLogoBase64(logoImage);

    // ── Workbook ──────────────────────────────────────────────────
    const wb = new ExcelJS.Workbook();
    const ws = wb.addWorksheet("Retention List", {
      pageSetup: {
        orientation: "portrait",
        paperSize: 9,
        fitToPage: true,
        fitToWidth: 1,
        fitToHeight: 0,
      },
    });

    // ── Column widths ─────────────────────────────────────────────
    ws.columns = [
      { width: 7 }, // A  S.No
      { width: 18 }, // B  Full Name
      { width: 16 }, // C  Branch
      { width: 32 }, // D  Last Group Details
      { width: 14 }, // E  Mobile
      { width: 28 }, // F  Address
    ];

    // ── Style helpers ─────────────────────────────────────────────
    const thinBorder = {
      top: { style: "thin" },
      bottom: { style: "thin" },
      left: { style: "thin" },
      right: { style: "thin" },
    };

    const applyStyle = (
      cell,
      {
        bold = false,
        sz = 10,
        halign = "center",
        valign = "middle",
        wrap = false,
        border = false,
        value = null,
      } = {},
    ) => {
      if (value !== null) cell.value = value;
      cell.font = { name: "Arial", size: sz, bold };
      cell.alignment = { horizontal: halign, vertical: valign, wrapText: wrap };
      if (border) cell.border = thinBorder;
    };

    const ms = (r1, c1, r2, c2) => ws.mergeCells(r1, c1, r2, c2);

    // ── ROW 1 — Logo (left) + Company name (right) ────────────────
    ws.getRow(1).height = 55;

    // Add logo — left side (col A, row 1)
    if (logoData) {
      const logoId = wb.addImage({
        base64: logoData.base64,
        extension: logoData.ext,
      });
      ws.addImage(logoId, {
        tl: { col: 0, row: 0 },
        ext: { width: 80, height: 65 },
        editAs: "oneCell",
      });
    }

    // Company name — col B:F, row 1
    ms(1, 2, 1, 6);
    applyStyle(ws.getCell(1, 2), {
      value: "THE MAYAVARAM FINANCIAL CHIT CORPORATION LIMITED",
      bold: true,
      sz: 13,
      halign: "center",
      valign: "middle",
    });
    // Style col A row 1 (logo placeholder)
    applyStyle(ws.getCell(1, 1), { halign: "center", valign: "middle" });

    // ── ROW 2 — Address (full width) ──────────────────────────────
    ws.getRow(2).height = 20;
    ms(2, 1, 2, 6);
    applyStyle(ws.getCell(2, 1), {
      value: "13 - A1, Cutchery Road, MAYILADUTURAI - 609 001, Tamil Nadu",
      sz: 10,
      halign: "center",
      valign: "middle",
    });

    // ── ROW 3 — Act line ──────────────────────────────────────────
    ws.getRow(3).height = 35;
    ms(3, 1, 3, 6);
    applyStyle(ws.getCell(3, 1), {
      value:
        "LEDGER TO BE MAINTAINED UNDER SECTION 23 OF THE CHIT FUNDS ACT 1982 (ACT 40/82) AND RULE 25 OF THE TAMILNADU CHIT FUNDS RULES 1984",
      sz: 9,
      halign: "center",
      valign: "middle",
      wrap: true,
    });

    // ── ROW 4 — Branch ────────────────────────────────────────────
    ws.getRow(4).height = 18;
    ms(4, 1, 4, 6);
    applyStyle(ws.getCell(4, 1), {
      value: "Branch: " + (formData?.branch || "All"),
      sz: 10,
      halign: "left",
    });

    // ── ROW 5 — From Date ─────────────────────────────────────────
    ws.getRow(5).height = 18;
    ms(5, 1, 5, 6);
    applyStyle(ws.getCell(5, 1), {
      value: "From Date: " + fmtDate(formData?.from_date),
      sz: 10,
      halign: "left",
    });

    // ── ROW 6 — To Date ───────────────────────────────────────────
    ws.getRow(6).height = 18;
    ms(6, 1, 6, 6);
    applyStyle(ws.getCell(6, 1), {
      value: "To Date: " + fmtDate(formData?.to_date),
      sz: 10,
      halign: "left",
    });

    // ── ROW 7 — Title ─────────────────────────────────────────────
    ws.getRow(7).height = 24;
    ms(7, 1, 7, 6);
    applyStyle(ws.getCell(7, 1), {
      value: "RETENTION LIST",
      bold: true,
      sz: 13,
      halign: "center",
      valign: "middle",
    });

    // ── ROW 8 — Table header ──────────────────────────────────────
    ws.getRow(8).height = 28;
    const headers = [
      "S.No",
      "Full Name",
      "Introducer Name",
      "Branch",
      "Last Group Details",
      "Mobile",
      "Address",
    ];
    headers.forEach((h, i) => {
      applyStyle(ws.getCell(8, i + 1), {
        value: h,
        bold: true,
        sz: 10,
        halign: "center",
        border: true,
      });
    });

    // ── Data rows ─────────────────────────────────────────────────
    data.forEach((item, index) => {
      const rowNum = 9 + index;
      ws.getRow(rowNum).height = 55;

      const fullAddress = [item.address, item.city, item.state, item.country]
        .filter(Boolean)
        .join(", ");

      const groupDetails = Array.isArray(item.lates_chit)
        ? item.lates_chit.join(" / ")
        : item.lates_chit || "-";

      const rowData = [
        { v: index + 1, halign: "center" },
        { v: item.full_name || "-", halign: "left" },
        { v: item.employee_name || "-", halign: "left" },
        { v: formData?.branch || item.branch || "-", halign: "center" },
        { v: groupDetails, halign: "left", wrap: true },
        { v: item.mobile || "-", halign: "center" },
        { v: fullAddress || "-", halign: "left", wrap: true },
      ];

      rowData.forEach((d, i) => {
        applyStyle(ws.getCell(rowNum, i + 1), {
          value: d.v,
          sz: 10,
          halign: d.halign,
          wrap: d.wrap || false,
          border: true,
          valign: "top",
        });
      });
    });

    const buffer = await wb.xlsx.writeBuffer();
    const blob = new Blob([buffer], {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    });

    const filename = "Retention_List.xlsx";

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

    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = filename;
    link.click();
    URL.revokeObjectURL(link.href);

    return {
      success: true,
      type: "file",
      data: {
        blob,
        filename,
      },
    };
  } catch (error) {
    console.error("Retention List Excel error:", error);
    return { success: false, error: error.message };
  }
}
