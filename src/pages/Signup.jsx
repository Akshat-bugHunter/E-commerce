
import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";

const Signup = () => {
  const { signup } = useAuth();

  const [form, setForm] = useState({
    username: "",
    password: "",
    confirm: "",
    role: "user",
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.username || !form.password) {
      return alert("Fill all fields");
    }

    if (form.password !== form.confirm) {
      return alert("Passwords do not match");
    }

    try {
      signup({
        username: form.username,
        password: form.password,
        role: form.role,
      });

      alert("Signup successful");
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        placeholder="Username"
        onChange={(e) =>
          setForm({ ...form, username: e.target.value })
        }
      />

      <input
        type="password"
        placeholder="Password"
        onChange={(e) =>
          setForm({ ...form, password: e.target.value })
        }
      />

      <input
        type="password"
        placeholder="Confirm Password"
        onChange={(e) =>
          setForm({ ...form, confirm: e.target.value })
        }
      />

      <select
        onChange={(e) =>
          setForm({ ...form, role: e.target.value })
        }
      >
        <option value="user">User</option>
        <option value="admin">Admin</option>
      </select>

      <button type="submit">Signup</button>
    </form>
  );
};

export default Signup;