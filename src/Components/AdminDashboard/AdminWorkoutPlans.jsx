import React, { useEffect, useState } from "react";

import {
    Box,
    Typography,
    Paper,
    Chip,
    CircularProgress,
    IconButton,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
} from "@mui/material";

import RefreshIcon from "@mui/icons-material/Refresh";
import FitnessCenterIcon from "@mui/icons-material/FitnessCenter";

import { supabase } from "../../config/supabase-config";

const colors = {
    background: "#07111F",
    card: "#0F1B2D",
    primary: "#8B5CF6",
    secondary: "#06B6D4",
    success: "#22C55E",
    danger: "#EF4444",
    text: "#F8FAFC",
    muted: "#94A3B8",
};

export default function AdminWorkouts() {
    const [plans, setPlans] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchPlans = async () => {
        try {
            setLoading(true);

            const { data, error } = await supabase
                .from("workout_plans")
                .select(`
                    *,
                    profiles (
                        id,
                        name,
                        email
                    ),
                    goals (
                        id,
                        goal_type
                    )
                `)
                .order("created_at", {
                    ascending: false,
                });

            if (error) {
                console.error(
                    "Workout plans error:",
                    error
                );
                return;
            }

            setPlans(data || []);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchPlans();
    }, []);

    return (
        <Box
            sx={{
                minHeight: "100vh",
                backgroundColor: colors.background,
                p: {
                    xs: 2,
                    md: 4,
                },
            }}
        >
            {/* Header */}

            <Box
                sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    mb: 4,
                }}
            >
                <Box>
                    <Typography
                        sx={{
                            color: colors.text,
                            fontSize: 30,
                            fontWeight: 700,
                        }}
                    >
                        Workout Plans
                    </Typography>

                    <Typography
                        sx={{
                            color: colors.muted,
                            mt: 0.5,
                        }}
                    >
                        Monitor user workout programs.
                    </Typography>
                </Box>

                <IconButton
                    onClick={fetchPlans}
                    sx={{
                        color: colors.secondary,
                    }}
                >
                    <RefreshIcon />
                </IconButton>
            </Box>

            {/* Table */}

            <TableContainer
                component={Paper}
                elevation={0}
                sx={{
                    borderRadius: "18px",
                    backgroundColor: colors.card,
                    border:
                        "1px solid rgba(148,163,184,0.10)",
                    overflowX: "auto",
                }}
            >
                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell
                                sx={{
                                    color: colors.muted,
                                }}
                            >
                                Plan
                            </TableCell>

                            <TableCell
                                sx={{
                                    color: colors.muted,
                                }}
                            >
                                User
                            </TableCell>

                            <TableCell
                                sx={{
                                    color: colors.muted,
                                }}
                            >
                                Type
                            </TableCell>

                            <TableCell
                                sx={{
                                    color: colors.muted,
                                }}
                            >
                                Duration
                            </TableCell>

                            <TableCell
                                sx={{
                                    color: colors.muted,
                                }}
                            >
                                Days / Week
                            </TableCell>

                            <TableCell
                                sx={{
                                    color: colors.muted,
                                }}
                            >
                                Source
                            </TableCell>

                            <TableCell
                                sx={{
                                    color: colors.muted,
                                }}
                            >
                                Status
                            </TableCell>
                        </TableRow>
                    </TableHead>

                    <TableBody>
                        {loading ? (
                            <TableRow>
                                <TableCell
                                    colSpan={7}
                                    align="center"
                                >
                                    <CircularProgress
                                        sx={{
                                            color: colors.primary,
                                            my: 4,
                                        }}
                                    />
                                </TableCell>
                            </TableRow>
                        ) : plans.length === 0 ? (
                            <TableRow>
                                <TableCell
                                    colSpan={7}
                                    align="center"
                                    sx={{
                                        color: colors.muted,
                                        py: 5,
                                    }}
                                >
                                    No workout plans found.
                                </TableCell>
                            </TableRow>
                        ) : (
                            plans.map((plan) => (
                                <TableRow
                                    key={plan.id}
                                    hover
                                >
                                    <TableCell>
                                        <Box
                                            sx={{
                                                display: "flex",
                                                alignItems:
                                                    "center",
                                                gap: 1.5,
                                            }}
                                        >
                                            <Box
                                                sx={{
                                                    width: 40,
                                                    height: 40,
                                                    borderRadius:
                                                        "10px",
                                                    display:
                                                        "flex",
                                                    alignItems:
                                                        "center",
                                                    justifyContent:
                                                        "center",
                                                    color:
                                                        colors.primary,
                                                    backgroundColor:
                                                        "rgba(139,92,246,0.10)",
                                                }}
                                            >
                                                <FitnessCenterIcon />
                                            </Box>

                                            <Typography
                                                sx={{
                                                    color:
                                                        colors.text,
                                                    fontWeight: 600,
                                                }}
                                            >
                                                {plan.title}
                                            </Typography>
                                        </Box>
                                    </TableCell>

                                    <TableCell
                                        sx={{
                                            color: colors.muted,
                                        }}
                                    >
                                        {plan.profiles
                                            ?.name ||
                                            plan.profiles
                                                ?.email ||
                                            "Unknown"}
                                    </TableCell>

                                    <TableCell>
                                        <Chip
                                            label={
                                                plan.plan_type
                                            }
                                            size="small"
                                            sx={{
                                                color:
                                                    colors.secondary,
                                                backgroundColor:
                                                    "rgba(6,182,212,0.10)",
                                            }}
                                        />
                                    </TableCell>

                                    <TableCell
                                        sx={{
                                            color: colors.text,
                                        }}
                                    >
                                        {plan.duration_minutes
                                            ? `${plan.duration_minutes} min`
                                            : "-"}
                                    </TableCell>

                                    <TableCell
                                        sx={{
                                            color: colors.text,
                                        }}
                                    >
                                        {plan.days_per_week ||
                                            "-"}
                                    </TableCell>

                                    <TableCell>
                                        <Chip
                                            label={
                                                plan.is_ai_generated
                                                    ? "AI"
                                                    : "Manual"
                                            }
                                            size="small"
                                            sx={{
                                                color:
                                                    plan.is_ai_generated
                                                        ? colors.primary
                                                        : colors.secondary,

                                                backgroundColor:
                                                    plan.is_ai_generated
                                                        ? "rgba(139,92,246,0.12)"
                                                        : "rgba(6,182,212,0.12)",
                                            }}
                                        />
                                    </TableCell>

                                    <TableCell>
                                        <Chip
                                            label={
                                                plan.is_active
                                                    ? "Active"
                                                    : "Inactive"
                                            }
                                            size="small"
                                            sx={{
                                                color:
                                                    plan.is_active
                                                        ? colors.success
                                                        : colors.danger,

                                                backgroundColor:
                                                    plan.is_active
                                                        ? "rgba(34,197,94,0.10)"
                                                        : "rgba(239,68,68,0.10)",
                                            }}
                                        />
                                    </TableCell>
                                </TableRow>
                            ))
                        )}
                    </TableBody>
                </Table>
            </TableContainer>
        </Box>
    );
}