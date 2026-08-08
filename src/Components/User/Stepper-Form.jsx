import React, { useEffect, useState } from "react";
import { supabase } from "../../config/supabase-config";
import {
    Box,
    Button,
    TextField,
    Stepper,
    Step,
    StepLabel,
    Typography,
    Paper,
    Grid,
    Avatar,
    MenuItem,
    IconButton,
} from "@mui/material";
import CircularProgress
    from "@mui/material/CircularProgress";
import {
    LocalFireDepartment,
    FitnessCenter,
    TrendingUp,
    Favorite,
    CameraAlt,
    CheckCircle,
    ArrowForward,
    ArrowBack,
    AutoAwesome,
    Refresh,
    InfoOutlined,
} from "@mui/icons-material";
import Delete from "@mui/icons-material/Delete";
import Person from "@mui/icons-material/Person";
import { Formik, Form, Field } from "formik";
import * as Yup from "yup";
import { useNavigate } from "react-router-dom";

// =====================================================
// COLORS
// =====================================================

const colors = {
    background: "#07111F",
    card: "#0F1B2D",
    primary: "#8B5CF6",
    secondary: "#06B6D4",
    success: "#22C55E",
    warning: "#F59E0B",
    danger: "#EF4444",
    text: "#F8FAFC",
    muted: "#94A3B8",
};


// =====================================================
// STEPS
// =====================================================

const steps = [
    "Profile",
    "Goal",
    "Body",
    "Complete",
];


// =====================================================
// GOALS
// =====================================================

const goals = [
    {
        value: "weight-loss",
        title: "Weight Loss",
        description: "Burn fat & reach a healthier weight",
        icon: <LocalFireDepartment />,
        color: colors.warning,
    },
    {
        value: "build_muscle",
        title: "Build Muscle",
        description: "Build strength & muscle mass",
        icon: <FitnessCenter />,
        color: colors.primary,
    },
    {
        value: "weight-gain",
        title: "Weight Gain",
        description: "Gain healthy weight & strength",
        icon: <TrendingUp />,
        color: colors.secondary,
    },
    {
        value: "maintenance",
        title: "Maintenance",
        description: "Maintain your current fitness",
        icon: <Favorite />,
        color: colors.success,
    },
];


// =====================================================
// INITIAL VALUES
// =====================================================

const initialValues = {
    name: "",
    age: "",
    gender: "",
    height: "",
    weight: "",
    activityLevel: "",

    goal: "",

    front: null,
    back: null,
    left: null,
    right: null,
};


// =====================================================
// VALIDATION
// =====================================================
const MAX_FILE_SIZE = 5 * 1024 * 1024;

const SUPPORTED_FORMATS = [
    "image/jpeg",
    "image/jpg",
    "image/png",
    "image/webp",
];

const imageValidation = (position) =>
    Yup.mixed()
        .required(`${position} photo is required`)
        .test(
            "fileType",
            `${position} photo must be JPG, PNG, or WebP`,
            (file) => {
                if (!file) return false;

                return SUPPORTED_FORMATS.includes(file.type);
            }
        )
        .test(
            "fileSize",
            `${position} photo must be less than 5 MB`,
            (file) => {
                if (!file) return false;

                return file.size <= MAX_FILE_SIZE;
            }
        );
const validationSchema = [

    // STEP 1
    Yup.object({
        name: Yup.string()
            .trim()
            .required("Name is required")
            .min(
                2,
                "Name must contain at least 2 characters"
            ),

        age: Yup.number()
            .typeError("Age must be a number")
            .required("Age is required")
            .min(
                13,
                "Age must be at least 13"
            )
            .max(
                100,
                "Please enter a valid age"
            ),

        gender: Yup.string()
            .required("Please select your gender"),

        height: Yup.number()
            .typeError("Height must be a number")
            .required("Height is required")
            .positive(
                "Height must be greater than 0"
            ),

        weight: Yup.number()
            .typeError("Weight must be a number")
            .required("Weight is required")
            .positive(
                "Weight must be greater than 0"
            ),

        activityLevel: Yup.string()
            .required(
                "Please select your activity level"
            ),
    }),


    // STEP 2
    Yup.object({
        goal: Yup.string()
            .required(
                "Please select a goal"
            ),
    }),


    // STEP 3
    Yup.object({
        front: imageValidation("Front"),

        back: imageValidation("Back"),
        left: imageValidation("Left"),

        right: imageValidation("Right"),
    }),


    // STEP 4
    Yup.object(),
];

