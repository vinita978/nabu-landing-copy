'use client'

import React from "react";
import Layout from "../components/Layout";
import { 
  MessageSquare, 
  Shield, 
  Database, 
  Lock, 
  Eye, 
  Users, 
  Clock, 
  CheckCircle,
  AlertTriangle,
  FileText,
  Mail, 
  Phone 
} from "lucide-react";

const GrievancePolicy: React.FC = () => {
  return (
    <Layout>
      <div className="bg-white">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-neutral-50 via-white to-blue-50/30 border-b border-neutral-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
            <div className="text-center max-w-4xl mx-auto">
              <div className="flex justify-center mb-6">
                <div className="bg-[#A4E635]/10 p-4 rounded-2xl">
                  <MessageSquare className="w-12 h-12 text-[#A4E635]" />
                </div>
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-neutral-900 leading-tight">
                <span className="relative">
                Grievance{" "}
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
                Your privacy and data protection rights, and how to address any concerns.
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
                  <Shield className="w-6 h-6 text-[#A4E635]" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-neutral-900 mb-4">Grievance Policy</h2>
                  <p className="text-neutral-700 leading-relaxed mb-4">
                    We at Nabu Technologies Private Limited, our affiliates (hereinafter referred to as "Nabu", "we", "us" or "our"), place paramount importance on safeguarding the privacy and security of your personal information and data ("Personal Data") and consider trust as our top priority and take the protection of your Personal Data very seriously. We want you to feel safe using our websites, wallets, mobile applications, services, and solutions ("Platform"). This Privacy Policy informs you of the way in which we collect, use, transfer, and store your Personal Data when you use our Platform, as well as your rights in relation to this Personal Data.
                  </p>
                  <p className="text-neutral-700 leading-relaxed mb-4">
                    Please read this Privacy Policy carefully prior to accessing our Platform or availing our services.
                  </p>
                  <p className="text-neutral-700 leading-relaxed">
                    By accessing and using our Platform, you hereby acknowledge that you have read, understood, and agree to the processing of your Personal Data in accordance with the terms of this Privacy Policy and our Terms of Use.
                  </p>
                </div>
              </div>
            </div>

            {/* What Data is Collected */}
            <section className="mb-12">
              <div className="flex items-center space-x-3 mb-6">
                <div className="bg-blue-100 p-2 rounded-lg">
                  <Database className="w-5 h-5 text-blue-600" />
                </div>
                <h2 className="text-2xl font-bold text-neutral-900">1. WHAT DATA IS COLLECTED</h2>
              </div>
            </section>

            {/* Personal Data */}
            <section className="mb-12">
              <div className="flex items-center space-x-3 mb-6">
                <div className="bg-purple-100 p-2 rounded-lg">
                  <Users className="w-5 h-5 text-purple-600" />
                </div>
                <h2 className="text-2xl font-bold text-neutral-900">2. PERSONAL DATA</h2>
              </div>
              <div className="bg-white border border-neutral-200 rounded-xl p-6 space-y-4">
                <p className="text-neutral-700 leading-relaxed">
                  While using our Platform, we may ask you to provide us with certain Personal Data that can be used to contact or identify you. Where possible, we indicate the mandatory and the optional fields. You always have the option to not provide your Personal Data by choosing not to use a particular service or feature on the Platform. Personal Data may include, but is not limited to:
                </p>
                
                <ul className="space-y-2 text-neutral-700">
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-purple-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span>First name and Last name.</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-purple-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span>Age</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-purple-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span>Phone number.</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-purple-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span>Email address.</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-purple-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span>Photo</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-purple-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span>Address, State, Province, ZIP/Postal code, City;</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-purple-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span>Geolocation</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-purple-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span>Original verification documents including PAN Card, Aadhar Card etc.</span>
                  </li>
                </ul>

                <p className="text-neutral-700 leading-relaxed">
                  Not sharing the requisite Personal Data may lead to certain features of the Platform or our services being restricted, unavailable, or unusable. For instance, withholding your email address will not allow us to share relevant information about our services.
                </p>

                <p className="text-neutral-700 leading-relaxed">
                  If you provide us with any Personal Data of another person, we will presume that you have taken confirmed and specific permission from such person to share their Personal Data and made available this Privacy Policy to them and such Personal Data is true and accurate.
                </p>

                <p className="text-neutral-700 leading-relaxed">
                  You can choose not to provide any Personal Data that we may request of you, but, in general, the Personal Data we request is required in order to provide you with access to and use of the Platform, and the lack of such information may prevent us from doing so and impact the service capability and certain features of the Platform. We may ask you to provide certain additional information about yourself on a case-to-case basis in relation to our Platform.
                </p>
              </div>
            </section>

            {/* Usage Data */}
            <section className="mb-12">
              <div className="flex items-center space-x-3 mb-6">
                <div className="bg-green-100 p-2 rounded-lg">
                  <Eye className="w-5 h-5 text-green-600" />
                </div>
                <h2 className="text-2xl font-bold text-neutral-900">2. USAGE DATA</h2>
              </div>
              <div className="bg-white border border-neutral-200 rounded-xl p-6 space-y-4">
                <h3 className="text-lg font-bold text-neutral-900">3. When you access or use any of our wallets or mobile applications:</h3>
                <p className="text-neutral-700 leading-relaxed">
                  We may collect information from phones you use to access our mobile applications and based on your mobile phone settings and how you manage your privacy controls, information that we obtain from these devices may include:
                </p>
                
                <ul className="space-y-3 text-neutral-700">
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-green-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span><strong>Device attributes:</strong> information such as the operating system, hardware and software versions.</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-green-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span><strong>Device operations:</strong> information whether the application has been foregrounded or backgrounded.</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-green-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span><strong>Identifiers:</strong> unique identifiers, device IDs and other identifiers.</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-green-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span><strong>Device signals:</strong> Information about nearby Wi-Fi access points.</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-green-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span><strong>Data from device settings:</strong> information that you allow us to receive through device settings that you turn on, such as access to your GPS location.</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-green-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span><strong>Network and connections:</strong> information such as the name of your mobile operator or ISP, language, time zone, mobile phone number, IP address.</span>
                  </li>
                </ul>

                <h3 className="text-lg font-bold text-neutral-900">When you visit our websites or any other web application:</h3>
                <p className="text-neutral-700 leading-relaxed">
                  We may collect information that your browser sends whenever you visit our website or any other web application. This usage data may include information such as your computer's internet protocol address (e.g. IP address), browser type, browser version, the pages of our website that you visit, the time and date of your visit, the time spent on those pages, unique device identifiers and other diagnostic data. When you access our website on a mobile device or access a mobile application, this usage data may include information such as the type of mobile device you use, your mobile device unique ID, the IP address of your mobile device, your mobile operating system, the type of mobile Internet browser you use, unique device identifiers and other diagnostic data.
                </p>

                <h3 className="text-lg font-bold text-neutral-900">INFORMATION COLLECTED FROM THIRD PARTIES</h3>
                <p className="text-neutral-700 leading-relaxed">
                  If you send us personal correspondence, such as emails or letters, or if other individuals or third parties send us correspondence about your activities regarding the Platform or our services, we collect such information into a file specific to you.
                </p>
              </div>
            </section>

            {/* When and How Personal Data is Collected */}
            <section className="mb-12">
              <div className="flex items-center space-x-3 mb-6">
                <div className="bg-orange-100 p-2 rounded-lg">
                  <Clock className="w-5 h-5 text-orange-600" />
                </div>
                <h2 className="text-2xl font-bold text-neutral-900">WHEN AND HOW PERSONAL DATA IS COLLECTED</h2>
              </div>
              <div className="bg-white border border-neutral-200 rounded-xl p-6 space-y-4">
                <p className="text-neutral-700 leading-relaxed">
                  The above-mentioned Personal Data and other information is collected in several ways including:
                </p>
                
                <ul className="space-y-3 text-neutral-700">
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-orange-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span>When you make an account or register with us on our Platforms.</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-orange-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span>When you are a recipient of services provided by us.</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-orange-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span>When you provide us with information to verify your identity.</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-orange-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span>When you reach out to our customer support teams or when a support ticket is created</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-orange-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span>When you provide us feedback</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-orange-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span>Our social media pages.</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-orange-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span>Web forms and surveys</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-orange-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span>Off-site services and events that relate to our Platform or services.</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-orange-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span>APIs</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-orange-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span>Other interactions with you</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-orange-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span>Directly from you, for example when you use our Platform, our services or when you contact us through phone on the toll-free number and email address as mentioned in the wallet Platform.</span>
                  </li>
                </ul>
              </div>
            </section>

            {/* How We Use Your Personal Data */}
            <section className="mb-12">
              <div className="flex items-center space-x-3 mb-6">
                <div className="bg-indigo-100 p-2 rounded-lg">
                  <Lock className="w-5 h-5 text-indigo-600" />
                </div>
                <h2 className="text-2xl font-bold text-neutral-900">4. HOW WE USE YOUR PERSONAL DATA AND OTHER INFORMATION</h2>
              </div>
              <div className="bg-white border border-neutral-200 rounded-xl p-6 space-y-4">
                <p className="text-neutral-700 leading-relaxed">
                  We access, store, and use the information we collect from you to provide our services, to research and develop new ones. We use Personal Data to authenticate your user account with us, provide the services you request, customize your user experience and to improve our Platform and services. To the extent we intend to use your Personal Data to market any services to you, we will provide you with the ability to opt out of such uses.
                </p>
                
                <p className="text-neutral-700 leading-relaxed">
                  We use your Personal Data generated because of our services availed by you to:
                </p>
                
                <ul className="space-y-3 text-neutral-700">
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-indigo-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span>to ensure compliance of your access and use of services with our legal obligations and applicable laws. We may share such information with our advisors, third-party service partners, and service providers to facilitate a seamless user experience.</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-indigo-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span>PAN card number, KYC related information such as videos or other online/ offline verification documents as mandated by relevant regulatory authorities and as per the mandates of government of India for providing services for Full KYC Wallet.</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-indigo-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span>Aadhaar information for the purposes Mini KYC or Full KYC authentication with the Unique Identification Authority of India (UIDAI). During MINI KYC you can Use following documents ID PAN, Voter ID, Passport etc. as per rule of government of India.</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-indigo-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span>balance, transaction history and value, bank account details, wallet balance and transactions, service or transaction related communication, order details, service fulfilment details, part of your card details for smooth transaction.</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-indigo-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span>to process payments on your behalf and on your instructions; communicate with you regarding your queries, transactions, and/or any other regulatory requirement, etc.</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-indigo-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span>to authenticate a transaction request; validate a standing instruction or confirm a payment made via the services.</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-indigo-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span>to monitor and review products/services from time to time; customize the services to make your experience safer and easier and conduct audits.</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-indigo-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span>to carry credit checks, screenings or due diligence checks as lawfully required by us; detect and protect us against error, fraud, money laundering and other criminal activity; enforce our terms and conditions.</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-indigo-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span>Dispute resolution.</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-indigo-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span>Troubleshoot problems.</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-indigo-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span>help promote a safe service.</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-indigo-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span>analytical analysis.</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-indigo-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span>measure consumer interest and satisfaction in our services.</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-indigo-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span>inform you about online and offline services and updates.</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-indigo-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span>detect and protect us against suspicious or illegal activity, fraud and other criminal activity.</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-indigo-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span>improvement of our services and as otherwise described to you at the time of collection, continually improve our service offerings, we collect and analyse, demographic and profile data about our users' activity on our Platform. The information we collect (including recordings of customer support calls and chats) may be used to assist you when you contact our customer support services, to investigate and address your queries, and monitor and improve our customer support responses. This information may also be used for staff training, quality assurance, or to retain evidence of a specific transaction or interaction.</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-indigo-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span>to identify security breaches and attacks; investigating, preventing, and taking action on illegal or suspected fraud or money laundering activities and conducting forensic audits as part of internal or external audit or investigation by Nabu or government agencies located within India or outside the Indian jurisdiction.</span>
                  </li>
                </ul>
              </div>
            </section>

            {/* Use of Device Information */}
            <section className="mb-12">
              <div className="flex items-center space-x-3 mb-6">
                <div className="bg-teal-100 p-2 rounded-lg">
                  <FileText className="w-5 h-5 text-teal-600" />
                </div>
                <h2 className="text-2xl font-bold text-neutral-900">5. USE OF YOUR DEVICE INFORMATION</h2>
              </div>
              <div className="bg-white border border-neutral-200 rounded-xl p-6 space-y-4">
                <p className="text-neutral-700 leading-relaxed">
                  We use the information provided by you in the following ways:
                </p>
                
                <ul className="space-y-3 text-neutral-700">
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-teal-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span>to establish identity and verify the same.</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-teal-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span>monitor, improve and administer our Platform, provide our service.</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-teal-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span>analyse how the Platform is used, diagnose service or technical problems and maintain security.</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-teal-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span>send communications notifications, information regarding the services requested by you or process queries and applications that you have made on the Platform.</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-teal-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span>manage our relationship with you and inform you about other services we think you might find of some use.</span>
                  </li>
                </ul>
                
                <p className="text-neutral-700 leading-relaxed">
                  We will use and retain your information for such periods as necessary to provide you with the services on our Platform, to comply with our legal obligations, to resolve disputes, and enforce our agreements. We will pseudonymize/ anonymize your data wherever possible to uphold your privacy.
                </p>
              </div>
            </section>

            {/* Disclosure to Third Parties */}
            <section className="mb-12">
              <div className="flex items-center space-x-3 mb-6">
                <div className="bg-red-100 p-2 rounded-lg">
                  <AlertTriangle className="w-5 h-5 text-red-600" />
                </div>
                <h2 className="text-2xl font-bold text-neutral-900">6. DISCLOSURE TO THIRD PARTIES</h2>
              </div>
              <div className="bg-white border border-neutral-200 rounded-xl p-6 space-y-4">
                <p className="text-neutral-700 leading-relaxed">
                  We may disclose your Personal Data, without any prior notice or consent, if we are under a duty to do so in order to comply with any legal obligation or an order from the government and/or a statutory authority, or in order to enforce or apply our Terms of Use or assign such Personal Data in the course of corporate divestitures, mergers, or to protect the rights, property, or safety of us, our users, or others. This includes exchanging Personal Data with other companies and organizations for the purposes of KYC, fraud protection and risk reduction. Subject to your explicit consent, we may disclose certain information created by your use of our Platform to Nabu partners that are not acting as our service providers. For clarity, we do not sell or lease such information.
                </p>
                
                <p className="text-neutral-700 leading-relaxed">
                  We may share your Personal Information in the course of your transaction with different categories of recipients such as business partners, service providers, legally recognized authorities, regulatory bodies, governmental authorities, internal teams such as marketing, security, investigation team, etc.
                </p>
                
                <p className="text-neutral-700 leading-relaxed">
                  Personal Information will be shared, as applicable, on need-to-know basis, for the following purposes:
                </p>
                
                <ul className="space-y-3 text-neutral-700">
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-red-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span>for enabling the provision of the products/services availed by you and facilitating the services between you and the service provider as requested.</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-red-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span>for the Aadhaar authentication process by submitting Aadhaar information to Central Identities Data Repository (CIDR) and National Securities Depository Limited (NSDL).</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-red-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span>for complying with applicable laws as well as meeting the Know Your Customer (KYC) requirements as mandated by various regulatory bodies, whose regulated service/product you opt through our services/Platforms.</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-red-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span>for the purpose of processing your financial product subscription requests placed with us and ensuring that these requests reach the relevant financial institution whose service/product you have opted for.</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-red-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span>if it is required by financial institutions to verify, mitigate, or prevent fraud or to manage risk or recover funds in accordance with applicable laws/regulations.</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-red-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span>for services related to communication, marketing, data and information storage, transmission, security, analytics, fraud detection, risk assessment and research.</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-red-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span>enforce our Terms or Privacy Policy; respond to claims that an advertisement, posting, or other content violates the rights of a third party; or protect the rights, property or personal safety of our users or the general public.</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-red-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span>If required to do so by law or in good faith we believe that such disclosure is reasonably necessary to respond to subpoenas, court orders, or other legal processes.</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-red-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span>if requested by government authorities for government initiatives and benefits.</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-red-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span>for grievance redressal and resolution of disputes.</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-red-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span>with the internal investigation department within Nabu or agencies appointed by Nabu for investigation purposes located within or outside the Indian jurisdiction.</span>
                  </li>
                </ul>
                
                <p className="text-neutral-700 leading-relaxed">
                  We and our affiliates may share your Personal Data with another business entity should we (or our assets) merge with, or be acquired by that business entity, or re-organization, amalgamation, restructuring of business for continuity of business. Should such a transaction occur then any business entity (or the new combined entity) receiving any such Personal Data from us shall be bound by this Policy with respect to your information.
                </p>
                
                <p className="text-neutral-700 leading-relaxed">
                  By using the Platform, you hereby grant your consent to us to share/disclose your Personal Data (i) To the concerned third parties in connection with the services; and (ii) With the governmental authorities, quasi-governmental authorities, judicial authorities, and quasi-judicial authorities, in accordance with applicable laws of India.
                </p>
                
                <p className="text-neutral-700 leading-relaxed">
                  In case we use or disclose your information for any purpose not specified above, we will take your explicit consent.
                </p>
              </div>
            </section>

            {/* How Long Do We Retain Your Data */}
            <section className="mb-12">
              <div className="flex items-center space-x-3 mb-6">
                <div className="bg-yellow-100 p-2 rounded-lg">
                  <Clock className="w-5 h-5 text-yellow-600" />
                </div>
                <h2 className="text-2xl font-bold text-neutral-900">7. HOW LONG DO WE RETAIN YOUR DATA</h2>
              </div>
              <div className="bg-white border border-neutral-200 rounded-xl p-6 space-y-4">
                <p className="text-neutral-700 leading-relaxed">
                  In case of any changes to your Personal Data, request you to notify us at the earliest and we shall take reasonable steps to ensure that your Personal Data is kept updated and accurate.
                </p>
                
                <p className="text-neutral-700 leading-relaxed">
                  We will retain your Personal Data for as long as needed to fulfil the purpose for which we collected it and for a reasonable period thereafter to comply with audit, accounting, contractual, technical and legal requirements, for security purposes, and/or to resolve any future disputes. We may retain Other Information indefinitely or to the extent allowed by applicable law. Our retention guidelines are applicable even when you no longer are using our Platform or availing our services.
                </p>
              </div>
            </section>

            {/* Your Privacy Controls */}
            <section className="mb-12">
              <div className="flex items-center space-x-3 mb-6">
                <div className="bg-cyan-100 p-2 rounded-lg">
                  <CheckCircle className="w-5 h-5 text-cyan-600" />
                </div>
                <h2 className="text-2xl font-bold text-neutral-900">8. YOUR PRIVACY CONTROLS</h2>
              </div>
              <div className="bg-white border border-neutral-200 rounded-xl p-6 space-y-4">
                <p className="text-neutral-700 leading-relaxed">
                  You have certain choices regarding the information we collect and how it is used:
                </p>
                
                <ul className="space-y-3 text-neutral-700">
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-cyan-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span><strong>Device-level settings:</strong> Your device may have controls that determine what information we collect. For example, you can modify permissions on your device regarding collection of data by cookies.</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-cyan-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span>You can also request Personal Data to be removed from our servers based on applicable law or by writing to us at support@nabu.co.in</span>
                  </li>
                </ul>
                
              </div>
            </section>

            {/* Security Precautions */}
            <section className="mb-12">
                <h3 className="text-lg font-bold text-neutral-900">HOW DO WE KEEP YOUR DATA SECURE</h3>
              <div className="flex items-center space-x-3 mb-6">
                <div className="bg-emerald-100 p-2 rounded-lg">
                  <Shield className="w-5 h-5 text-emerald-600" />
                </div>
                <h2 className="text-2xl font-bold text-neutral-900">9. SECURITY PRECAUTIONS</h2>
              </div>
              <div className="bg-white border border-neutral-200 rounded-xl p-6 space-y-4">
                <p className="text-neutral-700 leading-relaxed">
                  Nabu endeavours to protect your Personal Data and to maintain its accuracy as confirmed by you. We have implemented reasonable physical, administrative, and technical safeguards to help us protect your Personal Data from unauthorized access, use and disclosure. For example, we encrypt all Personal Data when we transmit such information over the internet. We also require that our registered third-party service providers protect such information from unauthorized access, use and disclosure.
                </p>
                
                <p className="text-neutral-700 leading-relaxed">
                  Nabu has deployed administrative, technical, and physical security measures to safeguard user's Personal Information and Sensitive Personal Information. Specifically, in order to safeguard your Aadhaar information, we have implemented applicable security controls as given under and required by the Aadhaar Regulations. We understand that as effective as our security measures are, no security system is impenetrable. Hence, as part of our reasonable security practices, we undergo strict internal and external reviews to ensure appropriate information security encryption or controls are placed for both data in motion and data at rest within our network and servers respectively. The database is stored on servers secured behind a firewall; access to the servers is password-protected and is strictly limited.
                </p>
                
                <p className="text-neutral-700 leading-relaxed">
                  Further, you are responsible for maintaining the confidentiality and security of your login id and password. Please do not share your Nabu login, password, and OTP details with anybody. It shall be your responsibility to inform us in case of any actual or suspected compromise to your Personal Information.
                </p>
                
                <p className="text-neutral-700 leading-relaxed">
                  We have provided multiple levels of security to safeguard the Nabu Application by login/logout option and Nabu Application lock feature ("Enable Screen Lock") that can be enabled by you. We have preventive controls implemented to ensure you use Nabu Application on your device and the same login credentials cannot be used on different devices without any additional authentication/OTP.
                </p>
                
                <p className="text-neutral-700 leading-relaxed">
                  We work hard to protect from unauthorized access, alteration, disclosure or destruction of information we hold, including:
                </p>
                
                <ul className="space-y-3 text-neutral-700">
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-emerald-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span>We use encryption to keep your data private while in transit.</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-emerald-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span>We anonymize or pseudonymize your data wherever feasible to uphold your privacy.</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-emerald-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span>We review our information collection, storage, and processing practices, including physical security measures, to prevent unauthorized access to our systems.</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-emerald-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span>We restrict access to personal information to our employees, contractors, and agents who need that information in order to process it. Anyone with this access is subject to contractual confidentiality obligations and may be disciplined or terminated if they fail to meet these obligations.</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-emerald-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span><strong>Compliance & Cooperation with Regulations and applicable laws.</strong></span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-emerald-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span>We regularly review this Privacy Policy and make sure that we process your information in ways that comply with it.</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-emerald-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span><strong>Data transfers.</strong></span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-emerald-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span>We maintain your Personal Data on servers located in India unless there are any specific data storage requirements under applicable laws. Data protection laws vary among countries, with some providing more protection than others. We also comply with certain legal frameworks relating to the transfer of data as mentioned and required under the Information Technology Act, 2000 or other applicable data protection laws.</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-emerald-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span>When we receive formal written complaints, we respond by contacting the person who made the complaint. We work with the appropriate regulatory authorities, including local data protection authorities, to resolve any complaints regarding the transfer of your data that we cannot resolve with you directly.</span>
                  </li>
                </ul>
              </div>
            </section>

            {/* Third Party Links */}
            <section className="mb-12">
              <div className="flex items-center space-x-3 mb-6">
                <div className="bg-pink-100 p-2 rounded-lg">
                  <Eye className="w-5 h-5 text-pink-600" />
                </div>
                <h2 className="text-2xl font-bold text-neutral-900">10. THIRD PARTY LINKS</h2>
              </div>
              <div className="bg-white border border-neutral-200 rounded-xl p-6">
                <p className="text-neutral-700 leading-relaxed">
                  When using the Platform or services, you may encounter links to third-party websites/apps, service provider ads that are not affiliated with Nabu. We are not responsible for the privacy practices or the content of those linked websites. With this Privacy Policy we're only addressing the disclosure and use of data collected by us. If you visit any websites through the links on the Platform, please ensure you go through the privacy policies of each of those websites. Their data collection practices, and their policies might be different from this Privacy Policy and we neither have control over any of their policies nor do we have any liability in this regard.
                </p>
              </div>
            </section>

            {/* Kids/Children */}
            <section className="mb-12">
              <div className="flex items-center space-x-3 mb-6">
                <div className="bg-violet-100 p-2 rounded-lg">
                  <Users className="w-5 h-5 text-violet-600" />
                </div>
                <h2 className="text-2xl font-bold text-neutral-900">11. Kids / CHILDREN</h2>
              </div>
              <div className="bg-white border border-neutral-200 rounded-xl p-6">
                <p className="text-neutral-700 leading-relaxed">
                  Our Platform or services are not available for children (under the age of 18) and do not provide information aimed at or specifically targeting children. However, if you have just browsed our Platform, we may still store your details as set out in this Privacy Policy.
                </p>
              </div>
            </section>

            {/* Consent */}
            <section className="mb-12">
              <div className="flex items-center space-x-3 mb-6">
                <div className="bg-slate-100 p-2 rounded-lg">
                  <CheckCircle className="w-5 h-5 text-slate-600" />
                </div>
                <h2 className="text-2xl font-bold text-neutral-900">12. CONSENT</h2>
              </div>
              <div className="bg-white border border-neutral-200 rounded-xl p-6 space-y-4">
                <p className="text-neutral-700 leading-relaxed">
                  By using the Platform and our services / or by providing your information, you consent to the collection and use of the information you disclose during your interaction with us in accordance with this Privacy Policy, including but not limited to your consent for collecting, using, sharing, and disclosing your information as per this Privacy Policy.
                </p>
                
                <p className="text-neutral-700 leading-relaxed">
                  Please note that the Privacy Policy may be updated from time to time, and it is your responsibility to look through them as often as possible. Your continued use of the Platform after any changes to this Privacy Policy are posted, will be considered as deemed acceptance of those changes.
                </p>
              </div>
            </section>

            {/* Your Rights */}
            <section className="mb-12">
              <div className="flex items-center space-x-3 mb-6">
                <div className="bg-amber-100 p-2 rounded-lg">
                  <FileText className="w-5 h-5 text-amber-600" />
                </div>
                <h2 className="text-2xl font-bold text-neutral-900">13. YOUR RIGHTS</h2>
              </div>
              <div className="bg-white border border-neutral-200 rounded-xl p-6 space-y-4">
                <p className="text-neutral-700 leading-relaxed">
                  Depending upon your location and in accordance with applicable laws, you may have the right to access what Personal Data we hold about you, or the right to have incomplete or inaccurate data about you corrected or completed. Subject to certain exceptions where information needs to be retained for legal, internal audit, security & fraud prevention purposes and depending on your location, you may also have the right to request erasure of Personal Data or the right to restrict processing in accordance with applicable data protection laws.
                </p>
                
                <p className="text-neutral-700 leading-relaxed">
                  You always have the right to report any Personal Data breach at support@nabu.co.in and the right to not be discriminated against by us for exercising any of your privacy rights.
                </p>
              </div>
            </section>

            {/* Termination */}
            <section className="mb-12">
              <div className="flex items-center space-x-3 mb-6">
                <div className="bg-rose-100 p-2 rounded-lg">
                  <AlertTriangle className="w-5 h-5 text-rose-600" />
                </div>
                <h2 className="text-2xl font-bold text-neutral-900">14. TERMINATION</h2>
              </div>
              <div className="bg-white border border-neutral-200 rounded-xl p-6">
                <p className="text-neutral-700 leading-relaxed">
                  We extend an option to all individuals to delete their account or use of services with us directly through the Platform or via the support section of the Nabu Platform. Upon receiving such a request, all information corresponding to the specific account, including but not limited to profile details, transactional data will be eradicated. There might be scenarios where we may not be able to execute account deletion, such as if there exists an outstanding dispute, transactions suspected to be fraudulent, unresolved claims attached to your account. Upon resolution of the obstruction preventing deletion, the relevant information is promptly deleted and cannot be retrieved thereafter. Notwithstanding anything contained herein above, we may continue to retain certain information if deemed necessary for regulatory compliance, legitimate business interests like fraud prevention, enhancing user safety and security, or to fulfil our legal and contractual obligations.
                </p>
              </div>
            </section>

            {/* Support and Grievances */}
            <section className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-8 mb-12">
              <div className="text-center">
                <div className="flex justify-center mb-4">
                  <div className="bg-blue-100 p-3 rounded-xl">
                    <MessageSquare className="w-8 h-8 text-blue-600" />
                  </div>
                </div>
                <h2 className="text-2xl font-bold text-neutral-900 mb-4">15. SUPPORT AND GRIEVANCES</h2>
                <p className="text-neutral-700 mb-6">
                  We support and encourage all users to contact us for questions, concerns, or suggestions relating to our Terms of Use and our Privacy Policy or practices involving the usage of data.
                </p>
                <div className="space-y-4">
                  <div>
                    <p className="text-neutral-700 font-semibold">We may be contacted at</p>
                    <p className="text-neutral-700 font-semibold">Name - Mr. Abhinav Bhardwaj</p>
                  </div>
                  <div className="flex flex-col sm:flex-row items-center justify-center space-y-2 sm:space-y-0 sm:space-x-6 text-sm text-neutral-600">
                    <div className="flex items-center space-x-2">
                      <Mail className="w-4 h-4" />
                      <span className="text-neutral-700">Email – </span>
                      <a href="mailto:Support@nabu.co.in" className="text-blue-600 hover:text-blue-800 transition-colors">
                        Support@nabu.co.in
                      </a>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Phone className="w-4 h-4" />
                      <span className="text-neutral-700">Mobile - </span>
                      <a href="tel:+919560012382" className="text-blue-600 hover:text-blue-800 transition-colors">
                        9560012382
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Contact Section */}
            {/* <section className="bg-gradient-to-r from-neutral-50 to-gray-50 rounded-2xl p-8">
              <div className="text-center">
                <h2 className="text-2xl font-bold text-neutral-900 mb-4">Questions About This Policy?</h2>
                <p className="text-neutral-600 mb-6">
                  If you have any questions or concerns about our grievance policy, please don't hesitate to contact us.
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

export default GrievancePolicy;
