import { Navigate, Outlet } from "react-router-dom";

function ResidentRoute() {
  const rawToken = localStorage.getItem("token");
  const token = rawToken?.trim();
  const hasValidToken =
    Boolean(token) && token !== "null" && token !== "undefined";

  if (!hasValidToken) {
    return <Navigate to="/login" replace />;
  }

  let user = null;
  try {
    user = JSON.parse(localStorage.getItem("user") || "null");
  } catch {
    user = null;
  }

  if (!user || user.role !== "resident") {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}

export default ResidentRoute;