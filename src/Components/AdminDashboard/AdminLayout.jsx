import React from "react";
import { Box } from "@mui/material";
import { Outlet } from "react-router-dom";

import AdminSidebar from "./Sidebar";

const colors = {
    background: "#07111F",
};

export default function AdminLayout() {
    return (
        <Box
            sx={{
                minHeight: "100vh",
                backgroundColor: colors.background,
            }}
        >
            <AdminSidebar />

            <Box
                component="main"
                sx={{
                    minHeight: "100vh",

                    ml: {
                        xs: 0,
                        md: "260px",
                    },

                    transition: "margin-left 0.25s ease",
                }}
            >
                <Outlet />
            </Box>
        </Box>
    );
}