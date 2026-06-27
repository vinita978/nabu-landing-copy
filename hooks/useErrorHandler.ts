'use client';

import { useCallback, useEffect, useState } from 'react';
import { frontendErrorHandler, FrontendError, ErrorDisplayOptions } from '../lib/frontendErrorHandler';

export interface UseErrorHandlerOptions {
  showToast?: boolean;
  showModal?: boolean;
  autoHide?: boolean;
  hideAfter?: number;
  retryable?: boolean;
}

export function useErrorHandler(options: UseErrorHandlerOptions = {}) {
  const [errors, setErrors] = useState<FrontendError[]>([]);
  const [currentError, setCurrentError] = useState<FrontendError | null>(null);

  useEffect(() => {
    const unsubscribe = frontendErrorHandler.addErrorListener((error) => {
      setErrors(prev => [...prev, error]);
      
      if (options.showModal) {
        setCurrentError(error);
      }
    });

    return unsubscribe;
  }, [options.showModal]);

  const handleApiError = useCallback((
    errorResponse: any,
    context?: Partial<FrontendError['context']>,
    customOptions?: ErrorDisplayOptions
  ) => {
    const displayOptions: ErrorDisplayOptions = {
      showToast: options.showToast,
      showModal: options.showModal,
      autoHide: options.autoHide,
      hideAfter: options.hideAfter,
      retryable: options.retryable,
      ...customOptions
    };

    return frontendErrorHandler.handleApiError(errorResponse, context, displayOptions);
  }, [options]);

  const handleGenericError = useCallback((
    error: Error,
    context?: Partial<FrontendError['context']>,
    customOptions?: ErrorDisplayOptions
  ) => {
    const displayOptions: ErrorDisplayOptions = {
      showToast: options.showToast,
      showModal: options.showModal,
      autoHide: options.autoHide,
      hideAfter: options.hideAfter,
      retryable: options.retryable,
      ...customOptions
    };

    return frontendErrorHandler.handleGenericError(error, context, displayOptions);
  }, [options]);

  const handleNetworkError = useCallback((
    error: any,
    context?: Partial<FrontendError['context']>,
    customOptions?: ErrorDisplayOptions
  ) => {
    const displayOptions: ErrorDisplayOptions = {
      showToast: options.showToast,
      showModal: options.showModal,
      autoHide: options.autoHide,
      hideAfter: options.hideAfter,
      retryable: options.retryable,
      ...customOptions
    };

    return frontendErrorHandler.handleNetworkError(error, context, displayOptions);
  }, [options]);

  const handleValidationError = useCallback((
    message: string,
    details?: any,
    context?: Partial<FrontendError['context']>,
    customOptions?: ErrorDisplayOptions
  ) => {
    const displayOptions: ErrorDisplayOptions = {
      showToast: options.showToast,
      showModal: options.showModal,
      autoHide: options.autoHide,
      hideAfter: options.hideAfter,
      retryable: options.retryable,
      ...customOptions
    };

    return frontendErrorHandler.handleValidationError(message, details, context, displayOptions);
  }, [options]);

  const handlePaymentError = useCallback((
    message: string,
    details?: any,
    context?: Partial<FrontendError['context']>,
    customOptions?: ErrorDisplayOptions
  ) => {
    const displayOptions: ErrorDisplayOptions = {
      showToast: options.showToast,
      showModal: options.showModal,
      autoHide: options.autoHide,
      hideAfter: options.hideAfter,
      retryable: options.retryable,
      ...customOptions
    };

    return frontendErrorHandler.handlePaymentError(message, details, context, displayOptions);
  }, [options]);

  const handleVoucherError = useCallback((
    message: string,
    details?: any,
    context?: Partial<FrontendError['context']>,
    customOptions?: ErrorDisplayOptions
  ) => {
    const displayOptions: ErrorDisplayOptions = {
      showToast: options.showToast,
      showModal: options.showModal,
      autoHide: options.autoHide,
      hideAfter: options.hideAfter,
      retryable: options.retryable,
      ...customOptions
    };

    return frontendErrorHandler.handleVoucherError(message, details, context, displayOptions);
  }, [options]);

  const dismissError = useCallback(() => {
    setCurrentError(null);
  }, []);

  const clearErrors = useCallback(() => {
    setErrors([]);
    setCurrentError(null);
  }, []);

  const getErrorStats = useCallback(() => {
    return frontendErrorHandler.getErrorStats();
  }, []);

  return {
    errors,
    currentError,
    handleApiError,
    handleGenericError,
    handleNetworkError,
    handleValidationError,
    handlePaymentError,
    handleVoucherError,
    dismissError,
    clearErrors,
    getErrorStats
  };
}
