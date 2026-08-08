import React, { useEffect, useState } from "react";

import {
    Box,
    Typography,
    Paper,
    Grid,
    Stack,
    CircularProgress,
} from "@mui/material";

import PeopleIcon from "@mui/icons-material/People";
import PersonIcon from "@mui/icons-material/Person";
import RestaurantIcon from "@mui/icons-material/Restaurant";
import FitnessCenterIcon from "@mui/icons-material/FitnessCenter";
import SmartToyIcon from "@mui/icons-material/SmartToy";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";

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
    title,
    value,
    subtitle,
    icon,
    color,
}) => {

    return (
        <Paper
            elevation={0}
            sx={{
                p: 2.5,
                height: "100%",

                borderRadius: "18px",

                backgroundColor:
                    colors.card,

                border:
                    "1px solid rgba(148, 163, 184, 0.10)",

                transition:
                    "all 0.25s ease",

                "&:hover": {
                    transform:
                        "translateY(-3px)",

                    borderColor:
                        `${color}55`,

                    boxShadow:
                        `0 10px 35px ${color}15`,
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
                            color:
                                colors.muted,

                            fontSize: 13,

                            mb: 1,
                        }}
                    >
                        {title}
                    </Typography>


                    <Typography
                        sx={{
                            color:
                                colors.text,

                            fontSize: 28,

                            fontWeight: 700,

                            letterSpacing:
                                "-0.03em",
                        }}
                    >
                        {value}
                    </Typography>


                    <Typography
                        sx={{
                            color:
                                colors.muted,

                            fontSize: 12,

                            mt: 0.5,
                        }}
                    >
                        {subtitle}
                    </Typography>

                </Box>


                <Box
                    sx={{
                        width: 46,
                        height: 46,

                        borderRadius:
                            "14px",

                        display: "flex",

                        alignItems:
                            "center",

                        justifyContent:
                            "center",

                        color: color,

                        backgroundColor:
                            `${color}15`,
                    }}
                >
                    {icon}
                </Box>

            </Stack>

        </Paper>
    );
};


// =====================================================
// ADMIN DASHBOARD
// =====================================================

export default function AdminDashboard() {
useEffect(() => {
    getStats();
}, []);
    const [stats, setStats] = useState({
        users: 0,
        activeUsers: 0,
        dietPlans: 0,
        workoutPlans: 0,
    });

    const [loading, setLoading] =
        useState(true);


    // =================================================
    // FETCH ADMIN STATS
    // =================================================
    const getStats = async () => {
        try {
            setLoading(true);

            const {
                count: usersCount,
                error: usersError,
            } = await supabase
                .from("profiles")
                .select("*", {
                    count: "exact",
                    head: true,
                });

            if (usersError) {
                console.error("Users:", usersError);
            }

            const {
                count: dietCount,
                error: dietError,
            } = await supabase
                .from("diet_plans")
                .select("*", {
                    count: "exact",
                    head: true,
                });

            if (dietError) {
                console.error("Diet plans:", dietError);
            }

            const {
                count: workoutCount,
                error: workoutError,
            } = await supabase
                .from("workout_plans")
                .select("*", {
                    count: "exact",
                    head: true,
                });

            if (workoutError) {
                console.error("Workout plans:", workoutError);
            }

            setStats({
                users: usersCount || 0,
                activeUsers: 0,
                dietPlans: dietCount || 0,
                workoutPlans: workoutCount || 0,
            });

        } catch (error) {
            console.error(
                "Admin dashboard error:",
                error
            );
        } finally {
            setLoading(false);
        }
    };
    // const getStats = async () => {

    //     try {

    //         setLoading(true);


    //         // -----------------------------------------
    //         // TOTAL USERS
    //         // -----------------------------------------

    //         const {
    //             count: usersCount,
    //             error: usersError,
    //         } = await supabase
    //             .from("profiles")
    //             .select("*", {
    //                 count: "exact",
    //                 head: true,
    //             });


    //         if (usersError) {
    //             console.error(
    //                 "Users:",
    //                 usersError
    //             );
    //         }


    //         // -----------------------------------------
    //         // DIET PLANS
    //         // -----------------------------------------

    //         const {
    //             count: dietCount,
    //             error: dietError,
    //         } = await supabase
    //             .from("diet_plans")
    //             .select("*", {
    //                 count: "exact",
    //                 head: true,
    //             });


    //         if (dietError) {
    //             console.error(
    //                 "Diet plans:",
    //                 dietError
    //             );
    //         }


    //         // -----------------------------------------
    //         // WORKOUT PLANS
    //         // -----------------------------------------

    //         const {
    //             count: workoutCount,
    //             error: workoutError,
    //         } = await supabase
    //             .from("workout_plans")
    //             .select("*", {
    //                 count: "exact",
    //                 head: true,
    //             });


    //         if (workoutError) {
    //             console.error(
    //                 "Workout plans:",
    //                 workoutError
    //             );
    //         }


    //         setStats({
    //             users: usersCount || 0,

    //             // We'll calculate this
    //             // properly later using
    //             // activity/login data.
    //             activeUsers: 0,

    //             dietPlans:
    //                 dietCount || 0,

    //             workoutPlans:
    //                 workoutCount || 0,
    //         });


    //     } catch (error) {

    //         console.error(
    //             "Admin dashboard error:",
    //             error
    //         );

    //     } finally {

    //         setLoading(false);

    //     }
    // };


    useEffect(() => {

        getStats();

    }, []);


    // =================================================
    // LOADING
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

                    alignItems:
                        "center",

                    justifyContent:
                        "center",
                }}
            >

                <CircularProgress
                    sx={{
                        color:
                            colors.primary,
                    }}
                />

            </Box>
        );
    }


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

            {/* =========================================
                HEADER
            ========================================= */}

            <Box sx={{ mb: 4 }}>

                <Typography
                    sx={{
                        color:
                            colors.text,

                        fontSize: {
                            xs: 26,
                            md: 32,
                        },

                        fontWeight: 700,

                        letterSpacing:
                            "-0.04em",
                    }}
                >
                    Admin Dashboard
                </Typography>


                <Typography
                    sx={{
                        color:
                            colors.muted,

                        mt: 0.5,

                        fontSize: 15,
                    }}
                >
                    Monitor your AI Fitness Coach platform.
                </Typography>

            </Box>


            {/* =========================================
                STATISTICS
            ========================================= */}

            <Grid
                container
                spacing={2}
                sx={{ mb: 3 }}
            >

                {/* USERS */}

                <Grid
                    size={{
                        xs: 12,
                        sm: 6,
                        lg: 3,
                    }}
                >

                    <StatCard
                        title="Total Users"

                        value={
                            stats.users
                        }

                        subtitle="Registered users"

                        color={
                            colors.primary
                        }

                        icon={
                            <PeopleIcon />
                        }
                    />

                </Grid>


                {/* ACTIVE USERS */}

                <Grid
                    size={{
                        xs: 12,
                        sm: 6,
                        lg: 3,
                    }}
                >

                    <StatCard
                        title="Active Users"

                        value={
                            stats.activeUsers
                        }

                        subtitle="Activity tracking coming next"

                        color={
                            colors.success
                        }

                        icon={
                            <PersonIcon />
                        }
                    />

                </Grid>


                {/* DIET PLANS */}

                <Grid
                    size={{
                        xs: 12,
                        sm: 6,
                        lg: 3,
                    }}
                >

                    <StatCard
                        title="Diet Plans"

                        value={
                            stats.dietPlans
                        }

                        subtitle="Generated plans"

                        color={
                            colors.warning
                        }

                        icon={
                            <RestaurantIcon />
                        }
                    />

                </Grid>


                {/* WORKOUT PLANS */}

                <Grid
                    size={{
                        xs: 12,
                        sm: 6,
                        lg: 3,
                    }}
                >

                    <StatCard
                        title="Workout Plans"

                        value={
                            stats.workoutPlans
                        }

                        subtitle="Created plans"

                        color={
                            colors.secondary
                        }

                        icon={
                            <FitnessCenterIcon />
                        }
                    />

                </Grid>

            </Grid>


            {/* =========================================
                LOWER SECTION
            ========================================= */}

            <Grid
                container
                spacing={2}
            >

                {/* PLATFORM OVERVIEW */}

                <Grid
                    size={{
                        xs: 12,
                        lg: 7,
                    }}
                >

                    <Paper
                        elevation={0}
                        sx={{
                            p: 3,

                            borderRadius:
                                "18px",

                            backgroundColor:
                                colors.card,

                            border:
                                "1px solid rgba(148, 163, 184, 0.10)",

                            height: "100%",
                        }}
                    >

                        <Typography
                            sx={{
                                color:
                                    colors.text,

                                fontSize: 19,

                                fontWeight: 700,

                                mb: 0.5,
                            }}
                        >
                            Platform Overview
                        </Typography>


                        <Typography
                            sx={{
                                color:
                                    colors.muted,

                                fontSize: 13,

                                mb: 3,
                            }}
                        >
                            Current platform activity.
                        </Typography>


                        <Stack
                            spacing={2}
                        >

                            <OverviewRow
                                icon={
                                    <PeopleIcon />
                                }

                                title="Users"

                                value={
                                    stats.users
                                }

                                color={
                                    colors.primary
                                }
                            />


                            <OverviewRow
                                icon={
                                    <RestaurantIcon />
                                }

                                title="Diet Plans"

                                value={
                                    stats.dietPlans
                                }

                                color={
                                    colors.warning
                                }
                            />


                            <OverviewRow
                                icon={
                                    <FitnessCenterIcon />
                                }

                                title="Workout Plans"

                                value={
                                    stats.workoutPlans
                                }

                                color={
                                    colors.secondary
                                }
                            />

                        </Stack>

                    </Paper>

                </Grid>


                {/* SYSTEM STATUS */}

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

                            borderRadius:
                                "18px",

                            backgroundColor:
                                colors.card,

                            border:
                                "1px solid rgba(148, 163, 184, 0.10)",

                            height: "100%",
                        }}
                    >

                        <Typography
                            sx={{
                                color:
                                    colors.text,

                                fontSize: 19,

                                fontWeight: 700,

                                mb: 0.5,
                            }}
                        >
                            System Status
                        </Typography>


                        <Typography
                            sx={{
                                color:
                                    colors.muted,

                                fontSize: 13,

                                mb: 3,
                            }}
                        >
                            Platform services.
                        </Typography>


                        <Stack
                            spacing={2}
                        >

                            <StatusRow
                                title="Supabase"
                                status="Connected"
                                color={
                                    colors.success
                                }
                            />


                            <StatusRow
                                title="Database"
                                status="Operational"
                                color={
                                    colors.success
                                }
                            />


                            <StatusRow
                                title="AI Services"
                                status="Coming Soon"
                                color={
                                    colors.warning
                                }
                            />


                            <StatusRow
                                title="Realtime"
                                status="Coming Soon"
                                color={
                                    colors.secondary
                                }
                            />

                        </Stack>

                    </Paper>

                </Grid>


                {/* QUICK ACTIONS */}

                <Grid
                    size={{
                        xs: 12,
                    }}
                >

                    <Paper
                        elevation={0}
                        sx={{
                            p: 3,

                            borderRadius:
                                "18px",

                            background:
                                "linear-gradient(135deg, rgba(139,92,246,0.14), rgba(6,182,212,0.08))",

                            border:
                                "1px solid rgba(139,92,246,0.20)",
                        }}
                    >

                        <Stack
                            direction="row"
                            spacing={2}
                            alignItems="center"
                        >

                            <Box
                                sx={{
                                    width: 50,
                                    height: 50,

                                    borderRadius:
                                        "14px",

                                    display: "flex",

                                    alignItems:
                                        "center",

                                    justifyContent:
                                        "center",

                                    background:
                                        "rgba(139,92,246,0.15)",

                                    color:
                                        colors.primary,
                                }}
                            >

                                <SmartToyIcon />

                            </Box>


                            <Box>

                                <Typography
                                    sx={{
                                        color:
                                            colors.text,

                                        fontWeight: 700,

                                        fontSize: 17,
                                    }}
                                >
                                    AI Monitoring
                                </Typography>


                                <Typography
                                    sx={{
                                        color:
                                            colors.muted,

                                        fontSize: 13,
                                    }}
                                >
                                    AI output monitoring and
                                    moderation will be added next.
                                </Typography>

                            </Box>

                        </Stack>

                    </Paper>

                </Grid>

            </Grid>

        </Box>
    );
}


