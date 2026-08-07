// import {React, useEffect, useState } from "react";
// import {
//   Modal,
//   Box,
//   Typography,
//   TextField,
//   Button,
//   Fade,
//   Backdrop,
//   Stack,
// } from "@mui/material";
// import { Formik, Form, Field } from "formik";
// import * as Yup from "yup";
// import { supabase } from "../../config/supabase-config";

// const style = {
//   position: "absolute",
//   top: "50%",
//   left: "50%",
//   transform: "translate(-50%, -50%)",
//   width: 450,
//   bgcolor: "#0f172a",
//   border: "1px solid rgba(255,255,255,.1)",
//   borderRadius: "18px",
//   boxShadow: "0 0 30px rgba(99,102,241,.35)",
//   p: 4,
// };

// const textFieldStyle = {
//   "& .MuiOutlinedInput-root": {
//     color: "#fff",
//     borderRadius: "12px",
//     "& fieldset": {
//       borderColor: "rgba(255,255,255,.2)",
//     },
//     "&:hover fieldset": {
//       borderColor: "#6366f1",
//     },
//     "&.Mui-focused fieldset": {
//       borderColor: "#06b6d4",
//     },
//   },
//   "& .MuiInputLabel-root": {
//     color: "#cbd5e1",
//   },
// };

// const validationSchema = Yup.object({
//   title: Yup.string().trim().required("Category name is required"),
//   restaurantname: Yup.string().trim().required("Restaurant name is required"),
// });

// export default function AddModal({
//   open,
//   onClose,
//   getAllCategories,
//   editingCategory,
// }) {
//     const [errors, setError] = useState({});
  
//   const initialValues = {
//     title: editingCategory?.title || "",
//     restaurantname: editingCategory?.restaurantname || "",
//   };

//   const handleSubmit = async (values) => {
//     try {
//       if (editingCategory) {
//         const { error } = await supabase
//           .from("categories")
//           .update(values)
//           .eq("id", editingCategory.id);

//         if (error){consloe.log(error.message)}

//         alert("Category Updated Successfully");
//       } else {
//         const { error } = await supabase
//           .from("categories")
//           .insert(values);

//         if (error){consloe.log(error.message)}

//         alert("Category Added Successfully");
//       }
//       onClose();
//       getAllCategories();
//     } catch (err) {
//       alert(err.message);
//     }
//   };

//   return (
//     <Modal
//       open={open}
//       onClose={onClose}
//       closeAfterTransition
//       slots={{ backdrop: Backdrop }}
//       slotProps={{
//         backdrop: {
//           timeout: 500,
//         },
//       }}
//     >
//       <Fade in={open}>
//         <Box sx={style}>
//           <Typography
//             variant="h5"
//             textAlign="center"
//             color="white"
//             fontWeight="bold"
//             mb={3}
//           >
//             {editingCategory ? "Edit Category" : "Add Category"}
//           </Typography>
//           <Formik
//             initialValues={initialValues}
//             validationSchema={validationSchema}
//             onSubmit={handleSubmit}
//           >
//             {({ validateForm, values }) => (
//               <Form>
//                 <Stack spacing={3}>
//                   <Field name="title"
//                     label="Category"
//                     as={TextField}
//                     fullWidth
//                     variant="outlined"
//                     error={Boolean(errors.title)}
//                     helperText={errors.title}
//                     sx={textFieldStyle} />
                  
//                    <Field 
//                    label="Restaurant"
//                     name="restaurantname"
//                     as={TextField}
//                     fullWidth
//                     variant="outlined"
//                     error={
                      
//                       Boolean(errors.restaurantname)
//                     }
//                     helperText={
                      
//                       errors.restaurantname
//                     }
//                     sx={textFieldStyle} />
                  

//                   <Button
//                     type="submit"
//                     variant="contained"
//                     onClick={async () => {
//                       const error = await validateForm();
//                       setError(error);

//                     }}
//                     sx={{
//                       py: 1.3,
//                       background:
//                         "linear-gradient(90deg,#6366f1,#a855f7,#06b6d4)",
//                       borderRadius: "12px",
//                       textTransform: "none",
//                       fontWeight: "bold",
//                       "&:hover": {
//                         background:
//                           "linear-gradient(90deg,#4f46e5,#9333ea,#0891b2)",
//                       },
//                     }}
//                   >
//                     {editingCategory ? "Update Category" : "Add Category"}
//                   </Button>
//                 </Stack>
//               </Form>
//             )}
//           </Formik>
//         </Box>
//       </Fade>
//     </Modal>
//   );
// }

import { useState } from "react";
import {
  Modal,
  Box,
  Typography,
  TextField,
  Button,
  Fade,
  Backdrop,
  Stack,
} from "@mui/material";

import { Formik, Form, Field } from "formik";
import * as Yup from "yup";

