import { useEffect, useState } from "react";
import { supabase } from "../../config/supabase-config";
import { useNavigate } from "react-router-dom";
import { Formik, Form, Field } from "formik";
import * as Yup from "yup";
import {
  Box,
  Button,
  TextField,
  Stack,
  Alert,
  AlertTitle,
  Typography,
  InputAdornment,
  IconButton
} from "@mui/material";
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import BorderGlow from "../../StylingComponents/borderGlow";
import Aurora from "../../StylingComponents/background";


export const UserLogin = () => {
  const nav = useNavigate()
  const [alertType, setAlertType] = useState("")
  const [alert, setAlert] = useState()
  const [alertMessage, setAlertMessage] = useState("")
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState({});
  const initalValues = {
    email: "",
    password: "",
  };

  const validationSchema = Yup.object
    ({
      email: Yup.string()
        .trim()
        .required("Email address  is Required")
        .email("Enter a valid Email address"),
      password: Yup.string()
        .required('Password is required')
    })

  useEffect(() => {
    localStorage.setItem("email", "admin123@email.com")
    localStorage.setItem("password", "123123")
  }, [])
  const LogIn = async (value) => {
    try {
      setLoading(true);
      setAlert(false);
      setAlertMessage("");

      // ==========================================
      // ADMIN LOGIN
      // ==========================================

      const adminEmail = "admin123@email.com";
      const adminPassword = "123123";

      if (
        value.email === adminEmail &&
        value.password === adminPassword
      ) {
        localStorage.setItem("role", "admin");

        setAlertType("success");
        setAlertMessage("Admin logged in successfully.");
        setAlert(true);

        setTimeout(() => {
          nav("/admin");
        }, 500);

        return; // VERY IMPORTANT
      }

      // ==========================================
      // SUPABASE USER LOGIN
      // ==========================================

      const {
        data,
        error: loginError,
      } = await supabase.auth.signInWithPassword({
        email: value.email,
        password: value.password,
      });

      if (loginError) {
        throw loginError;
      }

      const user = data.user;

      if (!user) {
        throw new Error("Unable to get logged-in user.");
      }

      // ==========================================
      // CHECK USER PROFILE
      // ==========================================

      const {
        data: profile,
        error: profileError,
      } = await supabase
        .from("profiles")
        .select("id")
        .eq("id", user.id)
        .maybeSingle();

      if (profileError) {
        throw profileError;
      }

      // ==========================================
      // USER HAS COMPLETED ONBOARDING
      // ==========================================

      if (profile) {
        localStorage.setItem("role", "user");

        setAlertType("success");
        setAlertMessage("Welcome back!");
        setAlert(true);

        setTimeout(() => {
          nav("/user/dashboard");
        }, 500);

        return;
      }

      // ==========================================
      // USER HAS NOT COMPLETED ONBOARDING
      // ==========================================

      localStorage.setItem("role", "user");

      setAlertType("success");
      setAlertMessage("Let's complete your profile.");
      setAlert(true);

      setTimeout(() => {
        nav("/user/onboarding");
      }, 500);

    } catch (error) {

      console.error("Login error:", error);

      setAlertType("error");
      setAlertMessage(
        error.message || "Something went wrong while logging in."
      );
      setAlert(true);

    } finally {
      setLoading(false);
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
        <Box className="lg:w-130 md:w-110 sm:w-90 max-w-md p-8 rounded-3xl border border-white/10">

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
          <Formik
            initialValues={initalValues}
            validationSchema={validationSchema}
            onSubmit={(value) => {
              LogIn(value);
            }}
          >
            {({ validateForm, values }) => (
              <Form >
                <Stack spacing={3}>

                  <Field name="email"
                    label="Email"
                    as={TextField}
                    fullWidth
                    variant="outlined"
                    sx={textFieldStyle}
                    error={Boolean(error.email)}
                    helperText={error.email} />

                  <Field name="password" >
                    {({ field }) => (
                      <TextField
                        {...field}
                        label="Password"
                        fullWidth variant="outlined"
                        sx={textFieldStyle}
                        error={Boolean(error.password)}
                        helperText={error.password}
                        type={showPassword ? 'text' : 'password'}
                        slotProps={{
                          input: {
                            endAdornment: (
                              <InputAdornment position="end">
                                <IconButton onClick={() => setShowPassword(!showPassword)}>
                                  {showPassword ? <Visibility /> : <VisibilityOff />}
                                </IconButton>
                              </InputAdornment>
                            ),
                          },
                        }}
                      />
                    )}
                  </Field>

                  <Button
                    fullWidth
                    type="submit"
                    loading={loading}
                    variant="contained"
                    size="large"
                    sx={{
                      borderRadius: "14px",
                      py: 1.5,
                      textTransform: "none",
                      fontSize: "1rem",
                      background:
                        "linear-gradient(90deg, #7c3aed, #ec4899, #0ea5e9)",
                    }}
                    onClick={async () => {
                      const error = await validateForm();
                      setError(error);

                    }}>
                    LogIn
                  </Button>
                </Stack>
              </Form>
            )}
          </Formik>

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