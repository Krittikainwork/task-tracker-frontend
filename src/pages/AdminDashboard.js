import React, { useEffect, useState } from "react";
import { Container, Typography, Stack, Card, CardContent, Button } from "@mui/material";
import { apiFetch } from "../api";

export default function AdminDashboard() {
  const [tasks, setTasks] = useState([]);
  const [error, setError] = useState("");

  const loadAll = async () => {
    try {
      const data = await apiFetch("/api/Tasks/all");
      setTasks(data);
    } catch (e) {
      setError(e.response || e.message);
    }
  };

  useEffect(() => { loadAll(); }, []);

  return (
    <Container maxWidth="lg" sx={{ mt: 6 }}>
      <Typography variant="h4" align="center" gutterBottom>Admin — All Tasks</Typography>
      {error && <Typography color="error">{String(error)}</Typography>}
      <Stack spacing={2}>
        {tasks.map(t => (
          <Card key={t.id}>
            <CardContent sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <Typography fontWeight="bold">{t.title}</Typography>
                <Typography variant="caption">OwnerId: {t.userId || t.userId}</Typography>
              </div>
              <div>
                <Typography>{t.isComplete ? "Complete" : "Open"}</Typography>
              </div>
            </CardContent>
          </Card>
        ))}
      </Stack>
    </Container>
  );
}
