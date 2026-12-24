import { Navigate, Outlet } from "react-router-dom";

function ResidentRoute() {
  const rawToken = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user") || "null");
  const token = rawToken?.trim();
  const hasValidToken =
    Boolean(token) && token !== "null" && token !== "undefined";

  if (!hasValidToken) {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    return <Navigate to="/login" replace />;
  }

  if (!user || user.role !== "resident") {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}

export default ResidentRoute;