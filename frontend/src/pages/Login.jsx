import { useState } from "react";
import { TextField, Button, Typography, Card, CardContent, Stack } from "@mui/material";
import axios from "../api/axios";
import { useNavigate } from "react-router-dom";
import Layout from "../components/Layout";

function Login({ setToken }) {
  const [email, setEmail] = useState("admin@test.com");
  const [password, setPassword] = useState("123456");
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const res = await axios.post("/auth/login", { email, password });
      localStorage.setItem("token", res.data.token);
      setToken(res.data.token);
      navigate("/products");
    } catch (err) {
      alert(err.response?.data?.message || "Login error");
    }
  };

  return (
    <Layout title="Challenge1 - MVP">
      <Card sx={{ maxWidth: 460, mx: "auto", mt: 4 }}>
        <CardContent sx={{ p: 4 }}>
          <Typography variant="h4" sx={{ fontWeight: 800 }}>
            Login
          </Typography>
          <Typography sx={{ opacity: 0.8, mt: 1 }}>
            Accede para gestionar productos (CRUD + JWT).
          </Typography>

          <Stack spacing={2} sx={{ mt: 3 }}>
            <TextField
              fullWidth
              label="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <TextField
              fullWidth
              type="password"
              label="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <Button size="large" variant="contained" onClick={handleLogin}>
              Entrar
            </Button>

            <Typography variant="caption" sx={{ opacity: 0.7 }}>
              Tip MVP: usuario por defecto admin@test.com / 123456
            </Typography>
          </Stack>
        </CardContent>
      </Card>
    </Layout>
  );
}

export default Login;