import { useNavigate } from "react-router-dom";
import { useAuth } from "../../../context/AuthContext";
import { useState } from "react";
import ConfirmModal from "../confirm-modal";
import "./style.scss";


export default function Logout() {
    const { logout } = useAuth();
    const navigate = useNavigate();
    const [isLogoutOpen, setIsLogoutOpen] = useState(false);

      const handleLogout = async () => {
    await logout();
    navigate("/login", { replace: true });
    };
    
      return (
    <div className="logout">
      <button className="btn btn-primary logout-btn" onClick={() => setIsLogoutOpen(true)}>
        Logout
      </button>

      <ConfirmModal
        isOpen={isLogoutOpen}
        message="Log out of your account?"
        confirmText="Logout"
        onConfirm={handleLogout}
        onCancel={() => setIsLogoutOpen(false)}
      />
    </div>
  );
    
}