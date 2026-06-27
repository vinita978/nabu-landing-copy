/**
 * Frontend Error Handling Service
 * Provides consistent error handling, display, and user feedback for frontend components
 */

export interface FrontendError {
  type: 'validation' | 'authentication' | 'authorization' | 'not_found' | 'external_api' | 'internal' | 'payment' | 'voucher' | 'storage' | 'network';
  severity: 'low' | 'medium' | 'high' | 'critical';
  message: string;
  code: string;
  timestamp: string;
  details?: any;
  context?: {
    module?: string;
    operation?: string;
    userId?: string;
    orderId?: string;
    transactionId?: string;
  };
}

export interface ApiErrorResponse {
  status: 0 | 1;
  message: string;
  data?: any;
  error?: {
    type: string;
    code: string;
    timestamp: string;
    details?: any;
    context?: any;
  };
}

export interface ErrorDisplayOptions {
  showToast?: boolean;
  showModal?: boolean;
  showInline?: boolean;
  autoHide?: boolean;
  hideAfter?: number; // milliseconds
  retryable?: boolean;
  onRetry?: () => void;
  onDismiss?: () => void;
}

export class FrontendErrorHandler {
  private static instance: FrontendErrorHandler;
  private errorLog: FrontendError[] = [];
  private listeners: Array<(error: FrontendError) => void> = [];

  private constructor() {}

  public static getInstance(): FrontendErrorHandler {
    if (!FrontendErrorHandler.instance) {
      FrontendErrorHandler.instance = new FrontendErrorHandler();
    }
    return FrontendErrorHandler.instance;
  }

  /**
   * Handle API error response
   */
  public handleApiError(
    errorResponse: ApiErrorResponse,
    context?: Partial<FrontendError['context']>,
    options: ErrorDisplayOptions = {}
  ): FrontendError {
    const error: FrontendError = {
      type: this.mapErrorType(errorResponse.error?.type || 'internal'),
      severity: this.mapErrorSeverity(errorResponse.error?.type || 'internal'),
      message: errorResponse.message,
      code: errorResponse.error?.code || 'UNKNOWN_ERROR',
      timestamp: errorResponse.error?.timestamp || new Date().toISOString(),
      details: errorResponse.error?.details,
      context: {
        ...errorResponse.error?.context,
        ...context
      }
    };

    this.logError(error);
    this.notifyListeners(error);
    this.displayError(error, options);

    return error;
  }

  /**
   * Handle generic JavaScript errors
   */
  public handleGenericError(
    error: Error,
    context?: Partial<FrontendError['context']>,
    options: ErrorDisplayOptions = {}
  ): FrontendError {
    const frontendError: FrontendError = {
      type: 'internal',
      severity: 'medium',
      message: error.message || 'An unexpected error occurred',
      code: 'GENERIC_ERROR',
      timestamp: new Date().toISOString(),
      details: {
        stack: error.stack,
        name: error.name
      },
      context
    };

    this.logError(frontendError);
    this.notifyListeners(frontendError);
    this.displayError(frontendError, options);

    return frontendError;
  }

  /**
   * Handle network errors
   */
  public handleNetworkError(
    error: any,
    context?: Partial<FrontendError['context']>,
    options: ErrorDisplayOptions = {}
  ): FrontendError {
    const frontendError: FrontendError = {
      type: 'network',
      severity: 'high',
      message: 'Network connection error. Please check your internet connection.',
      code: 'NETWORK_ERROR',
      timestamp: new Date().toISOString(),
      details: {
        originalError: error,
        url: error?.config?.url || 'Unknown',
        method: error?.config?.method || 'Unknown'
      },
      context
    };

    this.logError(frontendError);
    this.notifyListeners(frontendError);
    this.displayError(frontendError, options);

    return frontendError;
  }

