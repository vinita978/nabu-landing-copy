'use client'

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useToast } from '../hooks/use-toast';
import { PaymentService } from '../services/paymentService';
import { OrderDetails } from '../types/payment';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { ArrowLeft, Search, Clock, CheckCircle, XCircle, AlertCircle, Loader2 } from 'lucide-react';
import Footer from '../components/Footer';
import ShopNavigation from '../components/ShopNavigation';

export default function PaymentStatus() {
  const router = useRouter();
  const { toast } = useToast();
  
  const [searchOrderId, setSearchOrderId] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [orderDetails, setOrderDetails] = useState<OrderDetails | null>(null);
  const [storedOrders, setStoredOrders] = useState<Record<string, OrderDetails>>({});

  useEffect(() => {
    // Load stored orders on component mount
    const orders = PaymentService.getStoredOrders();
    setStoredOrders(orders);
  }, []);

  const handleSearch = async () => {
    if (!searchOrderId.trim()) {
      toast({
        title: "Search Error",
        description: "Please enter an order ID to search",
        variant: "destructive",
      });
      return;
    }

    setIsSearching(true);
    try {
      // First check stored orders
      const storedOrder = PaymentService.getStoredOrder(searchOrderId.trim());
      if (storedOrder) {
        setOrderDetails(storedOrder);
        toast({
          title: "Order Found",
          description: "Order details retrieved successfully",
        });
        return;
      }

      // If not found in stored orders, you could implement API search here
      toast({
        title: "Order Not Found",
        description: "No order found with the provided ID",
        variant: "destructive",
      });
      setOrderDetails(null);
    } catch (error) {
      console.error('Error searching for order:', error);
      toast({
        title: "Search Error",
        description: "Failed to search for order",
        variant: "destructive",
      });
    } finally {
      setIsSearching(false);
    }
  };

  const handleRetryPayment = (orderId: string) => {
    router.push(`/payment/checkout?order_id=${orderId}`);
  };

  const handleViewOrder = (orderId: string) => {
    router.push(`/payment/checkout?order_id=${orderId}`);
  };

  const getStatusIcon = (status: OrderDetails['status']) => {
    switch (status) {
      case 'pending':
        return <Clock className="w-5 h-5 text-yellow-500" />;
      case 'processing':
        return <Loader2 className="w-5 h-5 text-blue-500 animate-spin" />;
      case 'completed':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'failed':
        return <XCircle className="w-5 h-5 text-red-500" />;
      default:
        return <AlertCircle className="w-5 h-5 text-gray-500" />;
    }
  };

  const getStatusColor = (status: OrderDetails['status']) => {
    switch (status) {
      case 'pending':
        return 'text-yellow-700 bg-yellow-100 border-yellow-200';
      case 'processing':
        return 'text-blue-700 bg-blue-100 border-blue-200';
      case 'completed':
        return 'text-green-700 bg-green-100 border-green-200';
      case 'failed':
        return 'text-red-700 bg-red-100 border-red-200';
      default:
        return 'text-gray-700 bg-gray-100 border-gray-200';
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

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
                onClick={() => router.push("/cart")}
                className="text-gray-600 hover:text-gray-900"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Cart
              </Button>
              <h1 className="text-3xl font-bold text-neutral-900">
                Payment Status
              </h1>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Search Section */}
              <div className="space-y-6">
                <Card className="bg-white border-gray-200">
                  <CardContent className="p-6">
                    <h2 className="text-xl font-semibold mb-4">Search Order</h2>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Order ID
                        </label>
                        <div className="flex space-x-3">
                          <Input
                            type="text"
                            placeholder="Enter your order ID"
                            value={searchOrderId}
                            onChange={(e) => setSearchOrderId(e.target.value)}
                            className="flex-1"
                          />
                          <Button
                            onClick={handleSearch}
                            disabled={isSearching || !searchOrderId.trim()}
                            className="px-6"
                          >
                            {isSearching ? (
                              <Loader2 className="w-4 h-4 animate-spin" />
                            ) : (
                              <Search className="w-4 h-4" />
                            )}
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Search Results */}
                {orderDetails && (
                  <Card className="bg-white border-gray-200">
                    <CardContent className="p-6">
                      <h3 className="text-lg font-semibold mb-4">Order Details</h3>
                      <div className="space-y-3">
                        <div className="flex justify-between">
                          <span className="text-gray-600">Order ID:</span>
                          <span className="font-medium">{orderDetails.order_id}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Reference:</span>
                          <span className="font-medium">{orderDetails.reference_no}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Amount:</span>
                          <span className="font-medium">
                            ₹{orderDetails.amount} {orderDetails.currency}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Customer:</span>
                          <span className="font-medium">{orderDetails.customer.name}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Status:</span>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getStatusColor(orderDetails.status)}`}>
                            {orderDetails.status.toUpperCase()}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Created:</span>
                          <span className="font-medium">{formatDate(orderDetails.created_at)}</span>
                        </div>
                      </div>
                      
                      {orderDetails.status === 'failed' && (
                        <div className="mt-4">
                          <Button
                            onClick={() => handleRetryPayment(orderDetails.order_id)}
                            className="w-full"
                          >
                            Retry Payment
                          </Button>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                )}
              </div>

              {/* Stored Orders */}
              <div>
                <Card className="bg-white border-gray-200">
                  <CardContent className="p-6">
                    <h2 className="text-xl font-semibold mb-4">Recent Orders</h2>
                    
                    {Object.keys(storedOrders).length === 0 ? (
                      <div className="text-center py-8 text-gray-500">
                        <AlertCircle className="w-12 h-12 mx-auto mb-3 text-gray-400" />
                        <p>No recent orders found</p>
                        <p className="text-sm">Your order history will appear here</p>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        {Object.values(storedOrders).map((order) => (
                          <div
                            key={order.order_id}
                            className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                          >
                            <div className="flex items-center justify-between mb-2">
                              <div className="flex items-center space-x-2">
                                {getStatusIcon(order.status)}
                                <span className="font-medium text-sm">{order.order_id}</span>
                              </div>
                              <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getStatusColor(order.status)}`}>
                                {order.status.toUpperCase()}
                              </span>
                            </div>
                            
                            <div className="text-sm text-gray-600 mb-3">
                              <div>₹{order.amount} • {order.customer.name}</div>
                              <div>{formatDate(order.created_at)}</div>
                            </div>
                            
                            <div className="flex space-x-2">
                              <Button
                                onClick={() => handleViewOrder(order.order_id)}
                                variant="outline"
                                size="sm"
                                className="flex-1"
                              >
                                View Details
                              </Button>
                              {order.status === 'failed' && (
                                <Button
                                  onClick={() => handleRetryPayment(order.order_id)}
                                  size="sm"
                                  className="flex-1"
                                >
                                  Retry
                                </Button>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
