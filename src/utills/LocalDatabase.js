import moment from "moment";
import Helpers from "./Helpers";

const getAllSuretyMembers = [
  {
    aadhar_no: "2345 5678 8653",
    member_name: "Aravind",
    surety_id: "SWE1214",
  },
  {
    aadhar_no: "9874 1234 5678",
    member_name: "Meena",
    surety_id: "SWE2345",
  },
  {
    aadhar_no: "1234 5678 9101",
    member_name: "Kumar",
  },
  {
    aadhar_no: "4532 5678 9123",
    member_name: "Ravi",
    surety_id: "SWE3456",
  },
  {
    aadhar_no: "6789 1234 8765",
    member_name: "Lakshmi",
    surety_id: "SWE4567",
  },
  {
    aadhar_no: "8765 4321 2345",
    member_name: "Rohit",
  },
  {
    aadhar_no: "5647 8974 1234",
    member_name: "Suresh",
    surety_id: "SWE5678",
  },
  {
    aadhar_no: "7894 5643 2190",
    member_name: "Priya",
  },
  {
    aadhar_no: "9087 6543 1234",
    member_name: "Rahul",
    surety_id: "SWE6789",
  },
  {
    aadhar_no: "1298 7654 8976",
    member_name: "Deepa",
  },
];

const installmentDues = [
  { id: 1, head: "ins_no" },
  { id: 2, head: "ins_dividend", change: () => "Dividend" },
  {
    id: 3,
    head: "ins_due_date",
    change: () => "Paid Date",
    transform: (e) => {
      return moment(e).utc().format("DD-MM-YYYY");
    },
  },
  { id: 4, head: "ins_due" },
  { id: 6, head: "ins_status", change: () => "Status" },
  { id: 7, head: "ins_approval_status", change: () => "Approved Details" },
];

const salutation = [
  { id: 1, name: "mr" },
  { id: 2, name: "mrs" },
  { id: 3, name: "mis" },
];
const gender = [
  { id: 1, name: "male" },
  { id: 2, name: "female" },
  { id: 3, name: "others" },
];
const marital_status = [
  { id: 1, name: "married" },
  { id: 2, name: "unmarried" },
  { id: 3, name: "divorced" },
  { id: 4, name: "widowed" },
];

const introducer_type = [
  { id: 1, name: "employee" },
  { id: 2, name: "agent" },
];
const nominee_relationship = [
  { id: 1, name: "Father" },
  { id: 2, name: "Mother" },
  { id: 3, name: "Brother" },
  { id: 4, name: "Sister" },
  { id: 5, name: "Spouse" },
  { id: 6, name: "Daughter" },
  { id: 7, name: "Son" },
  { id: 8, name: "Father_In_Law" },
  { id: 9, name: "Mother_In_Lawe" },
  { id: 10, name: "Son_In_Law" },
  { id: 11, name: "Daughter_In_Law" },
  { id: 12, name: "Brother_In_Law" },
  { id: 13, name: "Sister_In_Law" },
  { id: 14, name: "Grand_Father" },
  { id: 15, name: "Grand_Mother" },
  { id: 16, name: "Grand_Son" },
  { id: 13, name: "Grand_Daughter" },
  { id: 14, name: "Niece" },
  { id: 15, name: "Nephew" },
];
const suretyDataType = [
  { id: 1, name: "Surety To" },
  { id: 2, name: "Surety From" },
];
const dropdown = [
  { id: 1, name: "yes" },
  { id: 2, name: "no" },
];
const surety_type = [
  {
    id: 1,
    name: "undertaking",
  },
  {
    id: 2,
    name: "property_security",
  },
  {
    id: 3,
    name: "personal_surety",
  },
  {
    id: 4,
    name: "chit_undertaking",
  },
  {
    id: 5,
    name: "full_settlement",
  },
  {
    id: 6,
    name: "final_settlement",
  },
  {
    id: 7,
    name: "continuous_property",
  },
  {
    id: 8,
    name: "others",
  },
];
const pricedType = [
  { id: 1, name: "Non-Priced" },
  { id: 2, name: "Priced" },
];
const otherstype = [
  { id: 1, name: "bank_guarantee" },
  { id: 2, name: "own_signature" },
  { id: 3, name: "lic_policy" },
  { id: 4, name: "sip_guarantee" },
  { id: 5, name: "gold_guarantee" },
];
const employeeType = [
  { id: 1, name: "government_sector" },
  { id: 2, name: "private_sector" },
];
const finalSecurityDrop = [
  { id: 1, name: "house_property(terraced)" },
  { id: 2, name: "house_property(tiled)" },
  { id: 3, name: "vacant_site" },
  { id: 4, name: "flat_apartment" },
  { id: 5, name: "commercial_property" },
];
const PropertySecurityDrop = [
  { id: 1, name: "house_property" },
  { id: 3, name: "vacant_site" },
  { id: 4, name: "flat_apartment" },
  { id: 5, name: "commercial_property" },
];
const finalSecurity = [
  "house_property(terraced)",
  "house_property(tiled)",
  "vacant_site",
  "flat_apartment",
  "commercial_property",
];
const personalSurety = [
  { id: 1, name: "employee_surety" },
  { id: 2, name: "business_surety" },
  { id: 3, name: "spouse_surety" },
  { id: 4, name: "pensioner_surety" },
];

