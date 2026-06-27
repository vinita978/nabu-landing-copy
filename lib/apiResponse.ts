/**
 * Standardized API Response Wrapper
 * Provides consistent response format for all API endpoints
 */

import { NextResponse } from 'next/server';
import { errorHandler, AppError, ErrorContext } from './errorHandler';

export interface ApiResponse<T = any> {
  status: 0 | 1;
  message: string;
  data?: T;
  error?: {
    type: string;
    code: string;
    timestamp: string;
    details?: any;
    context?: ErrorContext;
  };
}

export class ApiResponseHandler {
  /**
   * Create a successful response
   */
  public static success<T>(data: T, message: string = 'Success'): NextResponse<ApiResponse<T>> {
    return NextResponse.json({
      status: 1,
      message,
      data
    });
  }

  /**
   * Create an error response
   */
  public static error(
    error: AppError | Error,
    context?: Partial<ErrorContext>,
    statusCode: number = 500
  ): NextResponse<ApiResponse<any>> {
    const errorResponse = errorHandler.createApiErrorResponse(error, context, statusCode);
    return NextResponse.json(errorResponse, { status: statusCode });
  }

  /**
   * Create a validation error response
   */
  public static validationError(
    message: string,
    context: ErrorContext,
    details?: any,
    statusCode: number = 400
  ): NextResponse<ApiResponse<any>> {
    const error = errorHandler.createValidationError(message, context, details);
    return this.error(error, context, statusCode);
  }

  /**
   * Create an authentication error response
   */
  public static authError(
    message: string,
    context: ErrorContext,
    details?: any,
    statusCode: number = 401
  ): NextResponse<ApiResponse<any>> {
    const error = errorHandler.createAuthError(message, context, details);
    return this.error(error, context, statusCode);
  }

  /**
   * Create an authorization error response
   */
  public static authorizationError(
    message: string,
    context: ErrorContext,
    details?: any,
    statusCode: number = 403
  ): NextResponse<ApiResponse<any>> {
    const error = errorHandler.createAuthError(message, context, details);
    return this.error(error, context, statusCode);
  }

  /**
   * Create a not found error response
   */
  public static notFound(
    message: string,
    context: ErrorContext,
    details?: any,
    statusCode: number = 404
  ): NextResponse<ApiResponse<any>> {
    const error = errorHandler.createValidationError(message, context, details);
    return this.error(error, context, statusCode);
  }

  /**
   * Create an external API error response
   */
  public static externalApiError(
    message: string,
    context: ErrorContext,
    details?: any,
    statusCode: number = 502
  ): NextResponse<ApiResponse<any>> {
    const error = errorHandler.createExternalApiError(message, context, details);
    return this.error(error, context, statusCode);
  }

  /**
   * Create a payment error response
   */
  public static paymentError(
    message: string,
    context: ErrorContext,
    details?: any,
    statusCode: number = 400
  ): NextResponse<ApiResponse<any>> {
    const error = errorHandler.createPaymentError(message, context, details);
    return this.error(error, context, statusCode);
  }

  /**
   * Create a voucher error response
   */
  public static voucherError(
    message: string,
    context: ErrorContext,
    details?: any,
    statusCode: number = 400
  ): NextResponse<ApiResponse<any>> {
    const error = errorHandler.createVoucherError(message, context, details);
    return this.error(error, context, statusCode);
  }

  /**
   * Create a storage error response
   */
  public static storageError(
    message: string,
    context: ErrorContext,
    details?: any,
    statusCode: number = 500
  ): NextResponse<ApiResponse<any>> {
    const error = errorHandler.createStorageError(message, context, details);
    return this.error(error, context, statusCode);
  }

  /**
   * Create an internal server error response
   */
  public static internalError(
    message: string,
    context: ErrorContext,
    details?: any,
    statusCode: number = 500
  ): NextResponse<ApiResponse<any>> {
    const error = errorHandler.createValidationError(message, context, details);
    return this.error(error, context, statusCode);
  }
}

// Convenience exports
export const ApiResponse = ApiResponseHandler;
