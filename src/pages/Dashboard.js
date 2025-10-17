import React, { useEffect, useState } from "react";
import {
  Container, TextField, Button, Stack, Card, CardContent, Typography, IconButton, Checkbox
} from "@mui/material";
import { Add as AddIcon, Delete as DeleteIcon, Edit as EditIcon, Save as SaveIcon, Close as CloseIcon } from "@mui/icons-material";
import { motion } from "framer-motion";
import { apiFetch } from "../api";

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [editId, setEditId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [error, setError] = useState("");

  const load = async () => {
    try {
      const data = await apiFetch("/api/Tasks");
      setTasks(data);
    } catch (e) {
      console.error(e);
      // fallback: demo tasks if unauthorized or any error
      try {
        const demo = await apiFetch("/api/Tasks/demo");
        setTasks(demo);
      } catch { setError("Unable to load tasks"); }
    }
  };

  useEffect(() => { load(); }, []);

  const addTask = async () => {
    if (!title.trim()) return;
    try {
      const data = await apiFetch("/api/Tasks", { method: "POST", body: JSON.stringify({ title, isComplete: false }) });
      setTasks(prev => [...prev, data]);
      setTitle("");
    } catch (e) { setError(e.response || e.message); }
  };

  const remove = async (id) => {
    try {
      await apiFetch(`/api/Tasks/${id}`, { method: "DELETE" });
      setTasks(prev => prev.filter(t => t.id !== id));
    } catch (e) { setError(e.response || e.message); }
  };

  const toggle = async (task) => {
    try {
      const updated = { ...task, isComplete: !task.isComplete };
      await apiFetch(`/api/Tasks/${task.id}`, { method: "PUT", body: JSON.stringify(updated) });
      setTasks(prev => prev.map(t => (t.id === task.id ? updated : t)));
    } catch (e) { setError(e.response || e.message); }
  };

  const saveEdit = async (task) => {
    if (!editTitle.trim()) return;
    try {
      const updated = { ...task, title: editTitle };
      await apiFetch(`/api/Tasks/${task.id}`, { method: "PUT", body: JSON.stringify(updated) });
      setTasks(prev => prev.map(t => (t.id === task.id ? updated : t)));
      setEditId(null); setEditTitle("");
    } catch (e) { setError(e.response || e.message); }
  };

  return (
    <Container maxWidth="sm" sx={{ mt: 6 }}>
      <Typography variant="h4" align="center" gutterBottom>My Tasks</Typography>

      <Stack direction="row" spacing={2} sx={{ mb: 2 }}>
        <TextField fullWidth placeholder="New task..." value={title} onChange={e => setTitle(e.target.value)} />
        <Button variant="contained" startIcon={<AddIcon />} onClick={addTask}>Add</Button>
      </Stack>

      {error && <Typography color="error">{String(error)}</Typography>}

      <Stack spacing={2}>
        {tasks.map(task => (
          <motion.div key={task.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
            <Card>
              <CardContent sx={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <Stack direction="row" alignItems="center" spacing={2}>
                  <Checkbox checked={task.isComplete} onChange={() => toggle(task)} />
                  {editId === task.id ? (
                    <TextField value={editTitle} onChange={e => setEditTitle(e.target.value)} />
                  ) : (
                    <Typography sx={{ textDecoration: task.isComplete ? "line-through" : "none" }}>{task.title}</Typography>
                  )}
                </Stack>
                <Stack direction="row" spacing={1}>
                  {editId === task.id ? (
                    <>
                      <IconButton color="primary" onClick={() => saveEdit(task)}><SaveIcon /></IconButton>
                      <IconButton color="inherit" onClick={() => { setEditId(null); setEditTitle(""); }}><CloseIcon /></IconButton>
                    </>
                  ) : (
                    <>
                      <IconButton onClick={() => { setEditId(task.id); setEditTitle(task.title); }}><EditIcon /></IconButton>
                      <IconButton color="error" onClick={() => remove(task.id)}><DeleteIcon /></IconButton>
                    </>
                  )}
                </Stack>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </Stack>
    </Container>
  );
}
