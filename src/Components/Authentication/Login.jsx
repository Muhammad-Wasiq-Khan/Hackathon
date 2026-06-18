import { useEffect, useState } from "react";
import { supabase } from "../../config/supabase-config";
import { useNavigate } from "react-router-dom";
// import Box from '@mui/material/Box';
// import Stack from '@mui/material/Stack';
// import TextField from '@mui/material/TextField';
// import Button from '@mui/material/Button';
// import Alert from '@mui/material/Alert';
// import CheckIcon from '@mui/icons-material/Check';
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


export const UserLogin = () => {
  const nav = useNavigate()
  const [sEmail, setSEmail] = useState("")
  const [sPassword, setSPassword] = useState("")
  const [alertType, setAlertType] = useState("")
  const [alert, setAlert] = useState()
  const [alertMessage, setAlertMessage] = useState("")
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    localStorage.setItem("email", "admin123@email.com")
    localStorage.setItem("password", "123123")
  }, [])
  const LogIn = async () => {
    setLoading(true)
    if (sEmail == localStorage.getItem("email") && sPassword == localStorage.getItem("password")) {
      setLoading(false)
      localStorage.setItem("role", "admin")
      nav("/admin")
    }
    const { data, error } = await supabase.auth.signInWithPassword({

      email: sEmail,
      password: sPassword,
    })

    if (error) {
      setAlertType("error")
      setAlertMessage(error.message)
      setAlert(true)
      setLoading(false)
      return
    } else {
      setAlertType("success")
      setAlertMessage("User Logged In")
      setAlert(false)
      setLoading(false)
      localStorage.setItem("role", "user")
      setTimeout(() => {
        nav("/user");
      }, 800);

    }

  };

  // return (
  //   <div className="absolute inset-0 z-0">
  //     <div className="min-h-screen bg-gradient-to-br from-slate-950 via-black to-slate-900 flex items-center justify-center p-4">
  //       <LightRays raysOrigin="top-center"
  //         raysColor="#ffffff"
  //         raysSpeed={1}
  //         lightSpread={0.5}
  //         rayLength={3}
  //         followMouse={true}
  //         mouseInfluence={0.1}
  //         noiseAmount={0}
  //         distortion={0}
  //         className="custom-rays"
  //         pulsating={false}
  //         fadeDistance={1}
  //         saturation={1}></LightRays>
  //       <BorderGlow
  //         animated
  //         borderRadius={24}
  //         glowRadius={35}
  //         glowIntensity={1.2}
  //         colors={["#8b5cf6", "#ec4899", "#06b6d4"]}
  //       >
  //         {/* Login Card */}

  //         <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#7c3aed20,transparent_40%)]" />

  //         <Box className="relative w-130 max-w-md ">
  //           <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl shadow-2xl p-8 ">
  //             {/* Header */}
  //             <div className="text-center mb-8">
  //               <Typography
  //                 variant="h4"
  //                 className="!text-white !font-bold"
  //               >
  //                 Welcome Back
  //               </Typography>

  //               <Typography
  //                 variant="body2"
  //                 className="!text-gray-400 mt-2"
  //               >
  //                 Login to access your account
  //               </Typography>
  //             </div>

  //             {/* Alerts */}
  //             {alert && (
  //               <Alert
  //                 severity={alertType}
  //                 variant="outlined"
  //                 className="mb-5"
  //                 sx={{
  //                   backgroundColor: "rgba(255,255,255,0.04)",
  //                   backdropFilter: "blur(10px)",
  //                   borderRadius: "14px",
  //                   border:
  //                     alertType === "error"
  //                       ? "1px solid rgba(239, 68, 68, 0.5)"
  //                       : "1px solid rgba(34, 197, 94, 0.5)",
  //                   color: "#e5e7eb",
  //                   "& .MuiAlert-icon": {
  //                     color: alertType === "error" ? "#ef4444" : "#22c55e",
  //                   },
  //                 }}
  //               >
  //                 {alertMessage}
  //               </Alert>
  //             )}

  //             {/* Form */}
  //             <Stack spacing={3}>
  //               <TextField
  //                 fullWidth
  //                 label="Email Address"
  //                 variant="outlined"
  //                 value={sEmail}
  //                 onChange={(e) => setSEmail(e.target.value)}
  //                 sx={{
  //                   "& .MuiOutlinedInput-root": {
  //                     color: "white",
  //                     borderRadius: "14px",
  //                   },
  //                   "& .MuiInputLabel-root": {
  //                     color: "#9ca3af",
  //                   },
  //                   "& .MuiOutlinedInput-notchedOutline": {
  //                     borderColor: "#374151",
  //                   },
  //                 }}
  //               />

  //               <TextField
  //                 fullWidth
  //                 type="password"
  //                 label="Password"
  //                 variant="outlined"
  //                 value={sPassword}
  //                 onChange={(e) => setSPassword(e.target.value)}
  //                 sx={{
  //                   "& .MuiOutlinedInput-root": {
  //                     color: "white",
  //                     borderRadius: "14px",
  //                   },
  //                   "& .MuiInputLabel-root": {
  //                     color: "#9ca3af",
  //                   },
  //                   "& .MuiOutlinedInput-notchedOutline": {
  //                     borderColor: "#374151",
  //                   },
  //                 }}
  //               />

  //               <Button
  //                 loading={loading}
  //                 variant="contained"
  //                 size="large"
  //                 onClick={() => LogIn()}
  //                 sx={{
  //                   borderRadius: "14px",
  //                   py: 1.5,
  //                   textTransform: "none",
  //                   fontSize: "1rem",
  //                   background:
  //                     "linear-gradient(90deg, #7c3aed, #ec4899, #0ea5e9)",
  //                 }}
  //               >
  //                 Login
  //               </Button>
  //             </Stack>

  //             {/* Footer */}
  //             <div className="text-center mt-8">
  //               <span className="text-gray-400">
  //                 Don't have an account?
  //               </span>

  //               <button
  //                 onClick={() => { useNav("/Sign-In") }}
  //                 className="ml-2 text-violet-400 hover:text-violet-300 font-medium transition"
  //               >
  //                 Sign Up
  //               </button>
  //             </div>
  //           </div>
  //         </Box>
  //       </BorderGlow>
  //     </div>
  //   </div>
  // );

  return (
    <div className="min-h-screen flex items-center justify-center bg-black relative overflow-hidden">

      {/* 🌟 Background Light Rays */}
      <div className="absolute inset-0 z-0">
        <Aurora
          colorStops={["#8b5cf6","#ec4899","#06b6d4"]}
          blend={0.5}
          amplitude={1.0}
          speed={1}
        />
      </div>

      {/* 🌈 Soft radial glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#7c3aed20,transparent_50%)] z-0" />

      {/* 🧊 Login Card */}
      <BorderGlow
        animated
        borderRadius={24}
        glowRadius={40}
        glowIntensity={1.2}
        colors={["#8b5cf6", "#ec4899", "#06b6d4"]}
        className="relative z-10"
      >
        <Box className="w-130 max-w-md p-8 rounded-3xl border border-white/10">

          {/* Header */}
          <div className="text-center mb-8">
            <Typography variant="h4" className="!text-white !font-bold">
              Welcome Back
            </Typography>

            <Typography variant="body2" className="!text-gray-400 mt-2">
              Login to access your account
            </Typography>
          </div>

          {/* Alert */}
          {alert && (
            <Alert
              severity={alertType}
              sx={{
                mb: 3,
                backgroundColor: "rgba(255,255,255,0.04)",
                backdropFilter: "blur(10px)",
                borderRadius: "14px",
                color: "#e5e7eb",
                border:
                  alertType === "error"
                    ? "1px solid rgba(239,68,68,0.5)"
                    : "1px solid rgba(34,197,94,0.5)",
                "& .MuiAlert-icon": {
                  color:
                    alertType === "error" ? "#ef4444" : "#22c55e",
                },
              }}
            >
              {alertMessage}
            </Alert>
          )}

          {/* Form */}
          <Stack spacing={3}>
            <TextField
              label="Email"
              value={sEmail}
              onChange={(e) => setSEmail(e.target.value)}
              sx={textFieldStyle}
            />

            <TextField
              label="Password"
              type="password"
              value={sPassword}
              onChange={(e) => setSPassword(e.target.value)}
              sx={textFieldStyle}
            />

            <Button
              variant="contained"
              onClick={LogIn}
              sx={{
                py: 1.5,
                borderRadius: "14px",
                textTransform: "none",
                background:
                  "linear-gradient(90deg,#8b5cf6,#ec4899,#06b6d4)",
              }}
            >
              Login
            </Button>
          </Stack>

          {/* Footer */}
          <div className="text-center mt-8">
            <span className="text-gray-400">
              Don't have an account?
            </span>

            <button
              onClick={() => nav("/sign-in")}
              className="ml-2 text-violet-400 hover:text-violet-300"
            >
              Sign Up
            </button>
          </div>
        </Box>
      </BorderGlow>
    </div>
  );
}
const textFieldStyle = {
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
};