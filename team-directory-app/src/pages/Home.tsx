//team-directory-app/src/pages/Home.tsx
'use client';

import { useEffect, useState, useCallback } from "react";
import { motion } from "framer-motion";
import { Employee, CreateEmployeeInput } from "../types/Employee";
import { employeeApi } from "../api/employeeApi";
import { SearchBar } from "../components/SearchBar";
import { EmployeeTable } from "../components/EmployeeTable";
import { AddEmployeeForm } from "../components/AddEmployeeForm";

/**
 * Home Page
 * Main page displaying the Team Directory with full CRUD functionality
 */
export const Home = () => {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [filteredEmployees, setFilteredEmployees] = useState<Employee[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [deletingId, setDeletingId] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  // Fetch all employees on component mount
  useEffect(() => {
    fetchEmployees();
  }, []);

  // Clear success message after 3 seconds
  useEffect(() => {
    if (successMessage) {
      const timer = setTimeout(() => setSuccessMessage(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [successMessage]);

  // Fetch all employees
  const fetchEmployees = async () => {
    try {
      setIsLoading(true);
      setError(null);
      const data = await employeeApi.getAllEmployees();
      setEmployees(data);
      setFilteredEmployees(data);
    } catch (err) {
      console.error("[Home] Error fetching employees:", err);
      setError(
        "Failed to load employees. Please check if the backend is running on http://localhost:8500"
      );
      setEmployees([]);
      setFilteredEmployees([]);
    } finally {
      setIsLoading(false);
    }
  };

  // Handle search with API call
  const handleSearch = useCallback(
    async (query: string) => {
      setSearchQuery(query);

      if (!query.trim()) {
        setFilteredEmployees(employees);
        return;
      }

      try {
        setError(null);
        const results = await employeeApi.searchEmployees(query);
        setFilteredEmployees(results);
      } catch (err) {
        console.error("[Home] Error searching employees:", err);
        setError("Search failed. Please try again.");
        setFilteredEmployees([]);
      }
    },
    [employees]
  );

  // Handle employee creation
  const handleAddEmployee = async (newEmployee: CreateEmployeeInput) => {
    try {
      setIsSubmitting(true);
      setError(null);
      await employeeApi.createEmployee(newEmployee);
      setSuccessMessage(
        `${newEmployee.FIRSTNAME} ${newEmployee.LASTNAME} has been added successfully!`
      );
      // Refresh the employee list
      await fetchEmployees();
      setIsFormOpen(false);
    } catch (err) {
      console.error("[Home] Error creating employee:", err);
      setError(
        err instanceof Error ? err.message : "Failed to create employee"
      );
      throw err;
    } finally {
      setIsSubmitting(false);
    }
  };

  // Handle employee deletion
  const handleDeleteEmployee = async (id: number) => {
    try {
      setDeletingId(id);
      setError(null);
      await employeeApi.deleteEmployee(id);
      setSuccessMessage("Employee has been deleted successfully!");
      // Refresh the employee list
      await fetchEmployees();
    } catch (err) {
      console.error("[Home] Error deleting employee:", err);
      setError(
        err instanceof Error ? err.message : "Failed to delete employee"
      );
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-neutral-50 via-neutral-50 to-primary-50">
      {/* Header Background Animation */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.1 }}
        transition={{ duration: 0.8 }}
        className="absolute inset-0 pointer-events-none"
      >
        <div className="absolute top-0 -right-40 w-80 h-80 bg-primary-300 rounded-full blur-3xl" />
        <div className="absolute top-40 -left-40 w-80 h-80 bg-accent-300 rounded-full blur-3xl" />
      </motion.div>

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Hero Section with Add Button */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <div className="text-center sm:text-left">
              <h1 className="mb-2 text-4xl font-bold text-neutral-900 sm:text-5xl">
                <span className="bg-gradient-to-r from-primary-600 to-accent-600 bg-clip-text text-transparent">
                  Team Directory
                </span>
              </h1>
              <p className="text-lg text-neutral-600">
                Find and manage your team members
              </p>
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsFormOpen(true)}
              className="
                rounded-lg bg-gradient-to-r from-primary-500 to-accent-500
                px-6 py-3 font-medium text-white shadow-lg shadow-primary-300
                transition-all hover:shadow-xl
                whitespace-nowrap
              "
            >
              <span className="mr-2">+</span>Add Employee
            </motion.button>
          </div>
        </motion.div>

        {/* Success Message */}
        {successMessage && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="mb-8 rounded-lg border-l-4 border-green-500 bg-green-50 p-4"
          >
            <p className="text-sm font-medium text-green-800">{successMessage}</p>
          </motion.div>
        )}

        {/* Error Message */}
        {error && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="mb-8 rounded-lg border-l-4 border-red-500 bg-red-50 p-4"
          >
            <p className="text-sm font-medium text-red-800">{error}</p>
          </motion.div>
        )}

        {/* Search Section */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mb-12"
        >
          <SearchBar onSearch={handleSearch} />
        </motion.div>

        {/* Employee Count */}
        {!isLoading && !error && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3, delay: 0.2 }}
            className="mb-6 text-sm text-neutral-600"
          >
            {searchQuery ? (
              <>
                Found{' '}
                <span className="font-semibold">{filteredEmployees.length}</span>{' '}
                employee{filteredEmployees.length !== 1 ? 's' : ''} matching "
                {searchQuery}"
              </>
            ) : (
              <>
                Total{' '}
                <span className="font-semibold">{employees.length}</span> team
                member{employees.length !== 1 ? 's' : ''}
              </>
            )}
          </motion.div>
        )}

        {/* Employee Grid */}
        <EmployeeTable
          employees={filteredEmployees}
          isLoading={isLoading}
          onDelete={handleDeleteEmployee}
          deletingId={deletingId}
        />

        {/* Footer Info */}
        {!isLoading && !error && filteredEmployees.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.3 }}
            className="mt-12 text-center text-sm text-neutral-500"
          >
            <p>Last updated: {new Date().toLocaleString()}</p>
          </motion.div>
        )}
      </div>

      {/* Add Employee Form Modal */}
      <AddEmployeeForm
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        onSubmit={handleAddEmployee}
        isLoading={isSubmitting}
      />
    </main>
  );
};
