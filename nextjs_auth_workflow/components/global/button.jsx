import React from "react";

const Button = ({ type = "button", disabled = false, onClick, children }) => (
  <button
    type={type}
    disabled={disabled}
    onClick={onClick}
    className="w-full px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-50 transition"
  >
    {children}
  </button>
);

export default Button;
