'use client';

import React from 'react';
import { ErrorTestComponent } from '../../components/error/ErrorTestComponent';
import { ErrorBoundary } from '../../components/error/ErrorBoundary';

export default function TestErrorsPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Frontend Error Handling Test
          </h1>
          <p className="text-gray-600">
            Test the centralized error handling system with various error scenarios
          </p>
        </div>
        
        <ErrorBoundary>
          <ErrorTestComponent />
        </ErrorBoundary>
        
        <div className="mt-8 text-center text-sm text-gray-500">
          <p>
            This page demonstrates the frontend error handling integration.
            Check the browser console for detailed error logs.
          </p>
        </div>
      </div>
    </div>
  );
}
