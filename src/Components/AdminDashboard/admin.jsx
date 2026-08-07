// // pages/Categories.jsx
// import Aurora from "../../StylingComponents/background";
// import { useEffect, useState } from "react";
// import FoldText from './Text/foldText';
// import Button from "@mui/material/Button";
// import AddIcon from "@mui/icons-material/Add";
// import NeonCard from "./NeonCard";
// import Loader from "./Loader";
// import Sidebar from "./Sidebar";
// import { supabase } from "../../config/supabase-config";
// import AddModal from "./Modal";


// export const Admin = () => {
//     const [loading, setLoading] = useState(true);
//     const [modalOpen, setModalOpen] = useState(false);
//     const [editingCategory, setEditingCategory] = useState(null);
//     const [categories, setCategories] = useState([]);

//     useEffect(() => {
//         setTimeout(() => {
//             getAllCategories()
//         }, 1500);
//     }, []);
//     const getAllCategories = async () => {
//         const { data, error } = await supabase.from("categories").select("*");
//         if (error) {
//             console.log(error.message);
//         } else {
//             setLoading(false)
//             console.log(data);
//             setCategories(data)
//         }
//     };


//     return (

//         <div className="flex bg-gradient-to-br from-slate-950 via-slate-900 to-black text-white min-h-screen">
//             <div className="absolute inset-0 z-0">
//                 <Aurora
//                     colorStops={["#8b5cf6", "#ec4899", "#06b6d4"]}
//                     blend={0.5}
//                     amplitude={0.5}
//                     speed={0.5}
//                 />
//             </div>
//             <Sidebar />

//             {/* Main Content */}
//             <div className="flex-1 ml-64 p-8">
//                 {/* Header */}
//                 <div className="flex justify-between items-center mb-6">
//                     <h1 className="text-3xl font-bold">

//                         <FoldText
//                             text="Categories"
//                             splitBy="char"
//                             hinge="top"
//                             trigger="mount"
//                             duration={0.65}
//                             stagger={0.045}
//                             ease="power3.out"
//                             perspective={700}
//                             creaseShading={0.55}
//                             fontSize={50}
//                             fontWeight={700}
//                             color="#f7f2e8"
//                         /></h1>
//                     <Button

//                         variant="contained"
//                         startIcon={<AddIcon />}
//                         onClick={() => { setModalOpen(true), setEditingCategory(null) }}
//                         sx={{
//                             borderRadius: "14px",
//                             py: 1.5,
//                             textTransform: "none",
//                             // fontSize: "1rem",
//                             background:
//                                 "linear-gradient(90deg, #7c3aed, #ec4899)",
//                         }}
//                     >
//                         Add Category
//                     </Button>
//                 </div>

//                 {/* Table Card */}
//                 <NeonCard>
//                     <table className="w-full text-left">
//                         <thead className="text-gray-300 border-b border-white/10">
//                             <tr>
//                                 <th className="py-3">ID</th>
//                                 <th>Name</th>
//                                 <th>Product Count</th>
//                                 <th>Actions</th>
//                             </tr>
//                         </thead>

//                         <tbody>
//                             {loading ? (
//                                 <tr>
//                                     <td colSpan="4">
//                                         <Loader />
//                                     </td>
//                                 </tr>
//                             ) : (
//                                 categories.map((cat, i) => (
//                                     <tr
//                                         key={i}
//                                         className="border-b border-white/5 hover:bg-white/5 transition"
//                                     >
//                                         <td className="py-4">{i + 1}</td>
//                                         <td>{cat.title}</td>
//                                         <td>{cat.restaurantname}</td>
//                                         <td>
//                                             <button className="text-indigo-400 hover:text-indigo-300"
//                                                 onClick={() => {
//                                                     setEditingCategory(cat);
//                                                     setModalOpen(true);
//                                                 }}>
//                                                 Edit
//                                             </button>
//                                             <span className="mx-2 text-white/20">|</span>
//                                             <button className="text-red-400 hover:text-red-300">
//                                                 Delete
//                                             </button>
//                                         </td>
//                                     </tr>
//                                 ))
//                             )}
//                         </tbody>
//                     </table>
//                 </NeonCard>
//             </div>
//             <AddModal
//                 open={modalOpen}
//                 onClose={() => setModalOpen(false)}
//                 getAllCategories={categories}
//                 editingCategory={editingCategory}
//             />
//         </div>

//     );
// };

// pages/Categories.jsx

import Aurora from "../../StylingComponents/background";
import { useEffect, useState } from "react";
import FoldText from "./Text/foldText";
import Button from "@mui/material/Button";
import AddIcon from "@mui/icons-material/Add";
import NeonCard from "./NeonCard";
import Loader from "./Loader";
import Sidebar from "./Sidebar";
import { supabase } from "../../config/supabase-config";
import AddModal from "./Modal";

