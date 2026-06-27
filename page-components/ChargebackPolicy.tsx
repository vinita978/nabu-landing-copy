'use client'

import React from "react";
import Layout from "../components/Layout";
import { 
  CreditCard, 
  AlertTriangle, 
  RefreshCw, 
  Clock, 
  Shield, 
  CheckCircle, 
  XCircle,
  Mail, 
  Phone 
} from "lucide-react";

const ChargebackPolicy: React.FC = () => {
  return (
    <Layout>
      <div className="bg-white">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-neutral-50 via-white to-red-50/30 border-b border-neutral-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
            <div className="text-center max-w-4xl mx-auto">
              <div className="flex justify-center mb-6">
                <div className="bg-[#A4E635]/10 p-4 rounded-2xl">
                  <CreditCard className="w-12 h-12 text-[#A4E635]" />
                </div>
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-neutral-900 leading-tight">
                <span className="relative">
                Chargeback{" "}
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
                Understanding our disputes and chargeback procedures for transactions.
              </p>
            </div>
          </div>
        </section>

        {/* Main Content */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="prose prose-lg max-w-none">

            {/* Disputes/Chargebacks Definition */}
            <section className="mb-12">
              <div className="flex items-center space-x-3 mb-6">
                <div className="bg-red-100 p-2 rounded-lg">
                  <RefreshCw className="w-5 h-5 text-red-600" />
                </div>
                <h2 className="text-2xl font-bold text-neutral-900">Disputes/ Chargebacks</h2>
              </div>
              <div className="bg-white border border-neutral-200 rounded-xl p-6 space-y-4">
                <p className="text-neutral-700 leading-relaxed font-semibold">
                  1. A Chargeback Shall Mean A Transaction That Is Uncollectible And Returned To Service Provider/ NABU By User/ Payee Or Acquiring Bank For A Refund To The Concerned Payer / User Due To Any Of The Following Reasons:
                </p>
                
                <ul className="space-y-4 text-neutral-700">
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-red-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span><strong>1.a.</strong> Any Payment Which The User/ Payer Refuses To Honour Or Demands A Refund Of Because The Products Purchased Or The Delivery Thereof, Was Not As Promised Or Was Defective, Deficient, Incomplete And /Or Unsatisfactory For Any Reason Whatsoever, Or That Payment For The Same Has Already Been Made.</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-red-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span><strong>1.b.</strong> Any Payments By A User/ Payer Using The Services, Which Is Returned By The Acquiring Bank For Any Reason Whatsoever.</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-red-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span><strong>1.c.</strong> Any Charge/Debit Arising Out Of Any Alleged Hacking Breach Of Security Or Encryption That May Be Utilised By Service Provider/ Nabu/ Payee From Time To Time.</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-red-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span><strong>1.d.</strong> Any Transaction That Is Unsuccessful.</span>
                  </li>
                </ul>
              </div>
            </section>

            {/* Payment Retraction */}
            <section className="mb-12">
              <div className="flex items-center space-x-3 mb-6">
                <div className="bg-orange-100 p-2 rounded-lg">
                  <Clock className="w-5 h-5 text-orange-600" />
                </div>
                <h2 className="text-2xl font-bold text-neutral-900">Payment Retraction</h2>
              </div>
              <div className="bg-white border border-neutral-200 rounded-xl p-6">
                <p className="text-neutral-700 leading-relaxed">
                  <strong>2.</strong> As A Result Of The Rapid Nature Of Movements Of Funds, Once A Payment Has Been Initiated Through The Services, It May Not Be Possible To Retract The Same Using The Services. If User Wishes To Attempt To Chargeback/ Retract A Payment, He Must Notify His Bank And NABU Immediately And Provide All Required Information. NABU Cannot However Guarantee That The Payment Will Be Retracted. It May Be Possible To Charge Back/ Retract A Payment In Case Of A Payment By Debit/ Credit Card, If The Instruction Is Given To User's Bank And Nabu Within The Prescribed Time. However It Would Not Be Possible To Do So In Case Of Any Other Mode Of Payment.
                </p>
              </div>
            </section>

            {/* Chargeback Resolution - Pre-Settlement */}
            <section className="mb-12">
              <div className="flex items-center space-x-3 mb-6">
                <div className="bg-blue-100 p-2 rounded-lg">
                  <CheckCircle className="w-5 h-5 text-blue-600" />
                </div>
                <h2 className="text-2xl font-bold text-neutral-900">Chargeback Resolution - Pre-Settlement</h2>
              </div>
              <div className="bg-white border border-neutral-200 rounded-xl p-6">
                <p className="text-neutral-700 leading-relaxed">
                  <strong>3.</strong> In The Event Of A Chargeback Situation Arising In Case Of Any Products Purchased By A User Or Payer, For Which Payment Has Not Yet Been Made To The Payee Or User By Service Provider, The User Or Payer Shall Be Advised By NABU To Resolve The Issue With The Payee Or User Or Service Provider And NABU Shall Then Settle The Payment In Accordance With The Solution Agreed Upon By The Parties.
                </p>
              </div>
            </section>

            {/* Dispute Resolution Process */}
            <section className="mb-12">
              <div className="flex items-center space-x-3 mb-6">
                <div className="bg-purple-100 p-2 rounded-lg">
                  <Shield className="w-5 h-5 text-purple-600" />
                </div>
                <h2 className="text-2xl font-bold text-neutral-900">Dispute Resolution Process</h2>
              </div>
              <div className="bg-white border border-neutral-200 rounded-xl p-6">
                <p className="text-neutral-700 leading-relaxed">
                  <strong>4.</strong> In Such Event, If The Payee And The Payer Are Unable To Arrive At A Satisfactory Resolution Of The Problem, NABU/ Service Provider Shall Be Entitled To Make A Direct Credit To The Disputing Payer's Account For The Disputed Amount. Such A Debit To The Payee's Account And The Direct Credit To The Disputing Payer's Account Shall Not Be Disputed By The Payee In Any Manner Whatsoever. In The Event Of The Payee And The Payer Arriving At A Settlement, NABU/ Service Provider Shall Deal With The Said Monies In Accordance With The Terms Of The Settlement Arrived At.In The Event Of A Chargeback Situation Arising In Case Of Any Products Purchased By A User/ Payer, For Which Payment Has Been Made To The Payee/User / Service Provider, The User/ Payer Shall Be Advised To Resolve The Issue With The Payee/User / Service Provider And Shall Then Settle The Payment In Accordance With The Solution Agreed Upon By The Parties.
                </p>
              </div>
            </section>

            {/* NABU Responsibilities and Limitations */}
            <section className="mb-12">
              <div className="flex items-center space-x-3 mb-6">
                <div className="bg-yellow-100 p-2 rounded-lg">
                  <XCircle className="w-5 h-5 text-yellow-600" />
                </div>
                <h2 className="text-2xl font-bold text-neutral-900">NABU Responsibilities and Limitations</h2>
              </div>
              <div className="bg-white border border-neutral-200 rounded-xl p-6 space-y-4">
                <p className="text-neutral-700 leading-relaxed">
                  <strong>5.</strong> NABU Shall Not Be Responsible To Make Payments In Respect Of Any Chargeback Unless It Has Received The Requisite Amounts From The Concerned Acquiring Bank/ Service Provider/ Payee/ User. NABU Shall Not Be Responsible For Any Claims, Disputes, Penalties Arising In Connection With Such Chargeback, NABU Shall Be Indemnified Against The Same. In The Event Of The Receipt By NABUof an Amount Of A Chargeback From The Acquiring Bank / Service Provider, NABU Shall Pass On To User/ Payer Such Amount Received By Them Within 7 Days.
                </p>
                
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <p className="text-blue-800 text-sm">
                    <strong>Timeline:</strong> NABU will pass on chargeback amounts to User/Payer within 7 days of receipt from the Acquiring Bank/Service Provider.
                  </p>
                </div>
              </div>
            </section>

            {/* Chargeback Implementation Methods */}
            <section className="mb-12">
              <div className="flex items-center space-x-3 mb-6">
                <div className="bg-green-100 p-2 rounded-lg">
                  <RefreshCw className="w-5 h-5 text-green-600" />
                </div>
                <h2 className="text-2xl font-bold text-neutral-900">Chargeback Implementation Methods</h2>
              </div>
              <div className="bg-white border border-neutral-200 rounded-xl p-6 space-y-4">
                <p className="text-neutral-700 leading-relaxed">
                  <strong>6.</strong> In The Event That The Parties Have Agreed That User/ Payer Is Entitled To Chargeback Any Transaction, NABU May At Its Discretion, Give Effect To Such Chargeback Entitlement In Any One Or More Of The Following Methods:
                </p>
                
                <ul className="space-y-3 text-neutral-700">
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-green-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span><strong>6.a</strong> Deduction Of The Relevant Amount Or Any Part Thereof From Any Amounts To The Payee.</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-green-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span><strong>6.b</strong> Billing The Concerned Party For The Relevant Amount Or Any Part Thereof.</span>
                  </li>
                </ul>
              </div>
            </section>

            {/* Important Notice */}
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-6 mb-12">
              <div className="flex items-start space-x-3">
                <AlertTriangle className="w-5 h-5 text-amber-600 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-amber-800 mb-2">Important Notice</h3>
                  <p className="text-amber-700 text-sm">
                    All chargeback procedures are subject to the terms and conditions outlined above. Users are advised to contact NABU immediately in case of any transaction disputes. The speed of fund movements may limit the ability to retract payments once initiated.
                  </p>
                </div>
              </div>
            </div>

            {/* Contact Section */}
            {/* <section className="bg-gradient-to-r from-neutral-50 to-gray-50 rounded-2xl p-8">
              <div className="text-center">
                <h2 className="text-2xl font-bold text-neutral-900 mb-4">Questions About Chargebacks?</h2>
                <p className="text-neutral-600 mb-6">
                  If you have any questions or concerns about our chargeback policy, please don't hesitate to contact us.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center space-y-2 sm:space-y-0 sm:space-x-6 text-sm text-neutral-600">
                  <div className="flex items-center space-x-2">
                    <Mail className="w-4 h-4" />
                    <a href="mailto:care@nabu.co.in" className="text-brand-green hover:text-green-600 transition-colors">
                      care@nabu.co.in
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

export default ChargebackPolicy;
