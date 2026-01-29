import React from "react";
import Cookies from "js-cookie";
import SidebarNav from "../Components/Sidebar/SidebarNav";
import "./Dashboard.css";
import WMark from "./WMark/WMark";
import { Helmet } from "react-helmet-async";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { logoutAction } from "../lib/features/userSlice";
import Swal from "sweetalert2";

const Dashboard = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logoutAction());
    Swal.fire({
      icon: "success",
      title: "Log Out Berhasil",
      text: "Log Out Berhasil",
    });
    Cookies.remove("token_auth");
    navigate("/login");
  };
  return (
    <React.Fragment>
      <Helmet prioritizeSeoTags>
        <title>Dashboard - Alfa Privat</title>
        <meta property="robots" content="noindex" data-react-helmet="true" />
      </Helmet>
      <div className="dashboard-container">
        <SidebarNav />
        <div className="content-dahsboard">
          <div className="box-say-hi-dashboard">
            <h1 className="title-say-hi">Hello, Admin Alfa Privat</h1>
            <span
              onClick={handleLogout}
              class="material-symbols-outlined logout-icon">
              logout
            </span>
          </div>
          <div className="parent-box-data-dashboard">
            <div className="box-data-dashboard">Opps Data Not Found</div>
            <div className="box-data-dashboard">Opps Data Not Found</div>
            <div className="box-data-dashboard">Opps Data Not Found</div>
          </div>
        </div>
        <WMark />
      </div>
    </React.Fragment>
  );
};

export default Dashboard;
