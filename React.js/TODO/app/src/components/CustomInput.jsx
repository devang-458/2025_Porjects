import { useEffect, useState } from "react";

const CustomInput = ({ placeholder, value, label, onChange, type, error }) => {
  return (
    <div>
      <div className="py-1">
        {label && (
          <label className="bold text-gray-700 font-medium mb-1 flex-col">
            {label}
          </label>
        )}
      </div>
      <input
        type={type}
        value={value}
        placeholder={placeholder}
        className={`rounded-lg px-2 py-1 border-2 focus:outline-none focus:ring-2 focus:ring-blue-500 ${
          error ? "border-red-500" : "border-gray-300"
        }`}
        onChange={onChange}
      />
      {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
    </div>
  );
};

export default CustomInput;
