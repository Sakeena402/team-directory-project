'use client';

import { motion, AnimatePresence } from "framer-motion";
import { EmployeeCard } from "./EmployeeCard";
import { Employee } from "../types/Employee";

interface EmployeeTableProps {
  employees: Employee[];
  isLoading: boolean;
  onDelete?: (id: number) => Promise<void>;
  deletingId?: number | null;
}

/**
 * EmployeeTable Component
 * Grid layout displaying employee cards with staggered animations and delete capability
 */
export const EmployeeTable = ({
  employees,
  isLoading,
  onDelete,
  deletingId,
}: EmployeeTableProps) => {
  if (isLoading) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4 }}
        className="flex items-center justify-center py-16"
      >
        <div className="text-center">
          {/* Loading spinner */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            className="mx-auto mb-4 h-12 w-12 rounded-full border-4 border-neutral-200 border-t-primary-500"
          />
          <p className="text-neutral-600">Loading team members...</p>
        </div>
      </motion.div>
    );
  }

  if (employees.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="flex items-center justify-center py-16"
      >
        <div className="text-center">
          <div className="mb-4 text-5xl">🔍</div>
          <h3 className="mb-2 text-lg font-semibold text-neutral-900">
            No employees found
          </h3>
          <p className="text-neutral-600">
            Try adjusting your search criteria or add a new employee
          </p>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4, delay: 0.1 }}
      className="grid gap-4 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
    >
      <AnimatePresence>
        {employees.map((employee, index) => (
          <EmployeeCard
            key={`${employee.ID}-${employee.FIRSTNAME}`}
            employee={employee}
            index={index}
            onDelete={onDelete}
            isDeleting={deletingId === employee.ID}
          />
        ))}
      </AnimatePresence>
    </motion.div>
  );
};
