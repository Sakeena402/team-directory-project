//team-directory-app/src/api/employeeApi.ts
import axios, { AxiosError } from "axios";
import { Employee, EmployeeListResponse, CreateEmployeeInput } from "../types/Employee";

class ApiError extends Error {
  status?: number;
  constructor(message: string, status?: number) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

class EmployeeApiService {
  private api = axios.create({
    baseURL: "http://localhost:8500/team-directory-project/backend/api/employees/EmployeeController.cfc",
    timeout: 10000,
  });

  private handleError(error: unknown): never {
    if (error instanceof AxiosError) {
      throw new ApiError(
        error.response?.data?.MESSAGE || "Server error",
        error.response?.status
      );
    }
    throw new ApiError("Unexpected error occurred");
  }

  async getAllEmployees(): Promise<Employee[]> {
    try {
      const res = await this.api.get<EmployeeListResponse>("", {
        params: { method: "getAll" },
      });

      if (!res.data.SUCCESS) throw new ApiError("Failed to fetch employees");
      return res.data.DATA;
    } catch (error) {
      this.handleError(error);
    }
  }

  async searchEmployees(q: string): Promise<Employee[]> {
    try {
      const res = await this.api.get<EmployeeListResponse>("", {
        params: { method: "search", q },
      });
      if (!res.data.SUCCESS) throw new ApiError("Search failed");
      return res.data.DATA;
    } catch (error) {
      this.handleError(error);
    }
  }

  async createEmployee(data: CreateEmployeeInput): Promise<void> {
    try {
      await this.api.post("", null, {
        params: { method: "create", ...data },
      });
    } catch (error) {
      this.handleError(error);
    }
  }

  async deleteEmployee(id: number): Promise<void> {
    try {
      await this.api.post("", null, {
        params: { method: "delete", ID: id },
      });
    } catch (error) {
      this.handleError(error);
    }
  }
}

// 🔹 Fix: create and export the instance
export const employeeApi = new EmployeeApiService();
