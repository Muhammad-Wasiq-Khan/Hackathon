// import React from "react";
// import {
//     Box,
//     Typography,
//     Paper,
//     Grid,
//     LinearProgress,
//     Button,
//     Avatar,
//     Stack,
// } from "@mui/material";

// import MonitorWeightIcon from "@mui/icons-material/MonitorWeight";
// import LocalFireDepartmentIcon from "@mui/icons-material/LocalFireDepartment";
// import WaterDropIcon from "@mui/icons-material/WaterDrop";
// import FitnessCenterIcon from "@mui/icons-material/FitnessCenter";
// import BedtimeIcon from "@mui/icons-material/Bedtime";
// import RestaurantIcon from "@mui/icons-material/Restaurant";
// import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
// import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";

// const colors = {
//     background: "#07111F",
//     card: "#0F1B2D",
//     primary: "#8B5CF6",
//     secondary: "#06B6D4",
//     success: "#22C55E",
//     warning: "#F59E0B",
//     danger: "#EF4444",
//     text: "#F8FAFC",
//     muted: "#94A3B8",
// };

// const StatCard = ({
//     icon,
//     title,
//     value,
//     subtitle,
//     iconColor,
// }) => {
//     return (
//         <Paper
//             elevation={0}
//             sx={{
//                 p: 2.5,
//                 height: "100%",
//                 borderRadius: "18px",
//                 backgroundColor: colors.card,
//                 border: "1px solid rgba(148, 163, 184, 0.10)",
//                 transition: "all 0.25s ease",

//                 "&:hover": {
//                     transform: "translateY(-3px)",
//                     borderColor: `${iconColor}55`,
//                     boxShadow: `0 10px 35px ${iconColor}15`,
//                 },
//             }}
//         >
//             <Stack
//                 direction="row"
//                 justifyContent="space-between"
//                 alignItems="flex-start"
//             >
//                 <Box>
//                     <Typography
//                         sx={{
//                             color: colors.muted,
//                             fontSize: 13,
//                             mb: 1,
//                         }}
//                     >
//                         {title}
//                     </Typography>

//                     <Typography
//                         sx={{
//                             color: colors.text,
//                             fontSize: 25,
//                             fontWeight: 700,
//                             letterSpacing: "-0.03em",
//                         }}
//                     >
//                         {value}
//                     </Typography>

//                     <Typography
//                         sx={{
//                             color: colors.muted,
//                             fontSize: 12,
//                             mt: 0.5,
//                         }}
//                     >
//                         {subtitle}
//                     </Typography>
//                 </Box>

//                 <Box
//                     sx={{
//                         width: 44,
//                         height: 44,
//                         borderRadius: "13px",
//                         display: "flex",
//                         alignItems: "center",
//                         justifyContent: "center",
//                         color: iconColor,
//                         backgroundColor: `${iconColor}15`,
//                     }}
//                 >
//                     {icon}
//                 </Box>
//             </Stack>
//         </Paper>
//     );
// };

// const ProgressRow = ({
//     icon,
//     label,
//     value,
//     progress,
//     color,
// }) => {
//     return (
//         <Box sx={{ mb: 2.5 }}>
//             <Stack
//                 direction="row"
//                 justifyContent="space-between"
//                 sx={{ mb: 0.8 }}
//             >
//                 <Stack
//                     direction="row"
//                     alignItems="center"
//                     spacing={1}
//                 >
//                     <Box sx={{ color }}>{icon}</Box>

//                     <Typography
//                         sx={{
//                             color: colors.text,
//                             fontSize: 14,
//                         }}
//                     >
//                         {label}
//                     </Typography>
//                 </Stack>

//                 <Typography
//                     sx={{
//                         color: colors.muted,
//                         fontSize: 13,
//                     }}
//                 >
//                     {value}
//                 </Typography>
//             </Stack>

//             <LinearProgress
//                 variant="determinate"
//                 value={progress}
//                 sx={{
//                     height: 7,
//                     borderRadius: 10,
//                     backgroundColor: "rgba(148, 163, 184, 0.10)",

//                     "& .MuiLinearProgress-bar": {
//                         borderRadius: 10,
//                         backgroundColor: color,
//                     },
//                 }}
//             />
//         </Box>
//     );
// };

