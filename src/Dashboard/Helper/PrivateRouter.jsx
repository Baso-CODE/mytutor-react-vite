/* eslint-disable react/prop-types */

import { Navigate } from "react-router-dom";
import Cookies from "js-cookie";
import { useAppSelector } from "../../lib/hooks";

const PrivateRoute = ({ element }) => {
  const user = useAppSelector((state) => state.user.email);
  const token = Cookies.get("token_auth");

  // Jika tidak ada token, arahkan ke halaman login
  if (!token || !user) {
    return <Navigate to="/login" />;
  }

  return element;
};

export default PrivateRoute;
