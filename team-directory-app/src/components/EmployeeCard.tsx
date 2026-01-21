'use client';

import { motion } from "framer-motion";
import { Employee } from "../types/Employee";
import { useState } from "react";

interface EmployeeCardProps {
  employee: Employee;
  index: number;
  onDelete?: (id: number) => Promise<void>;
  isDeleting?: boolean;
}

/**
 * EmployeeCard Component
 * Displays employee information with delete action and smooth animations
 */
export const EmployeeCard = ({
  employee,
  index,
  onDelete,
  isDeleting = false,
}: EmployeeCardProps) => {
  const fullName = `${employee.FIRSTNAME} ${employee.LASTNAME}`;
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleDelete = async () => {
    if (!onDelete) return;
    setIsLoading(true);
    try {
      await onDelete(employee.ID);
      setShowDeleteConfirm(false);
    } catch (error) {
      console.error("Error deleting employee:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.4,
        delay: index * 0.05,
        ease: "easeOut",
      }}
      exit={{ opacity: 0, y: -20 }}
      whileHover={{ y: -4 }}
      className="group"
    >
      <div
        className="
          relative overflow-hidden rounded-lg border border-neutral-200
          bg-white p-6 shadow-sm transition-all duration-300
          hover:border-primary-400 hover:shadow-lg hover:shadow-primary-200
        "
      >
        {/* Gradient accent on hover */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          whileHover={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 0.3 }}
          className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-primary-400 to-accent-500 origin-left"
        />

        {/* Delete Button */}
        {onDelete && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: isDeleting ? 0.5 : 1, scale: 1 }}
            whileHover={{ scale: 1.1 }}
            onClick={() => setShowDeleteConfirm(true)}
            disabled={isDeleting || isLoading}
            className="
              absolute right-4 top-4 rounded-lg bg-red-50 p-2
              text-red-600 opacity-0 transition-all duration-200
              hover:bg-red-100 group-hover:opacity-100
              disabled:opacity-50 disabled:cursor-not-allowed
            "
            title="Delete employee"
          >
            <svg
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
              />
            </svg>
          </motion.button>
        )}

        {/* Avatar placeholder */}
        <motion.div
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.2 }}
          className="
            mb-4 inline-flex h-12 w-12 items-center justify-center
            rounded-full bg-gradient-to-br from-primary-400 to-accent-500
            text-lg font-bold text-white
          "
        >
          {employee.FIRSTNAME.charAt(0)}
          {employee.LASTNAME.charAt(0)}
        </motion.div>

        {/* Employee Name */}
        <h3
          className="
            mb-1 text-lg font-semibold text-neutral-900
            transition-colors duration-300 group-hover:text-primary-600
          "
        >
          {fullName}
        </h3>

        {/* Employee Role */}
        <p className="text-sm text-neutral-600 group-hover:text-neutral-700">
          {employee.ROLE}
        </p>

        {/* Employee ID (subtle) */}
        <p className="mt-3 text-xs text-neutral-400">ID: {employee.ID}</p>

        {/* Hover overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}
          transition={{ duration: 0.2 }}
          className="
            absolute inset-0 flex items-center justify-center
            bg-gradient-to-r from-primary-600/10 to-accent-600/10 backdrop-blur-sm
            pointer-events-none
          "
        >
          <span className="text-sm font-medium text-primary-600 opacity-0 group-hover:opacity-100 transition-opacity">
            View Details
          </span>
        </motion.div>
      </div>

      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm"
          onClick={() => !isLoading && setShowDeleteConfirm(false)}
        >
          <motion.div
            initial={{ scale: 0.95, y: 10 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.95, y: 10 }}
            onClick={(e) => e.stopPropagation()}
            className="rounded-lg bg-white p-6 shadow-xl"
          >
            <h3 className="text-lg font-semibold text-neutral-900">
              Delete Employee?
            </h3>
            <p className="mt-2 text-sm text-neutral-600">
              Are you sure you want to delete {fullName}? This action cannot be
              undone.
            </p>
            <div className="mt-6 flex gap-3">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setShowDeleteConfirm(false)}
                disabled={isLoading}
                className="
                  flex-1 rounded-lg border-2 border-neutral-200 px-4 py-2
                  font-medium text-neutral-900 transition-all hover:bg-neutral-50
                  disabled:opacity-50 disabled:cursor-not-allowed
                "
              >
                Cancel
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleDelete}
                disabled={isLoading}
                className="
                  flex-1 rounded-lg bg-red-600 px-4 py-2 font-medium text-white
                  transition-all hover:bg-red-700 hover:shadow-lg hover:shadow-red-300
                  disabled:opacity-50 disabled:cursor-not-allowed
                  flex items-center justify-center gap-2
                "
              >
                {isLoading ? (
                  <>
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity }}
                      className="h-4 w-4 border-2 border-white border-t-transparent rounded-full"
                    />
                    Deleting...
                  </>
                ) : (
                  'Delete'
                )}
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </motion.div>
  );
};
