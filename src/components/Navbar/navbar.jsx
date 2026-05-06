import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { logout } from "../../slices/userSlice";
import { getRoleNameFromUser, getStoredRoleName } from "../../utils/auth.ts";

function Navbar() {
  const user = useSelector((state) => state.user.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const roleName = getRoleNameFromUser(user) || getStoredRoleName();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("roleName");
    dispatch(logout());
    navigate("/login");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-4">
      <h2 className="navbar-brand">Feature Management System</h2>

      <ul className="navbar-nav ms-auto">
        {user && (
          <>
            <li className="nav-item">
              <Link className="nav-link" to="/">
                Home
              </Link>
            </li>
            {roleName === "SUPER_ADMIN" && (
              <li className="nav-item">
                <Link className="nav-link" to="/organization">
                  Organization
                </Link>
              </li>
            )}
            {roleName === "ORG_ADMIN" && (
              <li className="nav-item">
                <Link className="nav-link" to="/feature">
                  Feature
                </Link>
              </li>
            )}
            {roleName === "END_USER" && (
              <li className="nav-item">
                <Link className="nav-link" to="/user">
                  User
                </Link>
              </li>
            )}
          </>
        )}

        {!user && (
          <li className="nav-item">
            <Link className="nav-link" to="/login">
              Login
            </Link>
          </li>
        )}

        {user && (
          <li className="nav-item">
            <button type="button" onClick={handleLogout} className="btn btn-outline-light ms-2">
              Logout
            </button>
          </li>
        )}
      </ul>
    </nav>
  );
}

export default Navbar;