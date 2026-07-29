/* eslint-disable react/prop-types */

import Cookies from "js-cookie";
import { Navigate } from "react-router-dom";
import { useAppSelector } from "../../lib/hooks";

const PrivateRoute = ({ element }) => {
  const user = useAppSelector((state) => state.user.email);
  const token = Cookies.get("token_auth");

  if (!token || !user) {
    return <Navigate to="/login" />;
  }

  return element;
};

export default PrivateRoute;
