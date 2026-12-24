import HomePage from "./pages/HomePage"
import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom"
import LoginPage from "./pages/LoginPage"
import RegisterPage from "./pages/RegisterPage"
import ResidentPage from "./pages/ResidentPage"
import AdminPage from "./pages/AdminPage"
import AdminRoute from "./components/AdminRoute"
import ResidentRoute from "./components/ResidentRoute"
import AdminUpdateStatus from "./pages/AdminUpdateStatus"

function App() {


  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route element={<ResidentRoute />}>
          <Route path="/resident" element={<ResidentPage />} />
        </Route>
        <Route element={<AdminRoute />}>
          <Route path="/admin" element={<AdminPage />} />
          <Route path="/admin/updatestatus/:id" element={<AdminUpdateStatus />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