import { supabase } from "../../config/supabase-config";

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",

  width: {
    xs: "calc(100% - 32px)",
    sm: 450,
  },

  maxWidth: "450px",

  bgcolor: "#0f172a",
  border: "1px solid rgba(255,255,255,.1)",
  borderRadius: "18px",
  boxShadow: "0 0 30px rgba(99,102,241,.35)",
  p: {
    xs: 2.5,
    sm: 4,
  },
};

const textFieldStyle = {
  "& .MuiOutlinedInput-root": {
    color: "#fff",
    borderRadius: "12px",

    "& fieldset": {
      borderColor: "rgba(255,255,255,.2)",
    },

    "&:hover fieldset": {
      borderColor: "#6366f1",
    },

    "&.Mui-focused fieldset": {
      borderColor: "#06b6d4",
    },
  },

  "& .MuiInputLabel-root": {
    color: "#cbd5e1",
  },

  "& .MuiInputLabel-root.Mui-focused": {
    color: "#06b6d4",
  },

  "& .MuiFormHelperText-root": {
    color: "#f87171",
  },
};

const validationSchema = Yup.object({
  title: Yup.string()
    .trim()
    .required("Category name is required"),

  restaurantname: Yup.string()
    .trim()
    .required("Restaurant name is required"),
});

export default function AddModal({
  open,
  onClose,
  getAllCategories,
  editingCategory,
}) {
  const [loading, setLoading] = useState(false);

  const initialValues = {
    title: editingCategory?.title || "",
    restaurantname: editingCategory?.restaurantname || "",
  };

  const handleSubmit = async (values, { resetForm }) => {
    try {
      setLoading(true);

      if (editingCategory) {
        // UPDATE
        const { error } = await supabase
          .from("categories")
          .update({
            title: values.title.trim(),
            restaurantname: values.restaurantname.trim(),
          })
          .eq("id", editingCategory.id);

        if (error) {
          throw error;
        }

        alert("Category updated successfully.");
      } else {
        // INSERT
        const { error } = await supabase
          .from("categories")
          .insert({
            title: values.title.trim(),
            restaurantname: values.restaurantname.trim(),
          });

        if (error) {
          throw error;
        }

        alert("Category added successfully.");
      }

      resetForm();
      onClose();

      // Refresh categories
      if (typeof getAllCategories === "function") {
        await getAllCategories();
      }
    } catch (error) {
      console.error(error);
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      closeAfterTransition
      slots={{
        backdrop: Backdrop,
      }}
      slotProps={{
        backdrop: {
          timeout: 300,
        },
      }}
    >
      <Fade in={open}>
        <Box sx={style}>

          {/* Header */}
          <Typography
            variant="h5"
            sx={{
              color: "#f8fafc",
              fontWeight: 700,
              mb: 3,
              textAlign: "center",
            }}
          >
            {editingCategory
              ? "Edit Category"
              : "Add Category"}
          </Typography>

          <Formik
            enableReinitialize
            initialValues={initialValues}
            validationSchema={validationSchema}
            onSubmit={handleSubmit}
          >
            {({
              errors,
              touched,
              isSubmitting,
            }) => (
              <Form>
                <Stack spacing={2.5}>

                  {/* Category Name */}
                  <Field
                    name="title"
                    as={TextField}
                    label="Category Name"
                    fullWidth
                    variant="outlined"
                    sx={textFieldStyle}
                    error={
                      touched.title &&
                      Boolean(errors.title)
                    }
                    helperText={
                      touched.title &&
                      errors.title
                    }
                  />

                  {/* Restaurant */}
                  <Field
                    name="restaurantname"
                    as={TextField}
                    label="Restaurant"
                    fullWidth
                    variant="outlined"
                    sx={textFieldStyle}
                    error={
                      touched.restaurantname &&
                      Boolean(errors.restaurantname)
                    }
                    helperText={
                      touched.restaurantname &&
                      errors.restaurantname
                    }
                  />

                  {/* Submit */}
                  <Button
                    type="submit"
                    variant="contained"
                    disabled={loading || isSubmitting}
                    fullWidth
                    sx={{
                      py: 1.3,
                      mt: 1,

                      background:
                        "linear-gradient(90deg, #7c3aed, #ec4899, #0ea5e9)",

                      borderRadius: "12px",
                      textTransform: "none",
                      fontWeight: "bold",

                      "&:hover": {
                        background:
                          "linear-gradient(90deg,#4f46e5,#9333ea,#0891b2)",
                      },

                      "&:disabled": {
                        opacity: 0.6,
                      },
                    }}
                  >
                    {loading
                      ? "Saving..."
                      : editingCategory
                        ? "Update Category"
                        : "Add Category"}
                  </Button>

                  {/* Cancel */}
                  <Button
                    type="button"
                    onClick={onClose}
                    disabled={loading}
                    sx={{
                      color: "#94a3b8",
                      textTransform: "none",

                      "&:hover": {
                        color: "#f8fafc",
                        backgroundColor:
                          "rgba(255,255,255,0.05)",
                      },
                    }}
                  >
                    Cancel
                  </Button>

                </Stack>
              </Form>
            )}
          </Formik>

        </Box>
      </Fade>
    </Modal>
  );
}