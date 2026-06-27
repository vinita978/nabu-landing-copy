'use client';

import React, { useEffect, useState } from 'react';
import { X, AlertCircle, AlertTriangle, Info, CheckCircle, RefreshCw } from 'lucide-react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { FrontendError, ErrorDisplayOptions } from '../../lib/frontendErrorHandler';
import { cn } from '../../lib/utils';

interface ErrorToastProps {
  error: FrontendError;
  options?: ErrorDisplayOptions;
  onDismiss?: () => void;
  onRetry?: () => void;
}

export function ErrorToast({ error, options, onDismiss, onRetry }: ErrorToastProps) {
  const [isVisible, setIsVisible] = useState(true);
  const [isAutoHiding, setIsAutoHiding] = useState(false);

  useEffect(() => {
    if (options?.autoHide && options.hideAfter) {
      setIsAutoHiding(true);
      const timer = setTimeout(() => {
        setIsVisible(false);
        setTimeout(() => onDismiss?.(), 300); // Wait for animation
      }, options.hideAfter);

      return () => clearTimeout(timer);
    }
  }, [options?.autoHide, options?.hideAfter, onDismiss]);

  const handleDismiss = () => {
    setIsVisible(false);
    setTimeout(() => onDismiss?.(), 300);
  };

  const handleRetry = () => {
    onRetry?.();
    handleDismiss();
  };

  const getIcon = () => {
    switch (error.severity) {
      case 'critical':
        return <AlertCircle className="h-5 w-5 text-red-500" />;
      case 'high':
        return <AlertTriangle className="h-5 w-5 text-orange-500" />;
      case 'medium':
        return <Info className="h-5 w-5 text-yellow-500" />;
      case 'low':
        return <CheckCircle className="h-5 w-5 text-blue-500" />;
      default:
        return <AlertCircle className="h-5 w-5 text-gray-500" />;
    }
  };

  const getBackgroundColor = () => {
    switch (error.severity) {
      case 'critical':
        return 'bg-red-50 border-red-200';
      case 'high':
        return 'bg-orange-50 border-orange-200';
      case 'medium':
        return 'bg-yellow-50 border-yellow-200';
      case 'low':
        return 'bg-blue-50 border-blue-200';
      default:
        return 'bg-gray-50 border-gray-200';
    }
  };

  const getTextColor = () => {
    switch (error.severity) {
      case 'critical':
        return 'text-red-800';
      case 'high':
        return 'text-orange-800';
      case 'medium':
        return 'text-yellow-800';
      case 'low':
        return 'text-blue-800';
      default:
        return 'text-gray-800';
    }
  };

  if (!isVisible) return null;

  return (
    <div
      className={cn(
        'fixed top-4 right-4 z-50 max-w-md w-full mx-4 transition-all duration-300 ease-in-out',
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2'
      )}
    >
      <Card className={cn('p-4 shadow-lg', getBackgroundColor())}>
        <div className="flex items-start gap-3">
          {getIcon()}
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between">
              <h4 className={cn('font-medium text-sm', getTextColor())}>
                {error.type === 'payment' ? 'Payment Error' :
                 error.type === 'voucher' ? 'Voucher Error' :
                 error.type === 'validation' ? 'Validation Error' :
                 error.type === 'authentication' ? 'Authentication Error' :
                 error.type === 'network' ? 'Network Error' :
                 'Error'}
              </h4>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleDismiss}
                className="h-6 w-6 p-0 hover:bg-white/50"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
            <p className={cn('text-sm mt-1', getTextColor())}>
              {error.message}
            </p>
            {error.details && process.env.NODE_ENV === 'development' && (
              <details className="mt-2">
                <summary className={cn('text-xs cursor-pointer', getTextColor())}>
                  Technical Details
                </summary>
                <pre className={cn('text-xs mt-1 p-2 rounded bg-white/50 overflow-auto', getTextColor())}>
                  {JSON.stringify(error.details, null, 2)}
                </pre>
              </details>
            )}
            <div className="flex items-center gap-2 mt-3">
              {options?.retryable && onRetry && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleRetry}
                  className="h-7 px-2 text-xs"
                >
                  <RefreshCw className="h-3 w-3 mr-1" />
                  Retry
                </Button>
              )}
              {isAutoHiding && (
                <span className={cn('text-xs', getTextColor())}>
                  Auto-hiding in {Math.ceil((options?.hideAfter || 5000) / 1000)}s
                </span>
              )}
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
