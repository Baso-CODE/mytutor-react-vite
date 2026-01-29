/* eslint-disable react/prop-types */
import { Navigate } from "react-router-dom";
import Cookies from "js-cookie";
import { useAppSelector } from "../../lib/hooks";

const PublicRoute = ({ element }) => {
  const user = useAppSelector((state) => state.user.email);
  const token = Cookies.get("token_auth");

  // Jika user memiliki token dan data Redux, arahkan ke halaman lain (misal: dashboard)
  if (token && user) {
    return <Navigate to="/dashboard" />;
  }

  return element;
};

export default PublicRoute;