const ImageUpload = ({
    name,
    label,
    description,
    value,
    setFieldValue,
    error,
}) => {

    const [preview, setPreview] = useState(null);


    // ============================================
    // CREATE PREVIEW
    // ============================================

    useEffect(() => {

        if (!value) {
            setPreview(null);
            return;
        }

        const objectUrl = URL.createObjectURL(value);

        setPreview(objectUrl);

        return () => {
            URL.revokeObjectURL(objectUrl);
        };

    }, [value]);


    // ============================================
    // SELECT IMAGE
    // ============================================

    const handleImageChange = (event) => {

        const file = event.target.files?.[0];

        if (!file) return;

        setFieldValue(name, file);

        // Allow selecting the same file again
        event.target.value = "";
    };


    // ============================================
    // REMOVE IMAGE
    // ============================================

    const handleRemove = () => {

        setFieldValue(name, null);
        setPreview(null);
    };


    return (
        <Box>

            {/* ====================================
                FILE INPUT
            ===================================== */}

            <input
                type="file"
                accept="image/jpeg,image/jpg,image/png,image/webp"
                id={`upload-${name}`}
                hidden
                onChange={handleImageChange}
            />


            <label htmlFor={`upload-${name}`}>

                <Paper
                    component="div"
                    elevation={0}
                    sx={{
                        height: 220,
                        borderRadius: "18px",
                        cursor: value
                            ? "default"
                            : "pointer",

                        position: "relative",
                        overflow: "hidden",

                        backgroundColor:
                            "rgba(7, 17, 31, 0.55)",

                        border: error
                            ? `1px solid ${colors.danger}`
                            : value
                                ? `1px solid ${colors.success}66`
                                : "1px dashed rgba(148, 163, 184, 0.25)",

                        transition:
                            "all 0.25s ease",

                        "&:hover": {
                            borderColor:
                                error
                                    ? colors.danger
                                    : colors.secondary,

                            backgroundColor:
                                "rgba(6, 182, 212, 0.04)",
                        },
                    }}
                >

                    {/* =================================
                        IMAGE PREVIEW
                    ================================== */}

                    {preview ? (

                        <>
                            <Box
                                component="img"
                                src={preview}
                                alt={`${label} body photo`}
                                sx={{
                                    width: "100%",
                                    height: "100%",
                                    objectFit: "cover",
                                }}
                            />


                            {/* Dark overlay */}

                            <Box
                                sx={{
                                    position:
                                        "absolute",
                                    inset: 0,

                                    background:
                                        "linear-gradient(transparent 45%, rgba(0,0,0,0.85))",
                                }}
                            />


                            {/* Position */}

                            <Box
                                sx={{
                                    position:
                                        "absolute",
                                    bottom: 12,
                                    left: 14,
                                }}
                            >

                                <Typography
                                    sx={{
                                        color: "#fff",
                                        fontSize: 14,
                                        fontWeight: 700,
                                    }}
                                >
                                    {label}
                                </Typography>

                                <Typography
                                    sx={{
                                        color:
                                            "rgba(255,255,255,0.7)",
                                        fontSize: 11,
                                    }}
                                >
                                    Photo uploaded
                                </Typography>

                            </Box>


                            {/* Success */}

                            <Box
                                sx={{
                                    position:
                                        "absolute",
                                    top: 10,
                                    right: 10,

                                    width: 32,
                                    height: 32,

                                    borderRadius:
                                        "50%",

                                    display:
                                        "flex",

                                    alignItems:
                                        "center",

                                    justifyContent:
                                        "center",

                                    color: "#fff",

                                    backgroundColor:
                                        colors.success,
                                }}
                            >

                                <CheckCircle
                                    sx={{
                                        fontSize: 20,
                                    }}
                                />

                            </Box>


                            {/* Remove */}

                            <IconButton
                                onClick={(event) => {

                                    event.preventDefault();
                                    event.stopPropagation();

                                    handleRemove();
                                }}
                                sx={{
                                    position:
                                        "absolute",

                                    top: 10,
                                    left: 10,

                                    width: 34,
                                    height: 34,

                                    color: "#fff",

                                    backgroundColor:
                                        "rgba(239,68,68,0.85)",

                                    "&:hover": {
                                        backgroundColor:
                                            colors.danger,
                                    },
                                }}
                            >

                                <Delete
                                    sx={{
                                        fontSize: 19,
                                    }}
                                />

                            </IconButton>


                            {/* Change */}

                            <Button
                                component="span"
                                size="small"
                                startIcon={
                                    <Refresh />
                                }
                                sx={{
                                    position:
                                        "absolute",

                                    bottom: 10,
                                    right: 10,

                                    color: "#fff",

                                    backgroundColor:
                                        "rgba(15,27,45,0.85)",

                                    borderRadius:
                                        "9px",

                                    textTransform:
                                        "none",

                                    fontSize: 11,

                                    "&:hover": {
                                        backgroundColor:
                                            colors.primary,
                                    },
                                }}
                            >
                                Change
                            </Button>

                        </>

                    ) : (

                        /* =================================
                            EMPTY STATE
                        ================================== */

                        <Box
                            sx={{
                                height: "100%",

                                display: "flex",
                                flexDirection:
                                    "column",

                                alignItems:
                                    "center",

                                justifyContent:
                                    "center",

                                px: 2,
                            }}
                        >

                            <Box
                                sx={{
                                    width: 60,
                                    height: 60,

                                    borderRadius:
                                        "17px",

                                    display:
                                        "flex",

                                    alignItems:
                                        "center",

                                    justifyContent:
                                        "center",

                                    color:
                                        colors.secondary,

                                    backgroundColor:
                                        "rgba(6, 182, 212, 0.10)",

                                    mb: 1.5,
                                }}
                            >

                                <CameraAlt
                                    fontSize="large"
                                />

                            </Box>


                            <Typography
                                sx={{
                                    color:
                                        colors.text,

                                    fontWeight: 700,

                                    fontSize: 16,
                                }}
                            >
                                {label}
                            </Typography>


                            <Typography
                                sx={{
                                    color:
                                        colors.muted,

                                    fontSize: 12,

                                    mt: 0.5,

                                    textAlign:
                                        "center",
                                }}
                            >
                                Click to upload
                            </Typography>


                            <Typography
                                sx={{
                                    color:
                                        "rgba(148,163,184,0.65)",

                                    fontSize: 10,

                                    mt: 1,
                                }}
                            >
                                JPG, PNG or WebP • Max 5 MB
                            </Typography>

                        </Box>

                    )}

                </Paper>

            </label>


            {/* ======================================
                INSTRUCTIONS
            ======================================= */}

            <Box
                sx={{
                    mt: 1,
                    px: 0.5,
                }}
            >

                <Typography
                    sx={{
                        color: colors.muted,
                        fontSize: 11,
                        lineHeight: 1.5,
                    }}
                >
                    {description}
                </Typography>

            </Box>


            {/* ======================================
                ERROR
            ======================================= */}

            {error && (

                <Typography
                    sx={{
                        color:
                            colors.danger,

                        fontSize: 12,

                        mt: 0.7,

                        ml: 0.5,
                    }}
                >
                    {error}
                </Typography>

            )}

        </Box>
    );
};

