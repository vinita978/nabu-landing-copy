/**
 * Centralized Error Handling System
 * Provides consistent error logging, formatting, and API responses
 */

import { ApiResponse } from './apiResponse';

export enum ErrorType {
  VALIDATION = 'VALIDATION',
  AUTHENTICATION = 'AUTHENTICATION',
  AUTHORIZATION = 'AUTHORIZATION',
  NOT_FOUND = 'NOT_FOUND',
  EXTERNAL_API = 'EXTERNAL_API',
  INTERNAL = 'INTERNAL',
  PAYMENT = 'PAYMENT',
  VOUCHER = 'VOUCHER',
  STORAGE = 'STORAGE',
  NETWORK = 'NETWORK'
}

export enum ErrorSeverity {
  LOW = 'LOW',
  MEDIUM = 'MEDIUM',
  HIGH = 'HIGH',
  CRITICAL = 'CRITICAL'
}

export interface ErrorContext {
  module: string;
  operation?: string;
  userId?: string;
  orderId?: string;
  transactionId?: string;
  metadata?: Record<string, any>;
}

export interface ApiError {
  type: ErrorType;
  severity: ErrorSeverity;
  message: string;
  code: string;
  context: ErrorContext;
  timestamp: string;
  stack?: string;
  details?: any;
}

export class AppError extends Error {
  public readonly type: ErrorType;
  public readonly severity: ErrorSeverity;
  public readonly code: string;
  public readonly context: ErrorContext;
  public readonly timestamp: string;
  public readonly details?: any;

  constructor(
    type: ErrorType,
    message: string,
    code: string,
    context: ErrorContext,
    severity: ErrorSeverity = ErrorSeverity.MEDIUM,
    details?: any
  ) {
    super(message);
    this.name = 'AppError';
    this.type = type;
    this.severity = severity;
    this.code = code;
    this.context = context;
    this.timestamp = new Date().toISOString();
    this.details = details;
  }
}

export class ErrorHandler {
  private static instance: ErrorHandler;
  private errorLog: ApiError[] = [];

  private constructor() {}

  public static getInstance(): ErrorHandler {
    if (!ErrorHandler.instance) {
      ErrorHandler.instance = new ErrorHandler();
    }
    return ErrorHandler.instance;
  }

  /**
   * Log an error with structured format
   */
  public logError(error: AppError | Error, context?: Partial<ErrorContext>): void {
    const apiError: ApiError = this.normalizeError(error, context);
    
    // Add to internal log
    this.errorLog.push(apiError);
    
    // Console logging with emoji and structured format
    const emoji = this.getSeverityEmoji(apiError.severity);
    const moduleTag = `[${apiError.context.module.toUpperCase()}]`;
    
    console.error(`${emoji} ${moduleTag} ${apiError.message}`);
    console.error(`${emoji} ${moduleTag} Type: ${apiError.type}, Code: ${apiError.code}, Severity: ${apiError.severity}`);
    
    if (apiError.context.orderId) {
      console.error(`${emoji} ${moduleTag} Order ID: ${apiError.context.orderId}`);
    }
    
    if (apiError.context.transactionId) {
      console.error(`${emoji} ${moduleTag} Transaction ID: ${apiError.context.transactionId}`);
    }
    
    if (apiError.details) {
      console.error(`${emoji} ${moduleTag} Details:`, JSON.stringify(apiError.details, null, 2));
    }
    
    if (apiError.stack) {
      console.error(`${emoji} ${moduleTag} Stack:`, apiError.stack);
    }
  }

  /**
   * Create a standardized API error response
   */
  public createApiErrorResponse(
    error: AppError | Error,
    context?: Partial<ErrorContext>,
    statusCode: number = 500
  ): ApiResponse {
    const apiError = this.normalizeError(error, context);
    this.logError(error, context);

    // Don't expose sensitive details in production
    const isProduction = process.env.NODE_ENV === 'production';
    
    return {
      status: 0,
      message: isProduction ? this.getPublicMessage(apiError) : apiError.message,
      error: {
        type: apiError.type,
        code: apiError.code,
        timestamp: apiError.timestamp,
        ...(isProduction ? {} : {
          details: apiError.details,
          context: apiError.context
        })
      }
    };
  }

  /**
   * Create validation error
   */
  public createValidationError(
    message: string,
    context: ErrorContext,
    details?: any
  ): AppError {
    return new AppError(
      ErrorType.VALIDATION,
      message,
      'VALIDATION_ERROR',
      context,
      ErrorSeverity.MEDIUM,
      details
    );
  }

  /**
   * Create authentication error
   */
  public createAuthError(
    message: string,
    context: ErrorContext,
    details?: any
  ): AppError {
    return new AppError(
      ErrorType.AUTHENTICATION,
      message,
      'AUTH_ERROR',
      context,
      ErrorSeverity.HIGH,
      details
    );
  }

  /**
   * Create external API error
   */
  public createExternalApiError(
    message: string,
    context: ErrorContext,
    details?: any
  ): AppError {
    return new AppError(
      ErrorType.EXTERNAL_API,
      message,
      'EXTERNAL_API_ERROR',
      context,
      ErrorSeverity.HIGH,
      details
    );
  }

