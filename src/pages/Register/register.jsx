import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Register.css";
import { getRoles } from "../../api/service/roleService.ts";
import { register as registerUser } from "../../api/service/userService.ts";
import { getOrganizations } from "../../api/service/organizationService.ts";

const emptyForm = {
    email: "",
    password: "",
    organizationId: "",
    roleId: "",
};

const Register = () => {
    const navigate = useNavigate();

    const [formData, setFormData] = useState(emptyForm);

    const [roles, setRoles] = useState([]);

    const [orgs, setOrgs] = useState([]);

    useEffect(() => {
        let cancelled = false;

        const load = async () => {
            try {
                const rolesRes = await getRoles();
                if (cancelled) return;
                const list = rolesRes.data?.data || rolesRes.data || [];
                const activeRoles = (list || []).filter((r) => r.isActive ?? true);
                setRoles(activeRoles);
            } catch (err) {
                console.error("Error fetching roles:", err);
            }

            try {
                const orgRes = await getOrganizations();
                if (cancelled) return;
                setOrgs(orgRes.data?.data || orgRes.data || []);
            } catch (err) {
                console.error("Error fetching organizations:", err);
            }
        };

        void load();
        return () => {
            cancelled = true;
        };
    }, []);

    const handleInputChange = (e) => {
        const { name, value } = e.target;

        setFormData({
            ...formData,
            [name]:
                name === "roleId" || name === "organizationId"
                    ? value === ""
                        ? ""
                        : Number(value)
                    : value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const res = await registerUser(formData);
            const body = res.data?.data ?? res.data;
            const ok =
                Boolean(body?.user && body?.token) ||
                res.data?.success === true;

            if (ok) {
                alert("Registration successful! Please login.");
                setFormData(emptyForm);
                navigate("/login");
                return;
            }

            const msg =
                res.data?.message ??
                body?.message ??
                "Unknown error from server.";
            alert("Registration failed: " + msg);
        } catch (err) {
            console.error("Register error:", err.response?.data || err.message);
            const msg =
                err.response?.data?.message ??
                err.response?.data?.error ??
                err.message;
            alert("An error occurred during registration." + (msg ? " " + msg : ""));
        }
    };

    return (
        <div className="register">
            <h1>Register</h1>

            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    name="email"
                    placeholder="Email"
                    value={formData.email}
                    onChange={handleInputChange}
                />

                <input
                    type="password"
                    name="password"
                    placeholder="Password"
                    value={formData.password}
                    onChange={handleInputChange}
                />

                <select name="roleId" value={formData.roleId} onChange={handleInputChange}>
                    <option value="">Select Role</option>

                    {roles.map((role) => (
                        <option key={role.id} value={role.id}>
                            {role.name}
                        </option>
                    ))}
                </select>

                <select name="organizationId" value={formData.organizationId} onChange={handleInputChange}>
                    <option value="">Select Organization</option>

                    {orgs.map((org) => (
                        <option key={org.id} value={org.id}>
                            {org.name}
                        </option>
                    ))}
                </select>

                <button type="submit">Register</button>

                <Link to="/login" className="login-link">
                    Already have an account? Login
                </Link>
            </form>
        </div>
    );
};

export default Register;