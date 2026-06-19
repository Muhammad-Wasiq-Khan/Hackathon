// pages/Categories.jsx
import { useEffect, useState } from "react";
import Button from "@mui/material/Button";
import AddIcon from "@mui/icons-material/Add";
import NeonCard from "./NeonCard";
import Loader from "./Loader";
import Sidebar from "./Sidebar";
import { supabase } from "../../config/supabase-config";
import Modal from "./Modal";
import AddModal from "./Modal";

export const Admin = () => {
    const [loading, setLoading] = useState(true);
    const [modalOpen, setModalOpen] = useState(false);
    const [editingCategory, setEditingCategory] = useState(null);
    const [categories, setCategories] = useState([]);

    useEffect(() => {
        setTimeout(() => {
            getAllCategories()
        }, 1500);
    }, []);
    const getAllCategories = async () => {
        const { data, error } = await supabase.from("categories").select("*");
        if (error) {
            console.log(error.message);
        } else {
            setLoading(false)
            console.log(data);
            setCategories(data)
        }
    };


    return (

        <div className="flex bg-gradient-to-br from-slate-950 via-slate-900 to-black text-white min-h-screen">
            <Sidebar />
            {/* Main Content */}
            <div className="flex-1 ml-64 p-8">
                {/* Header */}
                <div className="flex justify-between items-center mb-6">
                    <h1 className="text-3xl font-bold">Categories</h1>
                    <Button
                        variant="contained"
                        startIcon={<AddIcon />}
                        onClick={<AddModal value={true}/>}
                        sx={{
                            background: "linear-gradient(90deg,#6366f1,#a855f7,#06b6d4)",
                            borderRadius: "12px",
                            textTransform: "none",
                            boxShadow: "0 0 20px rgba(99,102,241,0.4)",
                        }}
                    >
                        Add Category
                    </Button>
                </div>

                {/* Table Card */}
                <NeonCard>
                    <table className="w-full text-left">
                        <thead className="text-gray-300 border-b border-white/10">
                            <tr>
                                <th className="py-3">ID</th>
                                <th>Name</th>
                                <th>Product Count</th>
                                <th>Actions</th>
                            </tr>
                        </thead>

                        <tbody>
                            {loading ? (
                                <tr>
                                    <td colSpan="4">
                                        <Loader />
                                    </td>
                                </tr>
                            ) : (
                                categories.map((cat,i) => (
                                    <tr
                                        key={i}
                                        className="border-b border-white/5 hover:bg-white/5 transition"
                                    >
                                        <td className="py-4">{i+1}</td>
                                        <td>{cat.title}</td>
                                        <td>{cat.restaurantname}</td>
                                        <td>
                                            <button className="text-indigo-400 hover:text-indigo-300"
                                                onClick={() => {
                                                    // setEditingCategory(cat);
                                                    // setModalOpen(true);
                                                }}>
                                                Edit
                                            </button>
                                            <span className="mx-2 text-white/20">|</span>
                                            <button className="text-red-400 hover:text-red-300">
                                                Delete
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </NeonCard>
            </div>
        </div>
    );
};
