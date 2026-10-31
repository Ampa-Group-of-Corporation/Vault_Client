import moment from "moment";
import Helpers from "./Helpers";
import { Box, Typography } from "@mui/material";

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

const salutation = [
  { id: 1, name: "mr" },
  { id: 2, name: "mrs" },
  { id: 3, name: "miss" },
  { id: 4, name: "m/s" },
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
  { id: 17, name: "Grand_Daughter" },
  { id: 18, name: "Niece" },
  { id: 19, name: "Nephew" },
  { id: 20, name: "Friend" },
  { id: 21, name: "Partner" },
  { id: 22, name: "Proprietor" },
  { id: 23, name: "Proprietrix" },
  { id: 24, name: "Cousin" },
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
  { id: 1, name: "house_property_terraced" },
  { id: 2, name: "house_property_tiled" },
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
  "house_property_terraced",
  "house_property_tiled",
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
  { id: 3, name: "read_and_write" },
  { id: 4, name: "no_rights" },
  { id: 5, name: "all" },
];

const source_income = [
  { id: 1, name: "current_employment" },
  { id: 2, name: "current_business" },
  { id: 3, name: "others" },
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
  { id: 8, name: "Signature Img*", key: "signature" },
  { id: 9, name: "Other Application Documents", key: "other_doc" },
];

const paymentMode = [
  { id: 1, name: "monthly_subscription" },
  { id: 2, name: "charges" },
  { id: 3, name: "others" },
];

const chargeTypes = [
  { id: 1, name: "Application Fees" },
  { id: 2, name: "Transfer Fees" },
  { id: 3, name: "Application-Transfer charges" },
  { id: 4, name: "Bank Charges" },
  { id: 5, name: "Document Charges" },
  { id: 6, name: "Notice Charges" },
  { id: 7, name: "Chit Payment Charges Fees" },
  { id: 8, name: "GST" },
  { id: 9, name: "Others" },
];
const modeOfPayment = [
  { id: 1, name: "Cash" },
  { id: 2, name: "Cheque" },
  { id: 3, name: "NEFT" },
  { id: 4, name: "Client Transfer" },
  { id: 5, name: "Prize Money Adjustment" },
];
const suitModeOfPayment = [
  { id: 1, name: "Cash" },
  { id: 2, name: "Cheque" },
];
const recoveryType = [
  { id: 1, name: "Amount by Court" },
  { id: 2, name: "Amount by Register Office" },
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
      return moment(e).format("DD-MM-YYYY");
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
];

const individual = [
  "Senior Manager-Individual",
  "General Manager-Individual",
  "Assistant Manager-Individual",
  "Associates-Individual",
];
const collection = ["Branch Manager-Collection", "Cashier-Collection"];

