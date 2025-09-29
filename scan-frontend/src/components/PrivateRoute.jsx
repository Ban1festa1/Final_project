import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../store/auth.jsx";

export default function PrivateRoute({ children }) {
  const { isAuth } = useAuth();
  const location = useLocation();
  return isAuth ? children : <Navigate to="/login" replace state={{ from: location }} />;
}
