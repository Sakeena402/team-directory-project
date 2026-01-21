export interface Employee {
  ID: number;
  FIRSTNAME: string;
  LASTNAME: string;
  ROLE: string;
}

export interface EmployeeListResponse {
  SUCCESS: boolean;
  DATA: Employee[];
}

export interface CreateEmployeeInput {
  FIRSTNAME: string;
  LASTNAME: string;
  ROLE: string;
}