// =====================================================
// MAIN COMPONENT
// =====================================================

export const StepperForm = () => {

    const navigate = useNavigate();
    const [saving, setSaving] = useState(false);
    const [saveError, setSaveError] = useState("");
    const [activeStep, setActiveStep] = useState(0);

    const saveProfile = async (values, userId) => {

        const { error } = await supabase
            .from("profiles")
            .upsert({
                id: userId,

                full_name: values.name,

                age: Number(values.age),

                gender: values.gender,

                height: Number(values.height),

                weight: Number(values.weight),

                activity_level: values.activityLevel,

                updated_at: new Date().toISOString(),
            });

        if (error) {
            console.error(
                "Profile save error:",
                error
            );

            throw error;
        }
    };
    const saveGoal = async (values, userId) => {

        // Remove previous active goal if needed
        const { error: deleteError } = await supabase
            .from("goals")
            .delete()
            .eq("user_id", userId);

        if (deleteError) {
            console.error(
                "Goal delete error:",
                deleteError
            );

            throw deleteError;
        }


        const { data, error } = await supabase
            .from("goals")
            .insert({
                user_id: userId,

                goal_type: values.goal,
            })
            .select()
            .single();


        if (error) {
            console.error(
                "Goal save error:",
                error
            );

            throw error;
        }

        return data;
    };

    const uploadBodyImage = async (file, type, userId) => {
        if (!file) {
            throw new Error(`${type} image is missing`);
        }

        const extension = file.name
            .split(".")
            .pop()
            .toLowerCase();

        const fileName = `${type}-${Date.now()}.${extension}`;
        const filePath = `${userId}/${fileName}`;

        // 1. Upload new file
        const { error: uploadError } = await supabase.storage
            .from("body-images")
            .upload(filePath, file, {
                cacheControl: "3600",
                upsert: false,
                contentType: file.type,
            });

        if (uploadError) {
            throw uploadError;
        }

        // 2. Check whether this image type already exists
        const { data: existingImage, error: findError } = await supabase
            .from("body_images")
            .select("id, storage_path")
            .eq("user_id", userId)
            .eq("image_type", type)
            .maybeSingle();

        if (findError) {
            await supabase.storage
                .from("body-images")
                .remove([filePath]);

            throw findError;
        }

        // 3. If existing image exists, replace its database record
        if (existingImage) {

            // Delete old file
            if (existingImage.storage_path) {
                await supabase.storage
                    .from("body-images")
                    .remove([
                        existingImage.storage_path
                    ]);
            }

            // Update database record
            const { data, error } = await supabase
                .from("body_images")
                .update({
                    storage_path: filePath,
                    moderation_status: "pending",
                    created_at: new Date().toISOString(),
                })
                .eq("id", existingImage.id)
                .select()
                .single();

            if (error) {
                await supabase.storage
                    .from("body-images")
                    .remove([filePath]);

                throw error;
            }

            return data;
        }

        // 4. Otherwise create new record
        const { data, error } = await supabase
            .from("body_images")
            .insert({
                user_id: userId,
                image_type: type,
                storage_path: filePath,
                moderation_status: "pending",
            })
            .select()
            .single();

        if (error) {
            await supabase.storage
                .from("body-images")
                .remove([filePath]);

            throw error;
        }

        return data;
    };
    const uploadAllBodyImages = async (
        values,
        userId
    ) => {

        const images = [
            {
                file: values.front,
                type: "front",
            },
            {
                file: values.back,
                type: "back",
            },
            {
                file: values.left,
                type: "left",
            },
            {
                file: values.right,
                type: "right",
            },
        ];


        const results = [];


        for (const image of images) {

            const result =
                await uploadBodyImage(
                    image.file,
                    image.type,
                    userId
                );

            results.push(result);
        }


        return results;
    };
    // =================================================
    // NEXT
    // =================================================

    const handleNext = async (
        validateForm,
        setTouched,
        fields
    ) => {

        const errors = await validateForm();

        // Mark current step fields as touched
        const touchedFields = {};

        fields.forEach((field) => {
            touchedFields[field] = true;
        });

        setTouched(touchedFields, true);

        // Only move forward if current step is valid
        const hasErrors = fields.some(
            (field) => errors[field]
        );

        if (!hasErrors) {
            setActiveStep((prev) => prev + 1);
        }
    };


    // =================================================
    // BACK
    // =================================================

    const handleBack = () => {


        setActiveStep((prev) => prev - 1);
    };


    // =================================================
    // SUBMIT
    // =================================================

    const handleSubmit = async (values) => {

        try {

            setSaving(true);
            setSaveError("");


            // ======================================
            // GET CURRENT USER
            // ======================================

            const {
                data: {
                    user
                },
                error: authError
            } = await supabase.auth.getUser();


            if (authError) {
                throw authError;
            }


            if (!user) {

                throw new Error(
                    "You must be logged in."
                );
            }


            const userId = user.id;


            // ======================================
            // STEP 1
            // SAVE PROFILE
            // ======================================

            await saveProfile(
                values,
                userId
            );


            // ======================================
            // STEP 2
            // SAVE GOAL
            // ======================================

            await saveGoal(
                values,
                userId
            );


            // ======================================
            // STEP 3
            // UPLOAD IMAGES
            // ======================================

            await uploadAllBodyImages(
                values,
                userId
            );


            // ======================================
            // COMPLETE
            // ======================================

            setActiveStep(3);


        } catch (error) {

            console.error(
                "Onboarding error:",
                error
            );

            setSaveError(
                error.message ||
                "Something went wrong. Please try again."
            );


        } finally {

            setSaving(false);

        }
    };


    return (

        <Box
            sx={{
                minHeight: "100vh",
                backgroundColor: colors.background,
                color: colors.text,
                py: {
                    xs: 3,
                    md: 6,
                },
                px: {
                    xs: 2,
                    sm: 3,
                },
            }}
        >

            <Box
                sx={{
                    maxWidth: 900,
                    mx: "auto",
                }}
            >

                {/* =====================================
                    LOGO
                ====================================== */}

                <Box
                    sx={{
                        display: "flex",
                        justifyContent: "center",
                        mb: 4,
                    }}
                >

                    <Box
                        sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: 1.5,
                        }}
                    >

                        <Avatar
                            sx={{
                                width: 52,
                                height: 52,
                                backgroundColor: "#fff",
                                borderRadius: "15px",
                            }}
                        >
                            <Typography
                                sx={{
                                    color: "#0755A5",
                                    fontWeight: 800,
                                    fontSize: 13,
                                }}
                            >
                                AI
                            </Typography>
                        </Avatar>

                        <Box>

                            <Typography
                                sx={{
                                    color: colors.text,
                                    fontWeight: 800,
                                    fontSize: 20,
                                    lineHeight: 1,
                                }}
                            >
                                AI FITNESS
                            </Typography>

                            <Typography
                                sx={{
                                    color: colors.muted,
                                    fontSize: 11,
                                    letterSpacing: "0.18em",
                                }}
                            >
                                COACH
                            </Typography>

                        </Box>

                    </Box>

                </Box>


                {/* =====================================
                    STEPPER
                ====================================== */}

                <Stepper
                    activeStep={activeStep}
                    alternativeLabel
                    sx={{
                        mb: 5,

                        "& .MuiStepLabel-label": {
                            color: colors.muted,
                            fontSize: 13,
                            fontWeight: 500,
                        },

                        "& .MuiStepLabel-label.Mui-active": {
                            color: colors.text,
                            fontWeight: 700,
                        },

                        "& .MuiStepLabel-label.Mui-completed": {
                            color: colors.success,
                        },

                        "& .MuiStepIcon-root": {
                            color:
                                "rgba(148, 163, 184, 0.2)",
                        },

                        "& .MuiStepIcon-root.Mui-active": {
                            color: colors.primary,
                        },

                        "& .MuiStepIcon-root.Mui-completed": {
                            color: colors.success,
                        },

                        "& .MuiStepConnector-line": {
                            borderColor:
                                "rgba(148, 163, 184, 0.15)",
                        },
                    }}
                >

                    {steps.map((label) => (

                        <Step key={label}>

                            <StepLabel>
                                {label}
                            </StepLabel>

                        </Step>

                    ))}

                </Stepper>


                {/* =====================================
                    FORMIK
                ====================================== */}

                <Formik
                    initialValues={initialValues}
                    validationSchema={
                        validationSchema[activeStep]
                    }
                    onSubmit={handleSubmit}
                >

                    {({
                        values,
                        errors,
                        touched,
                        validateForm,
                        setTouched,
                        setFieldValue,
                    }) => (

                        <Form>

                            {/* =================================
                                STEP 1
                            ================================== */}

                            {activeStep === 0 && (

                                <Paper
                                    elevation={0}
                                    sx={{
                                        maxWidth: 700,
                                        mx: "auto",
                                        p: {
                                            xs: 2.5,
                                            md: 4,
                                        },

                                        borderRadius: "22px",

                                        backgroundColor:
                                            colors.card,

                                        border:
                                            "1px solid rgba(148, 163, 184, 0.10)",
                                    }}
                                >

                                    <Box
                                        sx={{
                                            textAlign: "center",
                                            mb: 4,
                                        }}
                                    >

                                        <Box
                                            sx={{
                                                width: 58,
                                                height: 58,
                                                mx: "auto",
                                                mb: 2,
                                                borderRadius: "17px",

                                                display: "flex",
                                                alignItems: "center",
                                                justifyContent:
                                                    "center",

                                                color: colors.primary,

                                                backgroundColor:
                                                    "rgba(139, 92, 246, 0.12)",
                                            }}
                                        >
                                            <Person
                                                fontSize="large"
                                            />
                                        </Box>

                                        <Typography
                                            sx={{
                                                color: colors.text,
                                                fontSize: {
                                                    xs: 25,
                                                    md: 30,
                                                },
                                                fontWeight: 700,
                                            }}
                                        >
                                            Tell us about yourself
                                        </Typography>

                                        <Typography
                                            sx={{
                                                color: colors.muted,
                                                mt: 1,
                                                fontSize: 14,
                                            }}
                                        >
                                            This helps us personalize
                                            your fitness journey.
                                        </Typography>

                                    </Box>


                                    {/* Name */}

                                    <Field
                                        name="name"
                                        as={TextField}
                                        fullWidth
                                        label="Name"
                                        placeholder="Enter your name"
                                        error={
                                            Boolean(
                                                errors.name &&
                                                touched.name
                                            )
                                        }
                                        helperText={
                                            touched.name &&
                                            errors.name
                                        }
                                        sx={inputStyle}
                                    />


                                    <Grid
                                        container
                                        spacing={2}
                                        sx={{ mt: 0.5 }}
                                    >

                                        {/* Age */}

                                        <Grid
                                            size={{
                                                xs: 12,
                                                sm: 6,
                                            }}
                                        >

                                            <Field
                                                name="age"
                                                as={TextField}
                                                fullWidth
                                                type="number"
                                                label="Age"
                                                error={
                                                    Boolean(
                                                        errors.age &&
                                                        touched.age
                                                    )
                                                }
                                                helperText={
                                                    touched.age &&
                                                    errors.age
                                                }
                                                sx={inputStyle}
                                            />

                                        </Grid>


                                        {/* Gender */}

                                        <Grid
                                            size={{
                                                xs: 12,
                                                sm: 6,
                                            }}
                                        >

                                            <Field
                                                name="gender"
                                                as={TextField}
                                                select
                                                fullWidth
                                                label="Gender"
                                                error={
                                                    Boolean(
                                                        errors.gender &&
                                                        touched.gender
                                                    )
                                                }
                                                helperText={
                                                    touched.gender &&
                                                    errors.gender
                                                }
                                                sx={inputStyle}
                                            >

                                                <MenuItem value="male">
                                                    Male
                                                </MenuItem>

                                                <MenuItem value="female">
                                                    Female
                                                </MenuItem>

                                                <MenuItem value="other">
                                                    Other
                                                </MenuItem>

                                            </Field>

                                        </Grid>


                                        {/* Height */}

                                        <Grid
                                            size={{
                                                xs: 12,
                                                sm: 6,
                                            }}
                                        >

                                            <Field
                                                name="height"
                                                as={TextField}
                                                fullWidth
                                                type="number"
                                                label="Height (cm)"
                                                placeholder="175"
                                                error={
                                                    Boolean(
                                                        errors.height &&
                                                        touched.height
                                                    )
                                                }
                                                helperText={
                                                    touched.height &&
                                                    errors.height
                                                }
                                                sx={inputStyle}
                                            />

                                        </Grid>


                                        {/* Weight */}

                                        <Grid
                                            size={{
                                                xs: 12,
                                                sm: 6,
                                            }}
                                        >

                                            <Field
                                                name="weight"
                                                as={TextField}
                                                fullWidth
                                                type="number"
                                                label="Weight (kg)"
                                                placeholder="70"
                                                error={
                                                    Boolean(
                                                        errors.weight &&
                                                        touched.weight
                                                    )
                                                }
                                                helperText={
                                                    touched.weight &&
                                                    errors.weight
                                                }
                                                sx={inputStyle}
                                            />

                                        </Grid>


                                        {/* Activity */}

                                        <Grid size={{ xs: 12 }}>

                                            <Field
                                                name="activityLevel"
                                                as={TextField}
                                                select
                                                fullWidth
                                                label="Activity Level"
                                                error={
                                                    Boolean(
                                                        errors.activityLevel &&
                                                        touched.activityLevel
                                                    )
                                                }
                                                helperText={
                                                    touched.activityLevel &&
                                                    errors.activityLevel
                                                }
                                                sx={inputStyle}
                                            >

                                                <MenuItem value="sedentary">
                                                    Sedentary
                                                </MenuItem>

                                                <MenuItem value="light">
                                                    Lightly Active
                                                </MenuItem>

                                                <MenuItem value="moderate">
                                                    Moderately Active
                                                </MenuItem>

                                                <MenuItem value="active">
                                                    Very Active
                                                </MenuItem>

                                                <MenuItem value="athlete">
                                                    Extremely Active
                                                </MenuItem>

                                            </Field>

                                        </Grid>

                                    </Grid>


                                    {/* Continue */}

                                    <Button
                                        fullWidth
                                        variant="contained"
                                        endIcon={
                                            <ArrowForward />
                                        }
                                        onClick={() =>
                                            handleNext(
                                                validateForm,
                                                setTouched,
                                                [
                                                    "name",
                                                    "age",
                                                    "gender",
                                                    "height",
                                                    "weight",
                                                    "activityLevel",
                                                ]
                                            )
                                        }
                                        sx={primaryButton}
                                    >
                                        Continue
                                    </Button>

                                </Paper>
                            )}


                            {/* =================================
                                STEP 2
                            ================================== */}

                            {activeStep === 1 && (

                                <Paper
                                    elevation={0}
                                    sx={{
                                        maxWidth: 750,
                                        mx: "auto",
                                        p: {
                                            xs: 2.5,
                                            md: 4,
                                        },
                                        borderRadius: "22px",
                                        backgroundColor:
                                            colors.card,
                                        border:
                                            "1px solid rgba(148, 163, 184, 0.10)",
                                    }}
                                >

                                    <Box
                                        sx={{
                                            textAlign: "center",
                                            mb: 4,
                                        }}
                                    >

                                        <Typography
                                            sx={{
                                                color: colors.text,
                                                fontSize: {
                                                    xs: 25,
                                                    md: 30,
                                                },
                                                fontWeight: 700,
                                            }}
                                        >
                                            What's your goal?
                                        </Typography>

                                        <Typography
                                            sx={{
                                                color: colors.muted,
                                                mt: 1,
                                            }}
                                        >
                                            Choose the goal that best
                                            describes what you want
                                            to achieve.
                                        </Typography>

                                    </Box>


                                    <Grid
                                        container
                                        spacing={2}
                                    >

                                        {goals.map((goal) => {

                                            const selected =
                                                values.goal ===
                                                goal.value;

                                            return (

                                                <Grid
                                                    size={{
                                                        xs: 12,
                                                        sm: 6,
                                                    }}
                                                    key={goal.value}
                                                >

                                                    <Box
                                                        onClick={() =>
                                                            setFieldValue(
                                                                "goal",
                                                                goal.value
                                                            )
                                                        }
                                                        sx={{
                                                            p: 3,
                                                            minHeight: 180,
                                                            cursor: "pointer",

                                                            borderRadius:
                                                                "18px",

                                                            display: "flex",
                                                            flexDirection:
                                                                "column",
                                                            alignItems:
                                                                "center",
                                                            justifyContent:
                                                                "center",
                                                            textAlign:
                                                                "center",

                                                            backgroundColor:
                                                                selected
                                                                    ? `${goal.color}15`
                                                                    : "rgba(7, 17, 31, 0.5)",

                                                            border:
                                                                selected
                                                                    ? `2px solid ${goal.color}`
                                                                    : "1px solid rgba(148, 163, 184, 0.12)",

                                                            boxShadow:
                                                                selected
                                                                    ? `0 0 30px ${goal.color}18`
                                                                    : "none",

                                                            transition:
                                                                "all 0.25s ease",

                                                            "&:hover": {
                                                                transform:
                                                                    "translateY(-3px)",
                                                                borderColor:
                                                                    goal.color,
                                                            },
                                                        }}
                                                    >

                                                        <Box
                                                            sx={{
                                                                width: 55,
                                                                height: 55,
                                                                borderRadius:
                                                                    "16px",
                                                                display:
                                                                    "flex",
                                                                alignItems:
                                                                    "center",
                                                                justifyContent:
                                                                    "center",
                                                                color:
                                                                    goal.color,
                                                                backgroundColor:
                                                                    `${goal.color}15`,
                                                                mb: 1.5,
                                                            }}
                                                        >
                                                            {goal.icon}
                                                        </Box>

                                                        <Typography
                                                            sx={{
                                                                color:
                                                                    colors.text,
                                                                fontSize: 17,
                                                                fontWeight:
                                                                    700,
                                                            }}
                                                        >
                                                            {goal.title}
                                                        </Typography>

                                                        <Typography
                                                            sx={{
                                                                color:
                                                                    colors.muted,
                                                                fontSize: 12,
                                                                mt: 0.7,
                                                            }}
                                                        >
                                                            {
                                                                goal.description
                                                            }
                                                        </Typography>

                                                        {selected && (

                                                            <CheckCircle
                                                                sx={{
                                                                    position:
                                                                        "absolute",
                                                                    display:
                                                                        "none",
                                                                }}
                                                            />

                                                        )}

                                                    </Box>

                                                </Grid>

                                            );

                                        })}

                                    </Grid>


                                    {touched.goal && errors.goal && (

                                        <Typography
                                            sx={{
                                                color: colors.danger,
                                                textAlign: "center",
                                                mt: 2,
                                                fontSize: 13,
                                            }}
                                        >
                                            {errors.goal}
                                        </Typography>

                                    )}


                                    {/* Buttons */}

                                    <Box
                                        sx={{
                                            display: "flex",
                                            gap: 2,
                                            mt: 4,
                                        }}
                                    >

                                        <Button
                                            fullWidth
                                            startIcon={
                                                <ArrowBack />
                                            }
                                            onClick={handleBack}
                                            sx={backButton}
                                        >
                                            Back
                                        </Button>

                                        <Button
                                            fullWidth
                                            variant="contained"
                                            endIcon={
                                                <ArrowForward />
                                            }
                                            onClick={() =>
                                                handleNext(
                                                    validateForm,
                                                    setTouched,
                                                    ["goal"]
                                                )
                                            }
                                            sx={primaryButton}
                                        >
                                            Continue
                                        </Button>

                                    </Box>

                                </Paper>
                            )}


                            {/* =================================
                                STEP 3
                            ================================== */}

                            {activeStep === 2 && (

                                <Paper
                                    elevation={0}
                                    sx={{
                                        maxWidth: 800,
                                        mx: "auto",

                                        p: {
                                            xs: 2.5,
                                            md: 4,
                                        },

                                        borderRadius: "22px",

                                        backgroundColor:
                                            colors.card,

                                        border:
                                            "1px solid rgba(148, 163, 184, 0.10)",
                                    }}
                                >

                                    {/* ======================================
            HEADER
        ======================================= */}

                                    <Box
                                        sx={{
                                            textAlign: "center",
                                            mb: 4,
                                        }}
                                    >

                                        <Box
                                            sx={{
                                                width: 58,
                                                height: 58,

                                                mx: "auto",
                                                mb: 2,

                                                borderRadius: "17px",

                                                display: "flex",
                                                alignItems: "center",
                                                justifyContent: "center",

                                                color: colors.secondary,

                                                backgroundColor:
                                                    "rgba(6, 182, 212, 0.12)",
                                            }}
                                        >
                                            <CameraAlt
                                                fontSize="large"
                                            />
                                        </Box>


                                        <Typography
                                            sx={{
                                                color: colors.text,

                                                fontSize: {
                                                    xs: 25,
                                                    md: 30,
                                                },

                                                fontWeight: 700,
                                            }}
                                        >
                                            Body Analysis
                                        </Typography>


                                        <Typography
                                            sx={{
                                                color: colors.muted,

                                                mt: 1,

                                                fontSize: 14,
                                            }}
                                        >
                                            Upload 4 photos for AI body analysis
                                        </Typography>

                                    </Box>


                                    {/* ======================================
            PHOTO INSTRUCTIONS
        ======================================= */}

                                    <Box
                                        sx={{
                                            display: "flex",
                                            alignItems: "flex-start",
                                            gap: 1.5,

                                            p: 2,

                                            mb: 3,

                                            borderRadius: "13px",

                                            backgroundColor:
                                                "rgba(6, 182, 212, 0.06)",

                                            border:
                                                "1px solid rgba(6, 182, 212, 0.15)",
                                        }}
                                    >

                                        <InfoOutlined
                                            sx={{
                                                color: colors.secondary,
                                                fontSize: 20,
                                                mt: 0.2,
                                            }}
                                        />

                                        <Box>

                                            <Typography
                                                sx={{
                                                    color: colors.text,
                                                    fontSize: 13,
                                                    fontWeight: 600,
                                                    mb: 0.4,
                                                }}
                                            >
                                                For accurate analysis
                                            </Typography>

                                            <Typography
                                                sx={{
                                                    color: colors.muted,
                                                    fontSize: 11.5,
                                                    lineHeight: 1.6,
                                                }}
                                            >
                                                Stand upright, keep your full body
                                                visible, use good lighting, wear
                                                fitted clothing, and keep the camera
                                                at approximately waist height.
                                            </Typography>

                                        </Box>

                                    </Box>


                                    {/* ======================================
            PHOTO GRID
        ======================================= */}

                                    <Grid
                                        container
                                        spacing={2}
                                    >

                                        {/* FRONT */}

                                        <Grid
                                            size={{
                                                xs: 12,
                                                sm: 6,
                                            }}
                                        >

                                            <ImageUpload
                                                name="front"
                                                label="Front"
                                                description="Face the camera directly with your arms relaxed."
                                                value={values.front}
                                                setFieldValue={setFieldValue}
                                                error={
                                                    touched.front &&
                                                        errors.front
                                                        ? errors.front
                                                        : ""
                                                }
                                            />

                                        </Grid>


                                        {/* BACK */}

                                        <Grid
                                            size={{
                                                xs: 12,
                                                sm: 6,
                                            }}
                                        >

                                            <ImageUpload
                                                name="back"
                                                label="Back"
                                                description="Turn around and keep your back fully visible."
                                                value={values.back}
                                                setFieldValue={setFieldValue}
                                                error={
                                                    touched.back &&
                                                        errors.back
                                                        ? errors.back
                                                        : ""
                                                }
                                            />

                                        </Grid>


                                        {/* LEFT */}

                                        <Grid
                                            size={{
                                                xs: 12,
                                                sm: 6,
                                            }}
                                        >

                                            <ImageUpload
                                                name="left"
                                                label="Left Side"
                                                description="Stand sideways with your left side facing the camera."
                                                value={values.left}
                                                setFieldValue={setFieldValue}
                                                error={
                                                    touched.left &&
                                                        errors.left
                                                        ? errors.left
                                                        : ""
                                                }
                                            />

                                        </Grid>


                                        {/* RIGHT */}

                                        <Grid
                                            size={{
                                                xs: 12,
                                                sm: 6,
                                            }}
                                        >

                                            <ImageUpload
                                                name="right"
                                                label="Right Side"
                                                description="Stand sideways with your right side facing the camera."
                                                value={values.right}
                                                setFieldValue={setFieldValue}
                                                error={
                                                    touched.right &&
                                                        errors.right
                                                        ? errors.right
                                                        : ""
                                                }
                                            />

                                        </Grid>

                                    </Grid>


                                    {/* ======================================
            BUTTONS
        ======================================= */}

                                    <Box
                                        sx={{
                                            display: "flex",
                                            gap: 2,
                                            mt: 4,
                                        }}
                                    >

                                        <Button
                                            fullWidth
                                            startIcon={
                                                <ArrowBack />
                                            }
                                            onClick={handleBack}
                                            sx={backButton}
                                        >
                                            Back
                                        </Button>


                                        <Button
                                            fullWidth
                                            variant="contained"
                                            disabled={saving}
                                            onClick={async () => {

                                                const errors =
                                                    await validateForm();

                                                const fields = [
                                                    "front",
                                                    "back",
                                                    "left",
                                                    "right",
                                                ];

                                                const touchedFields = {};

                                                fields.forEach((field) => {
                                                    touchedFields[field] = true;
                                                });

                                                setTouched(
                                                    touchedFields,
                                                    true
                                                );

                                                const hasErrors =
                                                    fields.some(
                                                        (field) =>
                                                            errors[field]
                                                    );

                                                if (!hasErrors) {
                                                    await handleSubmit(values);
                                                }

                                            }}
                                            sx={{
                                                ...primaryButton,

                                                background:
                                                    "linear-gradient(135deg, #8B5CF6, #06B6D4)",
                                            }}
                                        >
                                            {saving ? (
                                                <>
                                                    <CircularProgress
                                                        size={18}
                                                        sx={{
                                                            color: "#fff",
                                                            mr: 1,
                                                        }}
                                                    />

                                                    Uploading...
                                                </>
                                            ) : (
                                                <>
                                                    Analyze
                                                    <AutoAwesome
                                                        sx={{ ml: 1 }}
                                                    />
                                                </>
                                            )}
                                        </Button>
                                        {saveError && (
                                            <Typography
                                                sx={{
                                                    color: colors.danger,
                                                    fontSize: 13,
                                                    textAlign: "center",
                                                    mt: 2,
                                                }}
                                            >
                                                {saveError}
                                            </Typography>
                                        )}
                                    </Box>

                                </Paper>
                            )}


                            {/* =================================
                                STEP 4
                            ================================== */}

                            {activeStep === 3 && (

                                <Paper
                                    elevation={0}
                                    sx={{
                                        maxWidth: 650,
                                        mx: "auto",
                                        p: {
                                            xs: 3,
                                            md: 5,
                                        },

                                        textAlign: "center",

                                        borderRadius: "24px",

                                        backgroundColor:
                                            colors.card,

                                        border:
                                            "1px solid rgba(139, 92, 246, 0.20)",
                                    }}
                                >

                                    <Box
                                        sx={{
                                            width: 80,
                                            height: 80,

                                            mx: "auto",
                                            mb: 3,

                                            borderRadius: "50%",

                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "center",

                                            background:
                                                "linear-gradient(135deg, #8B5CF6, #06B6D4)",

                                            boxShadow:
                                                "0 0 35px rgba(139, 92, 246, 0.35)",
                                        }}
                                    >

                                        <CheckCircle
                                            sx={{
                                                color: "#fff",
                                                fontSize: 45,
                                            }}
                                        />

                                    </Box>


                                    <Typography
                                        sx={{
                                            color: colors.text,
                                            fontSize: 30,
                                            fontWeight: 700,
                                        }}
                                    >
                                        You're all set!
                                    </Typography>


                                    <Typography
                                        sx={{
                                            color: colors.muted,
                                            mt: 1.5,
                                            lineHeight: 1.7,
                                        }}
                                    >
                                        Your profile and body information
                                        have been successfully saved.
                                    </Typography>


                                    <Box
                                        sx={{
                                            display: "grid",
                                            gap: 1.5,
                                            mt: 4,
                                        }}
                                    >

                                        <Box
                                            sx={{
                                                p: 2,
                                                borderRadius: "14px",
                                                backgroundColor:
                                                    "rgba(34, 197, 94, 0.08)",
                                                border:
                                                    "1px solid rgba(34, 197, 94, 0.15)",
                                            }}
                                        >

                                            <Typography
                                                sx={{
                                                    color: colors.success,
                                                    fontWeight: 600,
                                                    fontSize: 14,
                                                }}
                                            >
                                                ✓ Profile completed
                                            </Typography>

                                        </Box>


                                        <Box
                                            sx={{
                                                p: 2,
                                                borderRadius: "14px",
                                                backgroundColor:
                                                    "rgba(34, 197, 94, 0.08)",
                                                border:
                                                    "1px solid rgba(34, 197, 94, 0.15)",
                                            }}
                                        >

                                            <Typography
                                                sx={{
                                                    color: colors.success,
                                                    fontWeight: 600,
                                                    fontSize: 14,
                                                }}
                                            >
                                                ✓ Fitness goal selected
                                            </Typography>

                                        </Box>


                                        <Box
                                            sx={{
                                                p: 2,
                                                borderRadius: "14px",
                                                backgroundColor:
                                                    "rgba(34, 197, 94, 0.08)",
                                                border:
                                                    "1px solid rgba(34, 197, 94, 0.15)",
                                            }}
                                        >

                                            <Typography
                                                sx={{
                                                    color: colors.success,
                                                    fontWeight: 600,
                                                    fontSize: 14,
                                                }}
                                            >
                                                ✓ Body photos uploaded
                                            </Typography>

                                        </Box>

                                    </Box>


                                    <Button
                                        fullWidth
                                        variant="contained"
                                        endIcon={
                                            <ArrowForward />
                                        }
                                        onClick={() =>
                                            navigate("/user/dashboard")
                                        }
                                        sx={{
                                            mt: 4,

                                            py: 1.5,

                                            borderRadius: "12px",

                                            textTransform: "none",

                                            fontWeight: 700,

                                            background:
                                                "linear-gradient(135deg, #8B5CF6, #06B6D4)",

                                            "&:hover": {
                                                background:
                                                    "linear-gradient(135deg, #7C3AED, #0891B2)",
                                            },
                                        }}
                                    >
                                        Go to Dashboard
                                    </Button>

                                </Paper>
                            )}

                        </Form>
                    )}

                </Formik>

            </Box>

        </Box>
    );
};


