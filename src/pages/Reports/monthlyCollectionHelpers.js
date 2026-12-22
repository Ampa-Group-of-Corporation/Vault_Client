import moment from "moment";

export const COMPANY_NAME = "THE MAYAVARAM FINANCIAL CHIT CORPORATION LIMITED";
export const COMPANY_ADDRESS =
  "13 - A1, Cutchery Road, Mayiladuturai - 609 001, Tamil Nadu  |  Ph. 04364 - 223132, 223360";

// ── API field names ─────────────────────────────────────────────────────────
// These four are NOT in the API response yet. When the backend adds them,
// change the names on the right if they are different.
const EXTRA_FIELDS = {
  enrolledDate: "enrolled_date", // Month column
  totalInstallments: "total_installments", // Group column, e.g. 25
  collectedDate: "collected_date", // Collected on + yellow highlight
  collectedMode: "collected_mode", // e.g. NEFT, Cash
};

// "2026-12-15" is used as it is. "2025-11-14T18:30:00.000Z" is midnight in
// India on 15-11-2025, so timestamps are always read in Indian time.
export const parseDate = (value) => {
  if (!value) return null;
  const isDateOnly =
    typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value);
  const date = isDateOnly
    ? moment.utc(value, "YYYY-MM-DD")
    : moment(value).utcOffset("+05:30");
  return date.isValid() ? date : null;
};

const formatDate = (value, pattern = "DD-MM-YYYY") =>
  parseDate(value)?.format(pattern) ?? "";

const toNumber = (value) => Number(value) || 0;

export const formatINR = (value) => toNumber(value).toLocaleString("en-IN");

// "MFC-08" -> 8
const getChitNo = (lotNo) => {
  const match = String(lotNo ?? "").match(/(\d+)\s*$/);
  return match ? Number(match[1]) : lotNo || "-";
};

// 2500000 and 25 -> "100000*25"
const getGroup = (row) => {
  const months = toNumber(row[EXTRA_FIELDS.totalInstallments]);
  const value = toNumber(row.amount);
  return months && value ? `${Math.round(value / months)}*${months}` : "-";
};

export const getReportInfo = (formData) => {
  const from = moment(formData.from_date);
  const to = moment(formData.to_date);
  return {
    title: from.isSame(to, "month")
      ? `${from.format("MMMM").toUpperCase()} MONTH COLLECTION DETAILS`
      : "MONTHLY COLLECTION DETAILS",
    branch: formData.branch === "Head Office" ? "All" : formData.branch,
    from: from.format("DD-MM-YYYY"),
    to: to.format("DD-MM-YYYY"),
    fileName: `MonthlyCollection_${from.format("DD-MM-YYYY")}_to_${to.format("DD-MM-YYYY")}`,
  };
};

// API rows -> { groups: [[row, row], [row]], total }, one group per month
export const buildMonthlyCollection = (rows) => {
  const mapped = rows.map((row) => {
    // Until enrolled_date is available, Month uses the group's start month
    const month = parseDate(
      row[EXTRA_FIELDS.enrolledDate] || row.commencement_date,
    );
    const collectedOn = formatDate(row[EXTRA_FIELDS.collectedDate]);
    const mode = row[EXTRA_FIELDS.collectedMode];

    return {
      monthKey: month ? month.format("YYYY-MM") : "9999-99",
      dueKey: formatDate(row.ins_due_date, "YYYY-MM-DD"),
      month: month ? month.format("MMM.YY") : "-",
      group: getGroup(row),
      name: row.full_name || "-",
      value: toNumber(row.amount),
      groupNo: row.chit_id || "-",
      chitNo: getChitNo(row.lot_no),
      firstAuction: formatDate(row.first_auction_date, "Do MMM YY") || "-",
      amount: toNumber(row.ins_due),
      dueOn: formatDate(row.ins_due_date) || "-",
      insNo: row.ins_no ?? "-",
      collected: [collectedOn, mode].filter(Boolean).join(" / "),
      isCollected: Boolean(collectedOn),
      
    };
  });

  mapped.sort(
    (a, b) =>
      a.monthKey.localeCompare(b.monthKey) ||
      a.dueKey.localeCompare(b.dueKey) ||
      a.groupNo.localeCompare(b.groupNo),
  );

  const groups = [];
  mapped.forEach((row, index) => {
    row.sno = index + 1;
    const current = groups[groups.length - 1];
    if (current && current[0].monthKey === row.monthKey) current.push(row);
    else groups.push([row]);
  });

  return {
    groups,
    total: mapped.reduce((sum, row) => sum + row.amount, 0),
  };
};

export const fetchLogoDataUrl = async (src) => {
  try {
    const res = await fetch(src);
    if (!res.ok) return null;
    const blob = await res.blob();
    return await new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });
  } catch {
    return null; // the report is still generated without the logo
  }
};
