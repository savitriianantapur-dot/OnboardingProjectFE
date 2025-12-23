import React, { useState } from "react";

const PasswordInput = ({ placeholder, value, onChange, className = "" }) => {
  const [show, setShow] = useState(false);

  return (
    <div className={`password-input-wrapper ${className ? "" : ""}`} style={{ position: "relative", width: "100%" }}>
      <input
        type={show ? "text" : "password"}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className={`password-input ${className}`}   // <- your class applied here
        aria-label={placeholder}
      />

      <button
        type="button"
        onClick={() => setShow(!show)}
        className="password-toggle"
        aria-label={show ? "Hide password" : "Show password"}
      >
        {show ? "🐵" : "🙈"}
      </button>
    </div>
  );
};

export default PasswordInput;
