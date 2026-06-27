'use client'

import React from "react";
import Layout from "../components/Layout";
import {
  Scale,
  FileText,
  Users,
  Globe,
  MessageSquare,
  Shield,
  AlertTriangle,
  Gavel,
  Copyright,
  AlertCircle,
  CreditCard,
  Database,
  UserCheck,
  Mail,
  Phone,
  Building,
  Zap,
  Lock,
  Eye,
} from "lucide-react";

const TermsAndConditions: React.FC = () => {
  return (
    <Layout>
      <div className="bg-white">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-neutral-50 via-white to-blue-50/30 border-b border-neutral-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
            <div className="text-center max-w-4xl mx-auto">
              <div className="flex justify-center mb-6">
                <div className="bg-[#A4E635]/10 p-4 rounded-2xl">
                  <Scale className="w-12 h-12 text-[#A4E635]" />
                </div>
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-neutral-900 leading-tight">
                <span className="relative">
                  Terms & Conditions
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
                Please read these terms and conditions carefully before using
                our platform.
              </p>
            </div>
          </div>
        </section>

        {/* Main Content */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="prose prose-lg max-w-none">
            {/* Legal Framework */}
            <div className="bg-neutral-50 rounded-2xl p-8 mb-12">
              <div className="flex items-start space-x-4">
                <div className="bg-blue-100 p-3 rounded-lg flex-shrink-0">
                  <FileText className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-neutral-900 mb-4">
                    TERMS AND CONDITIONS FOR THE USER AS PER LAW
                  </h2>
                  <p className="text-neutral-700 leading-relaxed">
                    The law of land made provisions to draft the Terms and
                    Conditions, Privacy policy, and Cookies policy to use the
                    Internet of things. We, following the provisions of Rule 3
                    and 4 of the Information Technology (Intermediary Guidelines
                    and Digital Media Ethics Code) Rules, 2021, and are an
                    'electronic record' as contemplated under section 2(t) of
                    the Information Technology Act, 2000 and the Rules there
                    under. These Terms being an electronic record are generated
                    by a computer system and do not require any physical or
                    digital signatures.
                  </p>
                </div>
              </div>
            </div>

            {/* Digest of the Draft */}
            <section className="mb-12">
              <div className="flex items-center space-x-3 mb-6">
                <div className="bg-green-100 p-2 rounded-lg">
                  <FileText className="w-5 h-5 text-green-600" />
                </div>
                <h2 className="text-2xl font-bold text-neutral-900">
                  DIGEST OF THE DRAFT
                </h2>
              </div>
              <div className="bg-white border border-neutral-200 rounded-xl p-6">
                <p className="text-neutral-700 leading-relaxed">
                  The Platform "NABU" has been introduced by Nabu Technologies
                  Private Limited itself, a Private Limited Firm having its
                  office at P240 & 241, 2nd Floor, SRS Tower Sector-31, Faridabad, Haryana - 121003, (hereinafter referred to as "Owner", "We", "Nabu" or
                  "Us") to facilitate online banking services in which Nabu
                  provide services related to Software, IT / ITES and payment
                  gateways and related software's to the customers.
                </p>
              </div>
            </section>

            {/* Entrance to Platform */}
            <section className="mb-12">
              <div className="flex items-center space-x-3 mb-6">
                <div className="bg-purple-100 p-2 rounded-lg">
                  <Users className="w-5 h-5 text-purple-600" />
                </div>
                <h2 className="text-2xl font-bold text-neutral-900">
                  ENTRANCE TO THE PLATFORM
                </h2>
              </div>
              <div className="bg-white border border-neutral-200 rounded-xl p-6 space-y-4">
                <p className="text-neutral-700 leading-relaxed">
                  That NABU and the website https://Nabu.co.in/ is owned by Nabu
                  Technologies Private Limited. Any person using the said
                  website/link/platform is known as User (hereinafter referred
                  to as "You", "Merchant" or "User").
                </p>
                <p className="text-neutral-700 leading-relaxed">
                  That Users are being authorized to use the NABU website or any
                  other linked pages, API keys, features, content or application
                  services (including but not limited to any mobile application
                  or site services) (hereinafter referred to as "Platform") as
                  per terms and conditions set out in the present draft. If any
                  user is browsing, accessing, or otherwise using the platform,
                  it will be presumed as your irrevocable and unequivocal
                  acceptance and acknowledgment of the terms and conditions and
                  policies thereof.
                </p>
                <p className="text-neutral-700 leading-relaxed">
                  You the user shall read the terms and conditions of the
                  agreement/draft before using the platform. If you start using
                  our platform then we will presume/understand that you have
                  read the term and condition established by us well and have
                  given your consent in it. You the user shall be contracting
                  with these terms and conditions as set out including the
                  policies constitute your binding obligations with NABU.
                </p>
                <p className="text-neutral-700 leading-relaxed">
                  It is the discretion of NABU to allow or disallow you the user
                  to access the platform. NABU also reserve the right of
                  changing any of the terms and conditions contained herein at
                  any point of time. You the user is responsible to periodically
                  review any changes and update in the terms of use by NABU. If
                  you the user continue to use the platform without review of
                  the update, it shall be considered your acceptance to such
                  updates and change.
                </p>
              </div>
            </section>

            {/* Applicability of Laws */}
            <section className="mb-12">
              <div className="flex items-center space-x-3 mb-6">
                <div className="bg-red-100 p-2 rounded-lg">
                  <Gavel className="w-5 h-5 text-red-600" />
                </div>
                <h2 className="text-2xl font-bold text-neutral-900">
                  APPLICABILITY OF LAWS
                </h2>
              </div>
              <div className="bg-white border border-neutral-200 rounded-xl p-6 space-y-4">
                <p className="text-neutral-700 leading-relaxed">
                  You the user of the platform shall be obliged by all
                  applicable laws of the land.
                </p>
                <p className="text-neutral-700 leading-relaxed font-semibold">
                  The term "Applicable Laws" means;
                </p>
                <ul className="space-y-3 text-neutral-700">
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-red-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span>
                      any law, act, rule and regulation/circular, order/decree,
                      judgment, decision, directive or other similar mandates of
                      any applicable central, national, state or local
                      governmental/regulatory Authority having competent
                      jurisdiction and force of law over, or applicable to You
                      the user, us or the subject matter in question, as may be
                      which is amended from time to time;
                    </span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-red-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span>
                      shall without limitation include any notification,
                      circular, directive or other similar instruction issued by
                      the 'Financial Sector Regulators' including but not
                      limited to the Reserve Bank of India (RBI) and/or rules,
                      regulations, roles, responsibilities and processes as
                      defined by NPCI on their website www.npci.org.in.
                    </span>
                  </li>
                </ul>
              </div>
            </section>

            {/* User Account */}
            <section className="mb-12">
              <div className="flex items-center space-x-3 mb-6">
                <div className="bg-indigo-100 p-2 rounded-lg">
                  <UserCheck className="w-5 h-5 text-indigo-600" />
                </div>
                <h2 className="text-2xl font-bold text-neutral-900">
                  USER ACCOUNT
                </h2>
              </div>
              <div className="bg-white border border-neutral-200 rounded-xl p-6">
                <p className="text-neutral-700 leading-relaxed">
                  That user can create free account on the platform. The fees
                  policy can be changed in future by NABU. Such change shall be
                  posted on the Platform and shall immediately become effective.
                  Unless otherwise stated, all fees shall be quoted in Indian
                  Rupees.
                </p>
              </div>
            </section>

            {/* Communications */}
            <section className="mb-12">
              <div className="flex items-center space-x-3 mb-6">
                <div className="bg-cyan-100 p-2 rounded-lg">
                  <MessageSquare className="w-5 h-5 text-cyan-600" />
                </div>
                <h2 className="text-2xl font-bold text-neutral-900">
                  COMMUNICATIONS
                </h2>
              </div>
              <div className="bg-white border border-neutral-200 rounded-xl p-6 space-y-4">
                <p className="text-neutral-700 leading-relaxed">
                  That to use the platform, the user needs to provide a valid
                  email address and/or phone number. Any message sent by
                  Whatsapp, email address, phone number, SMS or any one other
                  medium to the platform by the user, it amounts to a valid
                  consent from the user. NABU can use such provided information
                  for sending SMS/ notifications/any other information to the
                  user which may be related to our services updates or
                  otherwise. That the user signing in on the platform is a kind
                  of implied consent in favour of the owner for use of
                  data/information for communication purpose or otherwise. There
                  is no infringement of any legal or statutory right of the user
                  in using of such information/data by the owner because the
                  user consented for the same; hence for using such
                  data/information no claim will be maintainable against the
                  owner.
                </p>
              </div>
            </section>

            {/* Severability */}
            <section className="mb-12">
              <div className="flex items-center space-x-3 mb-6">
                <div className="bg-orange-100 p-2 rounded-lg">
                  <Shield className="w-5 h-5 text-orange-600" />
                </div>
                <h2 className="text-2xl font-bold text-neutral-900">
                  SEVERABILITY
                </h2>
              </div>
              <div className="bg-white border border-neutral-200 rounded-xl p-6">
                <p className="text-neutral-700 leading-relaxed">
                  Each of the provisions in these terms are severable and
                  distinct from the others and if at any time one or more such
                  provisions become invalid, illegal or unenforceable, the
                  validity, legality and enforceability of the remaining
                  provisions of these Terms shall not in any way be affected or
                  impaired thereby.
                </p>
              </div>
            </section>

            {/* Force Majeure */}
            <section className="mb-12">
              <div className="flex items-center space-x-3 mb-6">
                <div className="bg-yellow-100 p-2 rounded-lg">
                  <AlertTriangle className="w-5 h-5 text-yellow-600" />
                </div>
                <h2 className="text-2xl font-bold text-neutral-900">
                  FORCE MAJEURE
                </h2>
              </div>
              <div className="bg-white border border-neutral-200 rounded-xl p-6 space-y-4">
                <p className="text-neutral-700 leading-relaxed">
                  Notwithstanding anything contained in these Terms or
                  elsewhere, NABU shall not be held responsible for any loss,
                  damage if such loss, damage is attributable to a Force Majeure
                  Event.
                </p>
                <p className="text-neutral-700 leading-relaxed">
                  A "Force Majeure means any event that is beyond NABU
                  reasonable control and includes, without limitation, fire,
                  flood, explosion, acts of God, civil commotion, strikes, lock
                  outs or industrial action of any kind, riots, insurrection,
                  terrorist attacks, war, acts of government, power failure,
                  sabotage, computer hacking, unauthorized access to computer
                  data and storage device, system failure, virus, attacks, bugs,
                  computer crashes, breach of security and encryption.
                </p>
              </div>
            </section>

            {/* Disputes */}
            <section className="mb-12">
              <div className="flex items-center space-x-3 mb-6">
                <div className="bg-slate-100 p-2 rounded-lg">
                  <Gavel className="w-5 h-5 text-slate-600" />
                </div>
                <h2 className="text-2xl font-bold text-neutral-900">
                  DISPUTES
                </h2>
              </div>
              <div className="bg-white border border-neutral-200 rounded-xl p-6">
                <p className="text-neutral-700 leading-relaxed">
                  Regarding any kind of complaints relating to the services
                  taken from our platform by the user, NABU will be responsible
                  to resolve the same complaint which may be raised by the user.
                  That, the owner of the platform shall not be responsible for
                  ensuring resolution of the complaints on any losses as and
                  shall not be in any manner either directly or indirectly be
                  liable for any claims or proceedings made by any user in
                  relation to theservices provided on or through the platform or
                  otherwise.
                </p>
              </div>
            </section>

            {/* Intellectual Property Rights */}
            <section className="mb-12">
              <div className="flex items-center space-x-3 mb-6">
                <div className="bg-pink-100 p-2 rounded-lg">
                  <Copyright className="w-5 h-5 text-pink-600" />
                </div>
                <h2 className="text-2xl font-bold text-neutral-900">
                  INTELLECTUAL PROPERTY RIGHT
                </h2>
              </div>
              <div className="bg-white border border-neutral-200 rounded-xl p-6 space-y-4">
                <p className="text-neutral-700 leading-relaxed">
                  The intellectual property right law shall be protected. We
                  look forward to protecting the rights hence all content on the
                  platform like; text, graphics, logos, button icons, images,
                  audio data compilations, brand name, software,technologies,
                  documentation, manuals, etc is the property of NABU and any
                  portion of the platform cannot be produced/reproduced and used
                  anywhere else without the prior consent of the owner. It may
                  be related to Trademark, copyright and patent. The trademarks,
                  logos and service marks displayed on the
                  website/link/application/platform are the properties of NABU
                  or its affiliates, associates or its content suppliers or
                  users or respective third parties.
                </p>
                <p className="text-neutral-700 leading-relaxed">
                  Users are not permitted to use the marks without the prior
                  consent and terms and conditions levied by NABU or the actual
                  owner of the intellectual property.
                </p>
                <p className="text-neutral-700 leading-relaxed">
                  That the NABU is the owner of all content of copyright,
                  patents, utility models, designs, know-how, software's,
                  applications, trade secrets and inventions, goodwill, source
                  code, meta tags, databases, text, content, graphics, icons,
                  and hyperlinks. The user shall not use, copy, reproduce,
                  modify, alter, change, amend, transmit, broadcast, edit,
                  revise, review, adapt, translate, distribute, perform,
                  display, sell or otherwise.
                </p>
                <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                  <p className="text-red-800 text-sm">
                    If Users or publish use any image, graphics, mark, logo,
                    design and other intellectual property which he did not own,
                    without prior permission of the actual owner, the user shall
                    only be responsible for the loss/damage if any caused to the
                    real owner of such property. The owner of the platform
                    cannot be held liable for the same. We do not support any
                    such act which infringes legal rights of others.
                  </p>
                </div>
              </div>
            </section>

            {/* Disclaimer */}
            <section className="mb-12">
              <div className="flex items-center space-x-3 mb-6">
                <div className="bg-gray-100 p-2 rounded-lg">
                  <AlertCircle className="w-5 h-5 text-gray-600" />
                </div>
                <h2 className="text-2xl font-bold text-neutral-900">
                  DISCLAIMER
                </h2>
              </div>
              <div className="bg-white border border-neutral-200 rounded-xl p-6">
                <p className="text-neutral-700 leading-relaxed">
                  You the user agree that you are using the platform at your own
                  risk. The contents made available by the user and uploaded or
                  provided or shared on the platform as it is and as available
                  and no changes/modification has been done to such content and
                  information hence, without any warranty of any kind whether
                  express, implied, statutory or otherwise, including the
                  implied warranties of title, non-infringement, suitability,
                  accuracy, reliability, completeness, timeliness, performance,
                  safety, merchantability or fitness for a particular purpose or
                  the legality of the products listed or displayed or transacted
                  to the extent permitted by applicable Indian law and NABU does
                  not accept any liability for any errors or omissions.
                </p>
              </div>
            </section>

            {/* Limitation of Liability */}
            <section className="mb-12">
              <div className="flex items-center space-x-3 mb-6">
                <div className="bg-rose-100 p-2 rounded-lg">
                  <Shield className="w-5 h-5 text-rose-600" />
                </div>
                <h2 className="text-2xl font-bold text-neutral-900">
                  LIMITATION OF LIABILITY
                </h2>
              </div>
              <div className="bg-white border border-neutral-200 rounded-xl p-6 space-y-4">
                <ul className="space-y-3 text-neutral-700">
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-rose-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span>
                      Notwithstanding anything stated under this Agreement
                      including the obligation to indemnify the Merchant, the
                      aggregate liability of NABU to the Merchant from any cause
                      whatsoever shall not, in any event, exceed the sum
                      equivalent to the preceding one (1) month's aggregate
                      Consideration earned by NABU under this agreement from the
                      date of occurrence of such liability.
                    </span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-rose-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span>
                      Provided that NABU shall not be liable to the Merchant for
                      any special, incidental, indirect or consequential or
                      direct damages, damages from loss of profits or business
                      opportunities even if the Merchant shall have been advised
                      in advance of the possibility of such loss, cost or
                      damages.
                    </span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-rose-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span>
                      In no event shall the Escrow/Nodal Bank or the Acquiring
                      Bank be liable to the Merchant in relation to this Terms &
                      Conditions or in relation to any claim by a third party.
                    </span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-rose-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span>
                      In no event shall NABU be liable to the Customers or any
                      third party.
                    </span>
                  </li>
                </ul>
                <p className="text-neutral-700 leading-relaxed">
                  The NABU shall not be liable for any of the following: (a)
                  about which it did not have any knowledge; (b) shall not be
                  liable for any Net Quantifiable Financial Benefit that arises
                  to the Merchant for any loss suffered. The term Net
                  Quantifiable Financial Benefit shall include an amount for
                  which Merchant would otherwise have been accountable to be
                  assessed for taxation is reduced or extinguished because of
                  the matter giving rise to such loss. (c) contingent liability
                  of the Merchant unless such liability becomes due and payable;
                  (d) Merchant shall not be entitled to recover for the same
                  event twice. (f) the amount that is recoverable by the
                  Merchant from an insurance policy or from third parties. (g)
                  the amount for which provision, allowance, or reserve has been
                  made.
                </p>
                <p className="text-neutral-700 leading-relaxed">
                  The Parties shall have rights to mitigate the losses or
                  damages or claims of indemnities either from the Party to the
                  Agreement or from third parties. Parties shall be within their
                  rights to terminate the Agreement without any notice by
                  written communication to mitigate their losses or damages.
                </p>
                <p className="text-neutral-700 leading-relaxed">
                  The owner, its executives, partners, employees and associates
                  shall not be liable for any loss or damage whatsoever
                  including without limitation direct, indirect, punitive,
                  incidental and consequential damages, loss, profits, or
                  damages resulting from the use or inability to use the
                  website/link /platform.
                </p>
              </div>
            </section>

            {/* Indemnity */}
            <section className="mb-12">
              <div className="flex items-center space-x-3 mb-6">
                <div className="bg-emerald-100 p-2 rounded-lg">
                  <Shield className="w-5 h-5 text-emerald-600" />
                </div>
                <h2 className="text-2xl font-bold text-neutral-900">
                  INDEMNITY
                </h2>
              </div>
              <div className="bg-white border border-neutral-200 rounded-xl p-6 space-y-4">
                <p className="text-neutral-700 leading-relaxed">
                  The user agrees to indemnify harm to each other and put NABU
                  and its executive, partners, shareholders, employees out of
                  the purview. The clause of indemnity is valid even after the
                  termination of the agreement.
                </p>
                <p className="text-neutral-700 leading-relaxed">
                  NABU has no liability in the event of any action, losses,
                  damages, proceedings, claims, and costs (including attorney
                  fees) and other expenses suffered or incurred due to or
                  attributable to or arising out of;
                </p>
                <ul className="space-y-3 text-neutral-700">
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-emerald-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span>violation of any applicable law;</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-emerald-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span>
                      breach of any representations or covenants of the User;
                    </span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-emerald-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span>
                      breach of the policies, guidelines and conditions of NABU
                      or Additional Terms or these Terms or Privacy Policy
                      (including any modifications or additional notifications
                      or instructions);
                    </span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-emerald-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span>Infringement of any third party rights.</span>
                  </li>
                </ul>
              </div>
            </section>

            {/* Violation of Terms */}
            <section className="mb-12">
              <div className="flex items-center space-x-3 mb-6">
                <div className="bg-red-100 p-2 rounded-lg">
                  <AlertTriangle className="w-5 h-5 text-red-600" />
                </div>
                <h2 className="text-2xl font-bold text-neutral-900">
                  VIOLATION OF THESE TERMS OF USE
                </h2>
              </div>
              <div className="bg-white border border-neutral-200 rounded-xl p-6 space-y-4">
                <p className="text-neutral-700 leading-relaxed">
                  NABU may disclose any information we have about you (including
                  your identity) for connection with any investigation or
                  complaint regarding your use of the platform, or to identify,
                  contact or bring legal action against someone who may be
                  causing injury to or interference with (either intentionally
                  or unintentionally), if we determine that such disclosure is
                  necessary.
                </p>
                <p className="text-neutral-700 leading-relaxed">
                  You the user accepts and agree that NABU may preserve any
                  transmittal or communication by you with NABU through the
                  platform and may also disclose such data if required to do so
                  by law or NABU determines that such preservation or disclosure
                  is reasonably necessary to (1) comply with legal process, (2)
                  enforce these Terms of Use, (3) respond to claims that any
                  such data violates the rights of others, or (4) protect the
                  rights, property or personal safety of NABU, its employees,
                  users of or visitors to the Site/Platform, and the public.
                </p>
                <p className="text-neutral-700 leading-relaxed">
                  You the user agree that NABU may, in its sole discretion and
                  without prior notice, terminate your access to the platform
                  and/or block your future access to the NABU if it thinks that
                  you have violated such Terms of Use or other agreements or
                  guidelines which may be associated with your use of the
                  platform. You also agree that any violation by you of these
                  Terms of Use will constitute an unlawful and unfair business
                  practice, and will cause irreparable harm to NABU, for which
                  monetary damages would be inadequate, and you consent to NABU
                  obtaining any injunctive or equitable relief that NABU deems
                  necessary or appropriate in such circumstances.
                </p>
                <p className="text-neutral-700 leading-relaxed">
                  You agree that NABU may, in its sole discretion and without
                  prior notice, terminate your access to the platform, for
                  cause, which includes (but is not limited to) (1) requests by
                  law enforcement or other government agencies, (2) a request by
                  you (self-initiated account deletions), (3) discontinuance or
                  material modification of the Platform or any service offered
                  on or through the Platform, or (4) unexpected technical issues
                  or problems.
                </p>
              </div>
            </section>

            {/* Termination */}
            <section className="mb-12">
              <div className="flex items-center space-x-3 mb-6">
                <div className="bg-red-100 p-2 rounded-lg">
                  <Zap className="w-5 h-5 text-red-600" />
                </div>
                <h2 className="text-2xl font-bold text-neutral-900">
                  TERMINATION
                </h2>
              </div>
              <div className="bg-white border border-neutral-200 rounded-xl p-6 space-y-4">
                <p className="text-neutral-700 leading-relaxed">
                  NABU reserves the right to terminate the services of the
                  platform provided to any user without prior notice in the
                  event of any default committed by the user including but not
                  limited to the breach of any applicable law, policies,
                  guidelines and conditions of NABU service or term and
                  condition set down by the owner.
                </p>
                <p className="text-neutral-700 leading-relaxed">
                  That the owner can terminate the user account if the user is
                  not useful for the owner in the business. Notwithstanding
                  anything to the contrary, NABU shall have the right to
                  immediately suspend Services and settlement of any monies or
                  payments to You, without any liability to You, in the event of
                  the following:
                </p>
                <ul className="space-y-3 text-neutral-700">
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-red-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span>You breach any clause of these Terms.</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-red-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span>
                      You facilitate any transaction which is unlawful or in
                      contravention of the Prohibited Products and Services.
                    </span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-red-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span>
                      NABU receives instructions from Facility Providers or
                      governmental authorities or law enforcement agencies to
                      either suspend the Services, or part thereof, or directs
                      to suspend the Services or part thereof regardless of
                      whether there is pending investigation/inquiry into any
                      alleged illegal/unlawful activities.
                    </span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-red-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span>
                      You use the Services for any transactions which have a
                      high-risk score as per NABU's internal fraud assessment
                      tools and other policies.
                    </span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-red-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span>
                      NABU is of the opinion that there are suspicious
                      circumstances surrounding your activities.
                    </span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-red-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span>
                      NABU is of the opinion that there is pending, anticipated,
                      or excessive disputes, refunds, or reversals relating to
                      your use of Services.
                    </span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-red-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span>
                      Your products/services infringe, or are suspected of
                      infringing, intellectual property rights, copyrightable
                      works, patented inventions, trademarks, and trade secrets,
                      or You are suspected of selling counterfeit and/or
                      knock-off goods.
                    </span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-red-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span>
                      You materially change the type of the products/services
                      provided to end customers and as declared on the on
                      boarding form, without obtaining NABU's prior written
                      permission to use the Services for the new or changed
                      types of services/products, or it is discovered by NABU
                      that you provided substantially misleading and/or false
                      information about Your products/services as part of the on
                      boarding activities.
                    </span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-red-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span>
                      NABU in its sole discretion determines that your
                      activities expose NABU to risks that are unacceptable to
                      NABU.
                    </span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-red-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span>
                      NABU in its sole discretion is required to do so due to
                      regulatory changes impacting the Services.
                    </span>
                  </li>
                </ul>
                <p className="text-neutral-700 leading-relaxed">
                  After termination of the account, the owner can store and use
                  the data, information, or any other information which has been
                  stored in our server. If NABU does take any legal action
                  against you as a result of your violation of these Terms of
                  Use, NABU will be entitled to recover any loss from you, and
                  you agree to pay, all reasonable costs arising out of such
                  set-off, in addition to any other relief granted to NABU.
                </p>
                <p className="text-neutral-700 leading-relaxed">
                  You agree that NABU will not be liable to you or any third
                  party for termination of your access to the Platform as a
                  result of any violation of these Terms of Use.
                </p>
              </div>
            </section>

            {/* Payments, Chargebacks, and Refunds */}
            <section className="mb-12">
              <div className="flex items-center space-x-3 mb-6">
                <div className="bg-emerald-100 p-2 rounded-lg">
                  <CreditCard className="w-5 h-5 text-emerald-600" />
                </div>
                <h2 className="text-2xl font-bold text-neutral-900">
                  PAYMENTS, CHARGEBACKS, AND REFUNDS
                </h2>
              </div>
              <div className="bg-white border border-neutral-200 rounded-xl p-6 space-y-4">
                <p className="text-neutral-700 leading-relaxed">
                  The transfer of the Customer's payment to the Merchant by NABU
                  shall be governed by the following terms:
                </p>
                <p className="text-neutral-700 leading-relaxed">
                  Subject to applicable law, payments shall be made available by
                  NABU to the Merchant after making the following adjustments,
                  deductions and any other deductions in terms of this Agreement
                  from the amount of the Transaction (subject to the limits
                  volumes/limits allowed to the Merchant):
                </p>
                <ul className="space-y-3 text-neutral-700">
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-emerald-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span>
                      the consideration/fees, the MDR along with other dues,
                      fees, charges, out of pocket expenses, etc., due to NABU
                      in terms of Schedule 1 of this Agreement or at any other
                      rates and percentage as amended from time to time for all
                      Transactions processed;
                    </span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-emerald-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span>
                      sum of all customer charges denied, refused, or charged
                      back by the customer/partner banks;
                    </span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-emerald-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span>
                      all costs, charges, expenses, etc., of whatsoever nature
                      on account of, inquiries, disputes, cancellations and/or
                      refunds processed on account of Merchant's customer
                      charges and/or chargeback; (refunds, chargeback recovery
                      shall be done at gross amount. If any convenience fees is
                      applicable or exchange rate fluctuations, the same shall
                      be borne by the Merchant)
                    </span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-emerald-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span>
                      any taxes, including but not limited to, goods and service
                      tax, service tax, education cess, swatch Bharat cess as
                      may be applicable, penalties, charges or other items,
                      reimbursable under any of the provisions of this
                      Agreement, or otherwise, occurring in any manner
                      whatsoever.
                    </span>
                  </li>
                </ul>
                <p className="text-neutral-700 leading-relaxed">
                  NABU shall reconcile the accounts and make payments to the
                  Merchant subject to the right of NABU to withhold payments of
                  the amount arrived at, for any charges of chargeback
                  recovery/debits that may be fraudulently incurred/suspicious
                  transactions or for any reason whatsoever either in terms of
                  this Agreement or otherwise to the extent and as permissible
                  under applicable law. NABU shall release such payments
                  withheld for any charges/debits fraudulently incurred once
                  determined at NABU's sole discretion that such charge/debit is
                  infact a valid charge and NABU shall not be liable for any
                  penalty/interest on account of the same. Merchant shall
                  indemnify NABU of any losses suffered by NABU in the event
                  that NABU is unable to withhold payment in respect of
                  suspected fraudulent charge/debit, provided however that, NABU
                  shall be entitled to set-off any such claims against the
                  security deposit or to otherwise the Merchant to make
                  corresponding payments to NABU not later than three (03) days
                  from the date of the Merchant being notified.
                </p>
                <p className="text-neutral-700 leading-relaxed">
                  The Parties hereby agree and acknowledge that, irrespective of
                  any payment made by NABU to the Merchant, the same shall be
                  made, without prejudice to any claims, or rights, that NABU
                  may have, against the Merchant and such payments, shall not
                  constitute any admission by NABU, as to the performance, by
                  the Merchant of its obligations, under this Agreement and the
                  amount payable to the Merchant.
                </p>
                <p className="text-neutral-700 leading-relaxed">
                  If deemed necessary by NABU, the Merchant shall provide such
                  further assurances, guarantees or security, as specified. NABU
                  shall have the right, to set off claim amounts, against the
                  said security deposit, in the event of (i) any material breach
                  of the terms of this Agreement (ii) NABU is unable to withhold
                  payment in respect of suspected fraudulent charge/debit or
                  (iii) due to the existence of any other claims against the
                  Merchant, or by NABU including without limitation as described
                  in clause IV hereto.
                </p>
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <p className="text-blue-800 text-sm">
                    <strong>
                      Time of making payments/due date of payment:
                    </strong>{" "}
                    Upon completion of the Transaction and the receipt of funds
                    by NABU, and where applicable, on receipt of proof of
                    delivery of the dispatch of the relevant product and/or
                    services of the Merchant, NABU shall deliver payments to the
                    Merchant, to the later of: (i) three (03) business days from
                    the date of receipt of funds from the banks or financial
                    institutions (ii) the maximum period of time for the making
                    of payments by NABU as specified under extant regulations
                    from time to time.
                  </p>
                </div>
                <p className="text-neutral-700 leading-relaxed">
                  The making of payments under this Agreement by NABU to the
                  Merchant, due to NABU being unable to exercise set-offs
                  against amounts due to NABU, shall not constitute a waiver of
                  its rights to recover amounts payable by the Merchant to NABU
                  and seek indemnities from the Merchant for losses suffered by
                  NABU for claims permissible under applicable law or for any
                  reason, including but not limited to:
                </p>
                <ul className="space-y-3 text-neutral-700">
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-emerald-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span>
                      (11.a) Any Transaction is for any reason unlawful or
                      unenforceable.
                    </span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-emerald-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span>
                      (11.b) Any information presented electronically to NABU in
                      respect of the Transaction is not received in accordance
                      with NABU's requirements as specified from time to time.
                    </span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-emerald-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span>
                      (11.c) Any Transaction made outside the territory
                      authorized for the use of such instrument.
                    </span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-emerald-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span>
                      (11.d) Transaction which is posted more than once to
                      cardholder's account.
                    </span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-emerald-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span>
                      (11.e) Transaction which is doubtful or erroneously paid
                      for, to the Merchant.
                    </span>
                  </li>
                </ul>
                <p className="text-neutral-700 leading-relaxed">
                  NABU reserves the right to discontinue, with the provision of
                  the NABU Services and recover such amounts from the Merchant
                  and be indemnified in relation to any losses in connection
                  thereto.
                </p>
                <p className="text-neutral-700 leading-relaxed">
                  If on account of non-compliance, NABU incurs any loss, the
                  same shall be made good by the Merchant, inclusive of all
                  charges, interest and costs.
                </p>
                <p className="text-neutral-700 leading-relaxed">
                  The Merchant agrees that any charges accepted by Merchant,
                  which prove to be uncollectable, shall be the exclusive
                  financial responsibility of the Merchant alone. The Merchant
                  agrees to such charges or the Chargeback of such uncollectable
                  charges (as the case may be) by NABU, without any demur or
                  protest. The Merchant acknowledges that NABU is entitled to
                  exercise its right to set off a lien on the credit value in
                  the account of the Merchant or the unsettled transactions in
                  the pipeline in the event of failure by the Merchant in
                  providing necessary valid proof of transaction to the
                  retrieval request / Chargeback / suspicious Transaction
                  received from the issuer through the card schemes (VISA/
                  MasterCard / NPCI ).
                </p>
                <p className="text-neutral-700 leading-relaxed">
                  NABU shall have the absolute right and discretion to suspend
                  all payment to be made for the utilization of this facility
                  till such time that NABU deems fit, if NABU has the reason to
                  believe that the Merchant has committed a breach of his
                  obligations herein, misrepresentation, fraud in the
                  performance of his obligations towards the utilization of the
                  Facility.
                </p>
                <p className="text-neutral-700 leading-relaxed">
                  NABU shall be entitled and Merchant hereby authorizes NABU to
                  debit to the account of the Merchant, from time to time, to
                  recover any amounts due from it or incurred by NABU on account
                  of the following:
                </p>
                <ul className="space-y-3 text-neutral-700">
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-emerald-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span>Chargeback of Transactions; or</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-emerald-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span>
                      Any penalties, charges/fees, consequential loss or claims
                      including but not limited to legal claims that may be made
                      against NABU by Payment Service Providers, Customers or
                      regulatory authorities for any other reason than a breach
                      of this Agreement by NABU. These amounts shall include
                      without limitation any costs arising as a result of
                      excessive Chargeback of Transactions or failure of
                      Transactions or Customer disputes.
                    </span>
                  </li>
                </ul>
                <p className="text-neutral-700 leading-relaxed">
                  NABU shall not be liable for any chargeback or fraud
                  transactions by the merchant.
                </p>
              </div>
            </section>

            {/* Procedure for Change of Bank Account */}
            <section className="mb-12">
              <div className="flex items-center space-x-3 mb-6">
                <div className="bg-blue-100 p-2 rounded-lg">
                  <Building className="w-5 h-5 text-blue-600" />
                </div>
                <h2 className="text-2xl font-bold text-neutral-900">
                  PROCEDURE FOR CHANGE OF BANK ACCOUNT AND DOCUMENTS REQUIRED
                </h2>
              </div>
              <div className="bg-white border border-neutral-200 rounded-xl p-6 space-y-4">
                <h3 className="text-lg font-bold text-neutral-900">
                  WHY CHANGE OF AN ACCOUNT?
                </h3>
                <p className="text-neutral-700 leading-relaxed">
                  Most banks in India have since migrated to the Core-Banking
                  system (CBS), whereby the banks have revised the existing bank
                  account numbers and have allotted new 15 or 16-digit account
                  numbers in lieu of the original account numbers.
                </p>
                <p className="text-neutral-700 leading-relaxed">
                  In case there has been any revision in the bank account on
                  account of migration to CBS, the Merchant should promptly
                  notify their new bank account number AND the IFSC to NABU,
                  following the procedure and documentation explained
                  below.Under the CBS, the new 15 or 16-digit account number and
                  IFS Code are printed on the cheque leaf. [IFSC stands for
                  Indian Financial System Code and is an alpha-numeric code
                  containing 11 characters, allotted by the RBI to uniquely
                  identify bank branches in India similar to the MICR code].
                  Registering the IFSC and the new CBS account number would
                  facilitate speedy payments of redemption or dividend proceeds
                  through IMPS/NEFT/RTGS.
                </p>
                <p className="text-neutral-700 leading-relaxed">
                  There may other reasons/occasions wherein Merchants /
                  Consumers may want to or need to change their bank account -
                  for example when a person moves to another location. In such a
                  case, it is necessary for the customer to promptly inform Nabu
                  using the prescribed bank mandate form and provide details of
                  the new bank account along with the requisite supporting
                  documents to replace the existing bank details.
                </p>

                <h3 className="text-lg font-bold text-neutral-900">
                  STEPS TO CHANGE BANK ACCOUNT:-
                </h3>
                <ul className="space-y-3 text-neutral-700">
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span>
                      To request a change in bank account details, the Merchant
                      must submit the prescribed bank mandate form to NABU
                      Support along with a cancelled cheque leaf or other
                      documents* of the new bank account.
                    </span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span>
                      One may use the stand-alone Change of Bank Mandate form in
                      case only a single bank account is required to be updated
                      (account holder's name must be shown on the cheque).
                    </span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span>
                      To register or change more than one bank account, the
                      merchant needs to use the "Multiple Bank Account
                      Registration Form" and submit the same duly completed
                      along with a cancelled cheque leaf or such other
                      documents* in respect of each of the (new) bank account
                      number to be registered.
                    </span>
                  </li>
                </ul>

                <h3 className="text-lg font-bold text-neutral-900">
                  DEFAULT BANK ACCOUNT IN CASE OF MULTIPLE BANK ACCOUNTS:
                </h3>
                <p className="text-neutral-700 leading-relaxed">
                  While registering multiple bank accounts, the merchant has to
                  specify one of the bank accounts as the 'primary' or "default"
                  bank account into which the redemption / refund payments would
                  be credited. While making a redemption request, a merchant may
                  specify any of the bank accounts for receiving the credit of
                  redemption proceeds. If no account is specified in the
                  redemption request, the redemption proceeds shall be
                  credited/remitted to the default bank account.
                </p>

                <h3 className="text-lg font-bold text-neutral-900">
                  LIST OF REQUISITE DOCUMENTS
                </h3>
                <p className="text-neutral-700 leading-relaxed">
                  Along with the prescribed bank mandate form, Merchant need to
                  submit the original or a self-attested photocopy alongwith the
                  original (for verification & return across the counter) or a
                  copy duly attested by the Bank, of any one of the following
                  documents:
                </p>
                <ul className="space-y-3 text-neutral-700">
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span>
                      Cancelled original cheque of the new bank mandate carrying
                      the first unit holder's name and bank account number
                      printed on the face of the cheque; OR
                    </span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span>
                      Self-attested copy of latest bank statement or bank
                      passbook with current entries not older than 3 months; OR
                    </span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span>
                      Bank's Letter certifying the bank account details, duly
                      signed by branch manager/authorized personnel of the bank.
                    </span>
                  </li>
                </ul>
                <p className="text-neutral-700 leading-relaxed">
                  Additionally, The Merchant may be required to submit a
                  cancelled original cheque leaf of the old (currently
                  registered) bank account (with first unit holder name and bank
                  account number printed on the face of the cheque) or a copy of
                  the bankpassbook/statement containing the account number and
                  the name and address of the account holder duly certified by
                  the branch manager/authorized personnel of the bank with
                  his/her full signature, name, employee code, bank seal and
                  contact number.
                </p>
                <p className="text-neutral-700 leading-relaxed">
                  In case the bank account is already closed, a duly signed and
                  stamped original letter from the concerned bank on the
                  official letter head, confirming the closure of the said
                  account may be submitted in lieu of the cancelled cheque.
                </p>
                <p className="text-neutral-700 leading-relaxed">
                  The rationale for asking for supporting documents in respect
                  of the old bank account is to ascertain the authenticity of
                  the request, with a view to safeguard the interest of the
                  original/bona-fide unitholder and prevent any
                  unauthorized/fraudulent transactions.
                </p>

                <h3 className="text-lg font-bold text-neutral-900">
                  COOLING PERIOD:
                </h3>
                <p className="text-neutral-700 leading-relaxed">
                  Whenever any change of bank mandate request is received
                  simultaneously with, or just prior to submission of, a
                  redemption request, NABU / Bank allow a cooling period of 5 to
                  7business days as a matter of precaution against
                  unauthorized/fraudulent transactions.
                </p>
              </div>
            </section>

            {/* Data Protection */}
            <section className="mb-12">
              <div className="flex items-center space-x-3 mb-6">
                <div className="bg-teal-100 p-2 rounded-lg">
                  <Database className="w-5 h-5 text-teal-600" />
                </div>
                <h2 className="text-2xl font-bold text-neutral-900">
                  DATA PROTECTION
                </h2>
              </div>
              <div className="bg-white border border-neutral-200 rounded-xl p-6 space-y-4">
                <p className="text-neutral-700 leading-relaxed">
                  User shall ensure such administrative, technical, physical
                  safeguards and processes, procedures, and checks including to
                  secure the information which is received from any customer in
                  relation to a card as may be required under applicable law and
                  which safeguards shall be equal to or better than:
                </p>
                <ul className="space-y-3 text-neutral-700">
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-teal-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span>
                      safeguards currently it has in place for its own data
                    </span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-teal-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span>
                      generally accepted security standards in the financial
                      services industry
                    </span>
                  </li>
                </ul>
                <p className="text-neutral-700 leading-relaxed">
                  The administrative, technical, and physical safeguards,
                  process, procedure and checks as provided for in clause (Data
                  Protection) shall be designed to:
                </p>
                <ul className="space-y-3 text-neutral-700">
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-teal-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span>
                      protect the security and confidentiality of the
                      information of the customer in the possession of the
                      Merchant
                    </span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-teal-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span>
                      ensure protection against any anticipated threats or
                      hazards to the security or confidentiality of the Customer
                      information;
                    </span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-teal-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span>
                      protection against unauthorized access to or use of the
                      information of the customer or associated records which
                      could result in substantial harm or inconvenience to NABU;
                      and
                    </span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-teal-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span>
                      ensure the proper and secure disposal of such data;
                    </span>
                  </li>
                </ul>
                <p className="text-neutral-700 leading-relaxed">
                  Without limiting the generality of the foregoing, the Merchant
                  shallinitiate all measures that a prudent organization, in a
                  similar situation would take to secure and defend its systems
                  that contain the information of the customer, against the
                  'hackers' and who seek without authorization, to modify or
                  access its system or the information of the customer. The
                  Merchant shall periodically test its system for potential
                  areas where it could be breached.
                </p>
                <p className="text-neutral-700 leading-relaxed">
                  The Merchant covenants that it shall take best efforts
                  against:
                </p>
                <ul className="space-y-3 text-neutral-700">
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-teal-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span>
                      10.a any unauthorized or unlawful processing or the
                      alteration of the information of the customer in the
                      system of the Merchant.
                    </span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-teal-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span>
                      10.b any resultant loss or destruction of, or damage to,
                      the customer information due to unauthorized processing or
                      alteration
                    </span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-teal-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span>
                      10.c unauthorized and accidental access, processing,
                      erasure, transfer, use, modification, or other misuses of
                      information of the customer, and shall ensure that only
                      authorized personnel bound by adequate
                      confidentialityobligation shall have access to the
                      information of the customer on strictly 'need to know
                      basis';
                    </span>
                  </li>
                </ul>
                <p className="text-neutral-700 leading-relaxed">
                  The Merchant shall ensure that the information of the customer
                  is not mixed or mingled with information of other customers.
                </p>
                <p className="text-neutral-700 leading-relaxed">
                  The Merchant shall be vigilant to report any breach of this
                  clause (Data Protection), all violations of information
                  security, any breaches in the security practice, control
                  process checks of the Merchant, and all suspected security
                  events within 24 hours of such event or breach to NABU and
                  shall also immediately intimate all the concerned
                  representatives and employees of NABU which interact with the
                  Merchant on regular basis.
                </p>
              </div>
            </section>

            {/* Covenants */}
            <section className="mb-12">
              <div className="flex items-center space-x-3 mb-6">
                <div className="bg-violet-100 p-2 rounded-lg">
                  <Lock className="w-5 h-5 text-violet-600" />
                </div>
                <h2 className="text-2xl font-bold text-neutral-900">
                  COVENANTS
                </h2>
              </div>
              <div className="bg-white border border-neutral-200 rounded-xl p-6 space-y-4">
                <p className="text-neutral-700 leading-relaxed">
                  <strong>Use of the Platform:</strong> All user of the platform
                  are under obligation to agree and consent to certain
                  additional terms, rules, policies, procedures, guidelines,
                  disclaimers, notices or otherwise. That the term of use and
                  policies described in the covenants are known as Additional
                  Terms. In the event of any conflict of interest between the
                  earlier term of use and present one, then a harmonious view
                  will draw. In the event of no conclusion arrived, the
                  additional terms will prevail over earlier one. Users agree to
                  use the Platform and the materials provided on the Platform
                  only for purposes that are permitted by these Terms and any
                  applicable law. Users shall not use or access the Platform in
                  a manner that prejudicially affects the interests and goodwill
                  of the NABU or its affiliates or associates.
                </p>
                <p className="text-neutral-700 leading-relaxed">
                  <strong>Content on the platform:</strong> You the User agree
                  and undertake that the content and other information provided
                  or posted or uploaded on the platform are not false,
                  incomplete, distorted, manipulated, fraudulent or misleading.
                </p>
                <p className="text-neutral-700 leading-relaxed">
                  <strong>Objectionable Content:</strong> Users shall not host,
                  upload, transmit, display, modify, update or share any
                  information that:
                </p>
                <ul className="space-y-3 text-neutral-700">
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-violet-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span>
                      Is belonged to another person and user do not have any
                      right;
                    </span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-violet-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span>
                      Is grossly harmful, harassing, blasphemous, defamatory,
                      obscene, pornographic, podophilic, libelous, invasive of
                      another's privacy, hateful, or racially, ethnically,
                      objectionable or disparaging;
                    </span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-violet-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span>
                      Is unlawful in any manner or relating or encouraging money
                      laundering or gambling or otherwise whatsoever;
                    </span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-violet-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span>harms minors in any way;</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-violet-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span>
                      Is sexual or otherwise inappropriate or unlawfully
                      threatening or harassing or incidences covered under
                      Indecent Representation of Women (Prohibition) Act, 1986;
                    </span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-violet-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span>
                      Infringes/pass off of any patent, trademark, copyright or
                      other proprietary rights;
                    </span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-violet-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span>violates any law for the time being in force;</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-violet-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span>
                      deceives or misleads the addressee about the origin of
                      such messages or communicates any information, which is
                      grossly offensive or menacing in nature,
                    </span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-violet-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span>impersonate another person;</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-violet-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span>
                      tries to gain unauthorized access or exceeds the access or
                      illegally or unethically;
                    </span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-violet-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span>
                      contains software viruses or any other computer code,
                      files or programs designed to interrupt, destroy or limit
                      the functionality of any computer resource;
                    </span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-violet-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span>
                      threatens the security, defence, unity, integrity or
                      sovereignty of India, cordial relations with foreign
                      states, or public order or causes incitement to the
                      commission of any cognizable offence or prevents
                      investigation of any offence or is insulting to any other
                      nation; and
                    </span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-violet-600 rounded-full mt-2 flex-shrink-0"></div>
                    <span>
                      May create any kind of liability for NABU or our
                      affiliates.
                    </span>
                  </li>
                </ul>
                <p className="text-neutral-700 leading-relaxed">
                  <strong>Liability of objectionable content:</strong> Any user
                  exposed to mention Objectionable Content is requested to
                  immediately report NABU which will be immediately removed
                  after investigation as soon as possible. NABU disclaims all
                  liabilities arising in relation to such Objectionable Content
                  on the platform.
                </p>
              </div>
            </section>

            {/* Use of Content */}
            <section className="mb-12">
              <div className="flex items-center space-x-3 mb-6">
                <div className="bg-amber-100 p-2 rounded-lg">
                  <Eye className="w-5 h-5 text-amber-600" />
                </div>
                <h2 className="text-2xl font-bold text-neutral-900">
                  USE OF CONTENT
                </h2>
              </div>
              <div className="bg-white border border-neutral-200 rounded-xl p-6 space-y-4">
                <p className="text-neutral-700 leading-relaxed">
                  Any material or information posted by user on the Platform,
                  the user grants NABU and its affiliates and associates to
                  display or produce such content to the world in may mode
                  available; and the right to use your name in connection with
                  such content.
                </p>
                <p className="text-neutral-700 leading-relaxed">
                  Users also agree that the rights granted are irrevocable in
                  nature during the entire period in which the User's
                  intellectual property rights associated with such content and
                  material are protected. User hereby agrees to waive the User's
                  right which provides to be identified as the author of such
                  content and materials and to object to derogatory treatment of
                  such content or material. User further agrees to perform all
                  acts, execute deeds and documents which are necessary to the
                  above rights granted by the User to NABU.
                </p>
                <p className="text-neutral-700 leading-relaxed">
                  The User represents and warrants that the he owns or controls
                  all of the rights to the such content that the User posts or
                  otherwise provides on or through the App, that; such content
                  is accurate; Use of the such content does not breach any
                  applicable Indian law or the Platform's policies or guidelines
                  or Additional Terms; such content do not breach these Terms
                  and Privacy Policy.
                </p>
              </div>
            </section>

            {/* Miscellaneous */}
            <section className="mb-12">
              <div className="flex items-center space-x-3 mb-6">
                <div className="bg-gray-100 p-2 rounded-lg">
                  <AlertCircle className="w-5 h-5 text-gray-600" />
                </div>
                <h2 className="text-2xl font-bold text-neutral-900">
                  MISCELLANEOUS
                </h2>
              </div>
              <div className="bg-white border border-neutral-200 rounded-xl p-6 space-y-4">
                <p className="text-neutral-700 leading-relaxed">
                  As we above stated that we are a facilitator for providing
                  banking related services including corporate cards and payment
                  gateways and at the time of using the platform you must use
                  some instrument, gadgets, internet telecommunication, software
                  or any link, computer system or any kind of instrument. It is
                  submitted that NABU have no responsibility or accountability
                  when using the Platform some problem occurs, some hacker
                  attack.
                </p>
                <p className="text-neutral-700 leading-relaxed">
                  There is no liability of NABU for damages, viruses or other
                  code that may affect the your computer system, resource,
                  terminal, server, equipment, mobile or any other devices while
                  using the Platform and NABU does not warrant that the Platform
                  will be compatible with all hardware and software used by the
                  User.
                </p>
                <p className="text-neutral-700 leading-relaxed">
                  Each provision of these Terms are severable and distinct from
                  the others and if at any time one or more such provisions is
                  or becomes invalid, illegal or unenforceable, the validity,
                  legality and enforceability of the remaining provisions of
                  these Terms shall not in any way be affected or impaired
                  thereby
                </p>
              </div>
            </section>

            {/* Notices */}
            <section className="mb-12">
              <div className="flex items-center space-x-3 mb-6">
                <div className="bg-blue-100 p-2 rounded-lg">
                  <Mail className="w-5 h-5 text-blue-600" />
                </div>
                <h2 className="text-2xl font-bold text-neutral-900">NOTICES</h2>
              </div>
              <div className="bg-white border border-neutral-200 rounded-xl p-6">
                <p className="text-neutral-700 leading-relaxed">
                  Any notice, direction or instruction given under this facility
                  shall be in writing and delivered by hand, post or facsimile
                  on the address given below in case of NABU and as given in the
                  application form in case of Merchant. Notice and instructions
                  will be deemed served ten days after it's posting by one of
                  the parties or after receipt by the other party in the case of
                  hand delivery or facsimile.
                </p>
              </div>
            </section>

            {/* Assignment */}
            <section className="mb-12">
              <div className="flex items-center space-x-3 mb-6">
                <div className="bg-purple-100 p-2 rounded-lg">
                  <FileText className="w-5 h-5 text-purple-600" />
                </div>
                <h2 className="text-2xl font-bold text-neutral-900">
                  ASSIGNMENT
                </h2>
              </div>
              <div className="bg-white border border-neutral-200 rounded-xl p-6">
                <p className="text-neutral-700 leading-relaxed">
                  The Merchant shall not assign, in whole or in part, the
                  obligations or the benefits, arising under these Terms and
                  Conditions, to any other person without the prior written
                  consent of NABU. NABU shall have the right to assign all its
                  rights, titles, benefits under these Terms and Conditions to
                  any of its affiliates, without the prior consent of the
                  Merchant. These Terms and Conditions shall apply to and bind
                  any successor or permitted assigns of any of the above parties
                  hereto.
                </p>
              </div>
            </section>

            {/* Privacy Policy */}
            <section className="mb-12">
              <div className="flex items-center space-x-3 mb-6">
                <div className="bg-green-100 p-2 rounded-lg">
                  <Shield className="w-5 h-5 text-green-600" />
                </div>
                <h2 className="text-2xl font-bold text-neutral-900">
                  PRIVACY POLICY
                </h2>
              </div>
              <div className="bg-white border border-neutral-200 rounded-xl p-6">
                <p className="text-neutral-700 leading-relaxed">
                  Using the website, You give your consent to the use of your
                  information as we have outlined.
                </p>
              </div>
            </section>

            {/* Grievance Cell */}
            {/* <section className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-8 mb-12">
              <div className="text-center">
                <div className="flex justify-center mb-4">
                  <div className="bg-blue-100 p-3 rounded-xl">
                    <MessageSquare className="w-8 h-8 text-blue-600" />
                  </div>
                </div>
                <h2 className="text-2xl font-bold text-neutral-900 mb-4">
                  GRIEVANCE CELL
                </h2>
                <div className="space-y-4">
                  <div>
                    <p className="text-neutral-700 font-semibold">
                      Name - Mr. Abhinav Bhardwaj
                    </p>
                  </div>
                  <div className="flex flex-col sm:flex-row items-center justify-center space-y-2 sm:space-y-0 sm:space-x-6 text-sm text-neutral-600">
                    <div className="flex items-center space-x-2">
                      <Phone className="w-4 h-4" />
                      <a
                        href="tel:+919560012382"
                        className="text-blue-600 hover:text-blue-800 transition-colors"
                      >
                        +91 9560012382
                      </a>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Mail className="w-4 h-4" />
                      <a
                        href="mailto:support@nabu.co.in"
                        className="text-blue-600 hover:text-blue-800 transition-colors"
                      >
                        support@nabu.co.in
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </section> */}

            {/* Contact Section */}
            {/* <section className="bg-gradient-to-r from-neutral-50 to-gray-50 rounded-2xl p-8">
              <div className="text-center">
                <h2 className="text-2xl font-bold text-neutral-900 mb-4">
                  Questions About These Terms?
                </h2>
                <p className="text-neutral-600 mb-6">
                  If you have any questions or concerns about our terms and
                  conditions, please don't hesitate to contact us.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center space-y-2 sm:space-y-0 sm:space-x-6 text-sm text-neutral-600">
                  <div className="flex items-center space-x-2">
                    <Mail className="w-4 h-4" />
                    <a
                      href="mailto:care@nabu.co.in"
                      className="text-brand-green hover:text-green-600 transition-colors"
                    >
                      care@nabu.co.in
                    </a>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Phone className="w-4 h-4" />
                    <a
                      href="tel:+919560012319"
                      className="text-brand-green hover:text-green-600 transition-colors"
                    >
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

export default TermsAndConditions;