const INCIDENTAL_CHARGES = [
  { chit_value: 50000, ic: 296, sgst: 27, cgst: 27, total: 350 },
  { chit_value: 60000, ic: 296, sgst: 27, cgst: 27, total: 350 },
  { chit_value: 100000, ic: 296, sgst: 27, cgst: 27, total: 350 },
  { chit_value: 120000, ic: 296, sgst: 27, cgst: 27, total: 350 },
  { chit_value: 150000, ic: 317, sgst: 29, cgst: 29, total: 375 },
  { chit_value: 200000, ic: 338, sgst: 31, cgst: 31, total: 400 },
  { chit_value: 240000, ic: 338, sgst: 31, cgst: 31, total: 400 },
  { chit_value: 250000, ic: 338, sgst: 31, cgst: 31, total: 400 },
  { chit_value: 300000, ic: 424, sgst: 38, cgst: 38, total: 500 },
  { chit_value: 400000, ic: 550, sgst: 50, cgst: 50, total: 650 },
  { chit_value: 500000, ic: 594, sgst: 53, cgst: 53, total: 700 },
  { chit_value: 600000, ic: 636, sgst: 57, cgst: 57, total: 750 },
  { chit_value: 1000000, ic: 678, sgst: 61, cgst: 61, total: 800 },
  { chit_value: 1500000, ic: 720, sgst: 65, cgst: 65, total: 850 },
  { chit_value: 2000000, ic: 762, sgst: 69, cgst: 69, total: 900 },
  { chit_value: 2500000, ic: 848, sgst: 76, cgst: 76, total: 1000 },
  { chit_value: 3000000, ic: 848, sgst: 76, cgst: 76, total: 1000 },
  { chit_value: 4000000, ic: 848, sgst: 76, cgst: 76, total: 1000 },
  { chit_value: 5000000, ic: 848, sgst: 76, cgst: 76, total: 1000 },
];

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
  "Assistant Manager-Suit & Recovery",
  "Associates-Suit & Recovery",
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
  { id: 7, head: "emp_role" },
  {
    id: 9,
    head: "date_of_joining",
    transform: (e) => {
      return moment(e).format("DD-MM-YYYY");
    },
  },
  {
    id: 7,
    head: "is_active",
    transform: (e, i) => {
      console.log(e, "");
      return (
        <Box
          display="flex"
          alignItems="center"
          justifyContent={"center"}
          gap={1}
          sx={{
            backgroundColor: e ? "#0080007d" : "#ff121252",
            padding: "0.5rem",
            borderRadius: "1rem",
            width: "100px",
          }}
        >
          <Box
            sx={{
              width: 9,
              height: 9,
              borderRadius: "50%",
              bgcolor: e ? "success.main" : "error.main",
              alignItems: "center",
            }}
          />
          <Typography variant="body2" fontWeight={600} color={"#ffffff"}>
            {e ? "Active" : "In Active"}
          </Typography>
        </Box>
      );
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

const PurposeofVisit = [
  { id: 1, name: "Canvassing" },
  { id: 2, name: "Collection" },
  { id: 3, name: "Payment" },
  { id: 4, name: "Recovery" },
  { id: 5, name: "Suit - Legal" },
];

const ChitApplication = [
  { id: 1, name: "Yes" },
  { id: 2, name: "No" },
];

const ApplicantCustomer = [
  { id: 1, name: "New" },
  { id: 2, name: "Old" },
];

const suretyHeadings = [
  { id: 1, head: "s_no" },
  { id: 2, head: "full_name" },
  { id: 3, head: "member_name" },
  { id: 4, head: "applicant_id" },
  { id: 5, head: "surety_id" },
  { id: 6, head: "surety_info" },
  { id: 7, head: "first_level_status" },
  { id: 8, head: "final_level_status" },
  { id: 9, head: "created_by" },
];

const transferCreation = [
  {
    id: 1,
    head: "updatedAt",
    transform: (e, i) => {
      return i + 1;
    },
    change: () => "S.No",
  },
  { id: 2, head: "branch", transform: (e) => e ?? "-" },
  { id: 3, head: "lot_no" },
  { id: 4, head: "chit_id" },
  { id: 5, head: "full_name" },
  {
    id: 6,
    head: "amount",
    change: (e) => {
      return (e.amount = "Total Amount");
    },
    transform: (e) => {
      return Helpers.priceFormate(e);
    },
  },
  {
    id: 7,
    head: "received_amount",
    transform: (e) => {
      return Helpers.priceFormate(e);
    },
  },
  {
    id: 8,
    head: "remaining_amount",
    transform: (e) => {
      return Helpers.priceFormate(e);
    },
  },
  { id: 9, head: "duration" },
  {
    id: 10,
    head: "latest_paid_insNo",
    transform: (e) => {
      return e;
    },
  },
  {
    id: 11,
    head: "updatedAt",
    transform: (e) => {
      if (!e) return "-";
      return moment(e).format("DD-MM-YYYY");
    },
  },
  {
    id: 12,
    head: "transfer_status",
    change: (e) => {
      return (e.amount = "Status");
    },
  },
];

const removalCreation = [
  {
    id: 1,
    head: "createdAt",
    change: () => "S.No",
    transform: (e, i) => {
      return i + 1;
    },
  },
  { id: 2, head: "branch", transform: (e) => e ?? "-" },
  { id: 3, head: "chit_id" },
  { id: 4, head: "full_name" },
  {
    id: 5,
    head: "removal_date",
    transform: (e) => {
      if (!e) return "-";
      return moment(e).format("DD-MM-YYYY");
    },
  },
  { id: 6, head: "duration" },
  {
    id: 7,
    head: "received_amount",
    transform: (e) => {
      return Helpers.priceFormate(e);
    },
  },
  {
    id: 8,
    head: "remaining_amount",
    transform: (e) => {
      return Helpers.priceFormate(e);
    },
  },
  {
    id: 9,
    head: "amount",
    change: (e) => {
      return (e.amount = "Total Amount");
    },
    transform: (e) => {
      return Helpers.priceFormate(e);
    },
  },
  {
    id: 10,
    head: "penalty_amount",
    transform: (e) => {
      return Helpers.priceFormate(e);
    },
  },
  {
    id: 11,
    head: "gst_penalty",
    transform: (e) => {
      return Helpers.priceFormate(e);
    },
  },
  {
    id: 12,
    head: "penalty_charges",
    transform: (e) => {
      return Helpers.priceFormate(e);
    },
  },
  {
    id: 13,
    head: "final_amount_to_pay",
    transform: (e) => {
      return Helpers.priceFormate(e);
    },
    change: (e) => {
      return (e.final_amount_to_pay = "Settlement Amount");
    },
  },
  {
    id: 14,
    head: "removal_doc",
    change: (e) => {
      return (e.removal_doc = "Removal Document");
    },
  },
  {
    id: 15,
    head: "removal_status",
    change: (e) => {
      return (e.removal_status = "Status");
    },
  },
];

const suitRecoveryHeading = [
  { id: 2, head: "applicant_id" },
  { id: 3, head: "chit_id" },
  { id: 4, head: "lot_no" },
  { id: 5, head: "full_name" },
  { id: 6, head: "recovery_charge" },
  { id: 7, head: "suit_status" },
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
  {
    id: 1,
    head: "id",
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

const paymentTrackHeading = [
  { id: 1, head: "mode_of_pay" },
  { id: 2, head: "bank" },
  { id: 3, head: "cheque_no" },
  { id: 4, head: "cheque_date" },
  { id: 5, head: "amount" },
  { id: 6, head: "cheque_holder_name" },
];

const paymentStatus = [
  // { id: 1, name: "Payment Initiated" },
  // { id: 2, name: "First Level Approved" },
  { id: 3, name: "Final Level Approved" },
  { id: 4, name: "Payment Completed" },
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
  { id: 21, name: "Puducherry" },
  { id: 22, name: "Rajasthan" },
  { id: 23, name: "Sikkim" },
  { id: 24, name: "Tamil Nadu" },
  { id: 25, name: "Telangana" },
  { id: 26, name: "Tripura" },
  { id: 27, name: "Uttar Pradesh" },
  { id: 28, name: "Uttarakhand" },
  { id: 29, name: "West Bengal" },
];

const checkStatus = [
  { id: 1, name: "Realized" },
  { id: 2, name: "Bounced" },
];

// entityConfig.js
const entityConfig = {
  branch: {
    label: "Branch",
    createResource: "branchCreate",
    updateResource: "updateBranch",
    deleteResource: "deleteBranch",
    fetchResource: "getAllBranches",
    key: "branches",
  },
  department: {
    label: "Department",
    createResource: "departmentCreate",
    updateResource: "updateDepartment",
    deleteResource: "deleteDepartment",
    fetchResource: "getAllDepartments",
    key: "departments",
  },
  designation: {
    label: "Designation",
    createResource: "designationCreate",
    updateResource: "updateDesignation",
    deleteResource: "deleteDesignation",
    fetchResource: "getAllDesignations",
    key: "designations",
  },
  role: {
    label: "Role",
    createResource: "roleCreate",
    updateResource: "updateRole",
    deleteResource: "deleteRole",
    fetchResource: "getAllRoles",
    key: "roles",
  },
};

const passbookData = {
  subscriberInfo: {
    ticketNo: "MC3L/2023/0004",
    name: "Mr. Motcha Raju.I",
    branch: "Puducherry",
    chitId: "16",
  },
  transactions: [
    {
      date: "12.02.2024",
      installment: "1",
      particulars: "SUB",
      receiptNo: "3755647",
      subscription: 10000,
      dividend: 0,
      received: 0,
      total: 10000,
    },
    {
      date: "15.03.2024",
      installment: "2",
      particulars: "SUB",
      receiptNo: "3772507",
      subscription: 10000,
      dividend: 0,
      received: 0,
      total: 20000,
    },
    {
      date: "19.03.2024",
      installment: "3",
      particulars: "DIV",
      receiptNo: "3774546",
      subscription: 0,
      dividend: 2500,
      received: 0,
      total: 22500,
    },
    {
      date: "20.04.2024",
      installment: "3",
      particulars: "SUB",
      receiptNo: "3787821",
      subscription: 7500,
      dividend: 0,
      received: 0,
      total: 30000,
    },
    {
      date: "20.04.2024",
      installment: "4",
      particulars: "DIV",
      receiptNo: "3788126",
      subscription: 0,
      dividend: 2500,
      received: 0,
      total: 32500,
    },
    {
      date: "18.05.2024",
      installment: "4",
      particulars: "SUB",
      receiptNo: "3798866",
      subscription: 7500,
      dividend: 0,
      received: 0,
      total: 40000,
    },
    {
      date: "20.05.2024",
      installment: "5",
      particulars: "DIV",
      receiptNo: "3799578",
      subscription: 0,
      dividend: 2500,
      received: 0,
      total: 42500,
    },
    {
      date: "14.06.2024",
      installment: "5",
      particulars: "SUB",
      receiptNo: "3807607",
      subscription: 7500,
      dividend: 0,
      received: 0,
      total: 50000,
    },
    {
      date: "19.06.2024",
      installment: "6",
      particulars: "DIV",
      receiptNo: "3809468",
      subscription: 0,
      dividend: 1867,
      received: 0,
      total: 51867,
    },
    {
      date: "03.07.2024",
      installment: "6",
      particulars: "Prize Amount Paid - MC Debt Transferred To Future Dues",
      receiptNo: "3813857",
      subscription: 0,
      dividend: 0,
      received: 229000,
      total: 248133,
    },
    {
      date: "18.07.2024",
      installment: "6",
      particulars: "SUB",
      receiptNo: "3818922",
      subscription: 8133,
      dividend: 0,
      received: 0,
      total: 240000,
    },
    {
      date: "19.07.2024",
      installment: "7",
      particulars: "DIV",
      receiptNo: "3819352",
      subscription: 0,
      dividend: 867,
      received: 0,
      total: 239133,
    },
    {
      date: "19.08.2024",
      installment: "7",
      particulars: "SUB",
      receiptNo: "3827292",
      subscription: 9133,
      dividend: 0,
      received: 0,
      total: 230000,
    },
    {
      date: "19.08.2024",
      installment: "8",
      particulars: "DIV",
      receiptNo: "3827520",
      subscription: 0,
      dividend: 1017,
      received: 0,
      total: 228983,
    },
    {
      date: "19.09.2024",
      installment: "8",
      particulars: "SUB",
      receiptNo: "3839324",
      subscription: 8983,
      dividend: 0,
      received: 0,
      total: 220000,
    },
    {
      date: "19.09.2024",
      installment: "9",
      particulars: "DIV",
      receiptNo: "3839519",
      subscription: 0,
      dividend: 700,
      received: 0,
      total: 219300,
    },
    {
      date: "10.10.2024",
      installment: "9,10,11,12,13,14,15,9,10,11,12,13,14,15",
      particulars: "SUB",
      receiptNo: "3848624",
      subscription: 190000,
      dividend: 0,
      received: 0,
      total: 29300,
    },
    {
      date: "14.10.2024",
      installment: "",
      particulars: "SUB",
      receiptNo: "3848953",
      subscription: 29300,
      dividend: 0,
      received: 0,
      total: 0,
    },
    {
      date: "19.10.2024",
      installment: "10",
      particulars: "DIV",
      receiptNo: "3853283",
      subscription: 0,
      dividend: 333,
      received: 0,
      total: -333,
    },
    {
      date: "19.11.2024",
      installment: "11",
      particulars: "DIV",
      receiptNo: "3866677",
      subscription: 0,
      dividend: 167,
      received: 0,
      total: -500,
    },
    {
      date: "19.12.2024",
      installment: "12",
      particulars: "DIV",
      receiptNo: "3880577",
      subscription: 0,
      dividend: 167,
      received: 0,
      total: -667,
    },
    {
      date: "20.01.2025",
      installment: "13",
      particulars: "DIV",
      receiptNo: "3893475",
      subscription: 0,
      dividend: 167,
      received: 0,
      total: -834,
    },
    {
      date: "19.02.2025",
      installment: "14",
      particulars: "DIV",
      receiptNo: "3908000",
      subscription: 0,
      dividend: 500,
      received: 0,
      total: -1334,
    },
    {
      date: "19.03.2025",
      installment: "15",
      particulars: "DIV",
      receiptNo: "3926332",
      subscription: 0,
      dividend: 333,
      received: 0,
      total: -1667,
    },
    {
      date: "24.03.2025",
      installment: "-1",
      particulars: "Accrued Dividend Refund",
      receiptNo: "3929243",
      subscription: 0,
      dividend: 0,
      received: 1334,
      total: -333,
    },
    {
      date: "12.02.2024",
      installment: "1",
      particulars: "SUB",
      receiptNo: "3755647",
      subscription: 10000,
      dividend: 0,
      received: 0,
      total: 10000,
    },
    {
      date: "15.03.2024",
      installment: "2",
      particulars: "SUB",
      receiptNo: "3772507",
      subscription: 10000,
      dividend: 0,
      received: 0,
      total: 20000,
    },
    {
      date: "19.03.2024",
      installment: "3",
      particulars: "DIV",
      receiptNo: "3774546",
      subscription: 0,
      dividend: 2500,
      received: 0,
      total: 22500,
    },
    {
      date: "20.04.2024",
      installment: "3",
      particulars: "SUB",
      receiptNo: "3787821",
      subscription: 7500,
      dividend: 0,
      received: 0,
      total: 30000,
    },
    {
      date: "20.04.2024",
      installment: "4",
      particulars: "DIV",
      receiptNo: "3788126",
      subscription: 0,
      dividend: 2500,
      received: 0,
      total: 32500,
    },
    {
      date: "18.05.2024",
      installment: "4",
      particulars: "SUB",
      receiptNo: "3798866",
      subscription: 7500,
      dividend: 0,
      received: 0,
      total: 40000,
    },
    {
      date: "20.05.2024",
      installment: "5",
      particulars: "DIV",
      receiptNo: "3799578",
      subscription: 0,
      dividend: 2500,
      received: 0,
      total: 42500,
    },
    {
      date: "14.06.2024",
      installment: "5",
      particulars: "SUB",
      receiptNo: "3807607",
      subscription: 7500,
      dividend: 0,
      received: 0,
      total: 50000,
    },
    {
      date: "19.06.2024",
      installment: "6",
      particulars: "DIV",
      receiptNo: "3809468",
      subscription: 0,
      dividend: 1867,
      received: 0,
      total: 51867,
    },
    {
      date: "03.07.2024",
      installment: "6",
      particulars: "Prize Amount Paid - MC Debt Transferred To Future Dues",
      receiptNo: "3813857",
      subscription: 0,
      dividend: 0,
      received: 229000,
      total: 248133,
    },
    {
      date: "18.07.2024",
      installment: "6",
      particulars: "SUB",
      receiptNo: "3818922",
      subscription: 8133,
      dividend: 0,
      received: 0,
      total: 240000,
    },
    {
      date: "19.07.2024",
      installment: "7",
      particulars: "DIV",
      receiptNo: "3819352",
      subscription: 0,
      dividend: 867,
      received: 0,
      total: 239133,
    },
    {
      date: "19.08.2024",
      installment: "7",
      particulars: "SUB",
      receiptNo: "3827292",
      subscription: 9133,
      dividend: 0,
      received: 0,
      total: 230000,
    },
    {
      date: "19.08.2024",
      installment: "8",
      particulars: "DIV",
      receiptNo: "3827520",
      subscription: 0,
      dividend: 1017,
      received: 0,
      total: 228983,
    },
  ],
  footer: {
    total: 288049,
    excessAmount: 151667,
    closingBalance: "-333 | 13618",
  },
};

const subLedger = ["Account", "Bank", "Cash", "Private"];

export default {
  installList,
  entityConfig,
  paymentTrackHeading,
  paymentStatus,
  subLedger,
  paymentDummyData,
  paymentTrackData,
  getsingleappHeading,
  suretyHeadings,
  suretyDetailsList,
  transferCreation,
  removalCreation,
  formattedData,
  duration,
  PurposeofVisit,
  ChitApplication,
  ApplicantCustomer,
  chargesList,
  PropertySecurityDrop,
  trackDummyData,
  trackStatus,
  getAllSuretyMembers,
  salutation,
  gender,
  marital_status,
  introducer_type,
  nominee_relationship,
  suretyDataType,
  dropdown,
  surety_type,
  otherstype,
  employeeType,
  finalSecurity,
  finalSecurityDrop,
  personalSurety,
  employeeRights,
  checkStatus,
  source_income,
  nearestPolice,
  registrationOffice,
  paidHeadings,
  paidDetails,
  commonApplicationLabels,
  paymentMode,
  chargeTypes,
  modeOfPayment,
  recoveryType,
  depositBank,
  heading,
  propertyTypes,
  designationList,
  development,
  INCIDENTAL_CHARGES,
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
  suitRecoveryHeading,
  suitModeOfPayment,
  passbookData,
};