// export default function UserDashboard() {
//     return (
//         <Box
//             sx={{
//                 minHeight: "calc(100vh - 70px)",
//                 backgroundColor: colors.background,
//                 px: {
//                     xs: 2,
//                     sm: 3,
//                     md: 5,
//                 },
//                 py: {
//                     xs: 3,
//                     md: 4,
//                 },
//             }}
//         >

//             {/* Header */}

//             <Box sx={{ mb: 4 }}>
//                 <Typography
//                     sx={{
//                         color: colors.text,
//                         fontSize: {
//                             xs: 25,
//                             md: 32,
//                         },
//                         fontWeight: 700,
//                         letterSpacing: "-0.04em",
//                     }}
//                 >
//                     Good Morning, User 👋
//                 </Typography>

//                 <Typography
//                     sx={{
//                         color: colors.muted,
//                         mt: 0.5,
//                         fontSize: 15,
//                     }}
//                 >
//                     Let's make today count.
//                 </Typography>
//             </Box>


//             {/* Statistics */}

//             <Grid
//                 container
//                 spacing={2}
//                 sx={{ mb: 3 }}
//             >

//                 <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
//                     <StatCard
//                         title="Current Weight"
//                         value="78.5 kg"
//                         subtitle="Goal: 72 kg"
//                         icon={
//                             <MonitorWeightIcon />
//                         }
//                         iconColor={colors.primary}
//                     />
//                 </Grid>

//                 <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
//                     <StatCard
//                         title="Calories"
//                         value="1,240"
//                         subtitle="of 1,800 kcal"
//                         icon={
//                             <LocalFireDepartmentIcon />
//                         }
//                         iconColor={colors.warning}
//                     />
//                 </Grid>

//                 <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
//                     <StatCard
//                         title="Water"
//                         value="1.8 L"
//                         subtitle="of 2.5 L"
//                         icon={
//                             <WaterDropIcon />
//                         }
//                         iconColor={colors.secondary}
//                     />
//                 </Grid>

//                 <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
//                     <StatCard
//                         title="Current Streak"
//                         value="7 Days"
//                         subtitle="Keep it going!"
//                         icon={
//                             <LocalFireDepartmentIcon />
//                         }
//                         iconColor={colors.success}
//                     />
//                 </Grid>

//             </Grid>


//             {/* Main Content */}

//             <Grid
//                 container
//                 spacing={2}
//             >

//                 {/* Today's Progress */}

//                 <Grid size={{ xs: 12, lg: 7 }}>
//                     <Paper
//                         elevation={0}
//                         sx={{
//                             p: {
//                                 xs: 2.5,
//                                 md: 3,
//                             },
//                             height: "100%",
//                             borderRadius: "18px",
//                             backgroundColor: colors.card,
//                             border:
//                                 "1px solid rgba(148, 163, 184, 0.10)",
//                         }}
//                     >
//                         <Typography
//                             sx={{
//                                 color: colors.text,
//                                 fontSize: 18,
//                                 fontWeight: 700,
//                                 mb: 0.5,
//                             }}
//                         >
//                             Today's Progress
//                         </Typography>

//                         <Typography
//                             sx={{
//                                 color: colors.muted,
//                                 fontSize: 13,
//                                 mb: 3,
//                             }}
//                         >
//                             Keep completing your daily goals.
//                         </Typography>

//                         <ProgressRow
//                             icon={<RestaurantIcon fontSize="small" />}
//                             label="Meals"
//                             value="4 / 5"
//                             progress={80}
//                             color={colors.primary}
//                         />

//                         <ProgressRow
//                             icon={<WaterDropIcon fontSize="small" />}
//                             label="Water"
//                             value="1.8 / 2.5 L"
//                             progress={72}
//                             color={colors.secondary}
//                         />

//                         <ProgressRow
//                             icon={
//                                 <FitnessCenterIcon fontSize="small" />
//                             }
//                             label="Workout"
//                             value="Completed"
//                             progress={100}
//                             color={colors.success}
//                         />

//                         <ProgressRow
//                             icon={<BedtimeIcon fontSize="small" />}
//                             label="Sleep"
//                             value="7 / 8 hrs"
//                             progress={87}
//                             color={colors.warning}
//                         />

