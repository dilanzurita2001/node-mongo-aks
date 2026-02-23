import { AppBar, Toolbar, Typography, Container, Button } from "@mui/material";
import { useLocation, useNavigate } from "react-router-dom";

function Layout({ title = "MVP Products", children, onLogout }) {
  const navigate = useNavigate();
  const location = useLocation();
  const isLogin = location.pathname === "/";

  return (
    <>
      <AppBar position="sticky" elevation={0} sx={{ backdropFilter: "blur(8px)" }}>
        <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
          <Typography variant="h6" sx={{ fontWeight: 700 }}>
            {title}
          </Typography>

          {!isLogin && (
            <Button
              variant="outlined"
              onClick={() => {
                if (onLogout) onLogout();
                navigate("/");
              }}
            >
              Logout
            </Button>
          )}
        </Toolbar>
      </AppBar>

      <Container maxWidth="md" sx={{ py: 5 }}>
        {children}
      </Container>
    </>
  );
}

export default Layout;