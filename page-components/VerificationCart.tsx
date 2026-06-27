"use client";

import React, { useState } from "react";
import { useVerificationCart } from "@/contexts/VerificationCartContext";   
import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { ShoppingBag, Trash2, ArrowLeft, Plus, Minus } from "lucide-react";
import { useRouter } from "next/navigation";
import Footer from "../components/Footer";
import Modal from "../components/ui/modal";
import ShopNavigation from "../components/ShopNavigation";
import { useToast } from "../hooks/use-toast";

export default function VerificationCart() {
  const { 
    cartItems, 
    removeItem, 
    clearCart, 
    getTotalPrice,
    totalItems 
  } = useVerificationCart();

  const { toast } = useToast();
  const router = useRouter();
  const [showClearCartModal, setShowClearCartModal] = useState(false);

  const handleClearCart = () => {
    clearCart();
    setShowClearCartModal(false);
    toast({
      title: "Bag Cleared",
      description: "All verification items have been removed from your bag.",
    });
  };

  // Empty Cart State
  if (cartItems.length === 0) {
    return (
      <>
        <ShopNavigation />
        <div className="bg-neutral-50 min-h-screen">
          <div className="container mx-auto px-4 py-8">
            <div className="flex items-center space-x-4 mb-8">
              <Button
                variant="outline"
                onClick={() => router.push("/shop/verifications")}
                className="text-gray-600 hover:text-gray-900 hover:bg-brand-logo-green rounded-lg"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Verifications
              </Button>
              <h1 className="text-3xl font-bold text-neutral-900">
                Verification Bag
              </h1>
            </div>

            <div className="text-center py-20">
              <ShoppingBag className="w-24 h-24 text-gray-400 mx-auto mb-6" />
              <h2 className="text-2xl font-semibold text-gray-600 mb-4">
                Your verification bag is empty
              </h2>
              <p className="text-gray-500 mb-8">
                Looks like you haven't added any verification services yet.
              </p>
              <Button
                onClick={() => router.push("/shop/verifications")}
                className="bg-brand-logo-green hover:bg-brand-green text-black px-8 py-3"
              >
                Continue Shopping
              </Button>
            </div>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  // Filled Cart
  return (
    <>
      <ShopNavigation />
      <div className="bg-neutral-50 min-h-screen">
        <div className="container mx-auto px-4 py-8">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center space-x-4">
              <Button
                variant="outline"
                onClick={() => router.push("/shop/verifications")}
                className="text-gray-600 hover:text-gray-900 hover:bg-brand-logo-green rounded-lg"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Verifications
              </Button>
              <h1 className="hidden md:block text-3xl font-bold text-neutral-900">
                Verification Bag ({totalItems} items)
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
              {cartItems.map((item) => (
                <Card key={item.name} className="bg-white border-gray-200">
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-neutral-900 mb-1">
                          {item.name}
                        </h3>
                        <p className="text-sm text-gray-600 mb-2">{item.desc}</p>
                        <p className="text-lg font-bold text-brand-green">
                          ₹{item.price}
                        </p>
                      </div>

                      {/* Remove Button */}
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => removeItem(item.id)}
                        className="text-gray-400 hover:text-red-600 hover:bg-red-50"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <Card className="bg-white border-gray-200 sticky top-8">
                <CardContent className="p-6">
                  <h2 className="text-xl font-semibold mb-6">Order Summary</h2>

                  <div className="space-y-4 mb-6">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Items ({totalItems})</span>
                      <span className="text-neutral-900">₹{getTotalPrice()}</span>
                    </div>

                    <div className="border-t border-gray-200 pt-4">
                      <div className="flex justify-between text-lg font-semibold">
                        <span>Total</span>
                        <span className="text-brand-green">₹{getTotalPrice()}</span>
                      </div>
                    </div>
                  </div>

                  <Button
                    className="w-full bg-brand-logo-green hover:bg-brand-green text-black py-3 font-semibold"
                    onClick={() => router.push("/shop/verifications/checkout")}
                  >
                    Proceed to Checkout
                  </Button>

                  <Button
                    variant="outline"
                    className="w-full mt-3 text-gray-600 hover:text-gray-900"
                    onClick={() => router.push("/shop/verifications")}
                  >
                    Continue Shopping
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>

      {/* Clear Cart Modal */}
      <Modal
        isOpen={showClearCartModal}
        onClose={() => setShowClearCartModal(false)}
        title="Clear Bag"
      >
        <div className="space-y-4">
          <p className="text-gray-600">
            Are you sure you want to clear your verification bag? This action cannot be undone.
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