//                     </Paper>
//                 </Grid>


//                 {/* Workout */}

//                 <Grid size={{ xs: 12, lg: 5 }}>
//                     <Paper
//                         elevation={0}
//                         sx={{
//                             p: 3,
//                             height: "100%",
//                             borderRadius: "18px",
//                             backgroundColor: colors.card,
//                             border:
//                                 "1px solid rgba(148, 163, 184, 0.10)",
//                             position: "relative",
//                             overflow: "hidden",
//                         }}
//                     >

//                         {/* Glow */}

//                         <Box
//                             sx={{
//                                 position: "absolute",
//                                 width: 180,
//                                 height: 180,
//                                 borderRadius: "50%",
//                                 backgroundColor:
//                                     "rgba(139, 92, 246, 0.12)",
//                                 filter: "blur(50px)",
//                                 top: -70,
//                                 right: -70,
//                             }}
//                         />

//                         <Typography
//                             sx={{
//                                 color: colors.muted,
//                                 fontSize: 13,
//                             }}
//                         >
//                             TODAY'S WORKOUT
//                         </Typography>

//                         <Typography
//                             sx={{
//                                 color: colors.text,
//                                 fontSize: 24,
//                                 fontWeight: 700,
//                                 mt: 1,
//                             }}
//                         >
//                             Upper Body
//                         </Typography>

//                         <Typography
//                             sx={{
//                                 color: colors.muted,
//                                 mt: 0.5,
//                             }}
//                         >
//                             Chest • Back • Shoulders
//                         </Typography>

//                         <Stack
//                             direction="row"
//                             spacing={3}
//                             sx={{ mt: 3 }}
//                         >
//                             <Box>
//                                 <Typography
//                                     sx={{
//                                         color: colors.text,
//                                         fontSize: 20,
//                                         fontWeight: 700,
//                                     }}
//                                 >
//                                     45
//                                 </Typography>

//                                 <Typography
//                                     sx={{
//                                         color: colors.muted,
//                                         fontSize: 12,
//                                     }}
//                                 >
//                                     Minutes
//                                 </Typography>
//                             </Box>

//                             <Box>
//                                 <Typography
//                                     sx={{
//                                         color: colors.text,
//                                         fontSize: 20,
//                                         fontWeight: 700,
//                                     }}
//                                 >
//                                     6
//                                 </Typography>

//                                 <Typography
//                                     sx={{
//                                         color: colors.muted,
//                                         fontSize: 12,
//                                     }}
//                                 >
//                                     Exercises
//                                 </Typography>
//                             </Box>
//                         </Stack>

//                         <Button
//                             fullWidth
//                             variant="contained"
//                             endIcon={<ArrowForwardIcon />}
//                             sx={{
//                                 mt: 4,
//                                 py: 1.3,
//                                 borderRadius: "12px",
//                                 textTransform: "none",
//                                 fontWeight: 700,
//                                 background:
//                                     "linear-gradient(135deg, #8B5CF6, #06B6D4)",

//                                 boxShadow:
//                                     "0 8px 25px rgba(139, 92, 246, 0.2)",

//                                 "&:hover": {
//                                     background:
//                                         "linear-gradient(135deg, #7C3AED, #0891B2)",
//                                 },
//                             }}
//                         >
//                             Start Workout
//                         </Button>

//                     </Paper>
//                 </Grid>


//                 {/* AI Coach */}

//                 <Grid size={{ xs: 12 }}>
//                     <Paper
//                         elevation={0}
//                         sx={{
//                             p: {
//                                 xs: 2.5,
//                                 md: 3,
//                             },
//                             borderRadius: "20px",
//                             position: "relative",
//                             overflow: "hidden",

//                             background:
//                                 "linear-gradient(135deg, rgba(139, 92, 246, 0.16), rgba(6, 182, 212, 0.10))",

//                             border:
//                                 "1px solid rgba(139, 92, 246, 0.25)",
//                         }}
//                     >

