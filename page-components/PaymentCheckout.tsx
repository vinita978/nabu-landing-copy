'use client'

import React, { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useToast } from '../hooks/use-toast';
import { PaymentService } from '../services/paymentService';
import { PaymentVerificationRequest, PaymentVerificationResponse } from '../types/payment';
import { useErrorHandler } from '../hooks/useErrorHandler';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { ArrowLeft, CheckCircle, XCircle, Loader2, AlertCircle } from 'lucide-react';
import Footer from '../components/Footer';
import ShopNavigation from '../components/ShopNavigation';

type PaymentStatus = 'processing' | 'success' | 'failed' | 'pending';

export default function PaymentCheckout() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { toast } = useToast();
  const { handleApiError, handlePaymentError } = useErrorHandler({
    showToast: true,
    showModal: true
  });
  
  const [paymentStatus, setPaymentStatus] = useState<PaymentStatus>('processing');
  const [isVerifying, setIsVerifying] = useState(false);
  const [verificationResult, setVerificationResult] = useState<PaymentVerificationResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isInitialized, setIsInitialized] = useState(false);
  
  // Primary method using Next.js useSearchParams
  const orderId = searchParams.get('ORDER_ID') || searchParams.get('order_id');
  const apTransactionId = searchParams.get('APTRANSACTIONID');
  const status = searchParams.get('STATUS');
  
  // Fallback method using window.location.search
  const [fallbackOrderId, setFallbackOrderId] = useState<string | null>(null);
  const [fallbackApTransactionId, setFallbackApTransactionId] = useState<string | null>(null);
  const [fallbackStatus, setFallbackStatus] = useState<string | null>(null);
  
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const urlParams = new URLSearchParams(window.location.search);
      setFallbackOrderId(urlParams.get('ORDER_ID') || urlParams.get('order_id'));
      setFallbackApTransactionId(urlParams.get('APTRANSACTIONID'));
      setFallbackStatus(urlParams.get('STATUS'));
    }
  }, []);
  
  // Use fallback if primary method fails
  const finalOrderId = orderId || fallbackOrderId;
  const finalApTransactionId = apTransactionId || fallbackApTransactionId;
  const finalStatus = status || fallbackStatus;

  // Initialize component
  useEffect(() => {
    // Give a small delay to ensure search params are fully loaded
    const timer = setTimeout(() => {
      setIsInitialized(true);
    }, 100);
    
    return () => clearTimeout(timer);
  }, [orderId, apTransactionId, status, fallbackOrderId, fallbackApTransactionId, fallbackStatus]);

  useEffect(() => {
    if (!isInitialized) return;
    
    if (!finalOrderId) {
      console.error("❌ [PAYMENT-CHECKOUT] No order ID found in URL parameters. Available:", Object.fromEntries(searchParams.entries()), "Fallback:", fallbackOrderId);
      setError('No order ID found');
      setPaymentStatus('failed');
      return;
    }


    // Check if this is a callback from payment gateway
    // Look for callback parameters in both Next.js params and manual URL params
    const urlParams = new URLSearchParams(window.location.search);
    const hasCallbackParams = finalStatus || finalApTransactionId || 
                              urlParams.get('CUSTOMER') ||
                              urlParams.get('TRANSACTIONTIME') ||
                              urlParams.get('AMOUNT');
    
    
    if (hasCallbackParams) {
      // Set to processing immediately to avoid showing failed state
      setPaymentStatus('processing');
      handlePaymentCallback();
    } else {
      // This is a fresh payment initiation
      setPaymentStatus('processing');
      initiatePayment();
    }
  }, [isInitialized, finalOrderId, finalApTransactionId, finalStatus]);

  const initiatePayment = async () => {
    if (!finalOrderId) return;

    try {
      setPaymentStatus('processing');
      
      // Get stored order details
      const orderDetails = PaymentService.getStoredOrder(finalOrderId);
      if (!orderDetails) {
        throw new Error('Order details not found');
      }

      // TODO: Replace this with your actual payment gateway integration
      // For now, we'll simulate the payment process
      
      // Simulate payment processing
      await new Promise(resolve => setTimeout(resolve, 3000));
      
      // Simulate successful payment callback
      // In real implementation, user would be redirected to PG and back
      await handlePaymentCallback();
      
    } catch (error) {
      console.error('Error initiating payment:', error);
      setError(error instanceof Error ? error.message : 'Payment initiation failed');
      setPaymentStatus('failed');
    }
  };

  const handlePaymentCallback = async () => {
    if (!finalOrderId) return;

    try {
      setIsVerifying(true);
      setPaymentStatus('processing');
      setError(null); // Clear any previous errors


      // Verify payment with your API
      const verificationRequest: PaymentVerificationRequest = {
        order_id: finalOrderId,
      };

      const result = await PaymentService.verifyPayment(verificationRequest);
      setVerificationResult(result);


      if (result.status === 1 && result.data?.response_code === 1 && result.data?.subStatus === '101') {
        setPaymentStatus('success');
        
        // Update order status
        PaymentService.updateOrderStatus(finalOrderId, 'completed', result.data.transaction_id);
        
        // Clear completed orders from storage
        PaymentService.clearCompletedOrders();
        

        toast({
          title: 'Payment Successful!',
          description: 'Your vouchers have been generated successfully.',
        });

        // Redirect to success page after a shorter delay
        setTimeout(() => {
          // Create enhanced voucher data with order information
          const enhancedVoucherData = {
            order_id: finalOrderId, // This is the original order ID from checkout
            transaction_id: result.data.transaction_id,
            amount: result.data.amount,
            currency: result.data.currency,
            customer_details: result.data.customer_details,
            voucher_data: (result.data as any).voucher_data, // Include actual voucher data from response
            cartItems: (result.data as any).cartItems, // Include cart items for product name display
          };
          const voucherDataParam = encodeURIComponent(JSON.stringify(enhancedVoucherData));
          router.replace(`/order-success?voucherData=${voucherDataParam}`);
        }, 1000);

      } else {
        setPaymentStatus('failed');
        setError(result.data?.txn_message || 'Payment verification failed');
        
        // Update order status
        PaymentService.updateOrderStatus(finalOrderId, 'failed');
        
        toast({
          title: 'Payment Failed',
          description: result.data?.txn_message || 'Payment verification failed',
          variant: 'destructive',
        });
      }

    } catch (error) {
      console.error('Error verifying payment:', error);
      setPaymentStatus('failed');
      
      // Handle API errors with centralized error handling
      if (error && typeof error === 'object' && 'status' in error) {
        handleApiError(error as any, {
          module: 'payment-checkout',
          operation: 'verify-payment',
          orderId: finalOrderId
        });
      } else {
        handlePaymentError(
          error instanceof Error ? error.message : 'Payment verification failed',
          { originalError: error },
          {
            module: 'payment-checkout',
            operation: 'verify-payment',
            orderId: finalOrderId
          }
        );
      }
      
      setError(error instanceof Error ? error.message : 'Payment verification failed');
      
      // Update order status
      PaymentService.updateOrderStatus(finalOrderId, 'failed');
    } finally {
      setIsVerifying(false);
    }
  };

  const handleRetryPayment = () => {
    setPaymentStatus('pending');
    setError(null);
    setVerificationResult(null);
    initiatePayment();
  };

  const handleBackToCart = () => {
    router.push('/cart');
  };

  const renderPaymentStatus = () => {
    switch (paymentStatus) {
      case 'pending':
        return (
          <div className="text-center">
            <Loader2 className="w-16 h-16 text-blue-600 animate-spin mx-auto mb-4" />
            <h2 className="text-2xl font-semibold text-gray-900 mb-2">Preparing Payment</h2>
            <p className="text-gray-600">Please wait while we set up your payment...</p>
          </div>
        );

      case 'processing':
        return (
          <div className="text-center">
            <Loader2 className="w-16 h-16 text-blue-600 animate-spin mx-auto mb-4" />
            <h2 className="text-2xl font-semibold text-gray-900 mb-2">
              {isVerifying ? 'Verifying Payment' : 'Processing Payment'}
            </h2>
            <p className="text-gray-600">
              {isVerifying 
                ? 'Please wait while we verify your payment...' 
                : 'Your payment is being processed...'
              }
            </p>
            {isVerifying && (
              <div className="mt-4 p-4 bg-blue-50 rounded-lg">
                <p className="text-sm text-blue-700">
                  This may take a few moments. Please don't close this page.
                </p>
              </div>
            )}
          </div>
        );

      case 'success':
        return (
          <div className="text-center">
            <CheckCircle className="w-16 h-16 text-green-600 mx-auto mb-4" />
            <h2 className="text-2xl font-semibold text-green-900 mb-2">Payment Successful!</h2>
            <p className="text-gray-600 mb-4">Your payment has been processed successfully.</p>
            <div className="p-4 bg-green-50 rounded-lg mb-6">
              <p className="text-sm text-green-700">
                Redirecting to order success page...
              </p>
            </div>
          </div>
        );

      case 'failed':
        return (
          <div className="text-center">
            <XCircle className="w-16 h-16 text-red-600 mx-auto mb-4" />
            <h2 className="text-2xl font-semibold text-red-900 mb-2">Payment Failed</h2>
            <p className="text-gray-600 mb-4">
              {'Your payment could not be processed.'}
            </p>
            <div className="space-y-3">
              <Button onClick={handleRetryPayment} className="w-full">
                Try Again
              </Button>
              <Button onClick={handleBackToCart} variant="outline" className="w-full">
                Back to Cart
              </Button>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  // Show loading state while initializing
  if (!isInitialized) {
    return (
      <>
        <ShopNavigation />
        <div className="min-h-screen bg-neutral-50 flex items-center justify-center">
          <Card className="w-full max-w-md">
            <CardContent className="p-6 text-center">
              <Loader2 className="w-16 h-16 text-blue-600 animate-spin mx-auto mb-4" />
              <h2 className="text-2xl font-semibold text-gray-900 mb-2">Loading Payment</h2>
              <p className="text-gray-600">Initializing payment checkout...</p>
            </CardContent>
          </Card>
        </div>
        <Footer />
      </>
    );
  }

  if (!finalOrderId) {
    const allParams = Object.fromEntries(searchParams.entries());
    const hasParams = Object.keys(allParams).length > 0;
    
    return (
      <>
        <ShopNavigation />
        <div className="min-h-screen bg-neutral-50 flex items-center justify-center">
          <Card className="w-full max-w-md">
            <CardContent className="p-6 text-center">
              <AlertCircle className="w-16 h-16 text-red-600 mx-auto mb-4" />
              <h2 className="text-2xl font-semibold text-red-900 mb-2">Invalid Request</h2>
              <p className="text-gray-600 mb-4">
                {hasParams 
                  ? "Order ID not found in the callback parameters." 
                  : "No order information found in the request."
                }
              </p>
              {hasParams && (
                <div className="mb-4 p-3 bg-gray-100 rounded text-xs text-left">
                  <strong>Available parameters:</strong>
                  <pre className="mt-1">{JSON.stringify(allParams, null, 2)}</pre>
                </div>
              )}
              <Button onClick={handleBackToCart}>
                Back to Cart
              </Button>
            </CardContent>
          </Card>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <ShopNavigation />
      <div className="bg-neutral-50 min-h-screen">
        <div className="pt-8">
          <div className="container mx-auto px-4 py-8">
            {/* Header */}
            <div className="flex items-center space-x-4 mb-8">
              <Button
                variant="outline"
                onClick={handleBackToCart}
                className="text-gray-600 hover:text-gray-900"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Cart
              </Button>
              <h1 className="text-3xl font-bold text-neutral-900">
                Payment Checkout
              </h1>
            </div>

            {/* Payment Status */}
            <div className="max-w-2xl mx-auto">
              <Card className="bg-white border-gray-200">
                <CardContent className="p-8">
                  {renderPaymentStatus()}
                </CardContent>
              </Card>
            </div>

            {/* Order Details */}
            {verificationResult && (
              <div className="max-w-2xl mx-auto mt-6">
                <Card className="bg-white border-gray-200">
                  <CardContent className="p-6">
                    <h3 className="text-lg font-semibold mb-4">Order Details</h3>
                    <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Order ID:</span>
                      <span className="font-medium">{finalOrderId}</span>
                    </div>
                      {verificationResult.data.transaction_id && (
                        <div className="flex justify-between">
                          <span className="text-gray-600">Transaction ID:</span>
                          <span className="font-medium">{verificationResult.data.transaction_id}</span>
                        </div>
                      )}
                      <div className="flex justify-between">
                        <span className="text-gray-600">Amount:</span>
                        <span className="font-medium">
                          ₹{verificationResult.data.amount} {verificationResult.data.currency}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Status:</span>
                        <span className={`font-medium ${
                          verificationResult.data.response_code === 1 && verificationResult.data.subStatus === '101'
                            ? 'text-green-600' 
                            : 'text-red-600'
                        }`}>
                          {verificationResult.data.txn_message || 'UNKNOWN'}
                        </span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
