// components/NeonCard.jsx
const NeonCard = ({ children }) => {
    return (
        <div className="bg-white/5 border border-white/10 backdrop-blur-xl rounded-2xl shadow-neon p-5">
            {children}
        </div>
    );
};

export default NeonCard;