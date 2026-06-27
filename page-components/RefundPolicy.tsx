'use client'

import React from "react";
import Layout from "../components/Layout";
import { 
  RotateCcw, 
  AlertTriangle, 
  CreditCard, 
  Clock, 
  CheckCircle, 
  FileText,
  Mail, 
  Phone 
} from "lucide-react";

const RefundPolicy: React.FC = () => {
  return (
    <Layout>
      <div className="bg-white">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-neutral-50 via-white to-green-50/30 border-b border-neutral-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
            <div className="text-center max-w-4xl mx-auto">
              <div className="flex justify-center mb-6">
                <div className="bg-[#A4E635]/10 p-4 rounded-2xl">
                  <RotateCcw className="w-12 h-12 text-[#A4E635]" />
                </div>
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-neutral-900 leading-tight">
                <span className="relative">
                Refund{" "}
                  Policy
                  <svg
                    className="absolute -bottom-3 left-0 w-full h-3 text-brand-green/30"
                    viewBox="0 0 200 12"
                    fill="currentColor"
                  >
                    <path d="M0,8 Q50,0 100,4 T200,6 L200,12 L0,12 Z" />
                  </svg>
                </span>
              </h1>
              <p className="mt-6 text-xl text-neutral-600 leading-relaxed">
                Understanding our refund procedures and eligible circumstances.
              </p>
            </div>
          </div>
        </section>

        {/* Main Content */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="prose prose-lg max-w-none">
            {/* Refund Policy Overview */}
            <section className="mb-12">
              <div className="flex items-center space-x-3 mb-6">
                <div className="bg-red-100 p-2 rounded-lg">
                  <AlertTriangle className="w-5 h-5 text-red-600" />
                </div>
                <h2 className="text-2xl font-bold text-neutral-900">Refund Policy</h2>
              </div>
              <div className="bg-white border border-neutral-200 rounded-xl p-6">
                <p className="text-neutral-700 leading-relaxed">
                  Amount once paid through the payment gateway shall not be refunded other than in the following circumstances.
                </p>
              </div>
            </section>

            {/* Eligible Refund Circumstances */}
            <section className="mb-12">
              <div className="flex items-center space-x-3 mb-6">
                <div className="bg-green-100 p-2 rounded-lg">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                </div>
                <h2 className="text-2xl font-bold text-neutral-900">Eligible Refund Circumstances</h2>
              </div>
              <div className="bg-white border border-neutral-200 rounded-xl p-6 space-y-4">
                <ul className="space-y-4 text-neutral-700">
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-green-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span><strong>1.a.</strong> Multiple times debiting of Customer's Card/Bank Account due to technical error OR Customer's account being debited with excess amount in a single transaction due to technical error. In such cases, excess amount excluding Payment Gateway charges would be refunded to the Customer.</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-green-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span><strong>1.b.</strong> Due to technical error, payment is being charged on the Customer's Card/Bank Account but the enrolment for the transaction is unsuccessful and the customer will get a complete refund.</span>
                  </li>
                </ul>
              </div>
            </section>

            {/* Refund Application Process */}
            <section className="mb-12">
              <div className="flex items-center space-x-3 mb-6">
                <div className="bg-blue-100 p-2 rounded-lg">
                  <FileText className="w-5 h-5 text-blue-600" />
                </div>
                <h2 className="text-2xl font-bold text-neutral-900">Refund Application Process</h2>
              </div>
              <div className="bg-white border border-neutral-200 rounded-xl p-6 space-y-4">
                <p className="text-neutral-700 leading-relaxed">
                  The Customer will have to make an application for refund along with the transaction number and original payment receipt if any generated at the time of making payments.
                </p>
                
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <div className="flex items-center space-x-2">
                    <Mail className="w-4 h-4 text-blue-600" />
                    <p className="text-blue-800 text-sm font-medium">
                      Submit Application To: 
                      <a href="mailto:support@nabu.co.in" className="ml-1 underline hover:text-blue-900 transition-colors">
                        support@nabu.co.in
                      </a>
                    </p>
                  </div>
                  <p className="text-blue-700 text-xs mt-2">
                    The application in the prescribed format should be sent to support@nabu.co.in
                  </p>
                </div>
              </div>
            </section>

            {/* Processing Timeline */}
            <section className="mb-12">
              <div className="flex items-center space-x-3 mb-6">
                <div className="bg-purple-100 p-2 rounded-lg">
                  <Clock className="w-5 h-5 text-purple-600" />
                </div>
                <h2 className="text-2xl font-bold text-neutral-900">Processing Timeline</h2>
              </div>
              <div className="bg-white border border-neutral-200 rounded-xl p-6 space-y-4">
                <p className="text-neutral-700 leading-relaxed">
                  The application will be processed manually and after verification, if the claim is found valid, the amount received in excess will be refunded by NABU through electronic mode in favour of the applicant and confirmation sent to the mailing address given in the online transaction details or transactional evidence, within a period of 21 calendar days on receipt of such claim. It will take 3-21 days for the money to show in your bank account depending on your bank's policy
                </p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
                    <div className="flex items-center space-x-2 mb-2">
                      <Clock className="w-4 h-4 text-orange-600" />
                      <h3 className="font-semibold text-orange-800">Processing Time</h3>
                    </div>
                    <p className="text-orange-700 text-sm">
                      Up to 21 calendar days for verification and refund processing
                    </p>
                  </div>
                  
                  <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                    <div className="flex items-center space-x-2 mb-2">
                      <CreditCard className="w-4 h-4 text-green-600" />
                      <h3 className="font-semibold text-green-800">Bank Processing</h3>
                    </div>
                    <p className="text-green-700 text-sm">
                      3-21 days for funds to appear in your account (varies by bank)
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Important Notice */}
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-6 mb-12">
              <div className="flex items-start space-x-3">
                <AlertTriangle className="w-5 h-5 text-amber-600 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-amber-800 mb-2">Important Notice</h3>
                  <p className="text-amber-700 text-sm">
                    Refunds are only processed for technical errors as outlined above. Payment Gateway charges may be deducted from refund amounts. All refund applications require proper documentation including transaction numbers and payment receipts.
                  </p>
                </div>
              </div>
            </div>

            {/* Contact Section */}
            {/* <section className="bg-gradient-to-r from-neutral-50 to-gray-50 rounded-2xl p-8">
              <div className="text-center">
                <h2 className="text-2xl font-bold text-neutral-900 mb-4">Need Help with Refunds?</h2>
                <p className="text-neutral-600 mb-6">
                  If you have any questions about our refund policy or need to submit a refund application, please contact us.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center space-y-2 sm:space-y-0 sm:space-x-6 text-sm text-neutral-600">
                  <div className="flex items-center space-x-2">
                    <Mail className="w-4 h-4" />
                    <a href="mailto:support@nabu.co.in" className="text-brand-green hover:text-green-600 transition-colors">
                      support@nabu.co.in
                    </a>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Phone className="w-4 h-4" />
                    <a href="tel:+919560012319" className="text-brand-green hover:text-green-600 transition-colors">
                      +91 9560012319
                    </a>
                  </div>
                </div>
              </div>
            </section> */}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default RefundPolicy;
