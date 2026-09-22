import { Box, Button, Card, Checkbox, Dialog, Grid } from "@mui/material";
import { useEffect, useRef, useState } from "react";
import { background_color } from "../../utills/style";
import TabComponent from "../../components/Tabs/TabComponent";
import TableComponent from "../../components/TableComponent";
import { useSelector } from "react-redux";

const tableHeading = [
  { id: 1, name: "All" },
  { id: 2, name: "Installments" },
  { id: 3, name: "Payment Charges" },
  { id: 4, name: "BRS Charges" },
];

const dummyHead = [
  { id: 1, head: "id" },
  { id: 2, head: "chit_id" },
  { id: 1, head: "lot_no" },
  { id: 1, head: "type" },
  { id: 1, head: "mode_of_payment" },
  { id: 1, head: "change" },
  { id: 1, head: "emp_id" },
];

const dummyEditLogs = [
  {
    id: 1,
    chit_id: "MFC-01",
    lot_no: "MFC-01 - (A001)",
    type: "Dues",
    mode_of_payment: "Cash",
    change: "Amount updated from ₹10,000 to ₹12,000",
    emp_id: "EMP-001",
  },
  {
    id: 2,
    chit_id: "MFC-02",
    lot_no: "MFC-02 - (A002)",
    type: "Charges",
    mode_of_payment: "Bank",
    change: "Penalty charge updated from ₹500 to ₹750",
    emp_id: "EMP-002",
  },
  {
    id: 3,
    chit_id: "MFC-03",
    lot_no: "MFC-03 - (A003)",
    type: "BRS",
    mode_of_payment: "Cheque",
    change: "Cheque amount updated from ₹25,000 to ₹27,500",
    emp_id: "EMP-003",
  },
  {
    id: 4,
    chit_id: "MFC-04",
    lot_no: "MFC-04 - (A004)",
    type: "Dues",
    mode_of_payment: "UPI",
    change: "Due amount changed from ₹8,000 to ₹9,000",
    emp_id: "EMP-004",
  },
  {
    id: 5,
    chit_id: "MFC-05",
    lot_no: "MFC-05 - (A005)",
    type: "Charges",
    mode_of_payment: "Cash",
    change: "Processing charge updated from ₹300 to ₹450",
    emp_id: "EMP-005",
  },
  {
    id: 6,
    chit_id: "MFC-06",
    lot_no: "MFC-06 - (A006)",
    type: "BRS",
    mode_of_payment: "Bank Transfer",
    change: "Bank reconciliation amount updated from ₹15,000 to ₹16,000",
    emp_id: "EMP-006",
  },
  {
    id: 7,
    chit_id: "MFC-07",
    lot_no: "MFC-07 - (A007)",
    type: "Dues",
    mode_of_payment: "Cash",
    change: "Installment due changed from ₹5,000 to ₹6,000",
    emp_id: "EMP-007",
  },
  {
    id: 8,
    chit_id: "MFC-08",
    lot_no: "MFC-08 - (A008)",
    type: "Charges",
    mode_of_payment: "UPI",
    change: "Service charge changed from ₹200 to ₹250",
    emp_id: "EMP-008",
  },
  {
    id: 9,
    chit_id: "MFC-09",
    lot_no: "MFC-09 - (A009)",
    type: "BRS",
    mode_of_payment: "Cheque",
    change: "Cheque status changed from Pending to Cleared",
    emp_id: "EMP-009",
  },
  {
    id: 10,
    chit_id: "MFC-10",
    lot_no: "MFC-10 - (A010)",
    type: "Dues",
    mode_of_payment: "Bank",
    change: "Outstanding amount changed from ₹20,000 to ₹18,000",
    emp_id: "EMP-010",
  },
  {
    id: 11,
    chit_id: "MFC-11",
    lot_no: "MFC-11 - (A011)",
    type: "Charges",
    mode_of_payment: "Cash",
    change: "Late fee updated from ₹100 to ₹150",
    emp_id: "EMP-011",
  },
  {
    id: 12,
    chit_id: "MFC-12",
    lot_no: "MFC-12 - (A012)",
    type: "BRS",
    mode_of_payment: "Bank Transfer",
    change: "Reconciled amount changed from ₹30,000 to ₹32,000",
    emp_id: "EMP-012",
  },
  {
    id: 13,
    chit_id: "MFC-13",
    lot_no: "MFC-13 - (A013)",
    type: "Dues",
    mode_of_payment: "UPI",
    change: "Due date changed from 10-09-2026 to 15-09-2026",
    emp_id: "EMP-013",
  },
  {
    id: 14,
    chit_id: "MFC-14",
    lot_no: "MFC-14 - (A014)",
    type: "Charges",
    mode_of_payment: "Bank",
    change: "GST charge updated from ₹180 to ₹200",
    emp_id: "EMP-014",
  },
  {
    id: 15,
    chit_id: "MFC-15",
    lot_no: "MFC-15 - (A015)",
    type: "BRS",
    mode_of_payment: "Cheque",
    change: "Cheque number changed from CHQ1001 to CHQ1002",
    emp_id: "EMP-015",
  },
  {
    id: 16,
    chit_id: "MFC-16",
    lot_no: "MFC-16 - (A016)",
    type: "Dues",
    mode_of_payment: "Cash",
    change: "Penalty amount changed from ₹250 to ₹300",
    emp_id: "EMP-016",
  },
  {
    id: 17,
    chit_id: "MFC-17",
    lot_no: "MFC-17 - (A017)",
    type: "Charges",
    mode_of_payment: "UPI",
    change: "Arbitration fee changed from ₹1,000 to ₹1,500",
    emp_id: "EMP-017",
  },
  {
    id: 18,
    chit_id: "MFC-18",
    lot_no: "MFC-18 - (A018)",
    type: "BRS",
    mode_of_payment: "Bank Transfer",
    change: "Transaction date changed from 18-09-2026 to 19-09-2026",
    emp_id: "EMP-018",
  },
  {
    id: 19,
    chit_id: "MFC-19",
    lot_no: "MFC-19 - (A019)",
    type: "Dues",
    mode_of_payment: "Bank",
    change: "Remaining due changed from ₹12,500 to ₹11,500",
    emp_id: "EMP-019",
  },
  {
    id: 20,
    chit_id: "MFC-20",
    lot_no: "MFC-20 - (A020)",
    type: "Charges",
    mode_of_payment: "Cash",
    change: "Legal charge updated from ₹2,000 to ₹2,500",
    emp_id: "EMP-020",
  },
];

