import Layout from "./components/Layout";
import { Navigate, Outlet, Route, Routes } from "react-router-dom";
import UsersPage from "./components/Pages/UsersPage";
import DashBoardsPage from "./components/Pages/DashBoardsPage";
import ReceiptsPage from "./components/Pages/ReceiptsPage";
import Home from "./components/Pages/Home";
import LoginPage from "./components/Pages/LoginPage";
import { useAuth } from "./context/AuthContext";


function PrivateRoute() {
  const { token } = useAuth();

  return token ? <Outlet /> : <Navigate to="/login" replace />;
}

function App() {
  return (
    <Routes>
  <Route path="/login" element={<LoginPage />} />

  <Route element={<PrivateRoute />}>
    <Route element={<Layout />}>
      <Route path="/" element={<Home />} />
      <Route path="/users" element={<UsersPage />} />
      <Route path="/receipts" element={<ReceiptsPage />} />
      <Route path="/dashboards" element={<DashBoardsPage />} />
    </Route>
  </Route>
</Routes>
  );
}

export default App;
