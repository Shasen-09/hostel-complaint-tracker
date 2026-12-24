import { Navigate, Outlet } from "react-router-dom";

function AdminRoute() {
  const user = JSON.parse(localStorage.getItem('user'));
  const token = localStorage.getItem('token');
  const validToken = token && token !== "null" && token !== "undefined";
  if (!validToken) return <Navigate to="/login" replace />
  if (!user) return <Navigate to="/login" replace />
  if (user.role !== "admin") {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    return <Navigate to="/login" replace />
  }
  return <Outlet />
}

export default AdminRoute;