export default function Button({ children, onClick, className = "" }) {
    return (
        <button
            onClick={onClick}
            className={`
        inline-block px-5 py-2
        bg-gradient-to-r from-blue-500 to-cyan-400
        text-white font-semibold text-sm
        rounded-full shadow-lg
        hover:from-blue-600 hover:to-cyan-500
        focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-cyan-300
        transition-colors cursor-pointer
        ${className}
      `}
        >
            {children}
        </button>
    );
}