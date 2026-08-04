/**
 * Standard API response used throughout the application.
 */
export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

/**
 * Standard API error response.
 */
export interface ApiError {
  success: false;
  message: string;
  error?: unknown;
}

/**
 * Generic paginated API response.
 */
export interface PaginatedResponse<T> {
  items: T[];
  page: number;
  pageSize: number;
  totalRecords: number;
  totalPages: number;
}