//                         <Box
//                             sx={{
//                                 position: "absolute",
//                                 width: 250,
//                                 height: 250,
//                                 borderRadius: "50%",
//                                 backgroundColor:
//                                     "rgba(139, 92, 246, 0.12)",
//                                 filter: "blur(70px)",
//                                 right: -80,
//                                 top: -100,
//                             }}
//                         />

//                         <Stack
//                             direction={{
//                                 xs: "column",
//                                 md: "row",
//                             }}
//                             alignItems={{
//                                 xs: "flex-start",
//                                 md: "center",
//                             }}
//                             justifyContent="space-between"
//                             spacing={2}
//                         >

//                             <Stack
//                                 direction="row"
//                                 spacing={2}
//                                 alignItems="center"
//                             >

//                                 <Avatar
//                                     sx={{
//                                         width: 52,
//                                         height: 52,
//                                         background:
//                                             "linear-gradient(135deg, #8B5CF6, #06B6D4)",
//                                         color: "#fff",
//                                     }}
//                                 >
//                                     <AutoAwesomeIcon />
//                                 </Avatar>

//                                 <Box>
//                                     <Typography
//                                         sx={{
//                                             color: colors.text,
//                                             fontSize: 18,
//                                             fontWeight: 700,
//                                         }}
//                                     >
//                                         AI Fitness Coach
//                                     </Typography>

//                                     <Typography
//                                         sx={{
//                                             color: colors.muted,
//                                             fontSize: 13,
//                                             mt: 0.3,
//                                         }}
//                                     >
//                                         Ready to help you reach
//                                         today's goal.
//                                     </Typography>
//                                 </Box>

//                             </Stack>

//                             <Button
//                                 variant="outlined"
//                                 endIcon={<ArrowForwardIcon />}
//                                 sx={{
//                                     borderColor:
//                                         "rgba(139, 92, 246, 0.5)",
//                                     color: colors.text,
//                                     borderRadius: "12px",
//                                     textTransform: "none",

//                                     "&:hover": {
//                                         borderColor:
//                                             colors.primary,
//                                         backgroundColor:
//                                             "rgba(139, 92, 246, 0.1)",
//                                     },
//                                 }}
//                             >
//                                 Ask AI Coach
//                             </Button>

//                         </Stack>

//                     </Paper>
//                 </Grid>

//             </Grid>

//         </Box>
//     );
// }

import React, { useEffect, useState } from "react";

import {
    Box,
    Typography,
    Paper,
    Grid,
    LinearProgress,
    Button,
    Avatar,
    Stack,
    CircularProgress,
} from "@mui/material";

import MonitorWeightIcon from "@mui/icons-material/MonitorWeight";
import LocalFireDepartmentIcon from "@mui/icons-material/LocalFireDepartment";
import WaterDropIcon from "@mui/icons-material/WaterDrop";
import FitnessCenterIcon from "@mui/icons-material/FitnessCenter";
import BedtimeIcon from "@mui/icons-material/Bedtime";
import RestaurantIcon from "@mui/icons-material/Restaurant";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";

import { supabase } from "../../config/supabase-config";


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
// STAT CARD
// =====================================================

const StatCard = ({
    icon,
    title,
    value,
    subtitle,
    iconColor,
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
                    borderColor: `${iconColor}55`,
                    boxShadow: `0 10px 35px ${iconColor}15`,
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
                            letterSpacing: "-0.03em",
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
                        color: iconColor,
                        backgroundColor: `${iconColor}15`,
                    }}
                >
                    {icon}
                </Box>

            </Stack>

        </Paper>
    );
};


// =====================================================
// PROGRESS ROW
// =====================================================

const ProgressRow = ({
    icon,
    label,
    value,
    progress,
    color,
}) => {

    return (
        <Box sx={{ mb: 2.5 }}>

            <Stack
                direction="row"
                justifyContent="space-between"
                sx={{ mb: 0.8 }}
            >

                <Stack
                    direction="row"
                    spacing={1}
                    alignItems="center"
                    sx={{ color }}
                >

                    {icon}

                    <Typography
                        sx={{
                            color: colors.text,
                            fontSize: 14,
                        }}
                    >
                        {label}
                    </Typography>

                </Stack>


                <Typography
                    sx={{
                        color: colors.muted,
                        fontSize: 13,
                    }}
                >
                    {value}
                </Typography>

            </Stack>


            <LinearProgress
                variant="determinate"
                value={progress}
                sx={{
                    height: 7,
                    borderRadius: 10,
                    backgroundColor:
                        "rgba(148, 163, 184, 0.10)",

                    "& .MuiLinearProgress-bar": {
                        borderRadius: 10,
                        backgroundColor: color,
                    },
                }}
            />

        </Box>
    );
};


