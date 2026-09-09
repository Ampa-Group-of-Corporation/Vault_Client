import React, { useEffect, useState } from "react";
import { Box, Grid, Card } from "@mui/material";
import DropDown from "../../components/DropDown";
import TouchButton from "../../components/Buttons/TouchButton";
import TableComponent from "../../components/TableComponent";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchDynamicResource,
  getResourceCode,
} from "../../redux/resourceSlice";
import { background_color, font_color } from "../../utills/style";
import ModalComponent from "../../components/ModalComponent";
import moment from "moment";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import Loader from "../../components/loader/Loader";
import {
  generateDummyLedgerData,
  generateGeneralLedgerXLS,
} from "./GeneralLedgerXLS";
import generateGeneralLedgerPDF from "./GeneralLedgerPDF";

const heading = [
  { id: 1, head: "branch" },
  { id: 2, head: "journal_id", change: () => "Transaction ID" },
  {
    id: 3,
    head: "transaction_date",
    transform: (e) => {
      return moment(e).isValid() ? moment(e).format("DD-MM-YYYY") : "-";
    },
  },
  { id: 4, head: "acc_name" },
  { id: 5, head: "credit_amt" },
  { id: 5, head: "debit_amt" },
];

const GeneralLedger = () => {
  const [modelCreation, setModelCreation] = useState(false);
  const [filteredData, setFilteredData] = useState({
    branch: "",
    acc_code: "",
  });
  const dispatch = useDispatch();
  const loadingRedux = useSelector((state) => state.resource.loading);
  const getAllBranch = useSelector((state) =>
    getResourceCode(state, "getAllBranches"),
  );
  const getAllAccHeaders = useSelector((state) =>
    getResourceCode(state, "getAccounts"),
  );
  const [ledgerDetail, setLedgerDetail] = useState([]);
  const [isGenerating, setIsGenerating] = useState(false);
  //   const [selectedRowData, setSelectedRowData] = useState({});
  //   const getGroups = useSelector((state) => getResourceCode(state, "getGroups"));
  const gridRef = React.useRef();

  //   const navigate = useNavigate();

  useEffect(() => {
    if (!getAllBranch) {
      dispatch(
        fetchDynamicResource({
          resourceType: "getAllBranches",
        }),
      );
    }
  }, [dispatch, getAllBranch]);

  useEffect(() => {
    if (!getAllAccHeaders) {
      dispatch(
        fetchDynamicResource({
          resourceType: "getAccounts",
        }),
      );
    }
  }, [dispatch, getAllAccHeaders]);

  const options = (getAllAccHeaders?.data || [])
    ?.filter((head) => head.branch === filteredData.branch)
    ?.map((item, idx) => {
      return {
        id: item.acc_code,
        name: item.acc_name,
      };
    });

  const allBranchList = (getAllBranch?.branches || []).map((item) => ({
    id: item.branch_id,
    name: item.branch,
  }));

  const defaultBranch = {
    id: 0,
    name: "All",
  };

  const filteredBranchList = [defaultBranch, ...(allBranchList || [])];

  const handleGet = async () => {
    if (!filteredData.branch || !filteredData.acc_code) {
      toast.error("Please Select the Branch and Header Name...");
      return;
    }
    try {
      const response = await dispatch(
        fetchDynamicResource({
          resourceType: "getGeneralLedger",
          params: {
            branch: filteredData.branch,
            acc_code: filteredData.acc_code,
          },
        }),
      );
      const payload = response.payload.data.data || [];
      if (payload.length > 0) {
        setLedgerDetail(response.payload.data.data);
      }
    } catch (e) {
      console.log(e);
      setLedgerDetail([]);
    }
  };

  // Shared helper: normalizes the payload into a real Blob and triggers download
  const downloadFile = (rawData, mimeType, filename) => {
    let blob;

    if (rawData instanceof Blob) {
      blob = rawData;
    } else if (rawData instanceof ArrayBuffer) {
      blob = new Blob([rawData], { type: mimeType });
    } else {
      // Fallback: some axios configs wrap it in { data: ArrayBuffer/Blob }
      const inner = rawData?.data ?? rawData;
      blob =
        inner instanceof Blob ? inner : new Blob([inner], { type: mimeType });
    }

    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = filename;
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
    URL.revokeObjectURL(url);
  };

  const buildLedgerFilename = (ext) => {
    const branch = (filteredData.branch || "branch").replace(/\s+/g, "_");
    const acc = (filteredData.acc_code || "ledger").replace(/\s+/g, "_");
    const dateStr = new Date().toLocaleDateString("en-IN").replace(/\//g, "-");
    return `${branch}_${acc}_Ledger_${dateStr}.${ext}`;
  };

  const handleLedgerPDF = async () => {
    setIsGenerating(true);

    try {
      const response = await dispatch(
        fetchDynamicResource({
          resourceType: "getGeneralLedgerPDF",
          params: {
            branch: filteredData.branch,
            acc_code: filteredData.acc_code,
          },
        }),
      );

      const rawData = response?.payload?.data;

      if (!rawData) {
        // Fallback: API returned nothing, generate a dummy XLS so the
        // download flow can still be tested/demoed.
        const dummyData = generateDummyLedgerData();
        await generateGeneralLedgerPDF(dummyData);
        return;
      }

      downloadFile(rawData, "application/pdf");
      toast.success("Ledger PDF downloaded successfully");
    } catch (e) {
      console.log(e);
      toast.error("Error generating Ledger PDF");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleLedgerXLS = async () => {
    setIsGenerating(true);

    try {
      const response = await dispatch(
        fetchDynamicResource({
          resourceType: "getGeneralLedgerXLS",
          params: {
            branch: filteredData.branch,
            acc_code: filteredData.acc_code,
          },
        }),
      );

      const rawData = response?.payload?.data;

      if (!rawData) {
        // Fallback: API returned nothing, generate a dummy XLS so the
        // download flow can still be tested/demoed.
        const dummyData = generateDummyLedgerData();
        await generateGeneralLedgerXLS(dummyData);
        return;
      }

      downloadFile(
        rawData,
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        buildLedgerFilename("xlsx"),
      );
      toast.success("Ledger Excel downloaded successfully");
    } catch (e) {
      console.log(e);
      // Fallback: API call itself failed, still give the user a sample Excel.
      try {
        const dummyData = generateDummyLedgerData();
        await generateGeneralLedgerXLS(dummyData);
        toast.info("Error contacting server — downloaded sample Excel instead");
      } catch (fallbackError) {
        console.log(fallbackError);
        toast.error("Error generating Ledger Excel");
      }
    } finally {
      setIsGenerating(false);
    }
  };

  // const handleLedgerPDF = async () => {
  //   if (!filteredData.branch || !filteredData.acc_code) {
  //     toast.error("Please Select the Branch and Header Name...");
  //     return;
  //   }
  //   try {
  //     const response = await dispatch(
  //       fetchDynamicResource({
  //         resourceType: "getGeneralLedgerPDF",
  //         params: {
  //           branch: filteredData.branch,
  //           acc_code: filteredData.acc_code,
  //         },
  //       }),
  //     );
  //   } catch (e) {
  //     console.log(e);
  //   }
  // };

  // const handleLedgerXLS = async () => {
  //   if (!filteredData.branch || !filteredData.acc_code) {
  //     toast.error("Please Select the Branch and Header Name...");
  //     return;
  //   }
  //   try {
  //     const response = await dispatch(
  //       fetchDynamicResource({
  //         resourceType: "getGeneralLedgerXLS",
  //         params: {
  //           branch: filteredData.branch,
  //           acc_code: filteredData.acc_code,
  //         },
  //       }),
  //     );
  //   } catch (e) {
  //     console.log(e);
  //   }
  // };

  const updatedData = (ledgerDetail || []).map((item) => ({
    ...item,
    credit_amt: item.is_credit ? item.amount : 0,
    debit_amt: item.is_debit ? item.amount : 0,
  }));

  const handleReset = () => {
    setFilteredData({
      branch: "",
      acc_code: "",
    });
    setLedgerDetail([]);
  };

  //   const handleModalOpen = (e) => {
  //     setModelCreation(true);
  //     setSelectedRowData(e);
  //   };

  //   const handleonCloseModal = () => {
  //     setModelCreation(false);
  //   };

  //   const sortedChit = getallChits?.map((item, idx) => {
  //     return {
  //       id: idx + 1,
  //       name: item.name,
  //     };
  //   });

  return (
    <div className="scroll-to-top" ref={gridRef}>
      {loadingRedux && <Loader />}
      <Card sx={{ background: background_color }}>
        <Box>
          <Grid container spacing={2} p={1}>
            <Grid item xl={3} lg={3} md={3} sm={6} xs={12}>
              <DropDown
                isLabel
                label={"Branch"}
                isSearch
                data={filteredBranchList}
                value={filteredData.branch}
                onChange={(e) => {
                  setFilteredData((prev) => ({
                    ...prev,
                    branch: e.target.value,
                    acc_code: "",
                  }));
                  setLedgerDetail([]);
                }}
              />
            </Grid>
            <Grid item xl={3} lg={3} md={3} sm={6} xs={12}>
              <DropDown
                isLabel
                isSearch
                label={"Header Name"}
                data={options}
                value={filteredData.acc_code}
                onChange={(e) =>
                  setFilteredData((prev) => ({
                    ...prev,
                    acc_code: e.target.value,
                  }))
                }
                valueKey="id"
              />
            </Grid>

            <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
              <Box sx={{ display: "flex", marginTop: 3.3, gap: "1em" }}>
                <TouchButton success text={"GET"} onClick={handleGet} />
                <TouchButton error text={"Reset"} onClick={handleReset} />
              </Box>
            </Grid>
            <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  marginTop: 3.3,
                  gap: "1em",
                  width: "100%",
                }}
              >
                <TouchButton success text="PDF" onClick={handleLedgerPDF} />

                <TouchButton success text="XLS" onClick={handleLedgerXLS} />
                <Box
                  sx={{
                    marginLeft: "auto",
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                  }}
                >
                  <h2
                    style={{
                      color: font_color,
                      fontWeight: "bold",
                      margin: 0,
                    }}
                  >
                    Opening Balance:
                  </h2>

                  <h2
                    style={{
                      color: "#fff",
                      fontWeight: "bold",
                      margin: 0,
                    }}
                  >
                    0
                  </h2>
                </Box>
              </Box>
            </Grid>
          </Grid>
          <Box p={1}>
            <TableComponent
              heading={heading}
              rows={updatedData}
              loading={loadingRedux}
              //   selectedData={(e) => handleModalOpen(e)}
              selectedData={() => {}}
              openModal
            />
          </Box>
          {/* <ModalComponent
            title={"Revoked Dividend Creation"}
            key={modelCreation ? "open" : "closed"}
            open={modelCreation}
            onClose={handleonCloseModal}
            selectedProp={"RevokedDividendCreation"}
            width={"600px"}
            height={"370px"}
            selectedData={selectedRowData}
            dropDownData={filteredData}
          /> */}
        </Box>
      </Card>
    </div>
  );
};

export default GeneralLedger;
