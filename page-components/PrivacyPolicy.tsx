'use client'

import React from "react";
import Layout from "../components/Layout";
import { Shield, Lock, Eye, Database, Globe, Cookie, Mail, Phone } from "lucide-react";

const PrivacyPolicy: React.FC = () => {
  return (
    <Layout>
      <div className="bg-white">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-neutral-50 via-white to-green-50/30 border-b border-neutral-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
            <div className="text-center max-w-4xl mx-auto">
              <div className="flex justify-center mb-6">
                <div className="bg-[#A4E635]/10 p-4 rounded-2xl">
                  <Shield className="w-12 h-12 text-[#A4E635]" />
                </div>
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-neutral-900 leading-tight">
                <span className="relative">
                Privacy{" "}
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
                Your privacy matters to us. Learn how we collect, use, and protect your information.
              </p>
            </div>
          </div>
        </section>

        {/* Main Content */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="prose prose-lg max-w-none">
            {/* Introduction */}
            <div className="bg-neutral-50 rounded-2xl p-8 mb-12">
              <div className="flex items-start space-x-4">
                <div className="bg-[#A4E635]/10 p-3 rounded-lg flex-shrink-0">
                  <Lock className="w-6 h-6 text-[#A4E635]" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-neutral-900 mb-4">About This Policy</h2>
                  <p className="text-neutral-700 leading-relaxed mb-4">
                    We, <strong>Nabu Technologies Private Limited</strong>, a corporation incorporated under the laws of Company's Act 2013, are registered at Office No. 240 & 241, 2nd Floor, SRS Tower, Sector-31, Faridabad, Haryana -121003, hereinafter referred to as <strong>NABU</strong>.
                  </p>
                  <p className="text-neutral-700 leading-relaxed mb-4">
                    At NABU, we have the utmost respect for your privacy and value your trust the most. This Privacy Policy gives details about how all your data is collected, used, and stored by us. This Privacy Policy of NABU is advised to be read carefully.
                  </p>
                  <p className="text-neutral-700 leading-relaxed">
                    By using and downloading the NABU website/WAP site/application you give us the consent expressly to use and disclose your personal information by our Privacy Policy. Please do not access or use NABU, if you do not agree to our terms of the policy.
                  </p>
                </div>
              </div>
            </div>

            {/* Important Notice */}
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-6 mb-12">
              <div className="flex items-start space-x-3">
                <Eye className="w-5 h-5 text-amber-600 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-amber-800 mb-2">Policy Updates</h3>
                  <p className="text-amber-700 text-sm">
                    NABU's privacy policy may change from time to time without any prior notification. We request you to kindly review the policy periodically, to make sure that you are well aware of the changes if any. This Privacy policy will apply to the NABU desktop website, applications, and mobile WAP site.
                  </p>
                </div>
              </div>
            </div>

            {/* General Section */}
            <section className="mb-12">
              <div className="flex items-center space-x-3 mb-6">
                <div className="bg-blue-100 p-2 rounded-lg">
                  <Globe className="w-5 h-5 text-blue-600" />
                </div>
                <h2 className="text-2xl font-bold text-neutral-900">General</h2>
              </div>
              <div className="bg-white border border-neutral-200 rounded-xl p-6">
                <ul className="space-y-4 text-neutral-700">
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-[#A4E635] rounded-full mt-2 flex-shrink-0"></div>
                    <span>We will not rent, share or sell your personal information to any third-party vendor.</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-[#A4E635] rounded-full mt-2 flex-shrink-0"></div>
                    <span>Your mobile number/email address will not be used for any unsolicited SMS and/or emails.</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-[#A4E635] rounded-full mt-2 flex-shrink-0"></div>
                    <span>Any SMS and/or emails sent by NABU will be only in connection with all the necessary provisions of agreed products and services and this Privacy Policy.</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-[#A4E635] rounded-full mt-2 flex-shrink-0"></div>
                    <span>Periodically, the general statistical information about NABU and its users might be revealed, such as type and number of goods and services purchases, number of visitors, etc.</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-[#A4E635] rounded-full mt-2 flex-shrink-0"></div>
                    <span>We reserve all the right to communicate any personal information of yours to any third party who makes a request that we are legally compliant to for its disclosure.</span>
                  </li>
                </ul>
              </div>
            </section>

            {/* Personal Information Section */}
            <section className="mb-12">
              <div className="flex items-center space-x-3 mb-6">
                <div className="bg-purple-100 p-2 rounded-lg">
                  <Database className="w-5 h-5 text-purple-600" />
                </div>
                <h2 className="text-2xl font-bold text-neutral-900">Personal Information</h2>
              </div>
              <div className="bg-white border border-neutral-200 rounded-xl p-6 space-y-4">
                <p className="text-neutral-700 leading-relaxed">
                  Personal information indicates and includes all the necessary information which can be linked to an individual or can help in identifying an individual, like name, mailing address, address, email ID, telephone number, cardholder name, credit card number, card expiration date, and other information like data card, mobile phone, DTH service, Smart Tags, electricity connection and any details which might be provided by the user voluntarily in connection while availing any of the NABU services.
                </p>
                <p className="text-neutral-700 leading-relaxed">
                  At the time of browsing through NABU, information may be collected regarding the details of the mobile/tab, domain, and host from where you access the Internet, Internet service provider (ISP) in use, Internet Protocol (IP) address of the device or, and other anonymous statistical site data.
                </p>
              </div>
            </section>

            {/* Use of Personal Information Section */}
            <section className="mb-12">
              <div className="flex items-center space-x-3 mb-6">
                <div className="bg-green-100 p-2 rounded-lg">
                  <Eye className="w-5 h-5 text-green-600" />
                </div>
                <h2 className="text-2xl font-bold text-neutral-900">Use of Personal Information</h2>
              </div>
              <div className="bg-white border border-neutral-200 rounded-xl p-6 space-y-4">
                <p className="text-neutral-700 leading-relaxed">
                  We use the personal information of customers to provide them with the products and services they have explicitly requested for. To troubleshoot concerns, resolve disputes, collect money, help promote safe services, measure the interest of consumers in our services, updates, product, updates, services, detect and protect against error, customize your experience, enforce NABU's terms and conditions, fraud and other criminal activity, etc.
                </p>
                <p className="text-neutral-700 leading-relaxed">
                  Your contact information is used to send offers based on your interests and previous orders. We may ask you occasionally to complete our online surveys which are completely optional. Contact information and other demographic information (like age, gender, zip code, etc.). This data helps us to customize your experience at NABU, providing you with content that might interest you and displaying the content according to your choices and preferences.
                </p>
              </div>
            </section>

            {/* Cloud Platform Section */}
            <section className="mb-12">
              <div className="flex items-center space-x-3 mb-6">
                <div className="bg-indigo-100 p-2 rounded-lg">
                  <Database className="w-5 h-5 text-indigo-600" />
                </div>
                <h2 className="text-2xl font-bold text-neutral-900">Cloud Platform</h2>
              </div>
              <div className="bg-white border border-neutral-200 rounded-xl p-6 space-y-4">
                <p className="text-neutral-700 leading-relaxed">
                  The product provides a "Conversation Cloud Platform" integrated with WhatsApp Business, allowing customers to store, manipulate, analyse, and transfer messages between their business systems and their customers across various NABU's provided and third-party messaging channels (the "Service").
                </p>
                <p className="text-neutral-700 leading-relaxed">
                  NABU sends messages to the Cloud API, where the messages are temporarily stored before being transmitted to the WhatsApp platform. The Cloud API temporarily holds the messages for any necessary transmissions. After 30 days, WhatsApp messages are automatically deleted.
                </p>
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                  <p className="text-yellow-800 text-sm">
                    <strong>Important:</strong> The Client acknowledges that, in the provision of services under this Agreement, data localization for WhatsApp infrastructure is not offered by the Company. Any data shared with or obtained by the Company in the process of providing WhatsApp messaging services will not be subject to data localization.
                  </p>
                </div>
                <p className="text-neutral-700 leading-relaxed">
                  NABU is committed to protecting Personal Data, including data we process for our own purposes and data we maintain on behalf of our clients.
                </p>
              </div>
            </section>

            {/* Cookies Section */}
            <section className="mb-12">
              <div className="flex items-center space-x-3 mb-6">
                <div className="bg-orange-100 p-2 rounded-lg">
                  <Cookie className="w-5 h-5 text-orange-600" />
                </div>
                <h2 className="text-2xl font-bold text-neutral-900">Cookies</h2>
              </div>
              <div className="bg-white border border-neutral-200 rounded-xl p-6 space-y-4">
                <p className="text-neutral-700 leading-relaxed">
                  A "cookie" is a piece of information that is stored on a web browser by a web server so that it can be read back later from the browser. Cookie and tracking technology is used by NABU depending on the offered features.
                </p>
                <p className="text-neutral-700 leading-relaxed">
                  No personal information of the user will be collected through cookies and tracking technology. However, if any personally identifiable information is provided earlier then such information might be tied to the cookies. Tracking and aggregate cookie information may be shared with third parties.
                </p>
              </div>
            </section>

            {/* Contact Section */}
            {/* <section className="bg-gradient-to-r from-[#A4E635]/5 to-green-50 rounded-2xl p-8">
              <div className="text-center">
                <h2 className="text-2xl font-bold text-neutral-900 mb-4">Questions About This Policy?</h2>
                <p className="text-neutral-600 mb-6">
                  If you have any questions or concerns about our privacy policy, please don't hesitate to contact us.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center space-y-2 sm:space-y-0 sm:space-x-6 text-sm text-neutral-600">
                  <div className="flex items-center space-x-2">
                    <span><Mail className="w-4 h-4" /></span>
                    <a href="mailto:care@nabu.co.in" className="text-brand-green hover:text-green-600 transition-colors">
                      care@nabu.co.in
                    </a>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span><Phone className="w-4 h-4" /></span>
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

export default PrivacyPolicy;
