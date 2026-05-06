import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router-dom";
import { getRoleNameFromUser, getStoredRoleName } from "../../utils/auth.ts";

export default function RoleRoute({ allow = [] }) {
  const user = useSelector((state) => state.user.user);
  const roleName = getRoleNameFromUser(user) || getStoredRoleName();

  if (!user) return <Navigate to="/login" replace />;

  if (allow.length > 0 && (!roleName || !allow.includes(roleName))) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
}

