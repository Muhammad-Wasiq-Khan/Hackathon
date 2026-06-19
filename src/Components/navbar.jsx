import { AppBar, Toolbar, Typography, Button } from "@mui/material";
import "../index.css"

export default function Navbar() {
  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        background: "rgba(255,255,255,0.05)",
        backdropFilter: "blur(12px)",
        borderBottom: "1px solid rgba(255,255,255,0.08)",
      }}
    >
      <Toolbar className="flex justify-between">
        <Typography className="!text-black font-bold">
          NeonDash
        </Typography>

        <Button
        //   onClick={onLogout}
          sx={{
            color: "#fff",
            textTransform: "none",
            background:
              "linear-gradient(90deg,#8b5cf6,#ec4899,#38bdf8)",
            borderRadius: "10px",
          }}
        >
          Logout
        </Button>
      </Toolbar>
    </AppBar>
  );
}