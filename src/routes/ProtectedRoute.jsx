import { Navigate } from "react-router-dom";
import { useAuth } from "../store/useAuth";

export default function ProtectedRoute({ children }) {
  const user = useAuth((state) => state.user);
  const logout = useAuth((state) => state.logout);

  if (!user) return <Navigate to="/login" replace />;

  // Decode token secara manual
  const decoded = decodeJWT(user.accessToken);

  if (!decoded) {
    logout();
    return <Navigate to="/login" replace />;
  }

  const now = Date.now() / 1000;

  if (decoded.exp && decoded.exp < now) {
    logout();
    return <Navigate to="/login" replace />;
  }

  return children;
}

function decodeJWT(token) {
  try {
    const payload = token.split(".")[1];
    return JSON.parse(atob(payload)); // decode base64
  } catch (error) {
    return null;
  }
}
