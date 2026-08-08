import React, { useEffect, useState } from "react";
import {
    Box,
    Typography,
    Paper,
    TextField,
    InputAdornment,
    IconButton,
    Chip,
    CircularProgress,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
} from "@mui/material";

import SearchIcon from "@mui/icons-material/Search";
import RefreshIcon from "@mui/icons-material/Refresh";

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

export default function AdminUsers() {
    const [users, setUsers] = useState([]);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);

    const fetchUsers = async () => {
        try {
            setLoading(true);

            const { data, error } = await supabase
                .from("profiles")
                .select("*")
                .order("created_at", {
                    ascending: false,
                });

            if (error) {
                console.error("Users error:", error);
                return;
            }

            setUsers(data || []);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    const filteredUsers = users.filter((user) => {
        const searchText = search.toLowerCase();

        return (
            user.name?.toLowerCase().includes(searchText) ||
            user.email?.toLowerCase().includes(searchText)
        );
    });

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
                    alignItems: {
                        xs: "flex-start",
                        sm: "center",
                    },
                    flexDirection: {
                        xs: "column",
                        sm: "row",
                    },
                    gap: 2,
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
                        Users
                    </Typography>

                    <Typography
                        sx={{
                            color: colors.muted,
                            mt: 0.5,
                        }}
                    >
                        Manage registered fitness users.
                    </Typography>
                </Box>

                <IconButton
                    onClick={fetchUsers}
                    sx={{
                        color: colors.secondary,
                        backgroundColor:
                            "rgba(6,182,212,0.08)",

                        "&:hover": {
                            backgroundColor:
                                "rgba(6,182,212,0.15)",
                        },
                    }}
                >
                    <RefreshIcon />
                </IconButton>
            </Box>

            {/* Search */}

            <Paper
                elevation={0}
                sx={{
                    p: 2,
                    mb: 3,
                    borderRadius: "16px",
                    backgroundColor: colors.card,
                    border:
                        "1px solid rgba(148,163,184,0.10)",
                }}
            >
                <TextField
                    fullWidth
                    placeholder="Search users by name or email..."
                    value={search}
                    onChange={(e) =>
                        setSearch(e.target.value)
                    }
                    InputProps={{
                        startAdornment: (
                            <InputAdornment position="start">
                                <SearchIcon
                                    sx={{
                                        color: colors.muted,
                                    }}
                                />
                            </InputAdornment>
                        ),
                    }}
                    sx={{
                        "& .MuiOutlinedInput-root": {
                            color: colors.text,
                            borderRadius: "12px",

                            "& fieldset": {
                                borderColor:
                                    "rgba(148,163,184,0.15)",
                            },

                            "&:hover fieldset": {
                                borderColor:
                                    colors.primary,
                            },

                            "&.Mui-focused fieldset": {
                                borderColor:
                                    colors.primary,
                            },
                        },

                        "& input::placeholder": {
                            color: colors.muted,
                            opacity: 1,
                        },
                    }}
                />
            </Paper>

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
                                User
                            </TableCell>

                            <TableCell
                                sx={{
                                    color: colors.muted,
                                }}
                            >
                                Email
                            </TableCell>

                            <TableCell
                                sx={{
                                    color: colors.muted,
                                }}
                            >
                                Role
                            </TableCell>

                            <TableCell
                                sx={{
                                    color: colors.muted,
                                }}
                            >
                                Status
                            </TableCell>

                            <TableCell
                                sx={{
                                    color: colors.muted,
                                }}
                            >
                                Joined
                            </TableCell>
                        </TableRow>
                    </TableHead>

                    <TableBody>
                        {loading ? (
                            <TableRow>
                                <TableCell
                                    colSpan={5}
                                    align="center"
                                >
                                    <CircularProgress
                                        size={28}
                                        sx={{
                                            color: colors.primary,
                                            my: 4,
                                        }}
                                    />
                                </TableCell>
                            </TableRow>
                        ) : filteredUsers.length === 0 ? (
                            <TableRow>
                                <TableCell
                                    colSpan={5}
                                    align="center"
                                    sx={{
                                        color: colors.muted,
                                        py: 5,
                                    }}
                                >
                                    No users found.
                                </TableCell>
                            </TableRow>
                        ) : (
                            filteredUsers.map((user) => (
                                <TableRow
                                    key={user.id}
                                    hover
                                    sx={{
                                        "&:hover": {
                                            backgroundColor:
                                                "rgba(139,92,246,0.05)",
                                        },
                                    }}
                                >
                                    <TableCell
                                        sx={{
                                            color: colors.text,
                                        }}
                                    >
                                        {user.name ||
                                            "Unnamed User"}
                                    </TableCell>

                                    <TableCell
                                        sx={{
                                            color: colors.muted,
                                        }}
                                    >
                                        {user.email ||
                                            "No email"}
                                    </TableCell>

                                    <TableCell>
                                        <Chip
                                            label={
                                                user.role ||
                                                "user"
                                            }
                                            size="small"
                                            sx={{
                                                color:
                                                    colors.primary,
                                                backgroundColor:
                                                    "rgba(139,92,246,0.12)",
                                            }}
                                        />
                                    </TableCell>

                                    <TableCell>
                                        <Chip
                                            label={
                                                user.is_active ===
                                                false
                                                    ? "Inactive"
                                                    : "Active"
                                            }
                                            size="small"
                                            sx={{
                                                color:
                                                    user.is_active ===
                                                    false
                                                        ? colors.danger
                                                        : colors.success,

                                                backgroundColor:
                                                    user.is_active ===
                                                    false
                                                        ? "rgba(239,68,68,0.10)"
                                                        : "rgba(34,197,94,0.10)",
                                            }}
                                        />
                                    </TableCell>

                                    <TableCell
                                        sx={{
                                            color: colors.muted,
                                        }}
                                    >
                                        {user.created_at
                                            ? new Date(
                                                  user.created_at
                                              ).toLocaleDateString()
                                            : "-"}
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