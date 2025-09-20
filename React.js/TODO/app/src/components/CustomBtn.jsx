const CustomBtn = ({
  onClick,
  title,
  type = "button",
  disabled = false,
  loading = false,
}) => {
  return (
    <div className="justify-center items-center flex py-4">
      <button
        type={type}
        disabled={disabled || loading}
        className="text-white shadow-2xl font-bold bg-blue-500 px-4 py-2 rounded-2xl"
        onClick={onClick}
      >
        {loading ? "Loading..." : title}
      </button>
    </div>
  );
};

export default CustomBtn;
