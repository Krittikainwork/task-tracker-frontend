import React, { useState } from "react";
import { Container, TextField, Button, Typography, Stack } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { apiFetch } from "../api";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const nav = useNavigate();

  const submit = async () => {
    setError("");
    try {
      const data = await apiFetch("/api/Auth/login", {
        method: "POST",
        body: JSON.stringify({ username, password }),
      });
      localStorage.setItem("token", data.token);
      nav("/");
    } catch (e) {
      setError(e.response || e.message || "Login failed");
    }
  };

  return (
    <Container maxWidth="xs" sx={{ mt: 8 }}>
      <Typography variant="h5" align="center" gutterBottom>Login</Typography>
      <Stack spacing={2}>
        <TextField label="Username" value={username} onChange={e => setUsername(e.target.value)} />
        <TextField label="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} />
        {error && <Typography color="error">{error}</Typography>}
        <Button variant="contained" onClick={submit}>Login</Button>
        <Button variant="text" onClick={() => nav("/register")}>Create an account</Button>
      </Stack>
    </Container>
  );
}
