'use client';

import React from 'react';
import { X, AlertCircle, AlertTriangle, Info, RefreshCw, ExternalLink } from 'lucide-react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { FrontendError, ErrorDisplayOptions } from '../../lib/frontendErrorHandler';
import { cn } from '../../lib/utils';

interface ErrorModalProps {
  error: FrontendError;
  options?: ErrorDisplayOptions;
  onDismiss?: () => void;
  onRetry?: () => void;
}

export function ErrorModal({ error, options, onDismiss, onRetry }: ErrorModalProps) {
  const getIcon = () => {
    switch (error.severity) {
      case 'critical':
        return <AlertCircle className="h-8 w-8 text-red-500" />;
      case 'high':
        return <AlertTriangle className="h-8 w-8 text-orange-500" />;
      case 'medium':
        return <Info className="h-8 w-8 text-yellow-500" />;
      default:
        return <AlertCircle className="h-8 w-8 text-gray-500" />;
    }
  };

  const getTitle = () => {
    switch (error.type) {
      case 'payment':
        return 'Payment Processing Error';
      case 'voucher':
        return 'Voucher Generation Error';
      case 'validation':
        return 'Validation Error';
      case 'authentication':
        return 'Authentication Required';
      case 'authorization':
        return 'Access Denied';
      case 'network':
        return 'Network Connection Error';
      case 'external_api':
        return 'Service Temporarily Unavailable';
      case 'not_found':
        return 'Resource Not Found';
      default:
        return 'An Error Occurred';
    }
  };

  const getDescription = () => {
    switch (error.type) {
      case 'payment':
        return 'We encountered an issue processing your payment. Please try again or contact support if the problem persists.';
      case 'voucher':
        return 'We encountered an issue generating your vouchers. Your payment was successful, but voucher creation failed. Please contact support for assistance.';
      case 'validation':
        return 'Please check your input and try again.';
      case 'authentication':
        return 'Please log in to continue with your request.';
      case 'authorization':
        return 'You do not have permission to perform this action.';
      case 'network':
        return 'Please check your internet connection and try again.';
      case 'external_api':
        return 'One of our services is temporarily unavailable. Please try again in a few moments.';
      case 'not_found':
        return 'The requested resource could not be found.';
      default:
        return 'An unexpected error occurred. Please try again or contact support if the problem persists.';
    }
  };

  const getActionButtons = () => {
    const buttons: React.ReactElement[] = [];

    if (options?.retryable && onRetry) {
      buttons.push(
        <Button
          key="retry"
          onClick={onRetry}
          className="flex items-center gap-2"
        >
          <RefreshCw className="h-4 w-4" />
          Try Again
        </Button>
      );
    }

    if (error.type === 'payment' || error.type === 'voucher') {
      buttons.push(
        <Button
          key="support"
          variant="outline"
          onClick={() => {
            const subject = encodeURIComponent(`${error.type.toUpperCase()} Error - Order ${error.context?.orderId || 'Unknown'}`);
            const body = encodeURIComponent(`
Order ID: ${error.context?.orderId || 'Unknown'}
Error Type: ${error.type}
Error Code: ${error.code}
Message: ${error.message}
Timestamp: ${error.timestamp}
            `);
            window.open(`mailto:support@nabu.co.in?subject=${subject}&body=${body}`, '_blank');
          }}
          className="flex items-center gap-2"
        >
          <ExternalLink className="h-4 w-4" />
          Contact Support
        </Button>
      );
    }

    buttons.push(
      <Button
        key="dismiss"
        variant="ghost"
        onClick={onDismiss}
      >
        Close
      </Button>
    );

    return buttons;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
      <Card className="w-full max-w-md mx-auto">
        <div className="p-6">
          <div className="flex items-center gap-4 mb-4">
            {getIcon()}
            <div className="flex-1">
              <h2 className="text-lg font-semibold text-gray-900">
                {getTitle()}
              </h2>
              <p className="text-sm text-gray-600 mt-1">
                {getDescription()}
              </p>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={onDismiss}
              className="h-8 w-8 p-0"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>

          <div className="bg-gray-50 rounded-lg p-4 mb-4">
            <p className="text-sm text-gray-700">
              {error.message}
            </p>
            {error.context?.orderId && (
              <p className="text-xs text-gray-500 mt-2">
                Order ID: {error.context.orderId}
              </p>
            )}
          </div>

          {error.details && process.env.NODE_ENV === 'development' && (
            <details className="mb-4">
              <summary className="text-sm font-medium text-gray-700 cursor-pointer">
                Technical Details
              </summary>
              <pre className="text-xs mt-2 p-3 bg-gray-100 rounded overflow-auto max-h-32">
                {JSON.stringify(error.details, null, 2)}
              </pre>
            </details>
          )}

          <div className="flex flex-col gap-2">
            {getActionButtons()}
          </div>
        </div>
      </Card>
    </div>
  );
}
