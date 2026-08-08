import React, { useEffect, useState } from "react";

import {
    Box,
    Button,
    Typography,
    Paper,
    Grid,
    Stack,
    Chip,
    CircularProgress,
    Alert,
} from "@mui/material";

import LocalFireDepartmentIcon from "@mui/icons-material/LocalFireDepartment";
import FitnessCenterIcon from "@mui/icons-material/FitnessCenter";
import GrainIcon from "@mui/icons-material/Grain";
import WaterDropIcon from "@mui/icons-material/WaterDrop";
import RestaurantIcon from "@mui/icons-material/Restaurant";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";

import { supabase } from "../../config/supabase-config";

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
// NUTRITION CARD
// =====================================================

const NutritionCard = ({
    icon,
    title,
    value,
    subtitle,
    color,
}) => {
    return (
        <Paper
            elevation={0}
            sx={{
                p: 2.5,
                height: "100%",
                borderRadius: "18px",
                backgroundColor: colors.card,
                border:
                    "1px solid rgba(148, 163, 184, 0.10)",

                transition: "all 0.25s ease",

                "&:hover": {
                    transform: "translateY(-3px)",
                    borderColor: `${color}55`,
                    boxShadow: `0 10px 30px ${color}15`,
                },
            }}
        >
            <Stack
                direction="row"
                justifyContent="space-between"
                alignItems="flex-start"
            >
                <Box>
                    <Typography
                        sx={{
                            color: colors.muted,
                            fontSize: 13,
                            mb: 1,
                        }}
                    >
                        {title}
                    </Typography>

                    <Typography
                        sx={{
                            color: colors.text,
                            fontSize: 25,
                            fontWeight: 700,
                        }}
                    >
                        {value}
                    </Typography>

                    <Typography
                        sx={{
                            color: colors.muted,
                            fontSize: 12,
                            mt: 0.5,
                        }}
                    >
                        {subtitle}
                    </Typography>
                </Box>

                <Box
                    sx={{
                        width: 44,
                        height: 44,
                        borderRadius: "13px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: color,
                        backgroundColor: `${color}15`,
                    }}
                >
                    {icon}
                </Box>
            </Stack>
        </Paper>
    );
};

// =====================================================
// MEAL CARD
// =====================================================

const MealCard = ({ meal, index }) => {
    const mealIcons = [
        "🌅",
        "🍗",
        "🥜",
        "🥗",
        "🍎",
        "🥛",
    ];

    return (
        <Paper
            elevation={0}
            sx={{
                p: {
                    xs: 2,
                    md: 2.5,
                },

                borderRadius: "18px",

                backgroundColor: colors.card,

                border:
                    "1px solid rgba(148, 163, 184, 0.10)",

                transition: "all 0.25s ease",

                "&:hover": {
                    transform: "translateY(-2px)",

                    borderColor:
                        "rgba(139, 92, 246, 0.35)",

                    boxShadow:
                        "0 10px 30px rgba(139, 92, 246, 0.08)",
                },
            }}
        >
            <Stack
                direction="row"
                spacing={2}
                alignItems="flex-start"
            >
                {/* MEAL ICON */}

                <Box
                    sx={{
                        width: 52,
                        height: 52,
                        minWidth: 52,

                        borderRadius: "15px",

                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",

                        fontSize: 25,

                        background:
                            "linear-gradient(135deg, rgba(139,92,246,0.15), rgba(6,182,212,0.10))",

                        border:
                            "1px solid rgba(139,92,246,0.20)",
                    }}
                >
                    {meal?.icon ||
                        mealIcons[index] ||
                        "🍽️"}
                </Box>

                {/* MEAL CONTENT */}

                <Box sx={{ flex: 1, minWidth: 0 }}>
                    <Stack
                        direction={{
                            xs: "column",
                            sm: "row",
                        }}
                        justifyContent="space-between"
                        alignItems={{
                            xs: "flex-start",
                            sm: "center",
                        }}
                        spacing={1}
                    >
                        <Typography
                            sx={{
                                color: colors.text,
                                fontSize: 17,
                                fontWeight: 700,
                            }}
                        >
                            {meal?.name || "Meal"}
                        </Typography>

                        <Chip
                            label={`${meal?.calories || 0} kcal`}
                            size="small"
                            sx={{
                                color: colors.warning,

                                backgroundColor:
                                    "rgba(245,158,11,0.10)",

                                border:
                                    "1px solid rgba(245,158,11,0.20)",
                            }}
                        />
                    </Stack>

                    <Typography
                        sx={{
                            color: colors.muted,
                            fontSize: 13,
                            mt: 0.7,
                            lineHeight: 1.6,
                        }}
                    >
                        {meal?.description ||
                            "Personalized meal for your fitness goal."}
                    </Typography>

                    {/* MACROS */}

                    <Stack
                        direction="row"
                        spacing={{
                            xs: 1.5,
                            sm: 2.5,
                        }}
                        sx={{
                            mt: 1.5,
                            flexWrap: "wrap",
                        }}
                    >
                        <Typography
                            sx={{
                                color: colors.muted,
                                fontSize: 12,
                            }}
                        >
                            Protein{" "}
                            <strong
                                style={{
                                    color: colors.text,
                                }}
                            >
                                {meal?.protein || 0}g
                            </strong>
                        </Typography>

                        <Typography
                            sx={{
                                color: colors.muted,
                                fontSize: 12,
                            }}
                        >
                            Carbs{" "}
                            <strong
                                style={{
                                    color: colors.text,
                                }}
                            >
                                {meal?.carbs || 0}g
                            </strong>
                        </Typography>

                        <Typography
                            sx={{
                                color: colors.muted,
                                fontSize: 12,
                            }}
                        >
                            Fats{" "}
                            <strong
                                style={{
                                    color: colors.text,
                                }}
                            >
                                {meal?.fats || 0}g
                            </strong>
                        </Typography>
                    </Stack>
                </Box>
            </Stack>
        </Paper>
    );
};

