import { Routes, Route, Navigate } from "react-router-dom";
import { useState } from "react";
import Login from "./pages/Login";
import Products from "./pages/Products";

function App() {
  const [token, setToken] = useState(localStorage.getItem("token"));

  return (
    <Routes>
      <Route path="/" element={<Login setToken={setToken} />} />
      <Route
        path="/products"
        element={token ? <Products /> : <Navigate to="/" />}
      />
    </Routes>
  );
}

export default App;