// =====================================================
// DASHBOARD
// =====================================================

export default function UserDashboard() {

    // =================================================
    // STATES
    // =================================================

    const [profile, setProfile] = useState(null);
    const [goal, setGoal] = useState(null);
    const [progress, setProgress] = useState(null);
    const [habits, setHabits] = useState(null);
    const [dietPlan, setDietPlan] = useState(null);
    const [workoutPlan, setWorkoutPlan] = useState(null);

    const [loading, setLoading] = useState(true);


    // =================================================
    // FETCH DASHBOARD DATA
    // =================================================

    const getDashboardData = async () => {

        try {

            // -----------------------------------------
            // CURRENT LOGGED-IN USER
            // -----------------------------------------

            const {
                data: {
                    user,
                },
                error: authError,
            } = await supabase.auth.getUser();


            if (authError) {
                throw authError;
            }


            if (!user) {

                console.log(
                    "No logged-in user found"
                );

                return;
            }


            console.log(
                "Logged-in user:",
                user.id
            );


            // -----------------------------------------
            // PROFILE
            // -----------------------------------------

            const {
                data: profileData,
                error: profileError,
            } = await supabase
                .from("profiles")
                .select("*")
                .eq("id", user.id)
                .single();


            if (profileError) {

                console.error(
                    "Profile error:",
                    profileError
                );

            }


            // -----------------------------------------
            // GOAL
            // -----------------------------------------

            const {
                data: goalData,
                error: goalError,
            } = await supabase
                .from("goals")
                .select("*")
                .eq("user_id", user.id)
                .order("created_at", {
                    ascending: false,
                })
                .limit(1)
                .maybeSingle();


            if (goalError) {

                console.error(
                    "Goal error:",
                    goalError
                );

            }


            // -----------------------------------------
            // PROGRESS
            // -----------------------------------------

            const {
                data: progressData,
                error: progressError,
            } = await supabase
                .from("progress")
                .select("*")
                .eq("user_id", user.id)
                .order("recorded_at", {
                    ascending: false,
                })
                .limit(1)
                .maybeSingle();


            if (progressError) {

                console.error(
                    "Progress error:",
                    progressError
                );

            }


            // -----------------------------------------
            // TODAY'S DATE
            // -----------------------------------------

            const today =
                new Date()
                    .toISOString()
                    .split("T")[0];


            // -----------------------------------------
            // TODAY'S HABITS
            // -----------------------------------------

            const {
                data: habitsData,
                error: habitsError,
            } = await supabase
                .from("daily_habits")
                .select("*")
                .eq("user_id", user.id)
                .eq("date", today)
                .maybeSingle();


            if (habitsError) {

                console.error(
                    "Habits error:",
                    habitsError
                );

            }


            // -----------------------------------------
            // DIET PLAN
            // -----------------------------------------

            const {
                data: dietData,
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

                console.error(
                    "Diet plan error:",
                    dietError
                );

            }


            // -----------------------------------------
            // WORKOUT PLAN
            // -----------------------------------------

            const {
                data: workoutData,
                error: workoutError,
            } = await supabase
                .from("workout_plans")
                .select("*")
                .eq("user_id", user.id)
                .eq("is_active", true)
                .order("created_at", {
                    ascending: false,
                })
                .limit(1)
                .maybeSingle();


            if (workoutError) {

                console.error(
                    "Workout plan error:",
                    workoutError
                );

            }


            // -----------------------------------------
            // SET STATES
            // -----------------------------------------

            setProfile(profileData);
            setGoal(goalData);
            setProgress(progressData);
            setHabits(habitsData);
            setDietPlan(dietData);
            setWorkoutPlan(workoutData);


        } catch (error) {

            console.error(
                "Dashboard error:",
                error
            );

        } finally {

            setLoading(false);

        }
    };


    // =================================================
    // LOAD DATA WHEN DASHBOARD OPENS
    // =================================================

    useEffect(() => {

        getDashboardData();

    }, []);


    // =================================================
    // LOADING SCREEN
    // =================================================

    if (loading) {

        return (
            <Box
                sx={{
                    minHeight: "calc(100vh - 70px)",
                    backgroundColor:
                        colors.background,

                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                }}
            >

                <CircularProgress
                    sx={{
                        color: colors.primary,
                    }}
                />

            </Box>
        );
    }


    // =================================================
    // DASHBOARD UI
    // =================================================

    return (

        <Box
            sx={{
                minHeight: "calc(100vh - 70px)",
                backgroundColor: colors.background,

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

            <Box sx={{ mb: 4 }}>

                <Typography
                    sx={{
                        color: colors.text,
                        fontSize: {
                            xs: 25,
                            md: 32,
                        },
                        fontWeight: 700,
                        letterSpacing: "-0.04em",
                    }}
                >
                    Good Morning,{" "}
                    {profile?.full_name || "User"} 👋
                </Typography>


                <Typography
                    sx={{
                        color: colors.muted,
                        mt: 0.5,
                        fontSize: 15,
                    }}
                >
                    Let's make today count.
                </Typography>

            </Box>


            {/* =================================================
                STATISTICS
            ================================================= */}

            <Grid
                container
                spacing={2}
                sx={{ mb: 3 }}
            >

                {/* WEIGHT */}

                <Grid
                    size={{
                        xs: 12,
                        sm: 6,
                        lg: 3,
                    }}
                >

                    <StatCard
                        title="Current Weight"

                        value={
                            profile?.weight
                                ? `${profile.weight} kg`
                                : "—"
                        }

                        subtitle={
                            goal?.target_weight
                                ? `Goal: ${goal.target_weight} kg`
                                : "No target set"
                        }

                        icon={
                            <MonitorWeightIcon />
                        }

                        iconColor={
                            colors.primary
                        }
                    />

                </Grid>


                {/* CALORIES */}

                <Grid
                    size={{
                        xs: 12,
                        sm: 6,
                        lg: 3,
                    }}
                >

                    <StatCard
                        title="Calories"

                        value={
                            dietPlan?.daily_calories
                                ? `${dietPlan.daily_calories}`
                                : "—"
                        }

                        subtitle={
                            dietPlan?.daily_calories
                                ? "Daily target"
                                : "No diet plan"
                        }

                        icon={
                            <LocalFireDepartmentIcon />
                        }

                        iconColor={
                            colors.warning
                        }
                    />

                </Grid>


                {/* WATER */}

                <Grid
                    size={{
                        xs: 12,
                        sm: 6,
                        lg: 3,
                    }}
                >

                    <StatCard
                        title="Water"

                        value={
                            habits?.water_glasses != null
                                ? `${(
                                    habits.water_glasses * 0.25
                                ).toFixed(1)} L`
                                : "0 L"
                        }

                        subtitle="of 2.5 L"

                        icon={
                            <WaterDropIcon />
                        }

                        iconColor={
                            colors.secondary
                        }
                    />

                </Grid>


                {/* STREAK */}

                <Grid
                    size={{
                        xs: 12,
                        sm: 6,
                        lg: 3,
                    }}
                >

                    <StatCard
                        title="Current Streak"

                        value="7 Days"

                        subtitle="Keep it going!"

                        icon={
                            <LocalFireDepartmentIcon />
                        }

                        iconColor={
                            colors.success
                        }
                    />

                </Grid>

            </Grid>


            {/* =================================================
                MAIN CONTENT
            ================================================= */}

            <Grid
                container
                spacing={2}
            >

                {/* =================================================
                    TODAY'S PROGRESS
                ================================================= */}

                <Grid
                    size={{
                        xs: 12,
                        lg: 7,
                    }}
                >

                    <Paper
                        elevation={0}
                        sx={{
                            p: {
                                xs: 2.5,
                                md: 3,
                            },

                            height: "100%",

                            borderRadius: "18px",

                            backgroundColor:
                                colors.card,

                            border:
                                "1px solid rgba(148, 163, 184, 0.10)",
                        }}
                    >

                        <Typography
                            sx={{
                                color: colors.text,
                                fontSize: 18,
                                fontWeight: 700,
                                mb: 0.5,
                            }}
                        >
                            Today's Progress
                        </Typography>


                        <Typography
                            sx={{
                                color: colors.muted,
                                fontSize: 13,
                                mb: 3,
                            }}
                        >
                            Keep completing your daily goals.
                        </Typography>


                        {/* MEALS */}

                        <ProgressRow
                            icon={
                                <RestaurantIcon
                                    fontSize="small"
                                />
                            }

                            label="Meals"

                            value={
                                habits?.meals_completed
                                    ? "Completed"
                                    : "Not completed"
                            }

                            progress={
                                habits?.meals_completed
                                    ? 100
                                    : 0
                            }

                            color={
                                colors.primary
                            }
                        />


                        {/* WATER */}

                        <ProgressRow
                            icon={
                                <WaterDropIcon
                                    fontSize="small"
                                />
                            }

                            label="Water"

                            value={
                                habits?.water_glasses != null
                                    ? `${habits.water_glasses} / 10 glasses`
                                    : "0 / 10 glasses"
                            }

                            progress={
                                habits?.water_glasses
                                    ? Math.min(
                                        (habits.water_glasses / 10) * 100,
                                        100
                                    )
                                    : 0
                            }

                            color={
                                colors.secondary
                            }
                        />


                        {/* WORKOUT */}

                        <ProgressRow
                            icon={
                                <FitnessCenterIcon
                                    fontSize="small"
                                />
                            }

                            label="Workout"

                            value={
                                habits?.workout_completed
                                    ? "Completed"
                                    : "Not completed"
                            }

                            progress={
                                habits?.workout_completed
                                    ? 100
                                    : 0
                            }

                            color={
                                colors.success
                            }
                        />


                        {/* SLEEP */}

                        <ProgressRow
                            icon={
                                <BedtimeIcon
                                    fontSize="small"
                                />
                            }

                            label="Sleep"

                            value={
                                habits?.sleep_hours != null
                                    ? `${habits.sleep_hours} / 8 hrs`
                                    : "0 / 8 hrs"
                            }

                            progress={
                                habits?.sleep_hours
                                    ? Math.min(
                                        (habits.sleep_hours / 8) * 100,
                                        100
                                    )
                                    : 0
                            }

                            color={
                                colors.warning
                            }
                        />

                    </Paper>

                </Grid>


                {/* =================================================
                    WORKOUT
                ================================================= */}

                <Grid
                    size={{
                        xs: 12,
                        lg: 5,
                    }}
                >

                    <Paper
                        elevation={0}
                        sx={{
                            p: 3,
                            height: "100%",
                            borderRadius: "18px",
                            backgroundColor:
                                colors.card,

                            border:
                                "1px solid rgba(148, 163, 184, 0.10)",

                            position: "relative",
                            overflow: "hidden",
                        }}
                    >

                        {/* Glow */}

                        <Box
                            sx={{
                                position: "absolute",
                                width: 180,
                                height: 180,
                                borderRadius: "50%",

                                backgroundColor:
                                    "rgba(139, 92, 246, 0.12)",

                                filter: "blur(50px)",

                                top: -70,
                                right: -70,
                            }}
                        />


                        <Typography
                            sx={{
                                color: colors.muted,
                                fontSize: 13,
                            }}
                        >
                            TODAY'S WORKOUT
                        </Typography>


                        <Typography
                            sx={{
                                color: colors.text,
                                fontSize: 24,
                                fontWeight: 700,
                                mt: 1,
                            }}
                        >
                            {workoutPlan?.title ||
                                "No Workout Plan"}
                        </Typography>


                        <Typography
                            sx={{
                                color: colors.muted,
                                mt: 0.5,
                            }}
                        >
                            {workoutPlan?.workout_type
                                ? `${workoutPlan.workout_type
                                    .charAt(0)
                                    .toUpperCase()}${workoutPlan.workout_type.slice(1)} workout`
                                : "Your workout will appear here"}
                        </Typography>


                        <Stack
                            direction="row"
                            spacing={3}
                            sx={{ mt: 3 }}
                        >

                            <Box>

                                <Typography
                                    sx={{
                                        color: colors.text,
                                        fontSize: 20,
                                        fontWeight: 700,
                                    }}
                                >
                                    —
                                </Typography>

                                <Typography
                                    sx={{
                                        color: colors.muted,
                                        fontSize: 12,
                                    }}
                                >
                                    Minutes
                                </Typography>

                            </Box>


                            <Box>

                                <Typography
                                    sx={{
                                        color: colors.text,
                                        fontSize: 20,
                                        fontWeight: 700,
                                    }}
                                >
                                    —
                                </Typography>

                                <Typography
                                    sx={{
                                        color: colors.muted,
                                        fontSize: 12,
                                    }}
                                >
                                    Exercises
                                </Typography>

                            </Box>

                        </Stack>


                        <Button
                            fullWidth
                            variant="contained"
                            endIcon={
                                <ArrowForwardIcon />
                            }

                            disabled={!workoutPlan}

                            sx={{
                                mt: 4,
                                py: 1.3,
                                borderRadius: "12px",
                                textTransform: "none",
                                fontWeight: 700,

                                background:
                                    "linear-gradient(135deg, #8B5CF6, #06B6D4)",

                                boxShadow:
                                    "0 8px 25px rgba(139, 92, 246, 0.2)",

                                "&:hover": {
                                    background:
                                        "linear-gradient(135deg, #7C3AED, #0891B2)",
                                },
                            }}
                        >
                            Start Workout
                        </Button>

                    </Paper>

                </Grid>


                {/* =================================================
                    AI COACH
                ================================================= */}

                <Grid
                    size={{
                        xs: 12,
                    }}
                >

                    <Paper
                        elevation={0}
                        sx={{
                            p: {
                                xs: 2.5,
                                md: 3,
                            },

                            borderRadius: "20px",

                            position: "relative",
                            overflow: "hidden",

                            background:
                                "linear-gradient(135deg, rgba(139, 92, 246, 0.16), rgba(6, 182, 212, 0.10))",

                            border:
                                "1px solid rgba(139, 92, 246, 0.25)",
                        }}
                    >

                        <Box
                            sx={{
                                position: "absolute",
                                width: 250,
                                height: 250,
                                borderRadius: "50%",

                                backgroundColor:
                                    "rgba(139, 92, 246, 0.12)",

                                filter: "blur(70px)",

                                right: -80,
                                top: -100,
                            }}
                        />


                        <Stack
                            direction={{
                                xs: "column",
                                md: "row",
                            }}

                            alignItems={{
                                xs: "flex-start",
                                md: "center",
                            }}

                            justifyContent="space-between"

                            spacing={2}
                        >

                            <Stack
                                direction="row"
                                spacing={2}
                                alignItems="center"
                            >

                                <Avatar
                                    sx={{
                                        width: 52,
                                        height: 52,

                                        background:
                                            "linear-gradient(135deg, #8B5CF6, #06B6D4)",

                                        color: "#fff",
                                    }}
                                >
                                    <AutoAwesomeIcon />
                                </Avatar>


                                <Box>

                                    <Typography
                                        sx={{
                                            color: colors.text,
                                            fontSize: 18,
                                            fontWeight: 700,
                                        }}
                                    >
                                        AI Fitness Coach
                                    </Typography>


                                    <Typography
                                        sx={{
                                            color: colors.muted,
                                            fontSize: 13,
                                            mt: 0.3,
                                        }}
                                    >
                                        Ready to help you reach
                                        today's goal.
                                    </Typography>

                                </Box>

                            </Stack>


                            <Button
                                variant="outlined"
                                endIcon={
                                    <ArrowForwardIcon />
                                }

                                sx={{
                                    borderColor:
                                        "rgba(139, 92, 246, 0.5)",

                                    color: colors.text,

                                    borderRadius: "12px",

                                    textTransform: "none",

                                    "&:hover": {
                                        borderColor:
                                            colors.primary,

                                        backgroundColor:
                                            "rgba(139, 92, 246, 0.1)",
                                    },
                                }}
                            >
                                Ask AI Coach
                            </Button>

                        </Stack>

                    </Paper>

                </Grid>

            </Grid>

        </Box>
    );
}