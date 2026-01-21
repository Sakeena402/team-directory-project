'use client';

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

interface SearchBarProps {
  onSearch: (query: string) => void;
  placeholder?: string;
}

/**
 * SearchBar Component
 * Provides real-time search input with debouncing and animations
 */
export const SearchBar = ({
  onSearch,
  placeholder = "Search by first or last name...",
}: SearchBarProps) => {
  const [query, setQuery] = useState("");
  const [isFocused, setIsFocused] = useState(false);

  // Debounce search to avoid excessive API calls
  useEffect(() => {
    const debounceTimer = setTimeout(() => {
      onSearch(query);
    }, 300);

    return () => clearTimeout(debounceTimer);
  }, [query, onSearch]);

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.1 }}
      className="w-full"
    >
      <div className="relative">
        {/* Search Icon */}
        <motion.div
          animate={{ color: isFocused ? "#0369a1" : "#9ca3af" }}
          transition={{ duration: 0.2 }}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-xl"
        >
          🔍
        </motion.div>

        {/* Input Field */}
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder={placeholder}
          className={`
            w-full rounded-lg border-2 bg-white py-3 pl-12 pr-4
            text-neutral-900 placeholder-neutral-500 outline-none
            transition-all duration-300
            ${
              isFocused
                ? "border-primary-400 shadow-lg shadow-primary-200"
                : "border-neutral-200 shadow-sm hover:border-neutral-300"
            }
          `}
        />

        {/* Clear Button */}
        {query && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.2 }}
            onClick={() => setQuery("")}
            className="
              absolute right-4 top-1/2 -translate-y-1/2 text-lg
              text-neutral-400 hover:text-neutral-600 transition-colors
            "
          >
            ✕
          </motion.button>
        )}

        {/* Animated Bottom Border */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: isFocused ? 1 : 0 }}
          transition={{ duration: 0.3 }}
          className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-primary-400 to-accent-500 origin-left"
        />
      </div>
    </motion.div>
  );
};
