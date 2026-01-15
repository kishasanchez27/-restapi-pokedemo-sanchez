"use client";
import { useState } from "react";

export default function Search({ onSearch }) {
  const [value, setValue] = useState("");
  const [isFocused, setIsFocused] = useState(false);

  const handleChange = (e) => {
    const newValue = e.target.value;
    setValue(newValue);
    onSearch(newValue);
  };

  return (
    <div className="relative mb-8">
      <input
        type="text"
        placeholder="🔍 Search Pokémon..."
        value={value}
        onChange={handleChange}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        className="border-4 border-amber-900 p-3 rounded-xl w-full text-lg bg-amber-50/95 focus:outline-none transition-all duration-300"
        style={{
          boxShadow: isFocused 
            ? "0 0 0 3px rgba(34, 197, 94, 0.3), 0 10px 15px -3px rgba(0, 0, 0, 0.1)"
            : "0 4px 6px -1px rgba(0, 0, 0, 0.1)"
        }}
      />
      {value && (
        <button
          onClick={() => {
            setValue("");
            onSearch("");
          }}
          className="absolute right-3 top-1/2 transform -translate-y-1/2 text-amber-700 hover:text-amber-900 transition-colors"
        >
          ✕
        </button>
      )}
    </div>
  );
}