// =====================================================
// DIET PLAN
// =====================================================

export default function DietPlan() {
    const [dietPlan, setDietPlan] = useState(null);

    const [generating, setGenerating] =
        useState(false);

    const [error, setError] =
        useState("");

    const [loading, setLoading] =
        useState(true);

    // =================================================
    // GET CURRENT USER
    // =================================================

    const getCurrentUser = async () => {
        const {
            data: { user },
            error: authError,
        } = await supabase.auth.getUser();

        if (authError) {
            throw authError;
        }

        if (!user) {
            throw new Error(
                "No logged-in user found."
            );
        }

        return user;
    };

    // =================================================
    // FETCH EXISTING DIET PLAN
    // =================================================

    const getDietPlan = async () => {
        try {
            setLoading(true);
            setError("");

            const user = await getCurrentUser();

            console.log(
                "Fetching diet plan for:",
                user.id
            );

            const {
                data,
                error: dietError,
            } = await supabase
                .from("diet_plans")
                .select("*")
                .eq("user_id", user.id)
                .eq("is_active", true)
                .order("created_at", {
                    ascending: false,
                })
                .limit(1)
                .maybeSingle();

            if (dietError) {
                throw dietError;
            }

            console.log(
                "Existing diet plan:",
                data
            );

            setDietPlan(data || null);

        } catch (err) {
            console.error(
                "Diet Plan Fetch Error:",
                err
            );

            setError(
                err?.message ||
                "Unable to load diet plan."
            );
        } finally {
            setLoading(false);
        }
    };

    // =================================================
    // GENERATE AI DIET PLAN
    // =================================================

    const generateDietPlan = async () => {
        try {
            setGenerating(true);
            setError("");

            const user =
                await getCurrentUser();

            console.log(
                "Generating diet plan for:",
                user.id
            );

            // -----------------------------------------
            // CALL SUPABASE EDGE FUNCTION
            // -----------------------------------------

            const {
                data,
                error: functionError,
            } = await supabase.functions.invoke(
                "generate-diet",
                {
                    body: {
                        user_id: user.id,
                    },
                }
            );

            if (functionError) {
                console.error(
                    "Edge Function Error:",
                    functionError
                );

                throw new Error(
                    functionError.message ||
                    "Failed to generate diet plan."
                );
            }

            console.log(
                "Generate Diet Response:",
                data
            );

            // -----------------------------------------
            // CHECK RESPONSE
            // -----------------------------------------

            if (!data) {
                throw new Error(
                    "No response received from AI service."
                );
            }

            if (!data.success) {
                throw new Error(
                    data.error ||
                    "AI failed to generate the diet plan."
                );
            }

            // -----------------------------------------
            // RESPONSE PLAN
            // -----------------------------------------

            if (data.result) {
                setDietPlan(data.result);
            } else {
                // If Edge Function doesn't return
                // the complete plan, fetch it again.
                await getDietPlan();
            }

        } catch (err) {
            console.error(
                "Generate Diet Error:",
                err
            );

            setError(
                err?.message ||
                "Something went wrong while generating your diet plan."
            );
        } finally {
            setGenerating(false);
        }
    };

    // =================================================
    // INITIAL LOAD
    // =================================================

    useEffect(() => {
        getDietPlan();
    }, []);

    // =================================================
    // LOADING SCREEN
    // =================================================

    if (loading) {
        return (
            <Box
                sx={{
                    minHeight:
                        "calc(100vh - 70px)",

                    backgroundColor:
                        colors.background,

                    display: "flex",

                    alignItems: "center",

                    justifyContent: "center",
                }}
            >
                <Stack
                    alignItems="center"
                    spacing={2}
                >
                    <CircularProgress
                        size={40}
                        sx={{
                            color:
                                colors.primary,
                        }}
                    />

                    <Typography
                        sx={{
                            color:
                                colors.muted,
                            fontSize: 14,
                        }}
                    >
                        Loading your diet plan...
                    </Typography>
                </Stack>
            </Box>
        );
    }

    // =================================================
    // PLAN DATA
    // =================================================

    const planData =
        dietPlan?.plan_data || {};

    const meals =
        Array.isArray(planData?.meals)
            ? planData.meals
            : [];

    // =================================================
    // MAIN UI
    // =================================================

    return (
        <Box
            sx={{
                minHeight:
                    "calc(100vh - 70px)",

                backgroundColor:
                    colors.background,

                px: {
                    xs: 2,
                    sm: 3,
                    md: 5,
                },

                py: {
                    xs: 3,
                    md: 4,
                },
            }}
        >
            {/* =================================================
                HEADER
            ================================================= */}

            <Box
                sx={{
                    mb: 4,

                    display: "flex",

                    justifyContent:
                        "space-between",

                    alignItems: {
                        xs: "flex-start",
                        md: "center",
                    },

                    flexDirection: {
                        xs: "column",
                        md: "row",
                    },

                    gap: 2,
                }}
            >
                <Box>
                    <Typography
                        sx={{
                            color: colors.text,

                            fontSize: {
                                xs: 25,
                                md: 32,
                            },

                            fontWeight: 700,

                            letterSpacing:
                                "-0.04em",
                        }}
                    >
                        Diet Plan 🥗
                    </Typography>

                    <Typography
                        sx={{
                            color: colors.muted,
                            mt: 0.5,
                            fontSize: 15,
                        }}
                    >
                        Your personalized AI
                        nutrition plan.
                    </Typography>
                </Box>

                {/* GENERATE BUTTON */}

                <Button
                    variant="contained"
                    onClick={
                        generateDietPlan
                    }
                    disabled={generating}
                    startIcon={
                        generating ? (
                            <CircularProgress
                                size={18}
                                sx={{
                                    color: "#fff",
                                }}
                            />
                        ) : (
                            <AutoAwesomeIcon />
                        )
                    }
                    sx={{
                        py: 1.3,
                        px: 2.5,

                        borderRadius: "12px",

                        textTransform: "none",

                        fontWeight: 700,

                        whiteSpace:
                            "nowrap",

                        background:
                            "linear-gradient(135deg, #8B5CF6, #06B6D4)",

                        boxShadow:
                            "0 8px 25px rgba(139, 92, 246, 0.20)",

                        "&:hover": {
                            background:
                                "linear-gradient(135deg, #7C3AED, #0891B2)",
                        },

                        "&.Mui-disabled": {
                            color: "#fff",
                            opacity: 0.7,
                        },
                    }}
                >
                    {generating
                        ? "Generating..."
                        : dietPlan
                            ? "Regenerate AI Plan"
                            : "Generate AI Diet Plan"}
                </Button>
            </Box>

            {/* =================================================
                ERROR
            ================================================= */}

            {error && (
                <Alert
                    severity="error"
                    onClose={() =>
                        setError("")
                    }
                    sx={{
                        mb: 3,

                        borderRadius:
                            "14px",

                        backgroundColor:
                            "rgba(239,68,68,0.10)",

                        color:
                            "#FCA5A5",

                        border:
                            "1px solid rgba(239,68,68,0.25)",

                        "& .MuiAlert-icon": {
                            color:
                                colors.danger,
                        },
                    }}
                >
                    {error}
                </Alert>
            )}

            {/* =================================================
                NO PLAN
            ================================================= */}

            {!dietPlan && !generating && (
                <Paper
                    elevation={0}
                    sx={{
                        p: {
                            xs: 4,
                            md: 6,
                        },

                        borderRadius: "20px",

                        backgroundColor:
                            colors.card,

                        border:
                            "1px solid rgba(148,163,184,0.10)",

                        textAlign: "center",
                    }}
                >
                    <AutoAwesomeIcon
                        sx={{
                            fontSize: 55,
                            color:
                                colors.primary,
                            mb: 2,
                        }}
                    />

                    <Typography
                        sx={{
                            color: colors.text,
                            fontSize: 22,
                            fontWeight: 700,
                            mb: 1,
                        }}
                    >
                        No Diet Plan Yet
                    </Typography>

                    <Typography
                        sx={{
                            color: colors.muted,
                            fontSize: 14,
                            maxWidth: 550,
                            mx: "auto",
                            mb: 3,
                            lineHeight: 1.7,
                        }}
                    >
                        Generate a personalized
                        AI diet plan based on
                        your fitness goals,
                        nutrition requirements
                        and profile.
                    </Typography>

                    <Button
                        variant="contained"
                        onClick={
                            generateDietPlan
                        }
                        disabled={
                            generating
                        }
                        startIcon={
                            generating ? (
                                <CircularProgress
                                    size={18}
                                    sx={{
                                        color:
                                            "#fff",
                                    }}
                                />
                            ) : (
                                <AutoAwesomeIcon />
                            )
                        }
                        sx={{
                            py: 1.3,
                            px: 3,

                            borderRadius:
                                "12px",

                            textTransform:
                                "none",

                            fontWeight: 700,

                            background:
                                "linear-gradient(135deg, #8B5CF6, #06B6D4)",
                        }}
                    >
                        {generating
                            ? "Generating..."
                            : "Generate AI Diet Plan"}
                    </Button>
                </Paper>
            )}

            {/* =================================================
                GENERATING
            ================================================= */}

            {generating && (
                <Paper
                    elevation={0}
                    sx={{
                        p: 5,

                        mb: 3,

                        borderRadius:
                            "20px",

                        background:
                            "linear-gradient(135deg, rgba(139,92,246,0.12), rgba(6,182,212,0.08))",

                        border:
                            "1px solid rgba(139,92,246,0.20)",

                        textAlign:
                            "center",
                    }}
                >
                    <CircularProgress
                        size={45}
                        sx={{
                            color:
                                colors.primary,
                            mb: 2,
                        }}
                    />

                    <Typography
                        sx={{
                            color:
                                colors.text,

                            fontSize: 20,

                            fontWeight: 700,
                        }}
                    >
                        Creating Your Diet Plan
                    </Typography>

                    <Typography
                        sx={{
                            color:
                                colors.muted,

                            fontSize: 14,

                            mt: 1,
                        }}
                    >
                        AI is preparing your
                        personalized meals...
                    </Typography>
                </Paper>
            )}

            {/* =================================================
                PLAN CONTENT
            ================================================= */}

            {dietPlan && (
                <>
                    {/* =================================================
                        NUTRITION STATS
                    ================================================= */}

                    <Grid
                        container
                        spacing={2}
                        sx={{ mb: 3 }}
                    >
                        {/* CALORIES */}

                        <Grid
                            size={{
                                xs: 12,
                                sm: 6,
                                lg: 3,
                            }}
                        >
                            <NutritionCard
                                title="Daily Calories"
                                value={`${dietPlan.daily_calories || 0}`}
                                subtitle="kcal per day"
                                color={
                                    colors.warning
                                }
                                icon={
                                    <LocalFireDepartmentIcon />
                                }
                            />
                        </Grid>

                        {/* PROTEIN */}

                        <Grid
                            size={{
                                xs: 12,
                                sm: 6,
                                lg: 3,
                            }}
                        >
                            <NutritionCard
                                title="Protein"
                                value={`${dietPlan.protein || 0}g`}
                                subtitle="daily target"
                                color={
                                    colors.primary
                                }
                                icon={
                                    <FitnessCenterIcon />
                                }
                            />
                        </Grid>

                        {/* CARBS */}

                        <Grid
                            size={{
                                xs: 12,
                                sm: 6,
                                lg: 3,
                            }}
                        >
                            <NutritionCard
                                title="Carbohydrates"
                                value={`${dietPlan.carbs || 0}g`}
                                subtitle="daily target"
                                color={
                                    colors.secondary
                                }
                                icon={
                                    <GrainIcon />
                                }
                            />
                        </Grid>

                        {/* FATS */}

                        <Grid
                            size={{
                                xs: 12,
                                sm: 6,
                                lg: 3,
                            }}
                        >
                            <NutritionCard
                                title="Fats"
                                value={`${dietPlan.fats || 0}g`}
                                subtitle="daily target"
                                color={
                                    colors.success
                                }
                                icon={
                                    <WaterDropIcon />
                                }
                            />
                        </Grid>
                    </Grid>

                    {/* =================================================
                        PLAN INFORMATION
                    ================================================= */}

                    <Paper
                        elevation={0}
                        sx={{
                            p: {
                                xs: 2.5,
                                md: 3,
                            },

                            mb: 3,

                            borderRadius:
                                "20px",

                            background:
                                "linear-gradient(135deg, rgba(139,92,246,0.16), rgba(6,182,212,0.08))",

                            border:
                                "1px solid rgba(139,92,246,0.25)",
                        }}
                    >
                        <Stack
                            direction={{
                                xs: "column",
                                md: "row",
                            }}
                            justifyContent={
                                "space-between"
                            }
                            alignItems={{
                                xs: "flex-start",
                                md: "center",
                            }}
                            spacing={2}
                        >
                            <Box>
                                <Typography
                                    sx={{
                                        color:
                                            colors.text,

                                        fontSize: 21,

                                        fontWeight: 700,
                                    }}
                                >
                                    {dietPlan.title ||
                                        "Personalized Diet Plan"}
                                </Typography>

                                <Typography
                                    sx={{
                                        color:
                                            colors.muted,

                                        fontSize: 14,

                                        mt: 0.6,

                                        lineHeight: 1.6,
                                    }}
                                >
                                    {planData.description ||
                                        "A personalized nutrition plan designed around your fitness goal."}
                                </Typography>
                            </Box>

                            <Chip
                                icon={
                                    <AutoAwesomeIcon />
                                }
                                label={
                                    dietPlan.is_ai_generated
                                        ? "AI Generated"
                                        : "Custom Plan"
                                }
                                sx={{
                                    color:
                                        dietPlan.is_ai_generated
                                            ? colors.primary
                                            : colors.secondary,

                                    backgroundColor:
                                        dietPlan.is_ai_generated
                                            ? "rgba(139,92,246,0.12)"
                                            : "rgba(6,182,212,0.12)",

                                    border:
                                        dietPlan.is_ai_generated
                                            ? "1px solid rgba(139,92,246,0.25)"
                                            : "1px solid rgba(6,182,212,0.25)",
                                }}
                            />
                        </Stack>
                    </Paper>

                    {/* =================================================
                        MEALS
                    ================================================= */}

                    <Typography
                        sx={{
                            color:
                                colors.text,

                            fontSize: 20,

                            fontWeight: 700,

                            mb: 2,
                        }}
                    >
                        Today's Meals
                    </Typography>

                    {meals.length > 0 ? (
                        <Stack spacing={2}>
                            {meals.map(
                                (
                                    meal,
                                    index
                                ) => (
                                    <MealCard
                                        key={
                                            meal?.id ||
                                            index
                                        }
                                        meal={meal}
                                        index={
                                            index
                                        }
                                    />
                                )
                            )}
                        </Stack>
                    ) : (
                        <Paper
                            elevation={0}
                            sx={{
                                p: 4,

                                borderRadius:
                                    "18px",

                                backgroundColor:
                                    colors.card,

                                border:
                                    "1px solid rgba(148,163,184,0.10)",

                                textAlign:
                                    "center",
                            }}
                        >
                            <RestaurantIcon
                                sx={{
                                    fontSize: 45,

                                    color:
                                        colors.primary,

                                    mb: 1,
                                }}
                            />

                            <Typography
                                sx={{
                                    color:
                                        colors.text,

                                    fontWeight: 600,
                                }}
                            >
                                No meals found
                            </Typography>

                            <Typography
                                sx={{
                                    color:
                                        colors.muted,

                                    fontSize: 13,

                                    mt: 0.5,
                                }}
                            >
                                Meals will appear
                                here when your
                                AI diet plan is
                                generated.
                            </Typography>
                        </Paper>
                    )}
                </>
            )}
        </Box>
    );
}