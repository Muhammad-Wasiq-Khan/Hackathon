import { useState } from "react";
import { supabase } from "../../config/supabase-config";
import { useNavigate } from "react-router-dom";
import {
  Box,
  Button,
  TextField,
  Stack,
  Alert,
  AlertTitle,
  Typography,
} from "@mui/material";
import BorderGlow from "./glow";
import Aurora from "./background";


export const Signup = () => {
  let [password, setPassword] = useState("");
  let [email, setEmail] = useState("");
  const [passwordError, setPasswordError] = useState();
  const [passError, setPassError] = useState(false)
  const [loading, setLoading] = useState(false);
  const [alertType, setAlertType] = useState("")
  const [alert, setAlert] = useState()
  const [alertMessage, setAlertMessage] = useState("")
  const useNav = useNavigate()

  const SignIn = async () => {
    const PasswordRegex = /(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&])[A-Za-z\d@$!%*#?&]{8,}$/;
    const checkPassword = PasswordRegex.test(password);
    if (!checkPassword) {
      setPasswordError("Enter Strong Passoword");
      setPassError(true)
      return
    } else {
      setEmail("")
      setPassword("")
      setPasswordError("");
      setPassError(false)
    }
    setLoading(true)
    const { data, error } = await supabase.auth.signUp({
      email: email,
      password: password
    })
    if (error) {
      setAlertType("error")
      setAlertMessage(error.message)
      setAlert(true)
      setLoading(false)
    }
    else {
      setAlertType("success")
      setAlertMessage("Account created")
      setAlert(false)
      setLoading(false)
      useNav("/")
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-black relative overflow-hidden">

      {/* 🌟 Background Light Rays */}
      <div className="absolute inset-0 z-0">
        <Aurora
          colorStops={["#8b5cf6", "#ec4899", "#06b6d4"]}
          blend={0.5}
          amplitude={1.0}
          speed={1}
        />
      </div>
      <BorderGlow
        animated
        borderRadius={24}
        glowRadius={35}
        glowIntensity={1.2}
        colors={["#8b5cf6", "#ec4899", "#06b6d4"]}
      >
        {/* Login Card */}

        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#7c3aed20,transparent_40%)]" />

        <Box className="relative w-130 max-w-md ">
          <div className="backdrop-blur-xl  border border-white/10 rounded-3xl shadow-2xl p-8 ">
            {/* Header */}
            <div className="text-center mb-8">
              <Typography
                variant="h4"
                className="!text-white !font-bold"
              >
                Welcome
              </Typography>

              <Typography
                variant="body2"
                className="!text-gray-400 mt-2"
              >
                Create a new account
              </Typography>
            </div>

            {/* Alerts */}
            {alert && (
              <Alert
                severity={alertType}
                variant="outlined"
                className="mb-5"
                sx={{
                  backgroundColor: "rgba(255,255,255,0.04)",
                  backdropFilter: "blur(10px)",
                  borderRadius: "14px",
                  border:
                    alertType === "error"
                      ? "1px solid rgba(239, 68, 68, 0.5)"
                      : "1px solid rgba(34, 197, 94, 0.5)",
                  color: "#e5e7eb",
                  "& .MuiAlert-icon": {
                    color: alertType === "error" ? "#ef4444" : "#22c55e",
                  },
                }}
              >
                {alertMessage}
              </Alert>
            )}

            {/* Form */}
            <Stack spacing={3}>
              <TextField
                fullWidth
                label="Email Address"
                variant="outlined"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    color: "white",
                    borderRadius: "14px",
                  },
                  "& .MuiInputLabel-root": {
                    color: "#9ca3af",
                  },
                  "& .MuiOutlinedInput-notchedOutline": {
                    borderColor: "#374151",
                  },
                }}
              />

              <TextField
                fullWidth
                helperText={passwordError}
                error={passError}
                type="password"
                label="Password"
                variant="outlined"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    color: "white",
                    borderRadius: "14px",
                  },
                  "& .MuiInputLabel-root": {
                    color: "#9ca3af",
                  },
                  "& .MuiOutlinedInput-notchedOutline": {
                    borderColor: "#374151",
                  },
                }}
              />

              <Button
                loading={loading}
                variant="contained"
                size="large"
                onClick={() => SignIn()}
                sx={{
                  borderRadius: "14px",
                  py: 1.5,
                  textTransform: "none",
                  fontSize: "1rem",
                  background:
                    "linear-gradient(90deg, #7c3aed, #ec4899, #0ea5e9)",
                }}
              >
                Sign Up
              </Button>
            </Stack>

            {/* Footer */}
            <div className="text-center mt-8">
              <span className="text-gray-400">
                Already have an account?
              </span>

              <button
                onClick={() => { useNav("/") }}
                className="ml-2 text-violet-400 hover:text-violet-300 font-medium transition"
              >
                LogIn
              </button>
            </div>
          </div>
        </Box>
      </BorderGlow>
    </div>
  );
};

