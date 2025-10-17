import React, { useState } from "react";
import { Container, TextField, Button, Typography, Stack } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { apiFetch } from "../api";

export default function Register() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const nav = useNavigate();

  const submit = async () => {
    setError("");
    if (!username || !password) { setError("Fill both fields"); return; }
    try {
      await apiFetch("/api/Auth/register", {
        method: "POST",
        body: JSON.stringify({ username, password }),
      });
      // success -> redirect to login
      nav("/login");
    } catch (e) {
      setError(e.response?.map?.(r => r.description).join(", ") || e.message);
    }
  };

  return (
    <Container maxWidth="xs" sx={{ mt: 8 }}>
      <Typography variant="h5" align="center" gutterBottom>Register</Typography>
      <Stack spacing={2}>
        <TextField label="Username (email ok)" value={username} onChange={e => setUsername(e.target.value)} />
        <TextField label="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} />
        {error && <Typography color="error" variant="body2">{error}</Typography>}
        <Button variant="contained" onClick={submit}>Register</Button>
        <Button variant="text" onClick={() => nav("/login")}>Already have an account? Login</Button>
      </Stack>
    </Container>
  );
}