const employeeRights = [
  { id: 1, name: "first_approval" },
  { id: 2, name: "final_approval" },
  { id: 3, name: "no_rights" },
];

const source_income = [
  { id: 1, name: "current_employment" },
  { id: 2, name: "current_business" },
];

const nearestPolice = [{ id: 1, name: "Mayiladuturai" }];
const registrationOffice = [
  { id: 1, name: "Deputy Register of Chits,Mayiladuturai" },
];

const paidHeadings = [
  { id: 1, head: "Ins No" },
  { id: 2, head: "Amount" },
  { id: 3, head: "Details" },
];
const paidDetails = [];

const commonApplicationLabels = [
  { id: 1, name: "Personal Photo*", key: "personal_photo" },
  { id: 2, name: "Aadhar Card*", key: "aadhar_card" },
  { id: 3, name: "Pan Card", key: "pan_card" },
  { id: 4, name: "Bank Passbook*", key: "bank_passbook" },
  { id: 5, name: "Driving License", key: "driving_license" },
  { id: 6, name: "Voter ID", key: "voter_id" },
  { id: 7, name: "Smart Card", key: "smart_card" },
  { id: 8, name: "Sign Img*", key: "signature" },
];

const paymentMode = [
  { id: 1, name: "monthly_subscription", change: () => "Subscription" },
  { id: 2, name: "charges", change: () => "Charges" },
  { id: 3, name: "others" },
];

const chargeTypes = [
  { id: 1, name: "Application Fees" },
  { id: 2, name: "Transfer Fees" },
  { id: 3, name: "Bank Charges" },
  { id: 4, name: "Document Charges" },
  { id: 5, name: "Notice Charges" },
  { id: 6, name: "Chit Payment Charges Fees" },
  { id: 7, name: "GST" },
  { id: 8, name: "Others" },
];
const modeOfPayment = [
  { id: 1, name: "Cash" },
  { id: 1, name: "Cheque" },
  { id: 1, name: "NEFT" },
  { id: 1, name: "IMPS" },
  { id: 1, name: "Prize Money Adjustment" },
];
const depositBank = [
  { id: 1, name: "Karur Vice Bank" },
  { id: 2, name: "State Bank India" },
  { id: 3, name: "Indian Overseas Bank" },
  { id: 4, name: "Axis Bank" },
];

const heading = [
  {
    id: 1,
    head: "tax_announcement_date",
    change: () => "Tax Announcement",
    transform: (e) => {
      return moment(e).utc().format("DD-MM-YYYY");
    },
  },
  { id: 2, head: "group_fee_amt" },
  {
    id: 3,
    head: "group_gst_amt",
    change: (e) => {
      return "group Gst Fee";
    },
  },
  { id: 4, head: "transfer_fee_amt" },
  {
    id: 5,
    head: "transfer_gst_amt",
    change: (e) => {
      return "Transfer Gst Fee";
    },
  },
];

