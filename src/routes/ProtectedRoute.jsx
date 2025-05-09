/* eslint-disable react/prop-types */
import { Navigate, Outlet } from "react-router-dom";
import { useSelector } from "react-redux";
import { selectUser } from "../store/AuthSlice";

const ProtectedRoute = ({ role }) => {
  const { user } = useSelector(selectUser);

  if (!user) return <Navigate to="/" />;

  if (role && user.role !== role) return <Navigate to="/unauthorized" />;
  return <Outlet />;
};

export default ProtectedRoute;