export const Admin = () => {
    const [loading, setLoading] = useState(true);
    const [modalOpen, setModalOpen] = useState(false);
    const [editingCategory, setEditingCategory] = useState(null);
    const [categories, setCategories] = useState([]);

    useEffect(() => {
        const timer = setTimeout(() => {
            getAllCategories();
        }, 1500);

        return () => clearTimeout(timer);
    }, []);

    const getAllCategories = async () => {
        const { data, error } = await supabase
            .from("categories")
            .select("*");

        if (error) {
            console.log(error.message);
            setLoading(false);
        } else {
            console.log(data);
            setCategories(data);
            setLoading(false);
        }
    };

    return (
        <div className="relative flex min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-black text-white overflow-hidden">

            {/* Aurora Background */}
            <div className="fixed inset-0 z-0 pointer-events-none opacity-60 lg:opacity-100">                
            <Aurora
                colorStops={["#8b5cf6", "#ec4899", "#06b6d4"]}
                blend={0.5}
                amplitude={0.5}
                speed={0.5}
            />
            </div>

            {/* Sidebar */}
            <div className="relative z-30">
                <Sidebar />
            </div>

            {/* Main Content */}
            <main
                className="
          relative z-10
          flex-1
          min-w-0
          px-4
            sm:px-6
            lg:px-8
            pt-20
            sm:pt-20
            lg:pt-8
        "
            >

                {/* Content max width */}
                <div className="w-full max-w-[1600px] mx-auto">

                    {/* Header */}
                    <div
                        className="
                        flex
                        flex-col
                        sm:flex-row
                        sm:items-center
                        sm:justify-between
                        gap-4
                        mb-6
                        pt-2
                        lg:pt-0
                        "
                    >
                        {/* Title */}
                        <div>
                            <FoldText
                                text="Categories"
                                splitBy="char"
                                hinge="top"
                                trigger="mount"
                                duration={0.65}
                                stagger={0.045}
                                ease="power3.out"
                                perspective={700}
                                creaseShading={0.55}
                                fontSize={36}
                                fontWeight={700}
                                color="#f7f2e8"
                            />
                        </div>

                        {/* Add Button */}
                        <Button
                            variant="contained"
                            startIcon={<AddIcon />}
                            onClick={() => {
                                setEditingCategory(null);
                                setModalOpen(true);
                            }}
                            sx={{
                                borderRadius: "12px",
                                py: 1.2,
                                px: 2,
                                textTransform: "none",
                                background: "linear-gradient(90deg, #7c3aed, #ec4899)",
                                whiteSpace: "nowrap",
                                width: { xs: "100%", sm: "auto" },
                            }}
                        >
                            Add Category
                        </Button>
                    </div>

                    {/* Table */}
                    <NeonCard>

                        {/* Responsive table wrapper */}
                        <div className="w-full overflow-x-auto">

                            <table className="w-full min-w-[600px] text-left">

                                <thead className="text-gray-300 border-b border-white/10">
                                    <tr>
                                        <th className="py-4 px-3">ID</th>
                                        <th className="px-2">Name</th>
                                        <th className="px-2">Product Count</th>
                                        <th className="px-2">Actions</th>
                                    </tr>
                                </thead>

                                <tbody>

                                    {loading ? (
                                        <tr>
                                            <td colSpan="4">
                                                <Loader />
                                            </td>
                                        </tr>
                                    ) : categories.length === 0 ? (
                                        <tr>
                                            <td
                                                colSpan="4"
                                                className="py-10 text-center text-slate-400"
                                            >
                                                No categories found.
                                            </td>
                                        </tr>
                                    ) : (
                                        categories.map((cat, i) => (
                                            <tr
                                                key={cat.id || i}
                                                className="
                          border-b border-white/5
                          hover:bg-white/5
                          transition
                        "
                                            >
                                                <td className="py-4 px-2">
                                                    {i + 1}
                                                </td>

                                                <td className="px-2">
                                                    {cat.title}
                                                </td>

                                                <td className="px-2">
                                                    {cat.restaurantname}
                                                </td>

                                                <td className="px-2 whitespace-nowrap">

                                                    <button
                                                        className="
                              text-indigo-400
                              hover:text-indigo-300
                              transition
                            "
                                                        onClick={() => {
                                                            setEditingCategory(cat);
                                                            setModalOpen(true);
                                                        }}
                                                    >
                                                        Edit
                                                    </button>

                                                    <span className="mx-2 text-white/20">
                                                        |
                                                    </span>

                                                    <button
                                                        className="
                              text-red-400
                              hover:text-red-300
                              transition
                            "
                                                    >
                                                        Delete
                                                    </button>

                                                </td>
                                            </tr>
                                        ))
                                    )}

                                </tbody>

                            </table>

                        </div>

                    </NeonCard>

                </div>
            </main>

            {/* Add / Edit Modal */}
            <AddModal
                open={modalOpen}
                onClose={() => setModalOpen(false)}
                getAllCategories={categories}
                editingCategory={editingCategory}
            />

        </div>
    );
};