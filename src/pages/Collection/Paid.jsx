import { Box, Button, Card, Dialog, Grid } from "@mui/material";
import TableComponent from "../../components/TableComponent";
import { useEffect, useRef, useState } from "react";
import { background_color } from "../../utills/style";
import Loader from "../../components/loader/Loader";
import ApplicationForm from "../../components/ApplicationForm";
import { BsCollectionFill } from "react-icons/bs";
import { FaMoneyCheck } from "react-icons/fa";
import ModalComponent from "../../components/ModalComponent";
import {
  fetchDynamicResource,
  getResourceCode,
} from "../../redux/resourceSlice";
import { useDispatch, useSelector } from "react-redux";
import SearchComponent from "../../components/SearchComponent";
import DropDown from "../../components/DropDown";
import { IoIosArrowBack } from "react-icons/io";
import instance from "../../utills/instance";
import local from "../../utills/LocalDatabase";
import TouchButton from "../../components/Buttons/TouchButton";
import TabComponent from "../../components/Tabs/TabComponent";
import TooltipHover from "../../utills/Tooltip";
import Helpers from "../../utills/Helpers";
import { generateReceiptPDF } from "../../utills/templates/individualChargeReceipt";
import { collectionReceiptPDF } from "../../utills/templates/collectionAmountReceipt";
import { passbookReceiptPDF } from "../../utills/templates/passBookReceipt";
import {
  generatePreviewPages,
  ledgerReceiptPDF,
} from "../../utills/templates/ledgerReceipt";
import { generateFutureClosedGroupSummaryPDF } from "../../utills/templates/GroupSummary";

const tableHeading = [
  { id: 1, name: "All" },
  { id: 2, name: "Application/Transfer" },
  { id: 3, name: "Subscription Fees" },
  { id: 4, name: "Payment Charges" },
  { id: 5, name: "BRS" },
  { id: 6, name: "Individual Charges" },
];

const statusList = [
  { id: 1, name: "installment_collected" },
  { id: 2, name: "installment_approved" },
  { id: 3, name: "first_level_approved" },
  { id: 4, name: "final_level_approved" },
];

const sampleChitData = {
  // Page 1 Information
  branch: "Puducherry",
  commencementDate: "18.12.2023",
  terminationDate: "18.02.2028",
  subscription: "100000",
  groupNo: "MC50L/2023/0001",
  duration: "50",
  subscriberNo: "33",
  ticketsTaken: "1",
  chitAmount: "5000000",
  subscriberName: "John Doe",
  subscriberAddress:
    "13,Thirumurugan Street,Puducherry,Puducherry,Puducherry,605011",
  registrationNo: "88/2023 - 18.12.2023",
  registrationOffice: "Deputy Registrar of Chits, Mayiladuturai",

  // Transaction data
  transactions: [
    {
      date: "18.01.2024",
      no: "1",
      account: "SUB",
      subscription: "100000",
      dividend: "0",
      interest: "100000",
      received: "0",
      total: "0",
      balance: "100000",
      voucher: "3742800",
    },
    {
      date: "18.01.2024",
      no: "2",
      account: "SUB",
      subscription: "100000",
      dividend: "0",
      interest: "100000",
      received: "0",
      total: "0",
      balance: "200000",
      voucher: "3742934",
    },
    {
      date: "18.01.2024",
      no: "3",
      account: "DIV",
      subscription: "0",
      dividend: "25000",
      interest: "0",
      received: "0",
      total: "0",
      balance: "175000",
      voucher: "3742869",
    },
    {
      date: "18.02.2024",
      no: "4",
      account: "SUB",
      subscription: "100000",
      dividend: "0",
      interest: "100000",
      received: "0",
      total: "0",
      balance: "275000",
      voucher: "3743001",
    },
    {
      date: "18.02.2024",
      no: "5",
      account: "DIV",
      subscription: "0",
      dividend: "25000",
      interest: "0",
      received: "0",
      total: "0",
      balance: "250000",
      voucher: "3743050",
    },
    {
      date: "18.01.2024",
      no: "1",
      account: "SUB",
      subscription: "100000",
      dividend: "0",
      interest: "100000",
      received: "0",
      total: "0",
      balance: "100000",
      voucher: "3742800",
    },
    {
      date: "18.01.2024",
      no: "2",
      account: "SUB",
      subscription: "100000",
      dividend: "0",
      interest: "100000",
      received: "0",
      total: "0",
      balance: "200000",
      voucher: "3742934",
    },
    {
      date: "18.01.2024",
      no: "3",
      account: "DIV",
      subscription: "0",
      dividend: "25000",
      interest: "0",
      received: "0",
      total: "0",
      balance: "175000",
      voucher: "3742869",
    },
    {
      date: "18.02.2024",
      no: "4",
      account: "SUB",
      subscription: "100000",
      dividend: "0",
      interest: "100000",
      received: "0",
      total: "0",
      balance: "275000",
      voucher: "3743001",
    },
    {
      date: "18.02.2024",
      no: "5",
      account: "DIV",
      subscription: "0",
      dividend: "25000",
      interest: "0",
      received: "0",
      total: "0",
      balance: "250000",
      voucher: "3743050",
    },
  ],

  footer: {
    closingBalance: "925000",
    totalSubscription: "725000",
    totalDividend: "200000",
    totalInterest: "725000",
    excessAmount: "0",
  },
};

