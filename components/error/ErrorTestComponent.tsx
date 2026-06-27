'use client';

import React from 'react';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { useErrorHandler } from '../../hooks/useErrorHandler';
import { frontendErrorHandler } from '../../lib/frontendErrorHandler';

export function ErrorTestComponent() {
  const { handleApiError, handleValidationError, handlePaymentError, handleVoucherError, getErrorStats } = useErrorHandler({
    showToast: true,
    showModal: true
  });

  const testApiError = () => {
    const mockApiError = {
      status: 0,
      message: 'Payment gateway error: 400 Bad Request',
      error: {
        type: 'EXTERNAL_API',
        code: 'EXTERNAL_API_ERROR',
        timestamp: new Date().toISOString(),
        details: {
          originalStatus: 400,
          error_message: 'Invalid payment credentials'
        },
        context: {
          module: 'test',
          operation: 'test-api-error'
        }
      }
    };

    handleApiError(mockApiError, {
      module: 'error-test',
      operation: 'test-api-error'
    });
  };

  const testValidationError = () => {
    handleValidationError(
      'Please fill in all required fields',
      { missing_fields: ['email', 'phone'] },
      {
        module: 'error-test',
        operation: 'test-validation-error'
      }
    );
  };

  const testPaymentError = () => {
    handlePaymentError(
      'Payment processing failed due to insufficient funds',
      { 
        payment_method: 'UPI',
        amount: 1000,
        error_code: 'INSUFFICIENT_FUNDS'
      },
      {
        module: 'error-test',
        operation: 'test-payment-error',
        orderId: 'test_order_123'
      }
    );
  };

  const testVoucherError = () => {
    handleVoucherError(
      'Voucher generation failed - service temporarily unavailable',
      {
        voucher_type: 'gift_card',
        quantity: 2,
        error_code: 'SERVICE_UNAVAILABLE'
      },
      {
        module: 'error-test',
        operation: 'test-voucher-error',
        orderId: 'test_order_456'
      }
    );
  };

  const testGenericError = () => {
    try {
      throw new Error('This is a test generic error');
    } catch (error) {
      frontendErrorHandler.handleGenericError(
        error as Error,
        {
          module: 'error-test',
          operation: 'test-generic-error'
        }
      );
    }
  };

  const showErrorStats = () => {
    const stats = getErrorStats();
    console.log('Error Statistics:', stats);
    alert(`Total Errors: ${stats.total}\nBy Type: ${JSON.stringify(stats.byType, null, 2)}`);
  };

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle>Frontend Error Handling Test</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <Button onClick={testApiError} variant="outline">
            Test API Error
          </Button>
          <Button onClick={testValidationError} variant="outline">
            Test Validation Error
          </Button>
          <Button onClick={testPaymentError} variant="outline">
            Test Payment Error
          </Button>
          <Button onClick={testVoucherError} variant="outline">
            Test Voucher Error
          </Button>
          <Button onClick={testGenericError} variant="outline">
            Test Generic Error
          </Button>
          <Button onClick={showErrorStats} variant="outline">
            Show Error Stats
          </Button>
        </div>
        
        <div className="text-sm text-gray-600">
          <p>Click any button to test different error scenarios:</p>
          <ul className="list-disc list-inside mt-2 space-y-1">
            <li><strong>API Error:</strong> Simulates external API failure</li>
            <li><strong>Validation Error:</strong> Simulates form validation failure</li>
            <li><strong>Payment Error:</strong> Simulates payment processing failure</li>
            <li><strong>Voucher Error:</strong> Simulates voucher generation failure</li>
            <li><strong>Generic Error:</strong> Simulates unexpected JavaScript error</li>
            <li><strong>Error Stats:</strong> Shows current error statistics</li>
          </ul>
        </div>
      </CardContent>
    </Card>
  );
}
