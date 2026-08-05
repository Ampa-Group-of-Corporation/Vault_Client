export const REPORT_DATA = {
  mainModule: [
    { id: 1, name: "Accounts" },
    { id: 2, name: "Chit" },
    { id: 3, name: "Statutory" },
  ],

  subModule: [
    { id: 1, name: "Application" },
    { id: 2, name: "Development" },
    { id: 3, name: "Group" },
    { id: 4, name: "Ledger" },
    { id: 5, name: "Receipt" },
    { id: 6, name: "Banking" },
    { id: 7, name: "Auction" },
    { id: 8, name: "Individual" },
    { id: 9, name: "Payment" },
    { id: 10, name: "Payments (Confirmation)" },
    { id: 11, name: "Account Transaction" },
    { id: 12, name: "Forms" },
  ],

  exportType: [
    { id: 1, name: "PDF" },
    { id: 2, name: "XLS" },
  ],

  reportsList: [
    {
      category: "Application",
      items: [{ id: 1, name: "Application List" }],
    },
    {
      category: "Account Transaction",
      items: [
        { id: 1, name: "Cancelled Receipt Report" }, // fixed typo
        { id: 2, name: "Closing Balance" },
        { id: 3, name: "General Ledger" },
        { id: 4, name: "Daybook Report" },
        { id: 5, name: "General Ledger V2" },
        { id: 6, name: "Opening Balance" },
        { id: 7, name: "Trial Balance" }, // fixed spelling
        { id: 8, name: "Trial Balance V2" }, // fixed spelling
      ],
    },
    {
      category: "Development",
      items: [
        { id: 1, name: "Arrear Member List" },
        { id: 2, name: "Budget Report" },
        { id: 3, name: "Canvasser Report" },
        { id: 4, name: "Closed Group Summery" },
        { id: 5, name: "Commenced Groups Summery" },
        { id: 6, name: "Future Closed Group Summery" },
        { id: 7, name: "Retention List" },
        { id: 8, name: "Subscribers Address List" },
      ],
    },
    {
      category: "Auction",
      items: [
        { id: 1, name: "Auction Performance Report" },
        { id: 2, name: "Auction Statement" },
        { id: 3, name: "Spinner(Same-Bid)" },
        { id: 4, name: "Groupwise Auction Summary" },
        { id: 5, name: "Ordinary Tender Auction" },
        { id: 6, name: "Spinner(By-Lot)" },
        { id: 7, name: "Tender Not Received Bylot (Percentage based auction)" },
        { id: 8, name: "Tender Received Invalid Bylot Auction" },
        {
          id: 9,
          name: "Tender Received Invalid Bylot (Percentage based auction)",
        },
      ],
    },
    {
      category: "Group",
      items: [
        { id: 1, name: "Branchwise Subscriber Statement" },
        { id: 2, name: "Group List" },
        { id: 3, name: "Groupwise Opening Balance" },
        { id: 4, name: "Groupwise Subscribers Payments Summary" },
        { id: 5, name: "Groupwise Subscribers Pending Payments Summary" },
        { id: 6, name: "Groupwise Subscribers Receipts Summary" },
        { id: 7, name: "Main Balance Sheet" },
        { id: 8, name: "Subscriber Details Summary" },
        { id: 9, name: "Subscription Statement" },
        { id: 10, name: "Substitute and Transfer" },
      ],
    },
    {
      category: "Ledger",
      items: [
        { id: 1, name: "Individual Ledger" },
        { id: 3, name: "Passbook Report" },
        { id: 4, name: "Ticketwise Vital Summary Report" },
      ],
    },
    {
      category: "Receipt",
      items: [
        { id: 1, name: "Collection Dashboard" },
        { id: 2, name: "Collection Due Details" },
        { id: 3, name: "Collection Paid Details" },
        { id: 4, name: "Daily Report" },
      ],
    },
    {
      category: "Banking",
      items: [{ id: 1, name: "Banking Dashboard" }],
    },
  ],
  commonFeilds: [
    "Daybook Report",
    "Cancelled Recipt Report",
    "Closing Balance",
    "General Ledger",
    "General Ledger V2",
    "Opening Balance",
    "Trial Balance",
    "Trial Balance V2",
    "Auction Performance Report",
    "Banking Dashboard",
    "Budget Report",
    "Closed Group Summery",
    "Canvasser Report",
    "Commenced Groups Summery",
    "Future Closed Group Summery",
    "Retention List",
  ],
};
