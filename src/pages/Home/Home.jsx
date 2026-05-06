import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";
import {
  clearStoredSession,
  getRoleNameFromUser,
  getStoredRoleName,
  getStoredUser,
  hasStoredSession,
  setStoredRoleName,
} from "../../utils/auth.ts";

export default function Home() {
  const user = useSelector((state) => state.user.user);
  const storedUser = getStoredUser();
  const derivedRoleName = getRoleNameFromUser(user) || getRoleNameFromUser(storedUser);
  const roleName = derivedRoleName || getStoredRoleName();

  if (!hasStoredSession() && !user) return <Navigate to="/login" replace />;

  if (derivedRoleName) setStoredRoleName(derivedRoleName);

  if (!roleName) {
    clearStoredSession();
    return <Navigate to="/login" replace />;
  }

  if (roleName === "SUPER_ADMIN") return <Navigate to="/organization" replace />;
  if (roleName === "ORG_ADMIN") return <Navigate to="/feature" replace />;
  if (roleName === "END_USER") return <Navigate to="/user" replace />;

  clearStoredSession();
  return <Navigate to="/login" replace />;
}

