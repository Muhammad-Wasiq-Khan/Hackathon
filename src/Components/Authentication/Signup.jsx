import { useState } from "react";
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


export const Signup = () => {
  const [loading, setLoading] = useState(false);
  const [showCPassword, setShowCPassword] = useState(false);
  const [alertType, setAlertType] = useState("")
  const [alert, setAlert] = useState()
  const [alertMessage, setAlertMessage] = useState("")
  const useNav = useNavigate()
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState({});
  const initalValues = {
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
  };
  const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#\$%\^&\*])(?=.{8,})/

  const validationSchema = Yup.object
    ({
      fullName: Yup.string('')
        .trim()
        .required("Full name is Required")
        .min(2, 'Invalid Full Name')
        .max(50, 'Invalid Full Name'),
      email: Yup.string()
        .trim()
        .required("Email address  is Required")
        .email("Enter a valid Email address"),
      password: Yup.string()
        .required('Password is required')
        .min(9, 'password must contain more than 8 characters')
        .matches(passwordRegex, "Must Contain One Uppercase, One Lowercase, One Number and One Special Case Character")
        .max(12, "Too Lengthy"),

      confirmPassword: Yup.string()
        .required('Confirm your password')
        .oneOf([Yup.ref('password'), null], 'Passwords must match')
    })

  const SignIn = async (value) => {
    setLoading(true)
    const { data, error } = await supabase.auth.signUp({
      email: value.email,
      password: value.password,
      options: {
        data: {
          full_name: value.fullName, // Custom field
        }
      }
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

        <Box className="relative lg:w-130 md:w-110  sm:w-90 max-w-md ">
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
            <Formik
              initialValues={initalValues}
              validationSchema={validationSchema}
              onSubmit={(value) => {
                SignIn(value);
              }}
            >
              {({ validateForm, values }) => (
                <Form >
                  <Stack spacing={3}>

                    <Field name="fullName"
                      label="FullName"
                      as={TextField}
                      fullWidth
                      variant="outlined"
                      sx={textFieldStyle}
                      error={Boolean(error.fullName)}
                      helperText={error.fullName} />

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

                    <Field name="confirmPassword"
                      label="Confirm Password"
                      as={TextField}
                      variant="outlined"
                      sx={textFieldStyle}
                      fullWidth error={Boolean(error.confirmPassword)}
                      helperText={error.confirmPassword}
                      type={showCPassword ? 'text' : 'password'}
                      slotProps={{
                        input: {
                          endAdornment: (
                            <InputAdornment position="end">
                              <IconButton onClick={() => setShowCPassword(!showCPassword)}>
                                {showCPassword ? <Visibility /> : <VisibilityOff />}
                              </IconButton>
                            </InputAdornment>
                          ),
                        },
                      }} />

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
                      Sign Up
                    </Button>
                  </Stack>
                </Form>
              )}
            </Formik>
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
