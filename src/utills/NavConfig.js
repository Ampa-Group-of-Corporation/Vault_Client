import { AiOutlineBank } from "react-icons/ai";
import { GrResources } from "react-icons/gr";
import { HiOutlineCollection } from "react-icons/hi";
import { IoConstructOutline, IoHomeOutline } from "react-icons/io5";
import { MdOutlineAccountBalance, MdOutlineAirlineSeatIndividualSuite, MdOutlinePayment } from "react-icons/md";
import { PiUserList } from "react-icons/pi";
import { RiAuctionLine, RiBankCardLine, RiGalleryView2 } from "react-icons/ri";

const NavConfig=[
    {route:'/home',name:"Home",icon:<IoHomeOutline />},
{route:'/ceoDashboard',name:"Ceo Dashboard",icon:<RiGalleryView2 />},
{route:'/development',name:"Development",icon:<IoConstructOutline />},
{route:'/collection',name:"Collection",icon:<HiOutlineCollection />},
{route:'/auction',name:"Auction",icon:<RiAuctionLine />},
{route:'/payment',name:"Payment",icon:<MdOutlinePayment />},
{route:'/userList',name:"UserList",icon:<PiUserList />}
,
// {route:'/accounts',name:"Accounts",icon:<RiBankCardLine />},
// {route:'/suit',name:"Suit",icon:<MdOutlineAirlineSeatIndividualSuite />},

// {route:'/bank',name:"Bank",icon:<AiOutlineBank />},
// {route:'/hr',name:"Hr",icon:<GrResources />},

]

export default NavConfig;