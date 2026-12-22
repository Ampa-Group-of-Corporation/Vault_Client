export const REPORTS_DATA = {
  mainModule: [
    { id: 1, name: "Accounts" },
    { id: 2, name: "Chit" },
    { id: 3, name: "Statutory" },
  ],

  subModule: [
    { id: 1, name: "Development" },
    { id: 2, name: "Group" },
    { id: 3, name: "Ledger" },
    { id: 4, name: "Receipt" },
    { id: 5, name: "Banking" },
    { id: 6, name: "Auction" },
    { id: 7, name: "Individual" },
    { id: 8, name: "Payments" },
    { id: 9, name: "Payments(Confirmation)" },
    { id: 10, name: "Account Transation" },
    { id: 11, name: "Forms" },
    { id: 12, name: "Canvasser" },
  ],

  exportType: [
    { id: 1, name: "PDF" },
    { id: 2, name: "XLS" },
  ],

  reportsList: [
    // {
    //   category: "Application",
    //   items: [{ id: 1, name: "Application List" }],
    // },
    {
      category: "Account Transation",
      items: [
        { id: 1, name: "Cancelled Recipt Report" },
        { id: 2, name: "Closing Balance" },
        { id: 3, name: "General Ledger" },
        { id: 4, name: "Daybook Report" },
        { id: 5, name: "General Ledger V2" },
        { id: 6, name: "Opening Balance" },
        { id: 7, name: "Trail Balance" },
        { id: 8, name: "Trail Balance V2" },
        { id: 9, name: "Accounts GST Report" },
      ],
    },
    {
      category: "Development",
      items: [
        { id: 1, name: "Application List" },
        { id: 2, name: "Arrear Member List" },
        { id: 3, name: "Budget Report" },
        { id: 4, name: "Commenced Groups" },
        { id: 5, name: "Closed Groups" },
        { id: 6, name: "Canvasser Report" },
        { id: 7, name: "Future Closed Group Summery" },
        { id: 8, name: "Retention List" },
        { id: 9, name: "Subscribers Address List" },
        { id: 10, name: "Individual Canvasser List" },
        { id: 11, name: "Substitute" },
        { id: 12, name: "Transfer" },
        { id: 13, name: "PNL Sheet Report" },
      ],
    },
    {
      category: "Auction",
      items: [
        { id: 1, name: "Auction Performance Report" },
        { id: 2, name: "Auction Statement" },
        { id: 4, name: "Groupwise Auction Summary" },
        { id: 5, name: "Ordinary Tender Auction" },
        // { id: 6, name: "Spinner(By-Lot)" },
        { id: 6, name: "Tender Receive ByLot Auction" },
        { id: 7, name: "Tender Not Receive Bylot (Percentage based auction)" },
        { id: 8, name: "Tender Not Receive Bylot Auction" },
        {
          id: 9,
          name: "Tender Receive Invalid Bylot (Percentage based auction)",
        },
        { id: 10, name: "Final Payment Auction" },
      ],
    },
    {
      category: "Group",
      items: [
        { id: 1, name: "Branchwise Subscriber Statement" },
        { id: 2, name: "Group List" },
        { id: 3, name: "Groupwise opening balance" },
        { id: 4, name: "Groupwise subscribers payments summary" },
        { id: 4, name: "Groupwise subscribers pending payments summary" },
        { id: 5, name: "Groupwise subscribers Receipts summary" },
        { id: 6, name: "Main balance sheet" },
        { id: 7, name: "Subscriber Details summary" },
        { id: 8, name: "Subscription Statement" },
      ],
    },
    {
      category: "Ledger",
      items: [
        { id: 1, name: "Individual ledger" },
        { id: 2, name: "Removal Individual ledger" },
        { id: 3, name: "Passbook report" },
        { id: 4, name: "Ticketwise vital summary" },
      ],
    },
    {
      category: "Receipt",
      items: [
        { id: 1, name: "Collection dashboard" },
        { id: 2, name: "Collection due details" },
        { id: 3, name: "Collection paid details" },
        { id: 4, name: "Monthly Collection details" },
      ],
    },
    {
      category: "Banking",
      items: [{ id: 1, name: "Banking Dashboard" }],
    },
    {
      category: "Canvasser",
      items: [{ id: 1, name: "Daily Canvasser Report" }],
    },
    {
      category: "Individual",
      items: [
        { id: 1, name: "Suit Ledger Documents" },
        { id: 2, name: "Daily Collection Dashboard" },
      ],
    },
    {
      category: "Payments",
      items: [
        { id: 1, name: "Memo" },
        { id: 2, name: "Payment Dashboard" },
        { id: 3, name: "Pending Prize Amount Details" },
        { id: 4, name: "Payment GST Report" },
        { id: 5, name: "Groupwise subscribers payments summary" },
        { id: 6, name: "Groupwise subscribers pending payments summary" },
      ],
    },
    {
      category: "Payments(Confirmation)",
      items: [
        { id: 1, name: "IT Assessee Surety" },
        { id: 2, name: "House Property Surety" },
        { id: 3, name: "Vacant Site Property Surety" },
        { id: 4, name: "Husband Wife and Son Surety" },
        { id: 5, name: "LIC Policy Surety" },
        { id: 6, name: "Own Signature Surety" },
        { id: 7, name: "Personal Surety" },
        { id: 8, name: "SIP Guarantee Surety" },
        { id: 9, name: "Sufficient Surety" },
        { id: 10, name: "Building Form Surety" },
      ],
    },
    {
      category: "Forms",
      items: [
        { id: 1, name: "Final Payment In Minutes" },
        { id: 2, name: "Minutes Report" },
        { id: 3, name: "Ordinary Tender In Minutes" },
        { id: 4, name: "Tender Not Recd In Minutes" },
        {
          id: 5,
          name: "Tender Not Recd In Minutes (Percentage based auction)",
        },
        { id: 6, name: "Tender Rect Bylot In Minutes" },
        {
          id: 7,
          name: "Tender Rect Bylot In Minutes (Percentage based auction)",
        },
      ],
    },
  ],

  commonFields: [
    "Application List",
    "Daybook Report",
    "Cancelled Recipt Report",
    "Closing Balance",
    "General Ledger",
    "General Ledger V2",
    "Opening Balance",
    "Trail Balance",
    "Trail Balance V2",
    "Auction Performance Report",
    "Banking Dashboard",
    "Budget Report",
    "Closed Group Summery",
    "Commenced Groups",
    "Closed Groups",
    "Canvasser Report",
    "Commenced Groups Summery",
    "Retention List",
    "Substitute",
    "Transfer",
    // "Auction Statement",
    "Arrear Member List",
    "Individual Canvasser List",
    "Groupwise subscribers payments summary",
    "Groupwise subscribers pending payments summary",
    "Group List",
    "Branchwise Subscriber Statement",
    // "Subscription Statement",
    "Daily Collection Dashboard",
    "Suit Ledger Documents",
    "Dashboard",
    "Memo",
    "Payment Dashboard",
    "Pending Prize Amount Details",
    "Payment GST Report",
    "Accounts GST Report",
    "PNL Sheet Report",
    "IT Assessee Surety",
    "House Property Surety",
    "Vacant Site Property Surety",
    "Husband Wife and Son Surety",
    "Building Form Surety",
    "LIC Policy Surety",
    "Own Signature Surety",
    "Personal Surety",
    "SIP Guarantee Surety",
    "Sufficient Surety",
    "Daily report",
    "Collection paid details",
    "Collection dashboard",
    "Monthly Collection details",
  ],

  canvasserFields: ["Arrear Member List", "Canvasser Report"],
  unAdjustedFields: ["Collection paid details", "Collection due details"],
};

