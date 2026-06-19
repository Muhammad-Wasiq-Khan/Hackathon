// components/Loader.jsx
import CircularProgress from "@mui/material/CircularProgress";

const Loader = () => {
    return (
        <div className="flex justify-center items-center py-20">
            <CircularProgress sx={{ color: "#818cf8" }} />
        </div>
    );
};

export default Loader;