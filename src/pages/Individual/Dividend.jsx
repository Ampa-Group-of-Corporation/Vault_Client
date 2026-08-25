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
import { background_color } from "../../utills/style";
import ModalComponent from "../../components/ModalComponent";
import moment from "moment";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const IndividualDividend = () => {
  const [modelCreation, setModelCreation] = useState(false);
  const [filteredData, setFilteredData] = useState({
    chit_id: "",
    ins_no: "",
  });
  const dispatch = useDispatch();
  const loadingRedux = useSelector((state) => state.resource.loading);
  const getallChits = useSelector((state) =>
    getResourceCode(state, "getAllChits"),
  );
  const getDividendById = useSelector((state) =>
    getResourceCode(state, "getDividendById"),
  );
  const [dividentData, setDividentData] = useState([]);
  const [selectedRowData, setSelectedRowData] = useState({});
  const getGroups = useSelector((state) => getResourceCode(state, "getGroups"));
  const gridRef = React.useRef();
  const navigate = useNavigate();

  const heading = [
    { id: 1, head: "lot_no" },
    { id: 2, head: "full_name" },
    { id: 3, head: "ins_no" },
    {
      id: 4,
      head: "ins_dividend",
      change: () => {
        return "Dividend";
      },
    },
    {
      id: 5,
      head: "ins_due_date",
      change: () => {
        return "Due Date";
      },
      transform: (value) => {
        return value ? moment(value).format("DD-MM-YYYY") : "-";
      },
    },
    {
      id: 6,
      head: "ins_paid_date",
      change: () => {
        return "Paid Date";
      },
      transform: (value) => {
        return value ? moment(value).format("DD-MM-YYYY") : "-";
      },
    },
    {
      id: 7,
      head: "ins_status",
      change: () => {
        return "Status";
      },
      transform: (value) => {
        return value && value !== "" ? value : "-";
      },
    },
  ];

  useEffect(() => {
    if (!getGroups) {
      dispatch(
        fetchDynamicResource({
          resourceType: "getGroups",
        }),
      );
    }
  }, [dispatch, getGroups]);

  const getInstallments = getGroups
    ?.filter((item) => item.chit_id === filteredData.chit_id)
    ?.flatMap((item) =>
      Array.from({ length: Number(item.duration) }, (_, i) => ({
        id: i + 1,
        name: `${i + 1}`,
      })),
    );

  const handleGet = async () => {
    if (!filteredData.chit_id || !filteredData.ins_no) {
      toast.error("Please Fill the Chit ID and Installment No...");
      return;
    }
    try {
      const response = await dispatch(
        fetchDynamicResource({
          resourceType: "getDividendById",
          params: {
            chit_id: filteredData.chit_id,
            ins_no: filteredData.ins_no,
          },
        }),
      );
      const payload = response.payload.data.data || [];
      if (payload.length > 0) {
        setDividentData(response.payload.data.data);
      }
    } catch (e) {
      console.log(e);
    }
  };

  const handleReset = () => {
    setFilteredData({
      chit_id: "",
      ins_no: "",
    });
    setDividentData([]);
  };

  const handleModalOpen = (e) => {
    setModelCreation(true);
    setSelectedRowData(e);
  };

  const handleonCloseModal = () => {
    setModelCreation(false);
  };

  const sortedChit = getallChits?.map((item, idx) => {
    return {
      id: idx + 1,
      name: item.name,
    };
  });

  return (
    <div className="scroll-to-top" ref={gridRef}>
      <Card sx={{ background: background_color }}>
        <Box>
          <Grid container spacing={2} p={1}>
            <Grid item xl={3} lg={3} md={3} sm={6} xs={12}>
              <DropDown
                isLabel
                label={"Chit Id"}
                isSearch
                data={sortedChit}
                value={filteredData.chit_id}
                onChange={(e) =>
                  setFilteredData((prev) => ({
                    ...prev,
                    chit_id: e.target.value,
                  }))
                }
              />
            </Grid>

            <Grid item xl={3} lg={3} md={3} sm={6} xs={12}>
              <DropDown
                isLabel
                label={"Installment No"}
                data={getInstallments}
                value={filteredData.ins_no}
                onChange={(e) =>
                  setFilteredData((prev) => ({
                    ...prev,
                    ins_no: e.target.value,
                  }))
                }
              />
            </Grid>

            <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
              <Box sx={{ display: "flex", marginTop: 3.3, gap: "1em" }}>
                <TouchButton success text={"GET"} onClick={handleGet} />
                <TouchButton error text={"Reset"} onClick={handleReset} />
                <TouchButton
                  success
                  text={"Grant"}
                  onClick={() => navigate("/installmentDividend")}
                />
              </Box>
            </Grid>
          </Grid>
          <Box p={1}>
            <TableComponent
              heading={heading}
              rows={dividentData}
              loading={loadingRedux}
              selectedData={(e) => handleModalOpen(e)}
              openModal
            />
          </Box>
          <ModalComponent
            title={"Revoked Dividend Creation"}
            key={modelCreation ? "open" : "closed"}
            open={modelCreation}
            onClose={handleonCloseModal}
            selectedProp={"RevokedDividendCreation"}
            width={"600px"}
            height={"370px"}
            selectedData={selectedRowData}
            dropDownData={filteredData}
          />
        </Box>
      </Card>
    </div>
  );
};

export default IndividualDividend;