const propertyTypes = [
  "house_property(terraced)",
  "house_property(tiled)",
  "vacant_site",
  "flat_apartment",
  "commercial_property",
];

const EmployeeAttribute = [
  { id: 1, head: "id" },
  { id: 2, head: "attribute" },
  { id: 3, head: "value" },
  { id: 4, head: "created_by" },
  { id: 4, head: "updated_by" },
  { id: 5, head: "createdAt" },
];

const designationList = [
  { id: 1, name: "Departments" },
  { id: 2, name: "Designations" },
  { id: 3, name: "Roles" },
];

const development = [
  "Senior Manager-Development",
  "General Manager-Development",
  "Assistant Manager-Development",
  "Associates-Development",
  "general_manager",
  "senior_manager",
  "manager",
];

const individual = ["Senior Manager-Individual", "General Manager-Individual"];
const collection = ["Branch Manager-Collection", "Cashier-Collection"];

const auction = [
  "Senior Manager-Auction",
  "General Manager-Auction",
  "Assistant Manager-Auction",
  "Associates-Auction",
];

const payment = [
  "Senior Manager-Payment",
  "General Manager-Payment",
  "Assistant Manager-Payment",
  "Associates-Payment",
];
const suitRecovery = [
  "Senior Manager-Suit Recovery",
  "General Manager-Suit Recovery",
  "Assistant Manager-Suit Recovery",
  "Associates-Suit Recovery",
];
const accounts = [
  "Senior Manager-Accounts",
  "General Manager-Accounts",
  "Assistant Manager-Accounts",
  "Associates-Accounts",
];

const bankings = [
  "Senior Manager-Banking",
  "General Manager-Banking",
  "Assistant Manager-Banking",
  "Associates-Banking",
];

const humanResource = [
  "Senior Manager-Human Resource",
  "General Manager-Human Resource",
  "Assistant Manager-Human Resource",
  "Associates-Human Resource",
  "hr",
];

const adminResource = ["Admin", "Super Admin", "admin"];
const branchList = [
  { id: 1, head: "id", change: () => "S No" },
  { id: 2, head: "id" },
  { id: 3, head: "branch" },
  { id: 4, head: "created_by" },
  { id: 5, head: "updated_by" },
  {
    id: 6,
    head: "createdAt",
  },
  { id: 7, head: "updatedAt" },
];

const empheadings = [
  { id: 1, head: "branch" },
  { id: 2, head: "full_name" },
  { id: 3, head: "email" },
  { id: 5, head: "mobile_no" },
  { id: 6, head: "department" },
  { id: 7, head: "designation" },
  { id: 8, head: "emp_role" },
  {
    id: 9,
    head: "date_of_joining",
    transform: (e) => {
      return moment(e).utc().format("DD-MM-YYYY");
    },
  },
];

const Branch = [{ id: 1, name: "Mayiladuturai Head Office" }];
const mainType = [
  { id: 1, name: "Charges" },
  { id: 2, name: "Discounts" },
];
const installList = [
  { id: 1, name: "1" },
  { id: 2, name: "2" },
  { id: 3, name: "3" },
  { id: 4, name: "4" },
  { id: 5, name: "5" },
  { id: 6, name: "6" },
  { id: 7, name: "7" },
  { id: 8, name: "8" },
];
const trackStatus = [
  { id: 1, head: "Performed By" },
  { id: 2, head: "Performed Date" },
  { id: 3, head: "Description" },
  { id: 4, head: "Comments" },
];
const trackDummyData = [
  {
    performed_by: 36073239,
    performed_date: "2024-09-29",
    description: "UnApproved",
    comments: "",
  },
  {
    performed_by: 38873239,
    performed_date: "2024-09-31",
    description: "First Level Approved",
    comments: "",
  },
  {
    performed_by: 39073239,
    performed_date: "2024-10-02",
    description: "Final Level Approved",
    comments: "",
  },
];
const chargesList = [
  { id: 1, name: "Application Fees" },
  { id: 2, name: "Bank Charges" },
  { id: 3, name: "Bounce Charge" },
  { id: 4, name: "Cgst" },
  { id: 5, name: "Chit Payment Processing" },
  { id: 6, name: "Document Charge" },
  { id: 7, name: "Gst" },
  { id: 8, name: "Notice Charges" },
  { id: 9, name: "Others" },
  { id: 10, name: "Prize Money Gst" },
  { id: 11, name: "Sgst" },
  { id: 12, name: "Suit Charges" },
  { id: 13, name: "Transfer Charges" },
];