// =====================================================
// OVERVIEW ROW
// =====================================================

const OverviewRow = ({
    icon,
    title,
    value,
    color,
}) => {

    return (
        <Stack
            direction="row"
            alignItems="center"
            justifyContent="space-between"
        >

            <Stack
                direction="row"
                spacing={1.5}
                alignItems="center"
            >

                <Box
                    sx={{
                        width: 40,
                        height: 40,

                        borderRadius:
                            "12px",

                        display: "flex",

                        alignItems:
                            "center",

                        justifyContent:
                            "center",

                        color: color,

                        backgroundColor:
                            `${color}15`,
                    }}
                >
                    {icon}
                </Box>


                <Typography
                    sx={{
                        color:
                            colors.text,

                        fontSize: 14,
                    }}
                >
                    {title}
                </Typography>

            </Stack>


            <Typography
                sx={{
                    color:
                        colors.text,

                    fontWeight: 700,
                }}
            >
                {value}
            </Typography>

        </Stack>
    );
};


// =====================================================
// STATUS ROW
// =====================================================

const StatusRow = ({
    title,
    status,
    color,
}) => {

    return (
        <Stack
            direction="row"
            justifyContent="space-between"
            alignItems="center"
        >

            <Typography
                sx={{
                    color:
                        colors.text,

                    fontSize: 14,
                }}
            >
                {title}
            </Typography>


            <Stack
                direction="row"
                spacing={0.8}
                alignItems="center"
            >

                <CheckCircleIcon
                    sx={{
                        fontSize: 16,
                        color: color,
                    }}
                />


                <Typography
                    sx={{
                        color: color,
                        fontSize: 12,
                        fontWeight: 600,
                    }}
                >
                    {status}
                </Typography>

            </Stack>

        </Stack>
    );
};