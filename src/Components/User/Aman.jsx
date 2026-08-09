import { styled, alpha } from '@mui/material/styles';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import InputBase from '@mui/material/InputBase';
import Badge from '@mui/material/Badge';
import MenuItem from '@mui/material/MenuItem';
import Menu from '@mui/material/Menu';
import MenuIcon from '@mui/icons-material/Menu';
import SearchIcon from '@mui/icons-material/Search';
import AccountCircle from '@mui/icons-material/AccountCircle';
import MailIcon from '@mui/icons-material/Mail';
import NotificationsIcon from '@mui/icons-material/Notifications';
import MoreIcon from '@mui/icons-material/MoreVert';
import SwipeableDrawer from '@mui/material/SwipeableDrawer';
import Button from '@mui/material/Button';
import List from '@mui/material/List';
import Divider from '@mui/material/Divider';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import InboxIcon from '@mui/icons-material/MoveToInbox';
import RestaurantIcon from "@mui/icons-material/Restaurant";
import * as React from 'react';
import Box from '@mui/material/Box';
import Logo from "../../assets/AI fitness gym logo.jpeg"
import UserDashboard from "./Dashboard";
import { useEffect, useState } from "react";
import { supabase } from "../../config/supabase-config";
import { useNavigate } from "react-router-dom";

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
export function User() {
    const navigate = useNavigate();
    const [anchorEl, setAnchorEl] = React.useState(null);
    const [mobileMoreAnchorEl, setMobileMoreAnchorEl] = React.useState(null);

    // Drawer state
    const [drawerOpen, setDrawerOpen] = React.useState(false);

    const isMenuOpen = Boolean(anchorEl);
    const isMobileMenuOpen = Boolean(mobileMoreAnchorEl);

    const toggleDrawer = (open) => (event) => {
        if (
            event &&
            event.type === "keydown" &&
            (event.key === "Tab" || event.key === "Shift")
        ) {
            return;
        }

        setDrawerOpen(open);
    };

    const handleProfileMenuOpen = (event) => {
        setAnchorEl(event.currentTarget);
    };

    const handleMobileMenuClose = () => {
        setMobileMoreAnchorEl(null);
    };

    const handleMenuClose = () => {
        setAnchorEl(null);
        handleMobileMenuClose();
    };

    const handleMobileMenuOpen = (event) => {
        setMobileMoreAnchorEl(event.currentTarget);
    };

    const list = (
        <Box
            sx={{
                width: 280,
                height: "100%",
                backgroundColor: colors.card,
            }}
            role="presentation"
            onClick={toggleDrawer(false)}
            onKeyDown={toggleDrawer(false)}
        >
            {/* Drawer Header */}

            <Box
                sx={{
                    px: 2.5,
                    py: 2.5,
                    display: "flex",
                    alignItems: "center",
                    gap: 1.5,
                    borderBottom:
                        "1px solid rgba(148, 163, 184, 0.1)",
                }}
            >
                <Box
                    sx={{
                        width: 42,
                        height: 42,
                        borderRadius: "12px",
                        overflow: "hidden",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        backgroundColor: "#ffffff",
                        boxShadow: "0 0 25px rgba(6, 182, 212, 0.18)",
                    }}
                >
                    <Box
                        component="img"
                        src={Logo}
                        alt="AI Fitness Coach"
                        sx={{
                            width: "100%",
                            height: "100%",
                            objectFit: "cover",
                        }}
                    />
                </Box>

                <Box>
                    <Typography
                        sx={{
                            color: colors.text,
                            fontWeight: 700,
                        }}
                    >
                        AI Fitness Coach
                    </Typography>

                    <Typography
                        sx={{
                            color: colors.muted,
                            fontSize: 12,
                        }}
                    >
                        Your personal fitness AI
                    </Typography>
                </Box>
            </Box>

            {/* Navigation */}

            <List sx={{ px: 1.5, py: 2 }}>

                {/* Dashboard */}
                <ListItem disablePadding sx={{ mb: 0.5 }}>
                    <ListItemButton
                        sx={{
                            borderRadius: "12px",
                            color: colors.text,
                            py: 1.2,

                            "&:hover": {
                                backgroundColor:
                                    "rgba(139, 92, 246, 0.12)",
                                color: colors.primary,
                            },
                        }}
                    >
                        <ListItemIcon
                            sx={{
                                minWidth: 42,
                                color: colors.primary,
                            }}
                        >
                            <InboxIcon />
                        </ListItemIcon>

                        <ListItemText
                            primary="Dashboard"
                            primaryTypographyProps={{
                                fontWeight: 600,
                            }}
                        />
                    </ListItemButton>
                </ListItem>

                {/* Diet */}
                <ListItem disablePadding sx={{ mb: 0.5 }}>
                    <ListItemButton
                        onClick={() => navigate("/user/diet-plan")}
                        sx={{
                            borderRadius: "12px",
                            color: colors.muted,

                            "&:hover": {
                                backgroundColor:
                                    "rgba(6, 182, 212, 0.1)",
                                color: colors.secondary,
                            },
                        }}
                    >
                        <ListItemIcon
                            sx={{
                                minWidth: 42,
                                color: colors.secondary,
                            }}
                        >
                            <RestaurantIcon />
                        </ListItemIcon>

                        <ListItemText
                            primary="Diet Plan"
                        />
                    </ListItemButton>
                </ListItem>

                {/* Workout */}
                <ListItem disablePadding sx={{ mb: 0.5 }}>
                    <ListItemButton
                        sx={{
                            borderRadius: "12px",
                            color: colors.muted,

                            "&:hover": {
                                backgroundColor:
                                    "rgba(139, 92, 246, 0.12)",
                                color: colors.primary,
                            },
                        }}
                    >
                        <ListItemIcon
                            sx={{
                                minWidth: 42,
                                color: colors.primary,
                            }}
                        >
                            <InboxIcon />
                        </ListItemIcon>

                        <ListItemText primary="Workout" />
                    </ListItemButton>
                </ListItem>

                {/* Progress */}
                <ListItem disablePadding sx={{ mb: 0.5 }}>
                    <ListItemButton
                        sx={{
                            borderRadius: "12px",
                            color: colors.muted,

                            "&:hover": {
                                backgroundColor:
                                    "rgba(34, 197, 94, 0.1)",
                                color: colors.success,
                            },
                        }}
                    >
                        <ListItemIcon
                            sx={{
                                minWidth: 42,
                                color: colors.success,
                            }}
                        >
                            <MailIcon />
                        </ListItemIcon>

                        <ListItemText primary="Progress" />
                    </ListItemButton>
                </ListItem>

            </List>

            <Divider
                sx={{
                    borderColor:
                        "rgba(148, 163, 184, 0.1)",
                    mx: 2,
                }}
            />

            {/* AI Coach */}

            <List sx={{ px: 1.5, py: 2 }}>

                <ListItem disablePadding>
                    <ListItemButton
                        sx={{
                            borderRadius: "14px",
                            color: "#fff",

                            background:
                                "linear-gradient(135deg, rgba(139, 92, 246, 0.2), rgba(6, 182, 212, 0.12))",

                            border:
                                "1px solid rgba(139, 92, 246, 0.25)",

                            "&:hover": {
                                background:
                                    "linear-gradient(135deg, rgba(139, 92, 246, 0.3), rgba(6, 182, 212, 0.2))",
                            },
                        }}
                    >
                        <ListItemIcon
                            sx={{
                                minWidth: 42,
                                color: colors.primary,
                            }}
                        >
                            🤖
                        </ListItemIcon>

                        <ListItemText
                            primary="AI Coach"
                            secondary="Ask your fitness AI"
                            primaryTypographyProps={{
                                fontWeight: 700,
                                color: colors.text,
                            }}
                            secondaryTypographyProps={{
                                color: colors.muted,
                                fontSize: 11,
                            }}
                        />
                    </ListItemButton>
                </ListItem>

            </List>

            {/* Bottom */}

            <Box
                sx={{
                    position: "absolute",
                    bottom: 0,
                    width: "100%",
                    px: 1.5,
                    pb: 2,
                }}
            >
                <ListItem disablePadding>
                    <ListItemButton
                        sx={{
                            borderRadius: "12px",
                            color: colors.muted,

                            "&:hover": {
                                backgroundColor:
                                    "rgba(148, 163, 184, 0.08)",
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
                            ⚙️
                        </ListItemIcon>

                        <ListItemText primary="Settings" />
                    </ListItemButton>
                </ListItem>
            </Box>
        </Box>
    );

    // your renderMenu and renderMobileMenu stay here...

    return (
        <Box
            sx={{
                minHeight: "100vh",
                backgroundColor: colors.background,
                color: colors.text,
            }}
        >
            <AppBar
                position="sticky"
                elevation={0}
                sx={{
                    background: "rgba(7, 17, 31, 0.85)",
                    backdropFilter: "blur(16px)",
                    borderBottom: "1px solid rgba(148, 163, 184, 0.12)",
                }}
            >
                <Toolbar sx={{ minHeight: 70 }}>

                    {/* Hamburger */}
                    <IconButton
                        size="large"
                        edge="start"
                        aria-label="open drawer"
                        onClick={toggleDrawer(true)}
                        sx={{
                            mr: 2,
                            color: colors.text,

                            "&:hover": {
                                backgroundColor: "rgba(139, 92, 246, 0.15)",
                                color: colors.primary,
                            },
                        }}
                    >
                        <MenuIcon />
                    </IconButton>

                    {/* Logo / Brand */}
                    <Box
                        sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: 1.2,
                        }}
                    >
                        {/* Logo icon */}
                        <Box
                            sx={{
                                width: 42,
                                height: 42,
                                borderRadius: "12px",
                                overflow: "hidden",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                backgroundColor: "#ffffff",
                                boxShadow: "0 0 25px rgba(6, 182, 212, 0.18)",
                            }}
                        >
                            <Box
                                component="img"
                                src={Logo}
                                alt="AI Fitness Coach"
                                sx={{
                                    width: "100%",
                                    height: "100%",
                                    objectFit: "cover",
                                }}
                            />
                        </Box>

                        <Box>
                            <Typography
                                sx={{
                                    color: colors.text,
                                    fontWeight: 700,
                                    fontSize: "1rem",
                                    lineHeight: 1.1,
                                    letterSpacing: "-0.02em",
                                }}
                            >
                                AI FITNESS
                            </Typography>

                            <Typography
                                sx={{
                                    color: colors.muted,
                                    fontSize: "0.7rem",
                                    letterSpacing: "0.12em",
                                }}
                            >
                                COACH
                            </Typography>
                        </Box>
                    </Box>

                    <Box sx={{ flexGrow: 1 }} />

                    {/* Desktop actions */}
                    <Box
                        sx={{
                            display: {
                                xs: "none",
                                md: "flex",
                            },
                            alignItems: "center",
                            gap: 0.5,
                        }}
                    >
                        {/* Messages */}
                        <IconButton
                            size="large"
                            sx={{
                                color: colors.muted,

                                "&:hover": {
                                    color: colors.secondary,
                                    backgroundColor:
                                        "rgba(6, 182, 212, 0.1)",
                                },
                            }}
                        >
                            <Badge
                                badgeContent={4}
                                sx={{
                                    "& .MuiBadge-badge": {
                                        backgroundColor: colors.secondary,
                                        color: "#fff",
                                    },
                                }}
                            >
                                <MailIcon />
                            </Badge>
                        </IconButton>

                        {/* Notifications */}
                        <IconButton
                            size="large"
                            sx={{
                                color: colors.muted,

                                "&:hover": {
                                    color: colors.primary,
                                    backgroundColor:
                                        "rgba(139, 92, 246, 0.1)",
                                },
                            }}
                        >
                            <Badge
                                badgeContent={17}
                                sx={{
                                    "& .MuiBadge-badge": {
                                        backgroundColor: colors.primary,
                                        color: "#fff",
                                    },
                                }}
                            >
                                <NotificationsIcon />
                            </Badge>
                        </IconButton>

                        {/* Profile */}
                        <IconButton
                            size="large"
                            edge="end"
                            // aria-controls={menuId}
                            aria-haspopup="true"
                            onClick={handleProfileMenuOpen}
                            sx={{
                                ml: 1,
                                color: colors.text,

                                "&:hover": {
                                    backgroundColor:
                                        "rgba(139, 92, 246, 0.15)",
                                },
                            }}
                        >
                            <AccountCircle />
                        </IconButton>
                    </Box>

                    {/* Mobile */}
                    <Box
                        sx={{
                            display: {
                                xs: "flex",
                                md: "none",
                            },
                        }}
                    >
                        <IconButton
                            size="large"
                            // aria-controls={mobileMenuId}
                            aria-haspopup="true"
                            onClick={handleMobileMenuOpen}
                            sx={{
                                color: colors.text,
                            }}
                        >
                            <MoreIcon />
                        </IconButton>
                    </Box>
                </Toolbar>
            </AppBar>

            {/* Sidebar Drawer */}
            <SwipeableDrawer
                anchor="left"
                open={drawerOpen}
                onClose={toggleDrawer(false)}
                onOpen={toggleDrawer(true)}
                PaperProps={{
                    sx: {
                        width: 280,
                        backgroundColor: colors.card,
                        color: colors.text,
                        borderRight:
                            "1px solid rgba(148, 163, 184, 0.12)",
                        backgroundImage: "none",
                    },
                }}
            >
                {list}
            </SwipeableDrawer>
            <UserDashboard />
            {/* {renderMobileMenu}
        {renderMenu} */}
        </Box>
    );
}

