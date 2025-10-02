export default function Spinner({
    size = "w-12 h-12", 
    color = "border-[#005074]", 
    className = "" 
  }) {
    return (
      <div className="flex items-center justify-center">
        <div
          className={`${size} border-4 border-t-transparent ${color} rounded-full animate-spin ${className}`}
        />
      </div>
    );
  }
  