import * as React from 'react';
import {
    Backdrop,
    Box,
    Modal,
    Fade,
    Button,
    Typography,
    Stack
}
    from "@mui/material";


const style = {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: 400,
    bgcolor: 'background.paper',
    border: '2px solid #000',
    boxShadow: 24,
    p: 4,
};

export default function AddModal(value) {
    const [open, setOpen] = useState(false);
    const [edit, setEdit] = useState(false);
    const handleOpen = () => setOpen(true);
    const handleClose = () => setOpen(false);

    return (
        <div>
            <Modal
                aria-labelledby="transition-modal-title"
                aria-describedby="transition-modal-description"
                open={value}
                onClose={handleClose}
                closeAfterTransition
                slots={{ backdrop: Backdrop }}
                slotProps={{
                    backdrop: {
                        timeout: 500,
                    },
                }}
            >
                <Fade in={open}>
                    <Box sx={style}>
                        <div className="text-center mb-8">
                            <Typography variant="h4" className="!text-white !font-bold">
                                {edit ? "Edit Categories" : "Add Category"}
                            </Typography>
                        </div>
                        <Stack>
                            <Field name="title"
                                label="Title"
                                as={TextField}
                                fullWidth
                                variant="outlined"
                                sx={textFieldStyle}
                                error={Boolean(error.title)}
                                helperText={error.title} />

                            <Field name="resturant"
                                label="Resturant"
                                as={TextField}
                                fullWidth
                                variant="outlined"
                                sx={textFieldStyle}
                                error={Boolean(error.resturant)}
                                helperText={error.resturant} />
                            <Button
                                variant="contained"
                                sx={{
                                    background: "linear-gradient(90deg,#6366f1,#a855f7,#06b6d4)",
                                    borderRadius: "12px",
                                    textTransform: "none",
                                    boxShadow: "0 0 20px rgba(99,102,241,0.4)",
                                }}
                            >
                                Add Category
                            </Button>
                        </Stack>
                    </Box>
                </Fade>
            </Modal>
        </div>
    );
}
