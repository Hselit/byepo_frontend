import { useEffect } from "react";
import { Route, Routes } from "react-router-dom";
import { useDispatch } from "react-redux";
import "./App.css";
import Navbar from "./components/Navbar/navbar.jsx";
import PrivateRoute from "./components/PrivateRoute/privateRoute.jsx";
import Login from "./pages/Login/login.jsx";
import Register from "./pages/Register/register.jsx";
import { login } from "./slices/userSlice";
import RoleRoute from "./components/RoleRoute/RoleRoute.jsx";
import Home from "./pages/Home/Home.jsx";
import Organization from "./pages/Organization/Organization.jsx";
import Feature from "./pages/Feature/Feature.jsx";
import User from "./pages/User/User.jsx";

function App() {
  const dispatch = useDispatch();

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    const token = localStorage.getItem("token");

    if (storedUser && token) {
      dispatch(
        login({
          user: JSON.parse(storedUser),
          token,
        })
      );
    }
  }, [dispatch]);

  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route element={<PrivateRoute />}>
          <Route element={<RoleRoute allow={["SUPER_ADMIN"]} />}>
            <Route path="/organization" element={<Organization />} />
          </Route>
          <Route element={<RoleRoute allow={["ORG_ADMIN"]} />}>
            <Route path="/feature" element={<Feature />} />
          </Route>
          <Route element={<RoleRoute allow={["END_USER"]} />}>
            <Route path="/user" element={<User />} />
          </Route>
        </Route>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="*" element={<h1>404 Not Found</h1>} />
      </Routes>
    </>
  );
}

export default App;