  /**
   * Create payment error
   */
  public createPaymentError(
    message: string,
    context: ErrorContext,
    details?: any
  ): AppError {
    return new AppError(
      ErrorType.PAYMENT,
      message,
      'PAYMENT_ERROR',
      context,
      ErrorSeverity.CRITICAL,
      details
    );
  }

  /**
   * Create voucher error
   */
  public createVoucherError(
    message: string,
    context: ErrorContext,
    details?: any
  ): AppError {
    return new AppError(
      ErrorType.VOUCHER,
      message,
      'VOUCHER_ERROR',
      context,
      ErrorSeverity.HIGH,
      details
    );
  }

  /**
   * Create storage error
   */
  public createStorageError(
    message: string,
    context: ErrorContext,
    details?: any
  ): AppError {
    return new AppError(
      ErrorType.STORAGE,
      message,
      'STORAGE_ERROR',
      context,
      ErrorSeverity.MEDIUM,
      details
    );
  }

  /**
   * Get error statistics
   */
  public getErrorStats() {
    const stats = {
      total: this.errorLog.length,
      byType: {} as Record<ErrorType, number>,
      bySeverity: {} as Record<ErrorSeverity, number>,
      byModule: {} as Record<string, number>,
      recent: this.errorLog.slice(-10)
    };

    this.errorLog.forEach(error => {
      stats.byType[error.type] = (stats.byType[error.type] || 0) + 1;
      stats.bySeverity[error.severity] = (stats.bySeverity[error.severity] || 0) + 1;
      stats.byModule[error.context.module] = (stats.byModule[error.context.module] || 0) + 1;
    });

    return stats;
  }

  /**
   * Clear error log
   */
  public clearErrorLog(): void {
    this.errorLog = [];
  }

  private normalizeError(error: AppError | Error, context?: Partial<ErrorContext>): ApiError {
    if (error instanceof AppError) {
      return {
        type: error.type,
        severity: error.severity,
        message: error.message,
        code: error.code,
        context: { ...error.context, ...context },
        timestamp: error.timestamp,
        stack: error.stack,
        details: error.details
      };
    }

    // Convert regular Error to ApiError
    return {
      type: ErrorType.INTERNAL,
      severity: ErrorSeverity.MEDIUM,
      message: error.message,
      code: 'INTERNAL_ERROR',
      context: {
        module: 'UNKNOWN',
        ...context
      },
      timestamp: new Date().toISOString(),
      stack: error.stack
    };
  }

  private getSeverityEmoji(severity: ErrorSeverity): string {
    switch (severity) {
      case ErrorSeverity.LOW: return '🔵';
      case ErrorSeverity.MEDIUM: return '🟡';
      case ErrorSeverity.HIGH: return '🟠';
      case ErrorSeverity.CRITICAL: return '🔴';
      default: return '⚪';
    }
  }

  private getPublicMessage(apiError: ApiError): string {
    // Return user-friendly messages for production
    switch (apiError.type) {
      case ErrorType.VALIDATION:
        return 'Invalid request data provided';
      case ErrorType.AUTHENTICATION:
        return 'Authentication required';
      case ErrorType.AUTHORIZATION:
        return 'Access denied';
      case ErrorType.NOT_FOUND:
        return 'Resource not found';
      case ErrorType.EXTERNAL_API:
        return 'External service temporarily unavailable';
      case ErrorType.PAYMENT:
        return 'Payment processing error';
      case ErrorType.VOUCHER:
        return 'Voucher processing error';
      case ErrorType.STORAGE:
        return 'Data storage error';
      case ErrorType.NETWORK:
        return 'Network connection error';
      default:
        return 'An unexpected error occurred';
    }
  }
}

// Export singleton instance
export const errorHandler = ErrorHandler.getInstance();

// Convenience functions for common error types
export const createValidationError = (message: string, context: ErrorContext, details?: any) =>
  errorHandler.createValidationError(message, context, details);

export const createAuthError = (message: string, context: ErrorContext, details?: any) =>
  errorHandler.createAuthError(message, context, details);

export const createExternalApiError = (message: string, context: ErrorContext, details?: any) =>
  errorHandler.createExternalApiError(message, context, details);

export const createPaymentError = (message: string, context: ErrorContext, details?: any) =>
  errorHandler.createPaymentError(message, context, details);

export const createVoucherError = (message: string, context: ErrorContext, details?: any) =>
  errorHandler.createVoucherError(message, context, details);

export const createStorageError = (message: string, context: ErrorContext, details?: any) =>
  errorHandler.createStorageError(message, context, details);

export const logError = (error: AppError | Error, context?: Partial<ErrorContext>) =>
  errorHandler.logError(error, context);

export const createApiErrorResponse = (error: AppError | Error, context?: Partial<ErrorContext>, statusCode?: number) =>
  errorHandler.createApiErrorResponse(error, context, statusCode);