// Sample data for passbook (shorter format)
export const samplePassbookData = {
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
      subscription: "10000",
      dividend: "0",
      received: "0",
      total: "10000",
    },
    {
      date: "15.03.2024",
      installment: "2",
      particulars: "SUB",
      receiptNo: "3772507",
      subscription: "10000",
      dividend: "0",
      received: "0",
      total: "20000",
    },
    {
      date: "19.03.2024",
      installment: "3",
      particulars: "DIV",
      receiptNo: "3774546",
      subscription: "0",
      dividend: "2500",
      received: "0",
      total: "22500",
    },
    {
      date: "20.04.2024",
      installment: "3",
      particulars: "SUB",
      receiptNo: "3787821",
      subscription: "7500",
      dividend: "0",
      received: "0",
      total: "30000",
    },
    {
      date: "20.04.2024",
      installment: "4",
      particulars: "DIV",
      receiptNo: "3788126",
      subscription: "0",
      dividend: "2500",
      received: "0",
      total: "32500",
    },
    {
      date: "18.05.2024",
      installment: "4",
      particulars: "SUB",
      receiptNo: "3798866",
      subscription: "7500",
      dividend: "0",
      received: "0",
      total: "40000",
    },
    {
      date: "20.05.2024",
      installment: "5",
      particulars: "DIV",
      receiptNo: "3799578",
      subscription: "0",
      dividend: "2500",
      received: "0",
      total: "42500",
    },
    {
      date: "14.06.2024",
      installment: "5",
      particulars: "SUB",
      receiptNo: "3807607",
      subscription: "7500",
      dividend: "0",
      received: "0",
      total: "50000",
    },
    {
      date: "19.06.2024",
      installment: "6",
      particulars: "DIV",
      receiptNo: "3809468",
      subscription: "0",
      dividend: "1867",
      received: "0",
      total: "51867",
    },
    {
      date: "03.07.2024",
      installment: "6",
      particulars: "Prize Amount Paid - MC Debt Transferred To Future Dues",
      receiptNo: "3813857",
      subscription: "0",
      dividend: "0",
      received: "229000",
      total: "248133",
    },
    {
      date: "18.07.2024",
      installment: "6",
      particulars: "SUB",
      receiptNo: "3818922",
      subscription: "8133",
      dividend: "0",
      received: "0",
      total: "240000",
    },
    {
      date: "19.07.2024",
      installment: "7",
      particulars: "DIV",
      receiptNo: "3819352",
      subscription: "0",
      dividend: "867",
      received: "0",
      total: "239133",
    },
    {
      date: "19.08.2024",
      installment: "7",
      particulars: "SUB",
      receiptNo: "3827292",
      subscription: "9133",
      dividend: "0",
      received: "0",
      total: "230000",
    },
    {
      date: "19.08.2024",
      installment: "8",
      particulars: "DIV",
      receiptNo: "3827520",
      subscription: "0",
      dividend: "1017",
      received: "0",
      total: "228983",
    },
    {
      date: "19.09.2024",
      installment: "8",
      particulars: "SUB",
      receiptNo: "3839324",
      subscription: "8983",
      dividend: "0",
      received: "0",
      total: "220000",
    },
    {
      date: "19.09.2024",
      installment: "9",
      particulars: "DIV",
      receiptNo: "3839519",
      subscription: "0",
      dividend: "700",
      received: "0",
      total: "219300",
    },
    {
      date: "10.10.2024",
      installment: "9,10,11,12,13,14,15",
      particulars: "SUB",
      receiptNo: "3848624",
      subscription: "190000",
      dividend: "0",
      received: "0",
      total: "29300",
    },
    {
      date: "14.10.2024",
      installment: "",
      particulars: "SUB",
      receiptNo: "3848953",
      subscription: "29300",
      dividend: "0",
      received: "0",
      total: "0",
    },
    {
      date: "19.10.2024",
      installment: "10",
      particulars: "DIV",
      receiptNo: "3853283",
      subscription: "0",
      dividend: "333",
      received: "0",
      total: "-333",
    },
    {
      date: "19.11.2024",
      installment: "11",
      particulars: "DIV",
      receiptNo: "3866677",
      subscription: "0",
      dividend: "167",
      received: "0",
      total: "-500",
    },
    {
      date: "19.12.2024",
      installment: "12",
      particulars: "DIV",
      receiptNo: "3880577",
      subscription: "0",
      dividend: "167",
      received: "0",
      total: "-667",
    },
    {
      date: "20.01.2025",
      installment: "13",
      particulars: "DIV",
      receiptNo: "3893475",
      subscription: "0",
      dividend: "167",
      received: "0",
      total: "-834",
    },
    {
      date: "19.02.2025",
      installment: "14",
      particulars: "DIV",
      receiptNo: "3908000",
      subscription: "0",
      dividend: "500",
      received: "0",
      total: "-1334",
    },
    {
      date: "19.03.2025",
      installment: "15",
      particulars: "DIV",
      receiptNo: "3926332",
      subscription: "0",
      dividend: "333",
      received: "0",
      total: "-1667",
    },
    {
      date: "24.03.2025",
      installment: "-1",
      particulars: "Accrued Dividend Refund",
      receiptNo: "3929243",
      subscription: "0",
      dividend: "0",
      received: "1334",
      total: "-333",
    },
  ],

  footer: {
    total: "288049",
    excessAmount: "151667",
    closingBalance: "-333 | 13618",
  },
};

