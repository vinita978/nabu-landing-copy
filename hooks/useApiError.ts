'use client';

import { useCallback } from 'react';
import { frontendErrorHandler, FrontendError } from '../lib/frontendErrorHandler';

export interface ApiCallOptions {
  showErrorToast?: boolean;
  showErrorModal?: boolean;
  context?: Partial<FrontendError['context']>;
  onError?: (error: FrontendError) => void;
  onSuccess?: (data: any) => void;
}

export function useApiError() {
  const handleApiCall = useCallback(async <T>(
    apiCall: () => Promise<Response>,
    options: ApiCallOptions = {}
  ): Promise<T | null> => {
    try {
      const response = await apiCall();
      
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        
        const error = frontendErrorHandler.handleApiError(
          errorData,
          options.context,
          {
            showToast: options.showErrorToast,
            showModal: options.showErrorModal
          }
        );

        options.onError?.(error);
        return null;
      }

      const data = await response.json();
      options.onSuccess?.(data);
      return data;

    } catch (error) {
      const frontendError = frontendErrorHandler.handleGenericError(
        error as Error,
        options.context,
        {
          showToast: options.showErrorToast,
          showModal: options.showErrorModal
        }
      );

      options.onError?.(frontendError);
      return null;
    }
  }, []);

  const handleApiCallWithRetry = useCallback(async <T>(
    apiCall: () => Promise<Response>,
    options: ApiCallOptions & { maxRetries?: number; retryDelay?: number } = {}
  ): Promise<T | null> => {
    const { maxRetries = 3, retryDelay = 1000, ...apiOptions } = options;
    let lastError: FrontendError | null = null;

    for (let attempt = 0; attempt <= maxRetries; attempt++) {
      try {
        const response = await apiCall();
        
        if (!response.ok) {
          const errorData = await response.json().catch(() => ({}));
          
          const error = frontendErrorHandler.handleApiError(
            errorData,
            apiOptions.context,
            {
              showToast: attempt === maxRetries ? apiOptions.showErrorToast : false,
              showModal: attempt === maxRetries ? apiOptions.showErrorModal : false,
              retryable: attempt < maxRetries
            }
          );

          lastError = error;

          if (attempt < maxRetries && frontendErrorHandler.isRetryable(error)) {
            await new Promise(resolve => setTimeout(resolve, retryDelay * (attempt + 1)));
            continue;
          }

          apiOptions.onError?.(error);
          return null;
        }

        const data = await response.json();
        apiOptions.onSuccess?.(data);
        return data;

      } catch (error) {
        const frontendError = frontendErrorHandler.handleGenericError(
          error as Error,
          apiOptions.context,
          {
            showToast: attempt === maxRetries ? apiOptions.showErrorToast : false,
            showModal: attempt === maxRetries ? apiOptions.showErrorModal : false,
            retryable: attempt < maxRetries
          }
        );

        lastError = frontendError;

        if (attempt < maxRetries && frontendErrorHandler.isRetryable(frontendError)) {
          await new Promise(resolve => setTimeout(resolve, retryDelay * (attempt + 1)));
          continue;
        }

        apiOptions.onError?.(frontendError);
        return null;
      }
    }

    return null;
  }, []);

  return {
    handleApiCall,
    handleApiCallWithRetry
  };
}
