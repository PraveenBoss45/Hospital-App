import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const [role, setRole] = useState("Patient");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();

    if (role === "Patient") {
      navigate("/patients");
    } else if (role === "Doctor") {
      navigate("/doctors");
    } else if (role === "Admin") {
      navigate("/"); // Home page for Admin
    }
  }

  return (
    <div style={{
      background: "linear-gradient(135deg, #214b87ff, #23bc84ff)",
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center"
    }}>
      <form
        onSubmit={handleSubmit}
        style={{
          background: "#ede2ebff",
          padding: "40px 32px",
          borderRadius: "20px",
          boxShadow: "0 8px 40px rgba(0,0,0,0.18)",
          minWidth: "380px"
        }}
      >
        <h2 style={{
          color: "#e70808ff",
          textAlign: "center",
          marginBottom: "28px",
          fontWeight: "700"
        }}>
          Hospital Management System
        </h2>
        <div style={{
          display: "flex",
          gap: "16px",
          marginBottom: "28px",
          justifyContent: "center"
        }}>
          {["Patient", "Doctor", "Admin"].map(r => (
            <button
              key={r}
              type="button"
              onClick={() => setRole(r)}
              style={{
                background: role === r ? "#c01c2c" : "#fff",
                color: role === r ? "#fff" : "#c01c2c",
                border: "2px solid #c01c2c",
                borderRadius: "8px",
                padding: "10px 30px",
                fontWeight: "bold",
                cursor: "pointer",
                boxShadow: role === r ? "0 2px 12px #c01c2c55" : "none"
              }}
            >
              {r}
            </button>
          ))}
        </div>
        <input
          type="text"
          placeholder="Username"
          autoComplete="username"
          value={username}
          onChange={e => setUsername(e.target.value)}
          style={{
            width: "100%",
            padding: "12px",
            borderRadius: "8px",
            border: "1px solid #444",
            marginBottom: "18px",
            fontSize: "16px",
            background: "#3332",
            color: "#2a2a2a"
          }}
        />
        <input
          type="password"
          placeholder="Password"
          autoComplete="current-password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          style={{
            width: "100%",
            padding: "12px",
            borderRadius: "8px",
            border: "1px solid #444",
            marginBottom: "26px",
            fontSize: "16px",
            background: "#3332",
            color: "#2a2a2a"
          }}
        />
        <button
          type="submit"
          style={{
            width: "100%",
            background: "#c01c2c",
            color: "#fff",
            border: "none",
            borderRadius: "8px",
            padding: "14px",
            fontWeight: "bold",
            fontSize: "18px",
            cursor: "pointer",
            marginTop: "5px",
            boxShadow: "0 2px 12px #c01c2c22"
          }}
        >
          Login
        </button>
      </form>
    </div>
  );
}

export default Login;
