'use client';

import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { FrontendError } from '../../lib/frontendErrorHandler';
import { ErrorToast } from './ErrorToast';
import { ErrorModal } from './ErrorModal';

interface ErrorContextType {
  errors: FrontendError[];
  currentError: FrontendError | null;
  dismissError: () => void;
  clearErrors: () => void;
  showError: (error: FrontendError, options?: any) => void;
}

const ErrorContext = createContext<ErrorContextType | undefined>(undefined);

export function useErrorContext() {
  const context = useContext(ErrorContext);
  if (context === undefined) {
    throw new Error('useErrorContext must be used within an ErrorProvider');
  }
  return context;
}

interface ErrorProviderProps {
  children: ReactNode;
  maxToasts?: number;
  defaultToastDuration?: number;
}

export function ErrorProvider({ 
  children, 
  maxToasts = 5, 
  defaultToastDuration = 5000 
}: ErrorProviderProps) {
  const [errors, setErrors] = useState<FrontendError[]>([]);
  const [currentError, setCurrentError] = useState<FrontendError | null>(null);
  const [toastErrors, setToastErrors] = useState<Array<{ error: FrontendError; id: string; options: any }>>([]);

  useEffect(() => {
    const unsubscribe = require('../../lib/frontendErrorHandler').frontendErrorHandler.addErrorListener((error: FrontendError) => {
      setErrors(prev => [...prev, error]);
      
      // Add to toast queue if it's a toast error
      if (error.severity === 'high' || error.severity === 'critical' || error.type === 'payment' || error.type === 'voucher') {
        const toastId = Math.random().toString(36).substr(2, 9);
        setToastErrors(prev => [...prev.slice(-maxToasts + 1), { error, id: toastId, options: {} }]);
      }
    });

    return unsubscribe;
  }, [maxToasts]);

  const dismissError = () => {
    setCurrentError(null);
  };

  const clearErrors = () => {
    setErrors([]);
    setCurrentError(null);
    setToastErrors([]);
  };

  const showError = (error: FrontendError, options: any = {}) => {
    setCurrentError(error);
  };

  const dismissToast = (toastId: string) => {
    setToastErrors(prev => prev.filter(toast => toast.id !== toastId));
  };

  const contextValue: ErrorContextType = {
    errors,
    currentError,
    dismissError,
    clearErrors,
    showError
  };

  return (
    <ErrorContext.Provider value={contextValue}>
      {children}
      
      {/* Error Toasts */}
      {toastErrors.map(({ error, id, options }) => (
        <ErrorToast
          key={id}
          error={error}
          options={{
            autoHide: true,
            hideAfter: defaultToastDuration,
            ...options
          }}
          onDismiss={() => dismissToast(id)}
        />
      ))}
      
      {/* Error Modal */}
      {currentError && (
        <ErrorModal
          error={currentError}
          onDismiss={dismissError}
        />
      )}
    </ErrorContext.Provider>
  );
}
