"use client";

import React, { useState } from "react";
import { useCart } from "../contexts/CartContext";
import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { ShoppingBag, Trash2, ArrowLeft, Plus, Minus } from "lucide-react";
import { useRouter } from "next/navigation";
import Footer from "../components/Footer";
import Modal from "../components/ui/modal";
import ShopNavigation from "../components/ShopNavigation";
import { useToast } from "../hooks/use-toast";

export default function CartPage() {
  const { state, removeItem, updateQuantity, clearCart } = useCart();
  const { toast } = useToast();
  const router = useRouter();
  const [showClearCartModal, setShowClearCartModal] = useState(false);

  const calculateTotal = () => {
    const total = state.items.reduce((total, item) => {
      const amount = parseFloat(item.amount) || 0;
      const discount = parseFloat(item.customer_discounts) || 0;
      const itemTotal = amount * item.quantity;

      // If discount is negative, it's actually a charge
      const discountAmount = (discount / 100) * itemTotal;

      return total + itemTotal - discountAmount;
    }, 0);
    return total; // Round down the final amount
  };

  // const calculateRoundingReduction = () => {
  //   const originalTotal = state.items.reduce((total, item) => {
  //     const amount = parseFloat(item.amount) || 0;
  //     const discount = parseFloat(item.customer_discounts) || 0;
  //     const itemTotal = amount * item.quantity;

  //     // If discount is negative, it's actually a charge
  //     const discountAmount = (discount / 100) * itemTotal;

  //     return total + itemTotal - discountAmount;
  //   }, 0);
  //   const roundedTotal = Math.floor(originalTotal);
  //   return originalTotal - roundedTotal;
  // };

  const handleQuantityChange = (sku: string, newQuantity: number) => {
    if (newQuantity <= 0) {
      removeItem(sku);
    } else {
      updateQuantity(sku, newQuantity);
    }
  };

  const handleClearCart = () => {
    clearCart();
    setShowClearCartModal(false);
    toast({
      title: "Bag Cleared",
      description: "All items have been removed from your bag.",
    });
  };

  console.log("state.items", state.items);
  if (state.items.length === 0) {
    return (
      <>
        <ShopNavigation />
        <div className="bg-neutral-50 min-h-screen">
          <div >
            <div className="container mx-auto px-4 py-8">
              {/* Header */}
              <div className="flex items-center space-x-4 mb-8">
                <Button
                  variant="outline"
                  onClick={() => router.push("/shop/e-vouchers")}
                  className="text-gray-600 hover:text-gray-900 hover:bg-brand-logo-green rounded-lg"
                >
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to Shop
                </Button>
                <h1 className="text-3xl font-bold text-neutral-900">
                  Shopping Bag
                </h1>
              </div>

              {/* Empty Cart */}
              <div className="text-center py-20">
                <ShoppingBag className="w-24 h-24 text-gray-400 mx-auto mb-6" />
                <h2 className="text-2xl font-semibold text-gray-600 mb-4">
                  Your bag is empty
                </h2>
                <p className="text-gray-500 mb-8">
                  Looks like you haven't added any gift cards to your bag yet.
                </p>
                <Button
                  onClick={() => router.push("/shop/e-vouchers")}
                  className="bg-brand-logo-green hover:bg-brand-green text-black px-8 py-3"
                >
                  Continue Shopping
                </Button>
              </div>
            </div>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <ShopNavigation />
      <div className="bg-neutral-50 min-h-screen">
        <div>
          <div className="container mx-auto px-4 py-8">
            {/* Header */}
            <h1 className="block md:hidden text-2xl font-bold text-neutral-900 mb-4">
              Shopping Bag ({state.totalItems} items)
            </h1>
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center space-x-4">
                <Button
                  variant="outline"
                  onClick={() => router.push("/shop/e-vouchers")}
                  className="text-gray-600 hover:text-gray-900 hover:bg-brand-logo-green rounded-lg"
                >
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to Shop
                </Button>
                <h1 className="hidden md:block text-3xl font-bold text-neutral-900">
                  Shopping Bag ({state.totalItems} items)
                </h1>
              </div>
              <Button
                variant="outline"
                onClick={() => setShowClearCartModal(true)}
                className="text-red-600 hover:text-red-700 hover:bg-red-50"
              >
                <Trash2 className="w-4 h-4 mr-2" />
                Clear Bag
              </Button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Cart Items */}
              <div className="lg:col-span-2 space-y-4">
                {state.items.map((item) => (
                  <Card
                    key={`${item.sku}-${item.amount}`}
                    className="bg-white border-gray-200"
                  >
                    <CardContent className="p-6">
                      <div className="flex items-start space-x-4">
                        {/* Product Image */}
                        <div className="flex-shrink-0">
                          <div
                            className={`w-24 rounded-lg overflow-hidden ${!item.bg ? `bg-gradient-to-br from-gray-700 to-gray-800` : ""}`}
                            style={
                              item.bg
                                ? { backgroundColor: item.bg }
                                : undefined
                            }
                          >

                            {item.image ? (
                              <img
                                src={item.image}
                                alt={item.product_name}
                                className="w-full object-contain relative z-10 drop-shadow-lg rounded-lg"
                              />
                            ) : (
                              <div className="text-white text-sm font-medium relative z-10">
                                {item.brand}
                              </div>
                            )}
                          </div>
                        </div>

                        {/* Product Details */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <h3 className="font-semibold text-neutral-900 mb-1">
                                {item.product_name}
                              </h3>
                              <p className="text-sm text-gray-600 mb-2">
                                {item.brand}
                              </p>
                              <div className="flex items-center space-x-2 mb-3">
                                <span className="text-lg font-bold text-brand-green">
                                  ₹{item.amount}
                                </span>
                                <span className="text-sm text-gray-500">
                                  × {item.quantity}
                                </span>
                                {parseFloat(item.customer_discounts) > 0 && (
                                  <Badge className="bg-[#00C853] text-white hover:bg-[#00C853] text-base font-bold px-3 py-1 shadow-md">
                                    -{item.customer_discounts}% OFF
                                    {(() => {
                                      const amount = parseFloat(item.amount) || 0;
                                      const discount = parseFloat(item.customer_discounts) || 0;
                                      const itemTotal = amount * item.quantity;
                                      const discountAmount = (discount / 100) * itemTotal;
                                      return ` (₹${discountAmount.toFixed(2)})`;
                                    })()}
                                  </Badge>
                                )}
                                {parseFloat(item.customer_discounts) < 0 && (
                                  <Badge className="bg-red-600 text-white hover:bg-red-600 text-base font-bold px-3 py-1 shadow-md">
                                    +{" "}
                                    {Math.abs(
                                      parseFloat(item.customer_discounts),
                                    )}
                                    %
                                  </Badge>
                                )}
                              </div>
                            </div>

                            {/* Remove Button */}
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => removeItem(item.sku)}
                              className="text-gray-400 hover:text-red-600 hover:bg-red-50"
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>

                          {/* Quantity Controls */}
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-3">
                              <span className="text-sm text-gray-600">
                                Quantity:
                              </span>
                              <div className="flex items-center space-x-2">
                                <Button
                                  variant="outline"
                                  size="sm"
                                  onClick={() =>
                                    handleQuantityChange(
                                      item.sku,
                                      item.quantity - 1,
                                    )
                                  }
                                  className="w-8 h-8 p-0"
                                >
                                  <Minus className="w-3 h-3" />
                                </Button>
                                <span className="w-12 text-center font-semibold text-neutral-900 bg-gray-50 px-2 py-1 rounded">
                                  {item.quantity}
                                </span>
                                <Button
                                  variant="outline"
                                  size="sm"
                                  onClick={() =>
                                    handleQuantityChange(
                                      item.sku,
                                      item.quantity + 1,
                                    )
                                  }
                                  className="w-8 h-8 p-0"
                                >
                                  <Plus className="w-3 h-3" />
                                </Button>
                              </div>
                            </div>
                            <div className="hidden md:block text-right">
                              <div className="text-sm text-gray-600">
                                Item Total:
                              </div>
                              <div className="text-lg font-bold text-brand-green">
                                ₹
                                {(() => {
                                  const amount = parseFloat(item.amount) || 0;
                                  const discount =
                                    parseFloat(item.customer_discounts) || 0;
                                  const itemTotal = amount * item.quantity;
                                  const discountAmount =
                                    (discount / 100) * itemTotal;
                                  return itemTotal - discountAmount;
                                })()}
                              </div>
                            </div>
                          </div>
                          <div className="md:hidden text-right flex items-center justify-end mt-2">
                            <div className="text-sm text-gray-600 mr-2">
                              Item Total:
                            </div>
                            <span className="text-lg font-bold text-brand-green">
                              ₹
                              {(() => {
                                const amount = parseFloat(item.amount) || 0;
                                const discount =
                                  parseFloat(item.customer_discounts) || 0;
                                const itemTotal = amount * item.quantity;
                                const discountAmount =
                                  (discount / 100) * itemTotal;
                                return itemTotal - discountAmount;
                              })()}
                            </span>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Order Summary */}
              <div className="lg:col-span-1">
                <Card className="bg-white border-gray-200 sticky top-8">
                  <CardContent className="p-6">
                    <h2 className="text-xl font-semibold mb-6">
                      Order Summary
                    </h2>

                    <div className="space-y-4 mb-6">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">
                          Items ({state.totalItems})
                        </span>
                        <span className="text-neutral-900">
                          ₹
                          {(() => {
                            const subtotal = state.items.reduce(
                              (total, item) => {
                                const amount = parseFloat(item.amount) || 0;
                                return total + amount * item.quantity;
                              },
                              0,
                            );
                            return subtotal.toFixed(2);
                          })()}
                        </span>
                      </div>
                      {(() => {
                        const charges = state.items.reduce((total, item) => {
                          const amount = parseFloat(item.amount) || 0;
                          const discount =
                            parseFloat(item.customer_discounts) || 0;
                          if (discount < 0) {
                            const itemTotal = amount * item.quantity;
                            return (
                              total + Math.abs((discount / 100) * itemTotal)
                            );
                          }
                          return total;
                        }, 0);

                        const discounts = state.items.reduce((total, item) => {
                          const amount = parseFloat(item.amount) || 0;
                          const discount =
                            parseFloat(item.customer_discounts) || 0;
                          if (discount > 0) {
                            const itemTotal = amount * item.quantity;
                            return total + (discount / 100) * itemTotal;
                          }
                          return total;
                        }, 0);

                        return (
                          <>
                            {charges > 0 && (
                              <div className="flex justify-between text-sm">
                                <span className="text-gray-600">Charges</span>
                                <span className="text-red-600">
                                  +₹{charges.toFixed(2)}
                                </span>
                              </div>
                            )}
                            {discounts > 0 && (
                              <div className="flex justify-between text-sm">
                                <span className="text-gray-600">Discount</span>
                                <span className="text-green-600">
                                  -₹{discounts.toFixed(2)}
                                </span>
                              </div>
                            )}
                          </>
                        );
                      })()}
                      {/* {calculateRoundingReduction() > 0 && (
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-600">Rounding Adjustment</span>
                          <span className="text-green-600">
                            -₹{calculateRoundingReduction().toFixed(2)}
                          </span>
                        </div>
                      )} */}
                      <div className="border-t border-gray-200 pt-4">
                        <div className="flex justify-between text-lg font-semibold">
                          <span>Total</span>
                          <span className="text-brand-green">
                            ₹{calculateTotal().toFixed(2)}
                          </span>
                        </div>
                      </div>
                    </div>

                    <Button
                      className="w-full bg-brand-logo-green hover:bg-brand-green text-black py-3 font-semibold"
                      onClick={() => router.push("/checkout")}
                    >
                      Proceed to Checkout
                    </Button>

                    <Button
                      variant="outline"
                      className="w-full mt-3 text-gray-600 hover:text-gray-900"
                      onClick={() => router.push("/shop/e-vouchers")}
                    >
                      Continue Shopping
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Clear Cart Confirmation Modal */}
      <Modal
        isOpen={showClearCartModal}
        onClose={() => setShowClearCartModal(false)}
        title="Clear Bag"
      >
        <div className="space-y-4">
          <p className="text-gray-600">
            Are you sure you want to clear your bag? This will remove all items
            and cannot be undone.
          </p>
          <div className="flex space-x-3 pt-4">
            <Button
              variant="outline"
              onClick={() => setShowClearCartModal(false)}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button
              onClick={handleClearCart}
              className="flex-1 bg-red-600 hover:bg-red-700 text-white"
            >
              Clear Bag
            </Button>
          </div>
        </div>
      </Modal>
    </>
  );
}
