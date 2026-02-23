import { useEffect, useState } from "react";
import {
  Typography,
  TextField,
  Button,
  Card,
  CardContent,
  CardActions,
  Stack,
  Grid,
  Chip,
  Divider,
} from "@mui/material";
import api from "../api/axios";
import Layout from "../components/Layout";
import { useNavigate } from "react-router-dom";

function Products() {
  const [products, setProducts] = useState([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const navigate = useNavigate();

  const fetchProducts = async () => {
    const res = await api.get("/products");
    setProducts(res.data);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const createProduct = async () => {
    try {
      await api.post("/products", { name, price: Number(price) });
      setName("");
      setPrice("");
      fetchProducts();
    } catch {
      alert("No autorizado. Vuelve a loguearte.");
    }
  };

  const deleteProduct = async (id) => {
    try {
      await api.delete(`/products/${id}`);
      fetchProducts();
    } catch {
      alert("No autorizado. Vuelve a loguearte.");
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <Layout title="Products CRUD" onLogout={logout}>
      <Stack spacing={2}>
        <Stack direction="row" justifyContent="space-between" alignItems="center">
          <div>
            <Typography variant="h4" sx={{ fontWeight: 800 }}>
              Productos
            </Typography>
            <Typography sx={{ opacity: 0.8 }}>
              CRUD con Node/Express + Mongo + JWT
            </Typography>
          </div>

          <Chip label={`${products.length} items`} />
        </Stack>

        <Card>
          <CardContent sx={{ p: 3 }}>
            <Typography variant="h6" sx={{ fontWeight: 700 }}>
              Nuevo producto
            </Typography>
            <Divider sx={{ my: 2 }} />

            <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
              <TextField
                fullWidth
                label="Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
              <TextField
                fullWidth
                label="Price"
                type="number"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
              />
              <Button
                variant="contained"
                size="large"
                onClick={createProduct}
                disabled={!name || !price}
              >
                Add
              </Button>
            </Stack>
          </CardContent>
        </Card>

        <Grid container spacing={2}>
          {products.map((p) => (
            <Grid item xs={12} sm={6} md={4} key={p._id}>
              <Card sx={{ height: "100%", display: "flex", flexDirection: "column" }}>
                <CardContent sx={{ flexGrow: 1 }}>
                  <Typography variant="h6" sx={{ fontWeight: 700 }}>
                    {p.name}
                  </Typography>
                  <Typography sx={{ opacity: 0.8, mt: 1 }}>
                    ${p.price}
                  </Typography>
                  {p.createdAt && (
                    <Typography variant="caption" sx={{ opacity: 0.6 }}>
                      {new Date(p.createdAt).toLocaleString()}
                    </Typography>
                  )}
                </CardContent>
                <CardActions sx={{ p: 2, pt: 0 }}>
                  <Button color="error" fullWidth onClick={() => deleteProduct(p._id)}>
                    Delete
                  </Button>
                </CardActions>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Stack>
    </Layout>
  );
}

export default Products;