import { useNavigate } from "react-router-dom";
import { unknownUser } from "../../types/User.interface";
import { useLocalUser } from "../../hooks/UseLocalUser";

export function LogoutButton() {
  const navigate = useNavigate();
  const [_, setUser] = useLocalUser();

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