const duration = [
  { id: 1, name: "Monthly" },
  { id: 2, name: "Weekly" },
  { id: 3, name: "fortnight" },
];

const mainModule = [
  { id: 1, name: "Chit" },
  { id: 2, name: "Accounts" },
  { id: 3, name: "Statutory" },
  // { id: 4, name: "Banking" },
];
const SubModule = [
  { id: 1, name: "Application" },
  { id: 2, name: "Development" },
  { id: 3, name: "Group" },
  { id: 4, name: "Ledger" },
  { id: 5, name: "Receipt" },
];
const ExportType = [
  { id: 1, name: "PDF" },
  { id: 2, name: "XLS" },
];
const Reports = [
  {
    category: "Application",
    items: [{ id: 1, name: "Application List" }],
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
    category: "Group",
    items: [
      { id: 1, name: "Branchwise Subscriber Statement" },
      { id: 2, name: "Group List" },
      { id: 3, name: "Groupwise opening balance" },
      { id: 4, name: "Groupwise subscribers payments summary" },
      { id: 5, name: "Groupwise subscribers Receipts summary" },
      { id: 6, name: "Main balance sheet" },
      { id: 7, name: "Subscriber Details summary" },
      { id: 8, name: "Subscription Statement" },
      { id: 9, name: "Substitute and transfer" },
    ],
  },
  {
    category: "Ledger",
    items: [
      { id: 1, name: "Individual ledger" },
      { id: 2, name: "Individual ledger v2" },
      { id: 3, name: "Passbook report" },
      { id: 4, name: "Ticketwise vital summary report" },
    ],
  },
  {
    category: "Receipt",
    items: [
      { id: 1, name: "Collection dashboard" },
      { id: 2, name: "Collection due details" },
      { id: 3, name: "Collection paid details" },
      { id: 4, name: "Daily report" },
    ],
  },
];
const allAplicationHeading = [
  { id: 1, head: "id" },
  { id: 2, head: "lot_no" },
  { id: 3, head: "branch" },
  { id: 4, head: "chit_id" },
  { id: 5, head: "full_name", change: () => "Member Name" },
  { id: 6, head: "ins_no" },
  { id: 7, head: "lot_no" },
  { id: 8, head: "ins_due" },
];
const paidHeading = [
  { id: 1, head: "id" },
  { id: 2, head: "lot_no" },
  {
    id: 3,
    head: "ins_paid_date",
    change: () => "Paid Date",
    transform: (e) => {
      return moment(e).utc().format("DD-MM-YYYY");
    },
  },
  { id: 4, head: "branch" },
  { id: 5, head: "chit_id" },
  { id: 6, head: "full_name", change: () => "Member Name" },
  { id: 7, head: "ins_due", change: () => "Amount" },
  { id: 8, head: "ins_paid" },
  { id: 9, head: "ins_status", change: () => "Status" },
  { id: 10, head: "ins_approval_status", change: () => "Approval Status" },
];
const suretyHeadings = [
  { id: 1, head: "s_no" },
  { id: 2, head: "full_name" },
  { id: 3, head: "member_name" },
  { id: 4, head: "applicant_id" },
  { id: 5, head: "surety_id" },
  { id: 6, head: "surety_info" },
  { id: 8, head: "first_level_status" },
  { id: 9, head: "final_level_status" },
  { id: 7, head: "created_by" },
];

const reConsiderHeadings = [
  { id: 1, head: "id" },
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
    id: 8,
    head: "created_by",
    transform: (e) => {
      return Helpers.transformString(e);
    },
  },
  { id: 8, head: "app_status" },
  { id: 9, head: "reconsider_reason" },
];

