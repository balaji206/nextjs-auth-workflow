import React from "react";

const InputField = ({ label, type = "text", value, onChange, placeholder, error, name }) => (
  <div className="mb-4">
    <label htmlFor={name} className="block mb-1 text-sm font-medium text-gray-800">
      {label}
    </label>

    <input
      id={name}
      name={name}
      type={type}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className={`w-full px-3 py-2 border rounded text-black focus:ring-2 ${
        error ? "border-red-500" : "border-gray-300"
      }`}
    />

    {error && <p className="text-sm text-red-500">{error}</p>}
  </div>
);

export default InputField;
