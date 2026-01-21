'use client';

import React from "react"

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CreateEmployeeInput } from '../types/Employee';

interface AddEmployeeFormProps {
  onSubmit: (employee: CreateEmployeeInput) => Promise<void>;
  isOpen: boolean;
  onClose: () => void;
  isLoading?: boolean;
}

/**
 * AddEmployeeForm Component
 * Modal form for creating a new employee with validation and animations
 */
export const AddEmployeeForm = ({
  onSubmit,
  isOpen,
  onClose,
  isLoading = false,
}: AddEmployeeFormProps) => {
  const [formData, setFormData] = useState<CreateEmployeeInput>({
    FIRSTNAME: '',
    LASTNAME: '',
    ROLE: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);

  // Validate form fields
  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.FIRSTNAME.trim()) {
      newErrors.FIRSTNAME = 'First name is required';
    }
    if (!formData.LASTNAME.trim()) {
      newErrors.LASTNAME = 'Last name is required';
    }
    if (!formData.ROLE.trim()) {
      newErrors.ROLE = 'Role is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle form input change
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: '',
      }));
    }
  };

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    if (!validateForm()) {
      return;
    }

    try {
      await onSubmit(formData);
      // Reset form on successful submission
      setFormData({
        FIRSTNAME: '',
        LASTNAME: '',
        ROLE: '',
      });
      onClose();
    } catch (error) {
      setSubmitError(
        error instanceof Error ? error.message : 'Failed to create employee'
      );
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >
            <div className="w-full max-w-md rounded-xl bg-white shadow-2xl">
              {/* Header */}
              <div className="border-b border-neutral-200 px-6 py-4">
                <h2 className="text-xl font-semibold text-neutral-900">
                  Add New Employee
                </h2>
                <p className="mt-1 text-sm text-neutral-600">
                  Fill in the details below to add a new team member
                </p>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-4 px-6 py-4">
                {/* First Name Field */}
                <div>
                  <label className="block text-sm font-medium text-neutral-900 mb-2">
                    First Name
                  </label>
                  <input
                    type="text"
                    name="FIRSTNAME"
                    value={formData.FIRSTNAME}
                    onChange={handleChange}
                    placeholder="John"
                    disabled={isLoading}
                    className={`
                      w-full rounded-lg border-2 px-4 py-2 outline-none
                      transition-all duration-200
                      ${
                        errors.FIRSTNAME
                          ? 'border-red-500 bg-red-50'
                          : 'border-neutral-200 focus:border-primary-400 focus:shadow-md focus:shadow-primary-200'
                      }
                      disabled:bg-neutral-100 disabled:cursor-not-allowed
                    `}
                  />
                  {errors.FIRSTNAME && (
                    <motion.p
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-1 text-sm text-red-600"
                    >
                      {errors.FIRSTNAME}
                    </motion.p>
                  )}
                </div>

                {/* Last Name Field */}
                <div>
                  <label className="block text-sm font-medium text-neutral-900 mb-2">
                    Last Name
                  </label>
                  <input
                    type="text"
                    name="LASTNAME"
                    value={formData.LASTNAME}
                    onChange={handleChange}
                    placeholder="Doe"
                    disabled={isLoading}
                    className={`
                      w-full rounded-lg border-2 px-4 py-2 outline-none
                      transition-all duration-200
                      ${
                        errors.LASTNAME
                          ? 'border-red-500 bg-red-50'
                          : 'border-neutral-200 focus:border-primary-400 focus:shadow-md focus:shadow-primary-200'
                      }
                      disabled:bg-neutral-100 disabled:cursor-not-allowed
                    `}
                  />
                  {errors.LASTNAME && (
                    <motion.p
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-1 text-sm text-red-600"
                    >
                      {errors.LASTNAME}
                    </motion.p>
                  )}
                </div>

                {/* Role Field */}
                <div>
                  <label className="block text-sm font-medium text-neutral-900 mb-2">
                    Role
                  </label>
                  <input
                    type="text"
                    name="ROLE"
                    value={formData.ROLE}
                    onChange={handleChange}
                    placeholder="Software Engineer"
                    disabled={isLoading}
                    className={`
                      w-full rounded-lg border-2 px-4 py-2 outline-none
                      transition-all duration-200
                      ${
                        errors.ROLE
                          ? 'border-red-500 bg-red-50'
                          : 'border-neutral-200 focus:border-primary-400 focus:shadow-md focus:shadow-primary-200'
                      }
                      disabled:bg-neutral-100 disabled:cursor-not-allowed
                    `}
                  />
                  {errors.ROLE && (
                    <motion.p
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-1 text-sm text-red-600"
                    >
                      {errors.ROLE}
                    </motion.p>
                  )}
                </div>

                {/* Submit Error */}
                {submitError && (
                  <motion.div
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="rounded-lg border border-red-200 bg-red-50 p-3"
                  >
                    <p className="text-sm text-red-700">{submitError}</p>
                  </motion.div>
                )}

                {/* Buttons */}
                <div className="flex gap-3 pt-4">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="button"
                    onClick={onClose}
                    disabled={isLoading}
                    className="
                      flex-1 rounded-lg border-2 border-neutral-200
                      px-4 py-2 font-medium text-neutral-900
                      transition-all duration-200 hover:bg-neutral-50
                      disabled:opacity-50 disabled:cursor-not-allowed
                    "
                  >
                    Cancel
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    disabled={isLoading}
                    className="
                      flex-1 rounded-lg bg-gradient-to-r from-primary-500 to-accent-500
                      px-4 py-2 font-medium text-white
                      transition-all duration-200 hover:shadow-lg hover:shadow-primary-300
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
                        Creating...
                      </>
                    ) : (
                      'Add Employee'
                    )}
                  </motion.button>
                </div>
              </form>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