// API Configuration for different modules
export const API_CONFIG = {
  baseURL: process.env.REACT_APP_API_BASE_URL || "http://localhost:3001/api",

  // Module-specific endpoints
  endpoints: {
    "Account Transation": {
      "Daybook Report": "/reports/receipt/day-book",
      "General Ledger": "/reports/accounts/general-ledger",
      "General Ledger V2": "/reports/accounts/general-ledger-v2",
      "Trail Balance": "/reports/accounts/trail-balance",
      "Trail Balance V2": "/reports/accounts/trail-balance-v2",
      "Cancelled Recipt Report": "/reports/accounts/cancelled-receipt",
      "Closing Balance": "/reports/accounts/closing-balance",
      "Opening Balance": "/reports/accounts/opening-balance",
    },
    // Application: {
    //   "Application List": "/reports/application/list",
    // },
    Auction: {
      "Auction Performance Report": "/reports/auction/performance",
      "Auction Statement": "/reports/auction/statement",
      "Spinner(Same-Bid)": "/reports/auction/bylot-tender",
      "Groupwise Auction Summary": "/reports/auction/groupwise-summary",
      "Ordinary Tender Auction": "/reports/auction/ordinary-tender",
      "Spinner(By-Lot)": "/reports/auction/tender-not-receive-bylot",
      "Tender Receive ByLot Auction": "/reports/auction/tender-receive-bylot",
      "Tender Not Receive Bylot (Percentage based auction)":
        "/reports/auction/tender-not-receive-bylot-percentage",
      "Tender Not Receive Bylot Auction":
        "/reports/auction/tender-receive-invalid-bylot",
      "Tender Receive Invalid Bylot (Percentage based auction)":
        "/reports/auction/tender-receive-invalid-bylot-percentage",
      "Final Payment Auction": "/reports/auction/final-payment-auction",
    },
    Development: {
      "Application List": "/reports/development/application-list",
      "Arrear Member List": "/reports/development/arrear-members",
      "Budget Report": "/reports/development/budget",
      "Canvasser Report": "/reports/development/canvasser",
      "Individual Canvasser List": "/reports/development/individual-canvasser",
      "Closed Group Summery": "/reports/development/closed-group-summary",
      "Commenced Groups Summery":
        "/reports/development/commenced-groups-summary",
      "Future Closed Group Summery":
        "/reports/development/future-closed-group-summary",
      "Retention List": "/reports/development/retention",
      "Subscribers Address List": "/reports/development/subscribers-address",
      Substitute: "/reports/group/substitute-transfer",
      Transfer: "/reports/group/substitute-transfer",
    },
    Group: {
      "Branchwise Subscriber Statement": "/reports/group/branchwise-subscriber",
      "Group List": "/reports/group/list",
      "Groupwise opening balance": "/reports/group/opening-balance",
      "Groupwise subscribers payments summary":
        "/reports/group/payments-summary",
      "Groupwise subscribers pending payments summary":
        "/reports/group/pending-payments-summary",
      "Groupwise subscribers Receipts summary":
        "/reports/group/receipts-summary",
      "Main balance sheet": "/reports/group/balance-sheet",
      "Subscriber Details summary": "/reports/group/subscriber-details",
      "Subscription Statement": "/reports/group/subscription-statement",
    },
    Payments: {
      Memo: "/reports/payments/memo",
      "Payment Dashboard": "/reports/payments/dashboard",
      "Pending Prize Amount Details": "/reports/payments/pending-prize-amount",
      "Payment GST Report": "reports/payments/payment-gst",
      "Groupwise subscribers payments summary":
        "/reports/group/payments-summary",
      "Groupwise subscribers pending payments summary":
        "/reports/group/pending-payments-summary",
    },
    Ledger: {
      "Individual ledger": "/reports/ledger/individual",
      "Removal Individual ledger": "/reports/ledger/individual",
      "Passbook report": "/reports/ledger/passbook",
      "Ticketwise vital summary report": "/reports/ledger/ticketwise-vital",
    },
    Receipt: {
      "Collection dashboard": "/reports/receipt/collection-dashboard",
      "Collection due details": "/reports/receipt/collection-due",
      "Collection paid details": "/reports/receipt/collection-paid",
      // "Daily report": "/reports/receipt/daily",
    },
    Banking: {
      "Banking Dashboard": "/reports/banking/dashboard",
    },

    Forms: {
      "Ordinary Tender In Minutes": "/reports/forms/ordinary-tender-in-minutes",
      "Tender Not Recd In Minutes": "/reports/forms/tender-not-recd-in-minutes",
      "Tender Rect Bylot In Minutes":
        "/reports/forms/tender-rect-bylot-in-minutes",
    },
  },
};

// Utility functions
export const getFilteredSubModules = (mainModule) => {
  switch (mainModule) {
    case "Accounts":
      return REPORTS_DATA.subModule.filter(
        (item) => item.name === "Account Transation",
      );
    case "Statutory":
      return REPORTS_DATA.subModule.filter((item) => item.name === "Forms");
    default:
      return REPORTS_DATA.subModule.filter(
        (item) => item.name !== "Forms" && item.name !== "Account Transation",
      );
  }
};

export const getFilteredReports = (subModule) => {
  const matchedReport = REPORTS_DATA.reportsList.find(
    (report) => report.category === subModule,
  );
  return matchedReport ? matchedReport.items : [];
};

// Get API endpoint for specific module and report
export const getApiEndpoint = (subModule, reportValue) => {
  const moduleEndpoints = API_CONFIG.endpoints[subModule];
  if (!moduleEndpoints) {
    throw new Error(`No API endpoints configured for module: ${subModule}`);
  }

  const endpoint = moduleEndpoints[reportValue];
  if (!endpoint) {
    throw new Error(
      `No API endpoint configured for report: ${reportValue} in module: ${subModule}`,
    );
  }

  return `${API_CONFIG.baseURL}${endpoint}`;
};
