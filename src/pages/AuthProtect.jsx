import { useNavigate } from "react-router-dom";
import { useFakeAuth } from "../contexts/useFakeAuthContext";
import { useEffect } from "react";

function AuthProtect({ children }) {
  const { isAuthenticated } = useFakeAuth(); // Assuming useAuth is a custom hook that provides authentication status
  const navigate = useNavigate();
  useEffect(
    function () {
      if (!isAuthenticated) {
        navigate("/");
      }
    },
    [isAuthenticated, navigate]
  );
  return isAuthenticated ? children : null;
}

export default AuthProtect;