const transferCreation = [
  { id: 1, head: "id" },
  { id: 2, head: "lot_no" },
  { id: 3, head: "chit_id" },
  { id: 4, head: "full_name" },
  {
    id: 5,
    head: "amount",
    change: (e) => {
      return (e.amount = "Total Amount");
    },
  },
  { id: 6, head: "received_amount" },
  { id: 7, head: "remaining_amount" },
  { id: 8, head: "duration" },
  {
    id: 9,
    head: "latest_paid_insNo",
    transform: (e) => {
      return e;
    },
  },
  {
    id: 10,
    head: "transfer_status",
    change: (e) => {
      return (e.amount = "Status");
    },
  },
];

const removalCreation = [
  {
    id: 1,
    head: "s_no",
    transform: (e, index) => {
      return index + 1;
    },
    change: (e) => {
      return (e = "S.No");
    },
  },
  { id: 3, head: "chit_id" },
  { id: 4, head: "full_name" },
  {
    id: 5,
    head: "createdAt",
    change: (e) => {
      return (e.createdAt = "Removal Date");
    },
    transform: (e) => {
      return moment(e).utc().format("DD-MM-YYYY");
    },
  },
  { id: 6, head: "duration" },
  { id: 8, head: "received_amount" },
  { id: 7, head: "remaining_amount" },
  {
    id: 9,
    head: "amount",
    change: (e) => {
      return (e.amount = "Total Amount");
    },
  },
  {
    id: 10,
    head: "removal_status",
    change: (e) => {
      return (e.removal_status = "Status");
    },
  },
];

