import { Navigate, Outlet } from "react-router";

export default function Auth() {
  const token = localStorage.getItem("access_token");
  if (!token) return <Navigate to="/login" />;

  return <Outlet />;
}