export default function CollectionEditLogs() {
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const loading = useSelector((state) => state.resource.loading);
  const STORAGE_KEY = "tab-selected-value";
  const [selected, setSelected] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved !== null ? Number(saved) : 0;
  });
  const gridRef = useRef(null);
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, String(selected));
  }, [selected]);

  const handleCurrentPage = (currentPage) => {
    setCurrentPage(currentPage);
  };

  const handlePageChange = (newPage) => {
    setCurrentPage(newPage);
    handleCurrentPage(newPage);
  };

  const handleRowsPerPageChange = (newRowsPerPage) => {
    setRowsPerPage(newRowsPerPage);
    setCurrentPage(1);
  };

  useEffect(() => {
    if (gridRef?.current) {
      gridRef.current.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [rowsPerPage, currentPage]);

  useEffect(() => {
    setCurrentPage(1);
    setRowsPerPage(10);
  }, [selected]);

  const filteredLogs =
    selected === 1
      ? dummyEditLogs?.filter((item) => item.type === "Dues")
      : selected === 2
        ? dummyEditLogs?.filter((item) => item.type === "Charges")
        : selected === 3
          ? dummyEditLogs?.filter((item) => item.type === "BRS")
          : dummyEditLogs;

  return (
    <div className="scroll-to-top" ref={gridRef}>
      <Card
        sx={{
          background: background_color,
          padding: "12px",
          backdropFilter: "blur(10px)",
        }}
      >
        <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
          <Box
            sx={{
              marginBottom: 2,
            }}
          >
            <TabComponent
              data={tableHeading}
              setSelected={setSelected}
              selected={selected}
            />
          </Box>
        </Grid>
        <TableComponent
          heading={dummyHead}
          rows={filteredLogs}
          //   openModal={true}
          sort={"desc"}
          loading={loading}
          //   selectedData={}
          isPagination={false}
          getTotalPage={handleCurrentPage}
          onPageChange={handlePageChange}
          onRowsPerPageChange={handleRowsPerPageChange}
          initialCurrentPage={currentPage}
          initialRowsPerPage={rowsPerPage}
        />
      </Card>
    </div>
  );
}