  /**
   * Handle validation errors
   */
  public handleValidationError(
    message: string,
    details?: any,
    context?: Partial<FrontendError['context']>,
    options: ErrorDisplayOptions = {}
  ): FrontendError {
    const error: FrontendError = {
      type: 'validation',
      severity: 'medium',
      message,
      code: 'VALIDATION_ERROR',
      timestamp: new Date().toISOString(),
      details,
      context
    };

    this.logError(error);
    this.notifyListeners(error);
    this.displayError(error, options);

    return error;
  }

  /**
   * Handle payment errors
   */
  public handlePaymentError(
    message: string,
    details?: any,
    context?: Partial<FrontendError['context']>,
    options: ErrorDisplayOptions = {}
  ): FrontendError {
    const error: FrontendError = {
      type: 'payment',
      severity: 'critical',
      message,
      code: 'PAYMENT_ERROR',
      timestamp: new Date().toISOString(),
      details,
      context
    };

    this.logError(error);
    this.notifyListeners(error);
    this.displayError(error, options);

    return error;
  }

  /**
   * Handle voucher errors
   */
  public handleVoucherError(
    message: string,
    details?: any,
    context?: Partial<FrontendError['context']>,
    options: ErrorDisplayOptions = {}
  ): FrontendError {
    const error: FrontendError = {
      type: 'voucher',
      severity: 'high',
      message,
      code: 'VOUCHER_ERROR',
      timestamp: new Date().toISOString(),
      details,
      context
    };

    this.logError(error);
    this.notifyListeners(error);
    this.displayError(error, options);

    return error;
  }

  /**
   * Add error listener
   */
  public addErrorListener(listener: (error: FrontendError) => void): () => void {
    this.listeners.push(listener);
    return () => {
      const index = this.listeners.indexOf(listener);
      if (index > -1) {
        this.listeners.splice(index, 1);
      }
    };
  }

  /**
   * Get error statistics
   */
  public getErrorStats() {
    const stats = {
      total: this.errorLog.length,
      byType: {} as Record<FrontendError['type'], number>,
      bySeverity: {} as Record<FrontendError['severity'], number>,
      byModule: {} as Record<string, number>,
      recent: this.errorLog.slice(-10)
    };

    this.errorLog.forEach(error => {
      stats.byType[error.type] = (stats.byType[error.type] || 0) + 1;
      stats.bySeverity[error.severity] = (stats.bySeverity[error.severity] || 0) + 1;
      if (error.context?.module) {
        stats.byModule[error.context.module] = (stats.byModule[error.context.module] || 0) + 1;
      }
    });

    return stats;
  }

  /**
   * Clear error log
   */
  public clearErrorLog(): void {
    this.errorLog = [];
  }

  /**
   * Get user-friendly error message
   */
  public getUserFriendlyMessage(error: FrontendError): string {
    switch (error.type) {
      case 'validation':
        return error.message || 'Please check your input and try again.';
      case 'authentication':
        return 'Please log in to continue.';
      case 'authorization':
        return 'You do not have permission to perform this action.';
      case 'not_found':
        return 'The requested resource was not found.';
      case 'external_api':
        return 'A service is temporarily unavailable. Please try again later.';
      case 'payment':
        return 'Payment processing failed. Please try again or contact support.';
      case 'voucher':
        return 'Voucher processing failed. Please contact support for assistance.';
      case 'network':
        return 'Network connection error. Please check your internet connection.';
      case 'storage':
        return 'Data storage error. Please try again.';
      default:
        return 'An unexpected error occurred. Please try again.';
    }
  }

  /**
   * Check if error is retryable
   */
  public isRetryable(error: FrontendError): boolean {
    return ['network', 'external_api', 'internal'].includes(error.type) && 
           error.severity !== 'critical';
  }

  /**
   * Get retry delay based on error type
   */
  public getRetryDelay(error: FrontendError): number {
    switch (error.type) {
      case 'network':
        return 2000; // 2 seconds
      case 'external_api':
        return 5000; // 5 seconds
      case 'internal':
        return 1000; // 1 second
      default:
        return 0;
    }
  }