const formattedData = [
  {
    s_no: 1,
    chit_id: "625/218/80",
    branch: "chennai",
    transfer_at: "Main Branch",
    transfer_by: "John Doe",
    transfer_on: "05-01-2023",
    transfer_to: "Jane Smith",
    total_amount: "50,000",
    received_amount: "35,000",
    due_amount: "5000",
    total_duration: "24 months",
    remaining_duration: "6 months",
    removal_date: "26-04-2024",
    name: "Sabari Nanthan",
  },
  {
    s_no: 2,
    chit_id: "20000/514/25",
    branch: "chennai",
    transfer_at: "LA Branch",
    transfer_by: "Alice Wong",
    transfer_on: "20-02-2024",
    transfer_to: "Bob Johnson",
    total_amount: "50,000",
    received_amount: "35,000",
    due_amount: "5000",
    total_duration: "36 months",
    remaining_duration: "12 months",
    removal_date: "26-11-2023",
    name: "Muthu kumar",
  },
  {
    s_no: 3,
    chit_id: "20000/515/25",
    branch: "chennai",
    transfer_at: "Chi Branch",
    transfer_by: "Mark Lee",
    transfer_on: "21-12-2015",
    transfer_to: "Emily Davis",
    total_amount: "60,000",
    received_amount: "50,000",
    due_amount: "2500",
    total_duration: "30 months",
    remaining_duration: "9 months",
    removal_date: "26-01-2024",
    name: "Ramanathan",
  },
  {
    s_no: 4,
    chit_id: "20000/516/25",
    branch: "chennai",
    transfer_at: "Houston Branch",
    transfer_by: "James Green",
    transfer_on: "04-03-2024",
    transfer_to: "Chris Brown",
    total_amount: "60,000",
    received_amount: "45,500",
    due_amount: "15,500",
    total_duration: "18 months",
    remaining_duration: "3 months",
    removal_date: "26-05-2023",
    name: "pollart",
  },
  {
    s_no: 5,
    chit_id: "20000/517/25",
    branch: "chennai",
    transfer_at: "Miami Branch",
    transfer_by: "Patricia Lee",
    transfer_on: "01-04-2020",
    transfer_to: "Michael White",
    total_amount: "12,0000",
    received_amount: "10,000",
    due_amount: "5,000",
    total_duration: "48 months",
    remaining_duration: "24 months",
    removal_date: "26-04-2023",
    name: "Smith",
  },
  {
    s_no: 6,
    chit_id: "20000/518/25",
    branch: "salem",
    transfer_at: "SF Branch",
    transfer_by: "Rachel Adams",
    transfer_on: "02-05-2010",
    transfer_to: "Kevin Brown",
    total_amount: "80,500",
    received_amount: "60,500",
    due_amount: "6000",
    total_duration: "30 months",
    remaining_duration: "10 months",
    removal_date: "26-05-2023",
    name: "John Smith",
  },
  {
    s_no: 7,
    chit_id: "20000/519/25",
    branch: "pondichery",
    transfer_at: "Boston Branch",
    transfer_by: "Susan Clark",
    transfer_on: "04-06-2022",
    transfer_to: "Linda Wright",
    total_amount: "90,000",
    received_amount: "70,000",
    due_amount: "2000",
    total_duration: "36 months",
    remaining_duration: "18 months",
    removal_date: "26-08-2023",
    name: "Latham",
  },
  {
    s_no: 8,
    chit_id: "20000/520/25",
    branch: "coimbathore",
    transfer_at: "Seattle Branch",
    transfer_by: "David King",
    transfer_on: "08-07-2025",
    transfer_to: "Tom Harris",
    total_amount: "1,10,000",
    received_amount: "90,000",
    due_amount: "2,000",
    total_duration: "42 months",
    remaining_duration: "15 months",
    removal_date: "26-08-2024",
    name: "Tom",
  },
];
const rejectedHeadings = [
  { id: 1, head: "id" },
  { id: 1, head: "lot_no" },
  { id: 2, head: "branch" },
  { id: 3, head: "chit_id" },
  { id: 4, head: "applicant_id" },
  { id: 5, head: "full_name" },
  { id: 6, head: "created_by" },
  { id: 7, head: "updated_by" },
  { id: 8, head: "reject_reason" },
];
const suretyDetailsList = [
  {
    applicant_id: "AP12345",
    created_by: "Admin",
    final_level_status: "Pending",
    first_level_status: "Approved",
    full_name: "John Doe",
    member_name: "Jane Doe",
    s_no: 1,
    surety_id: "SURETY001",
    surety_info: "House as Surety",
  },
  {
    applicant_id: "AP67890",
    created_by: "User123",
    final_level_status: "Approved",
    first_level_status: "Pending",
    full_name: "Alex Smith",
    member_name: "Sam Smith",
    s_no: 2,
    surety_id: "SURETY002",
    surety_info: "Car as Surety",
  },
  {
    applicant_id: "AP11223",
    created_by: "Officer007",
    final_level_status: "Approved",
    first_level_status: "Approved",
    full_name: "Chris Evans",
    member_name: "Rebecca Evans",
    s_no: 3,
    surety_id: "SURETY003",
    surety_info: "Bank Guarantee as Surety",
  },
  {
    applicant_id: "AP44556",
    created_by: "Clerk789",
    final_level_status: "Pending",
    first_level_status: "Approved",
    full_name: "Sophia Brown",
    member_name: "Henry Brown",
    s_no: 4,
    surety_id: "SURETY004",
    surety_info: "Gold as Surety",
  },
];
const getsingleappHeading = [
  { id: 1, head: "id" ,
    transform: (e, index) => {
      return index + 1;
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
  { id: 7, head: "customer_type" },
  {
    id: 8,
    head: "created_by",
    transform: (e) => {
      return Helpers.transformString(e);
    },
  },
  { id: 9, head: "app_status" },
];

const paymentDummyData = [
  {
    id: 1,
    branch: "Mumbai",
    due_date: "2025-02-10",
    auction: "AUC123",
    chit_id: "CHIT001",
    ticket: "TKT1001",
    member_name: "Rajesh Kumar",
    prized: "Yes",
    total_pay_amount: 50000,
    status: "Paid",
    payment_type: "Online",
  },
  {
    id: 2,
    branch: "Delhi",
    due_date: "2025-02-15",
    auction: "AUC124",
    chit_id: "CHIT002",
    ticket: "TKT1002",
    member_name: "Anita Sharma",
    prized: "No",
    total_pay_amount: 30000,
    status: "Pending",
    payment_type: "Cash",
  },
  {
    id: 3,
    branch: "Chennai",
    due_date: "2025-02-20",
    auction: "AUC125",
    chit_id: "CHIT003",
    ticket: "TKT1003",
    member_name: "Vikram Singh",
    prized: "Yes",
    total_pay_amount: 75000,
    status: "Paid",
    payment_type: "Bank Transfer",
  },
  {
    id: 4,
    branch: "Kolkata",
    due_date: "2025-02-25",
    auction: "AUC126",
    chit_id: "CHIT004",
    ticket: "TKT1004",
    member_name: "Meera Nair",
    prized: "No",
    total_pay_amount: 45000,
    status: "Overdue",
    payment_type: "UPI",
  },
  {
    id: 5,
    branch: "Hyderabad",
    due_date: "2025-03-01",
    auction: "AUC127",
    chit_id: "CHIT005",
    ticket: "TKT1005",
    member_name: "Suresh Babu",
    prized: "Yes",
    total_pay_amount: 60000,
    status: "Paid",
    payment_type: "Cheque",
  },
];

const paymentDummyHeading = [
  { id: 1, head: "branch" },
  { id: 2, head: "due_date" },
  { id: 3, head: "auction" },
  { id: 4, head: "chit_id" },
  { id: 5, head: "ticket" },
  { id: 6, head: "member_name" },
  { id: 7, head: "prized" },
  { id: 8, head: "total_pay_amount" },
  { id: 9, head: "status" },
  { id: 10, head: "payment_type" },
];

const paymentTrackHeading = [
  { id: 1, head: "mode_of_pay" },
  { id: 2, head: "bank" },
  { id: 3, head: "cheque_no" },
  { id: 4, head: "cheque_date" },
  { id: 5, head: "amount" },
  { id: 6, head: "cheque_holder_name" },
];
const paymentTrackData = [
  {
    id: 1,
    mode_of_pay: "Cheque",
    bank: "HDFC Bank",
    cheque_no: "123456",
    cheque_date: "2025-02-10",
    amount: 50000,
    cheque_holder_name: "Rajesh Kumar",
  },
  {
    id: 2,
    mode_of_pay: "Online Transfer",
    bank: "ICICI Bank",
    cheque_no: null,
    cheque_date: null,
    amount: 30000,
    cheque_holder_name: "Anita Sharma",
  },
  {
    id: 3,
    mode_of_pay: "Cash",
    bank: null,
    cheque_no: null,
    cheque_date: null,
    amount: 75000,
    cheque_holder_name: "Vikram Singh",
  },
  {
    id: 4,
    mode_of_pay: "Cheque",
    bank: "State Bank of India",
    cheque_no: "789012",
    cheque_date: "2025-02-25",
    amount: 45000,
    cheque_holder_name: "Meera Nair",
  },
  {
    id: 5,
    mode_of_pay: "UPI",
    bank: "Paytm Payments Bank",
    cheque_no: null,
    cheque_date: null,
    amount: 60000,
    cheque_holder_name: "Suresh Babu",
  },
];
const paymentPaidData = [
  {
    due_date: "23/01/2025",
    transaction_date: "13/01/2025",
    chit_id: "MC2L/2023/0007",
    ticket_no: 6,
    member_name: "Manamalli.T.V",
    auction_no: 8,
    prize_amount: 164000,
    gst: 1800,
    settlement: 0,
    due_amount: 162200,
    amount_paid: 162200,
    comments: "Payment settled in full",
  },
  {
    due_date: "25/02/2025",
    transaction_date: "10/02/2025",
    chit_id: "MC2L/2023/0015",
    ticket_no: 12,
    member_name: "Rajesh Kumar",
    auction_no: 10,
    prize_amount: 200000,
    gst: 2200,
    settlement: 0,
    due_amount: 197800,
    amount_paid: 197800,
    comments: "Online transfer completed",
  },
  {
    due_date: "15/03/2025",
    transaction_date: "05/03/2025",
    chit_id: "MC2L/2023/0023",
    ticket_no: 4,
    member_name: "Anita Sharma",
    auction_no: 5,
    prize_amount: 150000,
    gst: 1700,
    settlement: 0,
    due_amount: 148300,
    amount_paid: 148300,
    comments: "Cheque cleared successfully",
  },
  {
    due_date: "10/04/2025",
    transaction_date: "02/04/2025",
    chit_id: "MC2L/2023/0031",
    ticket_no: 9,
    member_name: "Vikram Singh",
    auction_no: 12,
    prize_amount: 175000,
    gst: 2000,
    settlement: 0,
    due_amount: 173000,
    amount_paid: 173000,
    comments: "Paid via UPI",
  },
  {
    due_date: "30/05/2025",
    transaction_date: "20/05/2025",
    chit_id: "MC2L/2023/0045",
    ticket_no: 2,
    member_name: "Meera Nair",
    auction_no: 3,
    prize_amount: 190000,
    gst: 2100,
    settlement: 0,
    due_amount: 187900,
    amount_paid: 187900,
    comments: "Cash payment received",
  },
];
const paymentPaidTitles = [
  { id: 1, head: "due_date" },
  { id: 2, head: "transaction_date" },
  { id: 3, head: "chit_id" },
  { id: 4, head: "ticket_no" },
  { id: 5, head: "member_name" },
  { id: 6, head: "auction_no" },
  { id: 7, head: "prize_amount" },
  { id: 8, head: "gst" },
  { id: 9, head: "settlement" },
  { id: 10, head: "due_amount" },
  { id: 11, head: "amount_paid" },
  { id: 12, head: "comments" },
];
const allState = [
  { id: 1, name: "Andhra Pradesh" },
  { id: 2, name: "Arunachal Pradesh" },
  { id: 3, name: "Assam" },
  { id: 4, name: "Bihar" },
  { id: 5, name: "Chhattisgarh" },
  { id: 6, name: "Goa" },
  { id: 7, name: "Gujarat" },
  { id: 8, name: "Haryana" },
  { id: 9, name: "Himachal Pradesh" },
  { id: 10, name: "Jharkhand" },
  { id: 11, name: "Karnataka" },
  { id: 12, name: "Kerala" },
  { id: 13, name: "Madhya Pradesh" },
  { id: 14, name: "Maharashtra" },
  { id: 15, name: "Manipur" },
  { id: 16, name: "Meghalaya" },
  { id: 17, name: "Mizoram" },
  { id: 18, name: "Nagaland" },
  { id: 19, name: "Odisha" },
  { id: 20, name: "Punjab" },
  { id: 21, name: "Rajasthan" },
  { id: 22, name: "Sikkim" },
  { id: 23, name: "Tamil Nadu" },
  { id: 24, name: "Telangana" },
  { id: 25, name: "Tripura" },
  { id: 26, name: "Uttar Pradesh" },
  { id: 27, name: "Uttarakhand" },
  { id: 28, name: "West Bengal" },  
]


export default {
  installList,
  ExportType,
  paymentPaidTitles,
  paymentDummyHeading,
  paymentPaidData,
  paymentTrackHeading,
  paymentDummyData,
  paymentTrackData,
  getsingleappHeading,
  suretyHeadings,
  suretyDetailsList,
  transferCreation,
  removalCreation,
  reConsiderHeadings,
  rejectedHeadings,
  formattedData,
  mainModule,
  paidHeading,
  Reports,
  SubModule,
  duration,
  chargesList,
  PropertySecurityDrop,
  trackDummyData,
  allAplicationHeading,
  trackStatus,
  getAllSuretyMembers,
  installmentDues,
  salutation,
  gender,
  marital_status,
  introducer_type,
  nominee_relationship,
  suretyDataType,
  dropdown,
  surety_type,
  pricedType,
  otherstype,
  employeeType,
  finalSecurity,
  finalSecurityDrop,
  personalSurety,
  employeeRights,
  source_income,
  nearestPolice,
  registrationOffice,
  paidHeadings,
  paidDetails,
  commonApplicationLabels,
  paymentMode,
  chargeTypes,
  modeOfPayment,
  depositBank,
  heading,
  propertyTypes,
  EmployeeAttribute,
  designationList,
  development,
  individual,
  collection,
  auction,
  payment,
  suitRecovery,
  accounts,
  bankings,
  humanResource,
  adminResource,
  branchList,
  empheadings,
  Branch,
  allState,
  mainType,
};
