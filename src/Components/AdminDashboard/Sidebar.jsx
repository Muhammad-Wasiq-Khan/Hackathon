import React from "react";

import {
    Box,
    List,
    ListItem,
    ListItemButton,
    ListItemIcon,
    ListItemText,
    Typography,
    Divider,
} from "@mui/material";

import DashboardIcon from "@mui/icons-material/Dashboard";
import PeopleIcon from "@mui/icons-material/People";
import RestaurantIcon from "@mui/icons-material/Restaurant";
import FitnessCenterIcon from "@mui/icons-material/FitnessCenter";
import SmartToyIcon from "@mui/icons-material/SmartToy";
import ChatIcon from "@mui/icons-material/Chat";
import ReportIcon from "@mui/icons-material/Report";
import SettingsIcon from "@mui/icons-material/Settings";
import LogoutIcon from "@mui/icons-material/Logout";

import {
    useLocation,
    useNavigate,
} from "react-router-dom";

import { supabase } from "../../config/supabase-config";

const colors = {
    background: "#07111F",
    card: "#0F1B2D",
    primary: "#8B5CF6",
    secondary: "#06B6D4",
    text: "#F8FAFC",
    muted: "#94A3B8",
    danger: "#EF4444",
};

export default function AdminSidebar() {
    const navigate = useNavigate();
    const location = useLocation();

    const menuItems = [
        {
            label: "Dashboard",
            icon: <DashboardIcon />,
            path: "/admin/dashboard",
        },
        {
            label: "Users",
            icon: <PeopleIcon />,
            path: "/admin/users",
        },
        {
            label: "Diet Plans",
            icon: <RestaurantIcon />,
            path: "/admin/diet-plans",
        },
        {
            label: "Workout Plans",
            icon: <FitnessCenterIcon />,
            path: "/admin/workouts",
        },
        {
            label: "AI Monitor",
            icon: <SmartToyIcon />,
            path: "/admin/ai-monitor",
        },
        {
            label: "Chat",
            icon: <ChatIcon />,
            path: "/admin/chat",
        },
        {
            label: "Reports & Logs",
            icon: <ReportIcon />,
            path: "/admin/logs",
        },
    ];

    const handleLogout = async () => {
        await supabase.auth.signOut();

        navigate("/login");
    };

    return (
        <Box
            sx={{
                width: "260px",
                height: "100vh",

                position: "fixed",
                top: 0,
                left: 0,

                display: "flex",
                flexDirection: "column",

                backgroundColor: colors.background,

                borderRight:
                    "1px solid rgba(148, 163, 184, 0.10)",

                zIndex: 1200,

                overflowY: "auto",
            }}
        >
            {/* LOGO */}

            <Box
                sx={{
                    px: 2.5,
                    py: 2.5,
                }}
            >
                <Typography
                    sx={{
                        color: colors.text,
                        fontSize: 21,
                        fontWeight: 800,
                        letterSpacing: "-0.03em",
                    }}
                >
                    AI Fitness
                    <Box
                        component="span"
                        sx={{
                            color: colors.primary,
                            ml: 0.5,
                        }}
                    >
                        Coach
                    </Box>
                </Typography>

                <Typography
                    sx={{
                        color: colors.muted,
                        fontSize: 11,
                        mt: 0.5,
                        letterSpacing: "0.12em",
                        textTransform: "uppercase",
                    }}
                >
                    Admin Panel
                </Typography>
            </Box>

            <Divider
                sx={{
                    borderColor:
                        "rgba(148,163,184,0.10)",
                }}
            />

            {/* NAVIGATION */}

            <List
                sx={{
                    px: 1.5,
                    py: 2,
                    flex: 1,
                }}
            >
                {menuItems.map((item) => {
                    const active =
                        location.pathname === item.path;

                    return (
                        <ListItem
                            key={item.path}
                            disablePadding
                            sx={{ mb: 0.5 }}
                        >
                            <ListItemButton
                                onClick={() =>
                                    navigate(item.path)
                                }
                                sx={{
                                    minHeight: 48,
                                    borderRadius: "12px",

                                    color: active
                                        ? colors.text
                                        : colors.muted,

                                    backgroundColor: active
                                        ? "rgba(139,92,246,0.14)"
                                        : "transparent",

                                    position: "relative",

                                    "&:hover": {
                                        backgroundColor:
                                            "rgba(139,92,246,0.10)",

                                        color:
                                            colors.text,
                                    },

                                    "&::before": active
                                        ? {
                                              content: '""',
                                              position:
                                                  "absolute",
                                              left: 0,
                                              top: "20%",
                                              width: 3,
                                              height: "60%",
                                              borderRadius: 5,
                                              backgroundColor:
                                                  colors.primary,
                                          }
                                        : {},
                                }}
                            >
                                <ListItemIcon
                                    sx={{
                                        minWidth: 42,

                                        color: active
                                            ? colors.primary
                                            : colors.muted,
                                    }}
                                >
                                    {item.icon}
                                </ListItemIcon>

                                <ListItemText
                                    primary={item.label}
                                    primaryTypographyProps={{
                                        fontSize: 14,
                                        fontWeight: active
                                            ? 600
                                            : 400,
                                    }}
                                />
                            </ListItemButton>
                        </ListItem>
                    );
                })}
            </List>

            {/* BOTTOM */}

            <Box
                sx={{
                    px: 1.5,
                    pb: 2,
                }}
            >
                <ListItem
                    disablePadding
                    sx={{ mb: 0.5 }}
                >
                    <ListItemButton
                        sx={{
                            borderRadius: "12px",
                            color: colors.muted,

                            "&:hover": {
                                backgroundColor:
                                    "rgba(139,92,246,0.10)",
                                color: colors.text,
                            },
                        }}
                    >
                        <ListItemIcon
                            sx={{
                                minWidth: 42,
                                color: colors.muted,
                            }}
                        >
                            <SettingsIcon />
                        </ListItemIcon>

                        <ListItemText primary="Settings" />
                    </ListItemButton>
                </ListItem>

                <ListItem disablePadding>
                    <ListItemButton
                        onClick={handleLogout}
                        sx={{
                            borderRadius: "12px",
                            color: colors.muted,

                            "&:hover": {
                                backgroundColor:
                                    "rgba(239,68,68,0.10)",
                                color: colors.danger,
                            },
                        }}
                    >
                        <ListItemIcon
                            sx={{
                                minWidth: 42,
                                color: colors.danger,
                            }}
                        >
                            <LogoutIcon />
                        </ListItemIcon>

                        <ListItemText primary="Logout" />
                    </ListItemButton>
                </ListItem>
            </Box>
        </Box>
    );
}