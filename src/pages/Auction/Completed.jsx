import React, { useEffect, useState } from 'react'
import TableComponent from '../../components/TableComponent';
import { Box, Button, Card, Grid } from '@mui/material';
import DropDown from '../../components/DropDown';
import { instance } from '../../utills/instance';
import Loader from '../../components/loader/Loader';
import { toast } from 'react-toastify';
import moment from 'moment'
import { background_color } from '../../utills/style';

const Completed = () => {


const[allAuctions,setAllAuctions]=useState([])
const [chits, setChits] = useState([]);
const getAllChits = async () => {
  try {
    const response = await instance.get("getAllChits");
    if (response.status === 200) {
      setChits(response.data);
    }
  } catch (e) {
    console.log("eeeee", e);
  }
};



const getAllAuctions=async()=>{
    try{
const response= await instance.get(`getAllAuctions?is_completed=true`)
if(response.status===200){
  setAllAuctions(response.data)

}
    }catch(error){
      toast.error("something went to wrong!")
    }
  }
  useEffect(() => {
    getAllChits();
    getAllAuctions()
  }, []);
  const heading = [
    { id: 1, head: "id", change: (e) => "S.No",transform:(e,i)=>i },
    { id: 2, head: "chit_id" },
    { id: 3, head: "auction_no" },
    { id: 4, head: "auction_winner" },
    { id: 5, head: "auction_date",transform:(e)=>{
      return moment(e).format("DD-MM-YYYY")
    } },
    { id: 6, head: "auction_status" },
    // { id: 6, head: "auction_winner" },
    // { id: 7, head: "bid_amount" },
    // { id: 8, head: "price_amount" },
    // { id: 9, head: "amount" },
    // { id: 10, head: "company_commission" },
    // { id: 11, head: "ins_devidened" },
  ];
  const [loading, setLoading] = useState(false);
  const [dropDownValue, setDropDownValue] = useState("");
  const filteredData=allAuctions.filter((e)=>{
    const test= dropDownValue? e.chit_id?.toLowerCase().includes(dropDownValue?.toLowerCase()):true
    return test
   })
  return (
    <Card sx={{ background: background_color, padding: "12px" }}>
<>
            <Grid container spacing={2}>
              <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                <DropDown
                  isLabel
                  label={"Chit Id"}
                  data={chits}
                  isSearch
                  value={dropDownValue}
                  onChange={(e) => {
                    setLoading(true);
                    if (e.target.value) {
                      setTimeout(() => {
                        setLoading(false);
                        setDropDownValue(e.target.value);
                      }, 300);
                    }
                  }}
                />
              </Grid>
              <Grid
                item
                xl={8}
                lg={8}
                md={8}
                sm={12}
                xs={12}
                sx={{
                  display: "flex",
                  justifyContent: "flex-start",
                  alignItems: "center",
                }}
              >
                <div style={{ paddingTop: "27px" }}>
                  <Button
                    variant="contained"
                    onClick={() => setDropDownValue("")}
                  >
                    Reset
                  </Button>
                </div>
               
              </Grid>
            </Grid>
         
              <Box sx={{ paddingTop: "8px" }}>
                <TableComponent
                  heading={heading}
                  rows={filteredData}
                  // openModal
                  // selectedData={getSelectedAuctionDetails}
                />
              </Box>
         
          </>
          {loading && <Loader />}

    </Card>
  )
}

export default Completed