// =====================================================
// SUMMARY ROW
// =====================================================

const SummaryRow = ({ label, value }) => {

    return (

        <Box
            sx={{
                display: "flex",
                justifyContent: "space-between",
                gap: 2,
                py: 1.2,
                borderBottom:
                    "1px solid rgba(148, 163, 184, 0.08)",
            }}
        >

            <Typography
                sx={{
                    color: colors.muted,
                    fontSize: 13,
                }}
            >
                {label}
            </Typography>

            <Typography
                sx={{
                    color: colors.text,
                    fontSize: 13,
                    fontWeight: 600,
                    textAlign: "right",
                }}
            >
                {value}
            </Typography>

        </Box>

    );
};


// =====================================================
// TEXT FIELD STYLE
// =====================================================

const inputStyle = {

    mb: 2,

    "& .MuiInputLabel-root": {
        color: colors.muted,
    },

    "& .MuiInputLabel-root.Mui-focused": {
        color: colors.primary,
    },

    "& .MuiOutlinedInput-root": {

        color: colors.text,

        backgroundColor:
            "rgba(7, 17, 31, 0.5)",

        borderRadius: "12px",

        "& fieldset": {
            borderColor:
                "rgba(148, 163, 184, 0.15)",
        },

        "&:hover fieldset": {
            borderColor:
                "rgba(139, 92, 246, 0.5)",
        },

        "&.Mui-focused fieldset": {
            borderColor: colors.primary,
        },

    },

    "& .MuiFormHelperText-root": {
        color: colors.danger,
    },

};


// =====================================================
// PRIMARY BUTTON
// =====================================================

const primaryButton = {

    mt: 3,
    py: 1.4,
    borderRadius: "12px",

    textTransform: "none",

    fontSize: 15,
    fontWeight: 700,

    background:
        "linear-gradient(135deg, #8B5CF6, #06B6D4)",

    boxShadow:
        "0 8px 30px rgba(139, 92, 246, 0.20)",

    "&:hover": {

        background:
            "linear-gradient(135deg, #7C3AED, #0891B2)",

        boxShadow:
            "0 10px 35px rgba(139, 92, 246, 0.30)",
    },

};


// =====================================================
// BACK BUTTON
// =====================================================

const backButton = {

    mt: 3,
    py: 1.4,
    borderRadius: "12px",

    textTransform: "none",

    color: colors.muted,

    border:
        "1px solid rgba(148, 163, 184, 0.15)",

    "&:hover": {

        color: colors.text,

        borderColor:
            "rgba(148, 163, 184, 0.35)",

        backgroundColor:
            "rgba(148, 163, 184, 0.05)",
    },

};