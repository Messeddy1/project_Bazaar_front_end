
import { Outlet } from "react-router-dom";
import SideBar from "./SideBar";
import { ToastContainer } from "react-toastify";


export default function DashboardLayout() {
  return (
    <div className="relative" >
      <SideBar />
      <div >
     <Outlet/>
    </div>
    <ToastContainer position="top-right" autoClose={2000} />
    </div>
  );
}