  private logError(error: FrontendError): void {
    this.errorLog.push(error);
    
    // Console logging with emoji and structured format
    const emoji = this.getSeverityEmoji(error.severity);
    const moduleTag = error.context?.module ? `[${error.context.module.toUpperCase()}]` : '[FRONTEND]';
    
    console.error(`${emoji} ${moduleTag} ${error.message}`);
    console.error(`${emoji} ${moduleTag} Type: ${error.type}, Code: ${error.code}, Severity: ${error.severity}`);
    
    if (error.context?.orderId) {
      console.error(`${emoji} ${moduleTag} Order ID: ${error.context.orderId}`);
    }
    
    if (error.details) {
      console.error(`${emoji} ${moduleTag} Details:`, error.details);
    }
  }

  private notifyListeners(error: FrontendError): void {
    this.listeners.forEach(listener => {
      try {
        listener(error);
      } catch (listenerError) {
        console.error('Error in error listener:', listenerError);
      }
    });
  }

  private displayError(error: FrontendError, options: ErrorDisplayOptions): void {
    // This will be implemented with React components
    // For now, we'll use console logging
    if (options.showToast !== false) {
      console.log('Displaying error toast:', error.message);
    }
    
    if (options.showModal) {
      console.log('Displaying error modal:', error.message);
    }
  }

  private mapErrorType(backendType: string): FrontendError['type'] {
    const typeMap: Record<string, FrontendError['type']> = {
      'VALIDATION': 'validation',
      'AUTHENTICATION': 'authentication',
      'AUTHORIZATION': 'authorization',
      'NOT_FOUND': 'not_found',
      'EXTERNAL_API': 'external_api',
      'INTERNAL': 'internal',
      'PAYMENT': 'payment',
      'VOUCHER': 'voucher',
      'STORAGE': 'storage',
      'NETWORK': 'network'
    };
    
    return typeMap[backendType] || 'internal';
  }

  private mapErrorSeverity(backendType: string): FrontendError['severity'] {
    const severityMap: Record<string, FrontendError['severity']> = {
      'VALIDATION': 'medium',
      'AUTHENTICATION': 'high',
      'AUTHORIZATION': 'high',
      'NOT_FOUND': 'medium',
      'EXTERNAL_API': 'high',
      'INTERNAL': 'medium',
      'PAYMENT': 'critical',
      'VOUCHER': 'high',
      'STORAGE': 'medium',
      'NETWORK': 'high'
    };
    
    return severityMap[backendType] || 'medium';
  }

  private getSeverityEmoji(severity: FrontendError['severity']): string {
    switch (severity) {
      case 'low': return '🔵';
      case 'medium': return '🟡';
      case 'high': return '🟠';
      case 'critical': return '🔴';
      default: return '⚪';
    }
  }
}

// Export singleton instance
export const frontendErrorHandler = FrontendErrorHandler.getInstance();

// Convenience functions
export const handleApiError = (errorResponse: ApiErrorResponse, context?: Partial<FrontendError['context']>, options?: ErrorDisplayOptions) =>
  frontendErrorHandler.handleApiError(errorResponse, context, options);

export const handleGenericError = (error: Error, context?: Partial<FrontendError['context']>, options?: ErrorDisplayOptions) =>
  frontendErrorHandler.handleGenericError(error, context, options);

export const handleNetworkError = (error: any, context?: Partial<FrontendError['context']>, options?: ErrorDisplayOptions) =>
  frontendErrorHandler.handleNetworkError(error, context, options);

export const handleValidationError = (message: string, details?: any, context?: Partial<FrontendError['context']>, options?: ErrorDisplayOptions) =>
  frontendErrorHandler.handleValidationError(message, details, context, options);

export const handlePaymentError = (message: string, details?: any, context?: Partial<FrontendError['context']>, options?: ErrorDisplayOptions) =>
  frontendErrorHandler.handlePaymentError(message, details, context, options);

export const handleVoucherError = (message: string, details?: any, context?: Partial<FrontendError['context']>, options?: ErrorDisplayOptions) =>
  frontendErrorHandler.handleVoucherError(message, details, context, options);