const SummaryreportData = {
  fromDate: "2024-01-01",
  toDate: "31-10-2025",
  branch: "Chennai",
  months: [
    {
      month: "11/2025",
      groups: [
        {
          closingDate: "20/11/2025",
          groupNo: "MC10L/2021/0002",
          details: "(20000 x 50)",
          chitValue: 1000000,
          members: 49,
        },
        {
          closingDate: "25/11/2025",
          groupNo: "MC1L/2024/0001",
          details: "(5000 x 20)",
          chitValue: 100000,
          members: 19,
        },
        {
          closingDate: "25/11/2025",
          groupNo: "MC2L/2024/0002",

          details: "(10000 x 20)",
          chitValue: 200000,
          members: 19,
        },
        {
          closingDate: "20/11/2025",
          groupNo: "MC10L/2021/0002",
          details: "(20000 x 50)",
          chitValue: 1000000,
          members: 49,
        },
        {
          closingDate: "25/11/2025",
          groupNo: "MC1L/2024/0001",
          details: "(5000 x 20)",
          chitValue: 100000,
          members: 19,
        },
        {
          closingDate: "25/11/2025",
          groupNo: "MC2L/2024/0002",

          details: "(10000 x 20)",
          chitValue: 200000,
          members: 19,
        },
        {
          closingDate: "20/11/2025",
          groupNo: "MC10L/2021/0002",
          details: "(20000 x 50)",
          chitValue: 1000000,
          members: 49,
        },
        {
          closingDate: "25/11/2025",
          groupNo: "MC1L/2024/0001",
          details: "(5000 x 20)",
          chitValue: 100000,
          members: 19,
        },
        {
          closingDate: "25/11/2025",
          groupNo: "MC2L/2024/0002",

          details: "(10000 x 20)",
          chitValue: 200000,
          members: 19,
        },
        {
          closingDate: "20/11/2025",
          groupNo: "MC10L/2021/0002",
          details: "(20000 x 50)",
          chitValue: 1000000,
          members: 49,
        },
        {
          closingDate: "25/11/2025",
          groupNo: "MC1L/2024/0001",
          details: "(5000 x 20)",
          chitValue: 100000,
          members: 19,
        },
        {
          closingDate: "25/11/2025",
          groupNo: "MC2L/2024/0002",

          details: "(10000 x 20)",
          chitValue: 200000,
          members: 19,
        },
        {
          closingDate: "20/11/2025",
          groupNo: "MC10L/2021/0002",
          details: "(20000 x 50)",
          chitValue: 1000000,
          members: 49,
        },
        {
          closingDate: "25/11/2025",
          groupNo: "MC1L/2024/0001",
          details: "(5000 x 20)",
          chitValue: 100000,
          members: 19,
        },
        {
          closingDate: "25/11/2025",
          groupNo: "MC2L/2024/0002",

          details: "(10000 x 20)",
          chitValue: 200000,
          members: 19,
        },
        {
          closingDate: "20/11/2025",
          groupNo: "MC10L/2021/0002",
          details: "(20000 x 50)",
          chitValue: 1000000,
          members: 49,
        },
        {
          closingDate: "25/11/2025",
          groupNo: "MC1L/2024/0001",
          details: "(5000 x 20)",
          chitValue: 100000,
          members: 19,
        },
        {
          closingDate: "25/11/2025",
          groupNo: "MC2L/2024/0002",

          details: "(10000 x 20)",
          chitValue: 200000,
          members: 19,
        },
        {
          closingDate: "20/11/2025",
          groupNo: "MC10L/2021/0002",
          details: "(20000 x 50)",
          chitValue: 1000000,
          members: 49,
        },
        {
          closingDate: "25/11/2025",
          groupNo: "MC1L/2024/0001",
          details: "(5000 x 20)",
          chitValue: 100000,
          members: 19,
        },
        {
          closingDate: "25/11/2025",
          groupNo: "MC2L/2024/0002",

          details: "(10000 x 20)",
          chitValue: 200000,
          members: 19,
        },
        {
          closingDate: "20/11/2025",
          groupNo: "MC10L/2021/0002",
          details: "(20000 x 50)",
          chitValue: 1000000,
          members: 49,
        },
        {
          closingDate: "25/11/2025",
          groupNo: "MC1L/2024/0001",
          details: "(5000 x 20)",
          chitValue: 100000,
          members: 19,
        },
        {
          closingDate: "25/11/2025",
          groupNo: "MC2L/2024/0002",

          details: "(10000 x 20)",
          chitValue: 200000,
          members: 19,
        },
        {
          closingDate: "20/11/2025",
          groupNo: "MC10L/2021/0002",
          details: "(20000 x 50)",
          chitValue: 1000000,
          members: 49,
        },
        {
          closingDate: "25/11/2025",
          groupNo: "MC1L/2024/0001",
          details: "(5000 x 20)",
          chitValue: 100000,
          members: 19,
        },
        {
          closingDate: "20/11/2025",
          groupNo: "MC10L/2021/0002",
          details: "(20000 x 50)",
          chitValue: 1000000,
          members: 49,
        },
        {
          closingDate: "25/11/2025",
          groupNo: "MC1L/2024/0001",
          details: "(5000 x 20)",
          chitValue: 100000,
          members: 19,
        },
        {
          closingDate: "25/11/2025",
          groupNo: "MC2L/2024/0002",

          details: "(10000 x 20)",
          chitValue: 200000,
          members: 19,
        },
        {
          closingDate: "20/11/2025",
          groupNo: "MC10L/2021/0002",
          details: "(20000 x 50)",
          chitValue: 1000000,
          members: 49,
        },
        {
          closingDate: "25/11/2025",
          groupNo: "MC1L/2024/0001",
          details: "(5000 x 20)",
          chitValue: 100000,
          members: 19,
        },
        {
          closingDate: "25/11/2025",
          groupNo: "MC2L/2024/0002",

          details: "(10000 x 20)",
          chitValue: 200000,
          members: 19,
        },
        {
          closingDate: "20/11/2025",
          groupNo: "MC10L/2021/0002",
          details: "(20000 x 50)",
          chitValue: 1000000,
          members: 49,
        },
        {
          closingDate: "25/11/2025",
          groupNo: "MC1L/2024/0001",
          details: "(5000 x 20)",
          chitValue: 100000,
          members: 19,
        },
        {
          closingDate: "25/11/2025",
          groupNo: "MC2L/2024/0002",

          details: "(10000 x 20)",
          chitValue: 200000,
          members: 19,
        },
        {
          closingDate: "20/11/2025",
          groupNo: "MC10L/2021/0002",
          details: "(20000 x 50)",
          chitValue: 1000000,
          members: 49,
        },
        {
          closingDate: "25/11/2025",
          groupNo: "MC1L/2024/0001",
          details: "(5000 x 20)",
          chitValue: 100000,
          members: 19,
        },
        {
          closingDate: "25/11/2025",
          groupNo: "MC2L/2024/0002",

          details: "(10000 x 20)",
          chitValue: 200000,
          members: 19,
        },
        {
          closingDate: "20/11/2025",
          groupNo: "MC10L/2021/0002",
          details: "(20000 x 50)",
          chitValue: 1000000,
          members: 49,
        },
        {
          closingDate: "25/11/2025",
          groupNo: "MC1L/2024/0001",
          details: "(5000 x 20)",
          chitValue: 100000,
          members: 19,
        },
        {
          closingDate: "25/11/2025",
          groupNo: "MC2L/2024/0002",

          details: "(10000 x 20)",
          chitValue: 200000,
          members: 19,
        },
        {
          closingDate: "20/11/2025",
          groupNo: "MC10L/2021/0002",
          details: "(20000 x 50)",
          chitValue: 1000000,
          members: 49,
        },
        {
          closingDate: "25/11/2025",
          groupNo: "MC1L/2024/0001",
          details: "(5000 x 20)",
          chitValue: 100000,
          members: 19,
        },
        {
          closingDate: "25/11/2025",
          groupNo: "MC2L/2024/0002",

          details: "(10000 x 20)",
          chitValue: 200000,
          members: 19,
        },
        {
          closingDate: "20/11/2025",
          groupNo: "MC10L/2021/0002",
          details: "(20000 x 50)",
          chitValue: 1000000,
          members: 49,
        },
        {
          closingDate: "25/11/2025",
          groupNo: "MC1L/2024/0001",
          details: "(5000 x 20)",
          chitValue: 100000,
          members: 19,
        },
        {
          closingDate: "25/11/2025",
          groupNo: "MC2L/2024/0002",

          details: "(10000 x 20)",
          chitValue: 200000,
          members: 19,
        },
        {
          closingDate: "20/11/2025",
          groupNo: "MC10L/2021/0002",
          details: "(20000 x 50)",
          chitValue: 1000000,
          members: 49,
        },
        {
          closingDate: "25/11/2025",
          groupNo: "MC1L/2024/0001",
          details: "(5000 x 20)",
          chitValue: 100000,
          members: 19,
        },
        {
          closingDate: "25/11/2025",
          groupNo: "MC2L/2024/0002",

          details: "(10000 x 20)",
          chitValue: 200000,
          members: 19,
        },
        {
          closingDate: "20/11/2025",
          groupNo: "MC10L/2021/0002",
          details: "(20000 x 50)",
          chitValue: 1000000,
          members: 49,
        },
        {
          closingDate: "25/11/2025",
          groupNo: "MC1L/2024/0001",
          details: "(5000 x 20)",
          chitValue: 100000,
          members: 19,
        },
        {
          closingDate: "25/11/2025",
          groupNo: "MC2L/2024/0002",
          details: "(10000 x 20)",
          chitValue: 200000,
          members: 19,
        },
        {
          closingDate: "25/11/2025",
          groupNo: "MC1L/2024/0001",
          details: "(5000 x 20)",
          chitValue: 100000,
          members: 19,
        },
        {
          closingDate: "25/11/2025",
          groupNo: "MC2L/2024/0002",
          details: "(10000 x 20)",
          chitValue: 200000,
          members: 19,
        },
        {
          closingDate: "25/11/2025",
          groupNo: "MC1L/2024/0001",
          details: "(5000 x 20)",
          chitValue: 100000,
          members: 19,
        },
        {
          closingDate: "25/11/2025",
          groupNo: "MC2L/2024/0002",

          details: "(10000 x 20)",
          chitValue: 200000,
          members: 19,
        },
        {
          closingDate: "20/11/2025",
          groupNo: "MC10L/2021/0002",
          details: "(20000 x 50)",
          chitValue: 1000000,
          members: 49,
        },
        {
          closingDate: "25/11/2025",
          groupNo: "MC1L/2024/0001",
          details: "(5000 x 20)",
          chitValue: 100000,
          members: 19,
        },
        {
          closingDate: "25/11/2025",
          groupNo: "MC2L/2024/0002",
          details: "(10000 x 20)",
          chitValue: 200000,
          members: 19,
        },
        {
          closingDate: "25/11/2025",
          groupNo: "MC1L/2024/0001",
          details: "(5000 x 20)",
          chitValue: 100000,
          members: 19,
        },
        {
          closingDate: "25/11/2025",
          groupNo: "MC2L/2024/0002",
          details: "(10000 x 20)",
          chitValue: 200000,
          members: 19,
        },
        {
          closingDate: "20/11/2025",
          groupNo: "MC10L/2021/0002",
          details: "(20000 x 50)",
          chitValue: 1000000,
          members: 49,
        },
        {
          closingDate: "25/11/2025",
          groupNo: "MC1L/2024/0001",
          details: "(5000 x 20)",
          chitValue: 100000,
          members: 19,
        },
        {
          closingDate: "25/11/2025",
          groupNo: "MC2L/2024/0002",

          details: "(10000 x 20)",
          chitValue: 200000,
          members: 19,
        },
      ],
      totalMembers: 87,
      totalChitValue: 1300000,
    },
    {
      month: "12/2025",
      groups: [
        {
          closingDate: "22/12/2025",
          groupNo: "MC5L/2023/0005",
          details: "(20000 x 25)",
          chitValue: 500000,
          members: 24,
        },
        {
          closingDate: "22/12/2025",
          groupNo: "MC2L/2023/0007",
          details: "(10000 x 20)",
          chitValue: 200000,
          members: 19,
        },
        {
          closingDate: "22/12/2025",
          groupNo: "MC5L/2023/0005",
          details: "(20000 x 25)",
          chitValue: 500000,
          members: 24,
        },
        {
          closingDate: "22/12/2025",
          groupNo: "MC2L/2023/0007",
          details: "(10000 x 20)",
          chitValue: 200000,
          members: 19,
        },
        {
          closingDate: "22/12/2025",
          groupNo: "MC5L/2023/0005",
          details: "(20000 x 25)",
          chitValue: 500000,
          members: 24,
        },
        {
          closingDate: "22/12/2025",
          groupNo: "MC2L/2023/0007",
          details: "(10000 x 20)",
          chitValue: 200000,
          members: 19,
        },
        {
          closingDate: "22/12/2025",
          groupNo: "MC5L/2023/0005",
          details: "(20000 x 25)",
          chitValue: 500000,
          members: 24,
        },
        {
          closingDate: "22/12/2025",
          groupNo: "MC2L/2023/0007",
          details: "(10000 x 20)",
          chitValue: 200000,
          members: 19,
        },
        {
          closingDate: "22/12/2025",
          groupNo: "MC5L/2023/0005",
          details: "(20000 x 25)",
          chitValue: 500000,
          members: 24,
        },
        {
          closingDate: "22/12/2025",
          groupNo: "MC2L/2023/0007",
          details: "(10000 x 20)",
          chitValue: 200000,
          members: 19,
        },
        {
          closingDate: "22/12/2025",
          groupNo: "MC5L/2023/0005",
          details: "(20000 x 25)",
          chitValue: 500000,
          members: 24,
        },
        {
          closingDate: "22/12/2025",
          groupNo: "MC2L/2023/0007",
          details: "(10000 x 20)",
          chitValue: 200000,
          members: 19,
        },
      ],
      totalMembers: 43,
      totalChitValue: 700000,
    },
  ],
  grandTotalMembers: 130,
  grandTotalChitValue: 2000000,
};

