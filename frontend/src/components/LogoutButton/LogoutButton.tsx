import { useNavigate } from "react-router-dom";
import { useLocalStorage } from "../../hooks/UseLocalStorage";
import { unknownUser } from "../../types/User.interface";

export function LogoutButton() {
  const navigate = useNavigate();
  const [_, setUser] = useLocalStorage("user", unknownUser);

  const handleLogout = () => {
    setUser(unknownUser);
    navigate("/login");
    window.location.reload();
  };

  return (
    <button onClick={handleLogout}>
      Logout
    </button>
  );
}
