/**
 * Common reusable types used across the application.
 */

/**
 * Represents audit information available on most database records.
 */
export interface BaseEntity {
  id: number;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Status used across entities.
 */
export type Status = "ACTIVE" | "INACTIVE";

/**
 * Generic option for dropdowns.
 */
export interface SelectOption {
  label: string;
  value: string | number;
}

/**
 * Standard pagination request.
 */
export interface PaginationRequest {
  page: number;
  pageSize: number;
}

/**
 * Standard pagination response.
 */
export interface PaginationResponse {
  page: number;
  pageSize: number;
  totalRecords: number;
  totalPages: number;
}