export default function Paid() {
  const [PaidShowForm, setPaidShowForm] = useState(false);
  const [selectedRowData, setSelectedRowData] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalType, setModalType] = useState("");
  const loading = useSelector((state) => state.resource.loading);
  const [hoverIndex, setHoverIndex] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [currentRowPage, setCurrentRowPage] = useState(10);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [showPreview, setShowPreview] = useState(false);
  const [previewPages, setPreviewPages] = useState([]);
  const [installment, setIntallment] = useState([]);
  const gridRef = useRef(null);
  const getAllChits = useSelector((state) =>
    getResourceCode(state, "getAllChits"),
  );
  const STORAGE_KEY = "tab-selected-value";
  const [selected, setSelected] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved !== null ? Number(saved) : 0;
  });
  // const getPaid = useSelector((state) =>
  //   getResourceCode(state, "getAllPaidInstallments"),
  // );

  const [getallPaids, setGetallUnpaids] = useState([]);
  const [totalPages, setTotalPages] = useState(1);

  const application = useSelector(
    (state) => state.resource.globalStore.getAllApplications,
  );

  const getGroup = useSelector((state) => getResourceCode(state, "getGroups"));
  const [rocNumber, getRocNumber] = useState({
    roc_no: "",
    branch: "",
  });

  const paymentCharges = useSelector((state) =>
    getResourceCode(state, "getAllPaymentCharges"),
  );
  const individualCharge = useSelector((state) =>
    getResourceCode(state, "getAllIndividualCharges"),
  );

  const getAllCheques = useSelector((state) =>
    getResourceCode(state, "getAllChequePayments"),
  );
  // const [devApplication, setDevApplication] = useState(getPaid);

  const dispatch = useDispatch();

  const [filterState, setFilterState] = useState({
    filteredall: "",
    searchFilter: "",
    dropdownFilter: "",
  });
  const [isGenerating, setIsGenerating] = useState(false);

  const removeName = (str) => str?.split("(")[0]?.trim();

  const handleAll = (e) => {
    const chitId = e.target.value;
    setFilterState((prevState) => ({
      ...prevState,
      filteredall: chitId,
    }));
  };
  const handleSearch = (e) => {
    const searchValue = e.target.value;
    setFilterState((prevState) => ({
      ...prevState,
      searchFilter: removeName(searchValue.toUpperCase()),
    }));
  };

  const handleDropdown = (e) => {
    const drophValue = e.target.value;
    setFilterState((prevState) => ({
      ...prevState,
      dropdownFilter: drophValue.toLowerCase(),
    }));
  };

  useEffect(() => {
    if (!application) {
      dispatch(fetchDynamicResource({ resourceType: "getAllApplications" }));
    }
  }, [dispatch, application]);

  useEffect(() => {
    if (!paymentCharges) {
      dispatch(fetchDynamicResource({ resourceType: "getAllPaymentCharges" }));
    }
  }, [dispatch, paymentCharges]);

  useEffect(() => {
    if (!individualCharge) {
      dispatch(
        fetchDynamicResource({ resourceType: "getAllIndividualCharges" }),
      );
    }
  }, [dispatch, individualCharge]);

  useEffect(() => {
    if (!getAllCheques) {
      dispatch(fetchDynamicResource({ resourceType: "getAllChequePayments" }));
    }
  }, [dispatch, getAllCheques]);

  useEffect(() => {
    if (!getGroup) {
      dispatch(fetchDynamicResource({ resourceType: "getGroups" }));
    }
  }, [dispatch, getGroup]);

  const getInstaments = async (applicant_id) => {
    if (!applicant_id) return;
    try {
      const response = await dispatch(
        fetchDynamicResource({
          resourceType: "getInstallmentsById",
          params: {
            applicant_id: applicant_id,
          },
        }),
      );
      setIntallment(response?.payload?.data);
    } catch (e) {
      console.error("Error fetching installments:", e);
    }
  };

  useEffect(() => {
    getInstaments();
  }, []);

  const latestListHead = [
    {
      id: 1,
      head: "collected_on",
      change: () => "S.No",
      transform: (value, index) => {
        const serialNo = (currentPage - 1) * currentRowPage + index + 1;
        return (
          <div onClick={(event) => event.stopPropagation()}>
            <span>{serialNo}</span>
          </div>
        );
      },
    },
  ];

  const latestChargeHead = [
    {
      id: 1,
      head: "updatedAt",
      change: () => "S.No",
      transform: (value, index) => {
        const serialNo = (currentPage - 1) * currentRowPage + index + 1;
        return (
          <div onClick={(event) => event.stopPropagation()}>
            <span>{serialNo}</span>
          </div>
        );
      },
    },
  ];

  const commonHead = [
    ...latestListHead,
    {
      id: 1,
      head: "receipt_no",
      change: () => "Receipt No",
      transform: (e) => {
        return e?.at(-1);
      },
    },
    { id: 2, head: "branch" },
    { id: 3, head: "chit_id" },
    { id: 4, head: "lot_no" },
    { id: 5, head: "full_name", change: () => "Member Name" },
  ];

  const app_transfer_head = [
    ...commonHead,
    {
      id: 6,
      head: "installment_range",
      transform: ({ min, max }) => (min === max ? min : `${min} - ${max}`),
      change: () => "Ins No",
    },
    { id: 7, head: "total_ins_due", change: () => "Ins Due" },
    { id: 7, head: "mode_of_payment" },
    {
      id: 8,
      head: "installments",
      transform: (e) => {
        return Helpers.transformString(e[0]?.ins_status);
      },
      change: () => "Installment Status",
    },
    {
      id: 9,
      head: "installments",
      transform: (e) => {
        return Helpers.transformString(e[0]?.ins_approval_status);
      },
      change: () => "Approval Status",
    },
  ];

  const app_subscribe_head = [
    ...commonHead,
    {
      id: 6,
      head: "installment_range",
      transform: ({ min, max }) => (min === max ? min : `${min} - ${max}`),
      change: () => "Ins No",
    },
    { id: 7, head: "amount_type", change: () => "Charge Type" },
    { id: 8, head: "total_ins_due", change: () => "Ins Due" },
    {
      id: 9,
      head: "installments",
      transform: (e) => {
        return Helpers.transformString(e[0]?.ins_status);
      },
      change: () => "Installment Status",
    },
    {
      id: 10,
      head: "installments",
      transform: (e) => {
        return Helpers.transformString(e[0]?.ins_approval_status);
      },
      change: () => "Approval Status",
    },
  ];

  const commonCharges = [
    ...latestChargeHead,
    {
      id: 0,
      head: "incidental_charge_value",
      transform: (e) => {
        return e ? e.receipt_no : "-";
      },
      change: () => "Incidental Receipt No",
    },

    {
      id: 1,
      head: "property_advocate_charge_value",
      transform: (e) => {
        return e ? e.receipt_no : "-";
      },
      change: () => "Property Advocate Receipt No",
    },
    { id: 2, head: "chit_id" },
    { id: 3, head: "lot_no" },
    { id: 4, head: "applicant_id" },
    { id: 5, head: "amount_type" },
    { id: 6, head: "charge_type" },
  ];
  const app_charges_head = [
    ...commonCharges,
    // {
    //   id: 6,
    //   head: "charge_values",
    //   transform: (e) => {
    //     const totalAmount = JSON.parse(e);
    //     return totalAmount?.total_amt;
    //   },
    //   change: () => {
    //     return "Total Amount";
    //   },
    // },
    {
      id: 7,
      head: "payment_charge_status",
    },
  ];

  const app_indivual_charges_head = [
    {
      id: 0,
      head: "receipt_no",
      transform: (e) => {
        if (Array.isArray(e)) {
          return e.length > 0 ? e[e.length - 1] : "-";
        }
        return e || "-";
      },
    },
    { id: 1, head: "chit_id" },
    { id: 2, head: "lot_no" },
    { id: 3, head: "applicant_id" },
    { id: 4, head: "amount_type" },
    { id: 5, head: "charge_type" },
    { id: 6, head: "indiv_charge_status", change: () => "Charge Status" },
  ];

  const fetchData = async (page, limit, selected) => {
    try {
      const chitNo = filterState.filteredall;
      const lotNo = filterState.searchFilter;
      const status = filterState.dropdownFilter;

      const query = new URLSearchParams();

      query.append("page", page);
      query.append("limit", limit);
      if (chitNo) query.append("chit_id", chitNo);
      if (lotNo) query.append("lot_no", lotNo);
      if (status) query.append("status", status);
      if (selected === 1) query.append("feeType", "applicantFees");
      if (selected === 2) query.append("feeType", "subscriptionFees");

      const response = await dispatch(
        fetchDynamicResource({
          resourceType: `getAllPaidInstallments?${query.toString()}`,
        }),
      );
      const data = response?.payload?.data;
      const installments = data?.collections ?? [];

      setGetallUnpaids(installments);
      setTotalPages(data?.pagination?.totalPages ?? 0);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  const handleRowsPerPage = (event) => {
    const newLimit = Number(event.target.value);
    setRowsPerPage(newLimit);
    setCurrentPage(1);
  };

  const onPageChange = (newPage) => {
    setCurrentPage(newPage);
  };

  const prevFetchKey = useRef(null);

  useEffect(() => {
    if (![0, 1, 2].includes(selected)) return;
    const lotNo = filterState.searchFilter?.toUpperCase();
    if (lotNo && lotNo.length < 6) return;

    const fetchKey = JSON.stringify({
      page: currentPage,
      limit: rowsPerPage,
      chitNo: filterState.filteredall,
      lotNo: filterState.searchFilter,
      status: filterState.dropdownFilter,
      tab: selected, // ✅ add selected to key
    });

    if (fetchKey === prevFetchKey.current) return;
    prevFetchKey.current = fetchKey;
    fetchData(currentPage, rowsPerPage, selected);
  }, [
    currentPage,
    rowsPerPage,
    filterState.filteredall,
    filterState.searchFilter,
    filterState.dropdownFilter,
    selected,
  ]);

  const basePaidinstallments = getallPaids || [];

  const appMap = new Map(application?.map((a) => [a.applicant_id, a.last_ins]));

  const result = basePaidinstallments.filter((item) => {
    const lastIns = appMap?.get(item.applicant_id);
    // If null/undefined → allow all installments
    if (lastIns === null || lastIns === undefined) {
      return true;
    }

    const min = Number(item.installment_range?.min);
    return min > lastIns;
  });

  const collectedPaymentCharges = (paymentCharges?.data ?? [])?.flatMap(
    (item) => {
      const rows = [];

      // Incidental
      if (item?.incidental_charge_value) {
        const incidental = item.incidental_charge_value;

        if (incidental?.is_payment_charge_paid === true) {
          rows.push({
            ...item,
            receipt_no: item.receipt_no || "-",
            charge_type: incidental?.charge_type,
            incidental_charge_value: incidental,
            property_advocate_charge_value: null,
            payment_charge_status:
              item?.incidental_charge_value?.payment_charge_status,
          });
        }
      }

      // Property Advocate
      if (item?.property_advocate_charge_value) {
        const advocate = item.property_advocate_charge_value;

        if (advocate?.is_payment_charge_paid === true) {
          rows.push({
            ...item,
            receipt_no: item.receipt_no || "-",
            charge_type: advocate?.charge_type,
            property_advocate_charge_value: advocate,
            incidental_charge_value: null,
            payment_charge_status:
              item?.property_advocate_charge_value?.payment_charge_status,
          });
        }
      }

      return rows;
    },
  );
  const collectedIndividualCharges = individualCharge?.data?.filter(
    (item) =>
      item.indiv_charge_status === "Individual Charges Collected" ||
      item.indiv_charge_status === "Individual Charges Approved",
  );
  const brsArray = getAllCheques?.data?.brs || [];

  const modifiedList = brsArray.map((item) => ({
    ...item,
    mode_of_payment: "Cheque",
    payment_type: {
      "cheque-trans_date": item?.["cheque-trans_date"] || "",
      "cheque-trans_no": item?.["cheque-trans_no"] || "",
      "cheque-return_date": item?.cheque_return_date || "",
      deposit_bank: item?.deposit_bank || "",
      cheque_status: item?.cheque_status || "",
    },
  }));

  const paymentArray = getAllCheques?.data?.payments || [];

  const normalizedPayments = paymentArray?.flatMap((item) => {
    const rows = [];

    const baseItem = { ...item };
    delete baseItem.incidental_charge_value;
    delete baseItem.property_advocate_charge_value;

    // Incidental
    const inc = item?.incidental_charge_value;

    if (inc && inc?.payment_type && Object.keys(inc.payment_type).length > 0) {
      rows.push({
        ...baseItem,
        type: "incidental",
        receipt_no: inc?.receipt_no || "-",
        mode_of_payment: inc?.mode_of_payment || "",
        charge_type: inc?.charge_type,
        total_amt: inc?.total_amt,
        payment_type: inc.payment_type,
      });
    }

    // Advocate
    const adv = item?.property_advocate_charge_value;

    if (adv && adv?.payment_type && Object.keys(adv.payment_type).length > 0) {
      rows.push({
        ...baseItem,
        type: "advocate",
        receipt_no: adv?.receipt_no || "-",
        mode_of_payment: adv?.mode_of_payment || "",
        charge_type: adv?.charge_type,
        total_amt: adv?.total_amt,
        payment_type: adv.payment_type,
      });
    }

    return rows;
  });

  const { individuals = [], installments = [] } = getAllCheques?.data || {};
  const allChequesList = [
    ...individuals,
    ...installments,
    ...normalizedPayments,
    ...modifiedList,
  ];

  const filteredZeroDues = result?.filter(
    (item) => item?.installments[0].ins_due != 0,
  );

  const appTransfer = result?.filter(
    (item) =>
      item?.installment_range?.min == 0 &&
      item?.installment_range?.max == 0 &&
      item?.installments[0].ins_due != 0,
  );
  const subScribtion = result?.filter(
    (item) =>
      item?.installment_range?.min != 0 && item?.installment_range?.max != 0,
  );
  const isSubscription = (item) => item.amount_type === "monthly_subscription";

  const isChequeOrNEFT = (item) =>
    item.mode_of_payment === "Cheque" || item.mode_of_payment === "NEFT";

  const filterBySearch = (data) =>
    data?.filter((e) => {
      const chitMatch = filterState.filteredall
        ? e.chit_id
            ?.toLowerCase()
            .includes(filterState.filteredall.toLowerCase())
        : true;

      const filterdName = filterState.searchFilter
        ? e.lot_no?.toUpperCase().includes(filterState.searchFilter)
        : true;

      const dropDownData = filterState.dropdownFilter
        ? e?.installments[0].ins_approval_status?.toLowerCase() ===
          filterState.dropdownFilter.toLowerCase()
        : true;

      return chitMatch && filterdName && dropDownData;
    });
  const filteredData = (() => {
    switch (selected) {
      case 0:
        return filterBySearch(filteredZeroDues); // All
      case 1:
        return filterBySearch(appTransfer); //Application Transfer
      case 2:
        return filterBySearch(subScribtion); // Subscription
      case 3:
        return filterBySearch(collectedPaymentCharges); // Payment Charges
      case 4:
        return filterBySearch(
          allChequesList?.filter(
            (item) =>
              item?.payment_type?.cheque_status !== "Bounced" &&
              item?.cheque_status !== "Bounced",
          ),
        ); // BRS
      case 5:
        return filterBySearch(collectedIndividualCharges); // Individual Charges
      default:
        return [];
    }
  })();

  const app_brs_head = [
    ...latestChargeHead,
    {
      id: 2,
      head: "receipt_no",
      transform: (e) => {
        if (Array.isArray(e)) {
          return e.length > 0 ? e[e.length - 1] : "";
        }
        return e || "";
      },
    },
    { id: 3, head: "chit_id" },
    { id: 4, head: "lot_no" },
    { id: 5, head: "full_name", change: () => "Member Name" },
    { id: 6, head: "mode_of_payment", change: () => "Payment Mode" },
    {
      id: 7,
      head: "payment_type",
      transform: (e) => e?.["cheque-trans_no"],
      change: () => "Cheque Number",
    },
    {
      id: 9,
      head: "payment_type",
      transform: (e) => e?.deposit_bank || "",
      change: () => "Deposit Bank",
    },
    {
      id: 10,
      head: "payment_type",
      transform: (e) => e?.cheque_status || "",
      change: () => "Cheque Status",
    },
  ];

  const handleReset = () => {
    setFilterState({
      filteredall: "",
      searchFilter: "",
      dropdownFilter: "",
    });
  };

  useEffect(() => {
    handleReset();
  }, [selected]);

  const updateData = async () => {
    try {
      const response = await instance.get("getAllPaidInstallments");
      if (response?.data) {
        // setDevApplication(response?.data);
        if (selectedRowData) {
          const updatedSelected = response?.data?.installments?.find(
            (row) => row.id === selectedRowData.id,
          );
          setSelectedRowData(updatedSelected || {});
        }
      }
    } catch (err) {
      console.error(err);
    }
  };

  const openPaymentCharge = (rowData) => {
    setSelectedRowData(rowData);
    setModalType("paymentCharge");
    setModalOpen(true);
    getRocNumber((prev) => ({
      ...prev,
      roc_no: getGroup?.find((item) => item.chit_id === rowData?.chit_id)
        ?.rocDetails?.[0]?.registration_no,
      branch: application?.find(
        (item) =>
          item.chit_id === rowData?.chit_id &&
          item.applicant_id === rowData.applicant_id,
      )?.branch,
    }));
  };

  const openBRSCharge = (rowData) => {
    setSelectedRowData(rowData);
    setModalType("BRSCharge");
    setModalOpen(true);
    getRocNumber((prev) => ({
      ...prev,
      roc_no: getGroup?.find((item) => item.chit_id === rowData?.chit_id)
        ?.rocDetails?.[0]?.registration_no,
      branch: application?.find(
        (item) =>
          item.chit_id === rowData?.chit_id &&
          item.applicant_id === rowData.applicant_id,
      )?.branch,
    }));
  };

  const openApplicationModel = (rowData) => {
    if (rowData?.applicant_id) {
      getInstaments(rowData.applicant_id);
    }
    setSelectedRowData(rowData);
    setPaidShowForm(true);
    getRocNumber((prev) => ({
      ...prev,
      roc_no: getGroup?.find((item) => item.chit_id === rowData?.chit_id)
        ?.rocDetails?.[0]?.registration_no,
      branch: application?.find(
        (item) =>
          item.chit_id === rowData?.chit_id &&
          item.applicant_id === rowData.applicant_id,
      )?.branch,
    }));
  };

  const closeModal = () => {
    setModalOpen(false);
    setModalType("");
  };
  const backwardModal = () => {
    setPaidShowForm(false);
  };

  const handleCurrentPage = (currentPage) => {
    setCurrentPage(currentPage);
  };
  const handleCurrentRowPage = (currentPage) => {
    setCurrentRowPage(currentPage);
  };
  const handlePageChange = (newPage) => {
    setCurrentPage(newPage);
    handleCurrentPage(newPage);
  };

  const handleRowsPerPageChange = (newRowsPerPage) => {
    setRowsPerPage(newRowsPerPage);
    setCurrentPage(1);
    handleCurrentRowPage(newRowsPerPage);
  };

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, String(selected));
  }, [selected]);

  useEffect(() => {
    if (gridRef?.current) {
      gridRef.current.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [rowsPerPage, currentPage]);

  useEffect(() => {
    setCurrentPage(1);
    setRowsPerPage(10);
  }, [selected]);

  const arr = [
    {
      icon: (
        <TooltipHover
          title={"Collecting Details"}
          icon={
            <BsCollectionFill
              size={hoverIndex === 0 ? 25 : 20}
              color="rgb(228, 187, 109)"
            />
          }
        />
      ),
      name: "collecting_details",
    },
    {
      icon: (
        <TooltipHover
          title={"Payment & Receipt Records"}
          icon={
            <FaMoneyCheck
              size={hoverIndex === 1 ? 25 : 20}
              color="rgb(228, 187, 109)"
            />
          }
        />
      ),
      name: "payment & receipt_records",
    },
  ];

  // const handleGeneratePDF = async (receiptData) => {
  //   console.log("click generate pdf");
  //   setIsGenerating(true);
  //   try {
  //     const result = await generateReceiptPDF(receiptData);
  //     if (result.success) {
  //       Helpers.notifySuccess(`PDF generated successfully: ${result.filename}`);
  //     } else {
  //       Helpers.notifyError(`Error generating PDF: ${result.error}`);
  //     }
  //   } catch (error) {
  //     Helpers.notifyError(`Error: ${error.message}`);
  //   } finally {
  //     setIsGenerating(false);
  //     setModalOpen(false);
  //   }
  // };
  // const handlePassBookReceipt = async (receiptData) => {
  //   setIsGenerating(true);
  //   try {
  //     const result = await passbookReceiptPDF(receiptData);
  //     if (result.success) {
  //       Helpers.notifySuccess(`PDF generated successfully: ${result.filename}`);
  //     } else {
  //       Helpers.notifyError(`Error generating PDF: ${result.error}`);
  //     }
  //   } catch (error) {
  //     Helpers.notifyError(`Error: ${error.message}`);
  //   } finally {
  //     setIsGenerating(false);
  //     setModalOpen(false);
  //   }
  // };
  const handleDownloadLedger = async () => {
    setIsGenerating(true);
    console.log("click....");
    try {
      const result = await collectionReceiptPDF(sampleChitData);
      if (result.success) {
        Helpers.notifySuccess(`PDF generated successfully: ${result.filename}`);
      } else {
        Helpers.notifyError(`Error generating PDF: ${result.error}`);
      }
    } catch (error) {
      Helpers.notifyError(`Error: ${error.message}`);
    } finally {
      setIsGenerating(false);
      setModalOpen(false);
    }
  };
  const handlePreview = async () => {
    const result = await generatePreviewPages(sampleChitData);
    if (result.success) {
      setPreviewPages(result.pages); // Store in state
      setShowPreview(true);
    } else {
      console.error("Error:", result.error);
    }
  };
  // const handleFutureCloseSummary = async () => {
  //   const result = await generateFutureClosedGroupSummaryPDF(
  //     SummaryreportData,
  //     {
  //       showMonthTotals: true,
  //       dateName: "Starting Date",
  //       title: "Future Closed Group Summary Report",
  //     }
  //   );
  //   if (result.success) {
  //     console.log("PDF generated:", result.filename);
  //   } else {
  //     console.error("Error:", result.error);
  //   }
  // };

  const handleCollectReceipt = async (receiptData, options = {}) => {
    setIsGenerating(true);
    try {
      const result = await collectionReceiptPDF(receiptData, options);
      if (result.success) {
        Helpers.notifySuccess(`PDF generated successfully: ${result.filename}`);
      } else {
        Helpers.notifyError(`Error generating PDF: ${result.error}`);
      }
    } catch (error) {
      Helpers.notifyError(`Error: ${error.message}`);
    } finally {
      setIsGenerating(false);
      setModalOpen(false);
    }
  };

  const lotList = application
    ?.filter((item) => {
      return (
        item.chit_id === filterState.filteredall &&
        ![
          "Application Removed",
          "Application Transfered",
          "Application Rejected",
          "Application Reconsider",
        ].includes(item.app_status)
      );
    })
    ?.map((item, index) => ({
      id: index + 1,
      name: `${item.lot_no} (${item.full_name})`,
    }));

  return (
    <div className="scroll-to-top" ref={gridRef}>
      {isGenerating && <Loader />}
      <Card
        sx={{
          background: background_color,
          padding: "12px",
          backdropFilter: "blur(10px)",
        }}
      >
        <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
          <Box>
            {!PaidShowForm && (
              <Box>
                <TabComponent
                  data={tableHeading}
                  setSelected={setSelected}
                  selected={selected}
                />
                <Grid
                  container
                  spacing={2}
                  p={1}
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: "1rem",
                  }}
                >
                  <Grid item xl={3} lg={3} md={3} sm={6} xs={12}>
                    <DropDown
                      isLabel
                      label="Chit Id"
                      isSearch
                      data={getAllChits}
                      value={filterState.filteredall}
                      onChange={handleAll}
                    />
                  </Grid>
                  <Grid item xl={3} lg={3} md={3} sm={6} xs={12}>
                    <DropDown
                      isLabel
                      isSearch
                      label={"Member Name"}
                      data={lotList}
                      placeholder="Search Lot No"
                      value={filterState.searchFilter.toUpperCase()}
                      onChange={handleSearch}
                    />
                  </Grid>
                  {[0, 1, 2].includes(selected) && (
                    <Grid item xl={3} lg={3} md={3} sm={6} xs={12}>
                      <DropDown
                        isLabel
                        label={"Status"}
                        data={statusList}
                        value={Helpers.transformString(
                          filterState.dropdownFilter,
                        )}
                        onChange={handleDropdown}
                      />
                    </Grid>
                  )}
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: "2rem",
                      marginTop: 5,
                    }}
                  >
                    <TouchButton error text={"Reset"} onClick={handleReset} />
                  </Box>
                </Grid>
                <TableComponent
                  heading={
                    selected === 0
                      ? app_transfer_head
                      : selected === 1
                        ? app_transfer_head
                        : selected === 2
                          ? app_subscribe_head
                          : selected === 3
                            ? app_charges_head
                            : selected === 4
                              ? app_brs_head
                              : app_indivual_charges_head
                  }
                  rows={filteredData}
                  openModal={true}
                  loading={loading}
                  sort={"desc"}
                  selectedData={
                    [0, 1, 2].includes(selected)
                      ? openApplicationModel
                      : [3, 5].includes(selected)
                        ? openPaymentCharge
                        : openBRSCharge
                  }
                  // onPageChange={handlePageChange}
                  // onRowsPerPageChange={handleRowsPerPageChange}
                  // initialCurrentPage={currentPage}
                  // initialRowsPerPage={rowsPerPage}
                  {...([0, 1, 2].includes(selected) && {
                    isPagination: true,
                    activePage: currentPage,
                    limit: rowsPerPage,
                    pageCount: totalPages,
                    handlePaginationPageChange: onPageChange,
                    handlePaginationRowsPerPageChange: handleRowsPerPage,
                  })}
                  {...(![0, 1, 2].includes(selected) && {
                    isPagination: false,
                  })}
                />
              </Box>
            )}
            {PaidShowForm && (
              <Box p={3}>
                <Button
                  variant="outlined"
                  startIcon={<IoIosArrowBack />}
                  sx={{
                    borderColor: "white",
                    color: "white",
                    "&:hover": {
                      borderColor: "white",
                    },
                  }}
                  onClick={() => {
                    setPaidShowForm(false);
                  }}
                >
                  Back
                </Button>
                <ApplicationForm
                  data={arr}
                  hoverIndex={hoverIndex}
                  setHoverIndex={setHoverIndex}
                  selectedData={selectedRowData}
                  modalForm
                  // openTransferModal={openTransferModal}
                  back={backwardModal}
                  updateData={updateData}
                  setShowForm={setPaidShowForm}
                  onPrint={handleCollectReceipt}
                  getInstallment={installment?.installments}
                  rocNo={rocNumber}
                  // onPrint={handleFutureCloseSummary}
                  // onPrint={handleDownloadLedger}
                  // onPreview={handlePreview}
                  setShowPreview={setShowPreview}
                  setPreviewPages={setPreviewPages}
                  previewPages={previewPages}
                  showPreview={showPreview}
                  onSaveSuccess={() =>
                    fetchData(currentPage, rowsPerPage, selected)
                  }
                />
              </Box>
            )}
          </Box>
        </Grid>
      </Card>
      <ModalComponent
        open={modalOpen}
        key={modalOpen ? "open" : "closed"}
        selectedData={selectedRowData}
        onClose={closeModal}
        rocNum={rocNumber}
        selectedProp={
          modalType === "payment_track"
            ? "paymentTrack"
            : modalType === "paymentCharge"
              ? "paymentChargeCreation"
              : modalType === "BRSCharge"
                ? "BRSChargeCreation"
                : ""
        }
        title={
          modalType === "payment_track"
            ? "Payment Track"
            : modalType === "paymentCharge"
              ? "Administrative Charges"
              : modalType === "BRSCharge"
                ? "BRS Charges"
                : ""
        }
        width={"600px"}
        applications={application}
        onPrint={handleCollectReceipt}
        dropDownData={[local.checkStatus]}
      />
    </div>
  );
}
