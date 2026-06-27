'use client'

import React, { useState } from "react";
import Layout from "../components/Layout";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Textarea } from "../components/ui/textarea";
import { useToast } from "../components/ui/use-toast";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
} from "lucide-react";
import { z } from "zod";

import Country from "country-list-with-dial-code-and-flag";

const countryCodes = Country.getAll()
  .map((c: any) => ({
    code: c.data.dial_code,
    country: c.data.name,
    iso: c.data.code,
  }))
  .filter(
    (country: any, index: number, self: any[]) =>
      index === self.findIndex((t) => t.iso === country.iso)
  );

// Define validation schema
const contactSchema = z.object({
  name: z
    .string()
    .min(1, "Name is required")
    .regex(/^[a-zA-Z\s]+$/, "Name must contain only alphabets"),
  email: z.string().email("Invalid email format"),
  countryCode: z.string(),
  phone: z
    .string()
    .optional()
    .refine((val) => !val || /^[0-9]{9,15}$/.test(val), {
      message: "Phone number must be valid (9-15 digits)",
    }),
  message: z.string().min(1, "Message is required"),
});

type ContactFormValues = z.infer<typeof contactSchema>;

const Contact: React.FC = () => {
  const { toast } = useToast();
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormValues, string>>>({});
  const [selectedIso, setSelectedIso] = useState("IN");

  // Derive country code from selected ISO
  const countryCode = countryCodes.find(c => c.iso === selectedIso)?.code || "+91";

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    setErrors({});

    const formData = new FormData(e.currentTarget);
    const data: Record<string, any> = {};
    formData.forEach((value, key) => {
      data[key] = value;
    });

    // Add controlled country code to data
    data.countryCode = countryCode;

    // Handle optional phone
    if (data.phone === "") delete data.phone;

    const result = contactSchema.safeParse(data);

    if (!result.success) {
      const formattedErrors: Partial<Record<keyof ContactFormValues, string>> = {};
      result.error.issues.forEach((issue) => {
        const path = issue.path[0] as keyof ContactFormValues;
        formattedErrors[path] = issue.message;
      });
      setErrors(formattedErrors);
      setSubmitting(false);
      return;
    }

    try {
      const response = await fetch('/api/website-notification', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          type: 'CONTACT_FORM',
          email: data.email,
          name: data.name ? data.name.trim() : undefined,
          phone: data.phone ? `${data.countryCode} ${data.phone}` : undefined,
          message: data.message
        }),
      });

      const responseData = await response.json();

      if (!response.ok) {
        throw new Error(responseData.error || 'Failed to send message');
      }

      toast({
        title: "Message sent successfully!",
        description: "We'll get back to you soon.",
      });
      (e.target as HTMLFormElement).reset();
      setSelectedIso("IN"); // Reset to India
      setName(""); // Reset controlled inputs
      setPhone("");
    } catch (error) {
      console.error("Contact form error:", error);
      toast({
        title: "Something went wrong",
        description: "Please try again later or contact us directly.",
        variant: "destructive"
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Layout>
      <div className="bg-white">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-neutral-50 via-white to-green-50/30 border-b border-neutral-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
            <div className="text-center max-w-4xl mx-auto">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-neutral-900 leading-tight">
                Let's Build Something{" "}
                <span className="text-brand-green relative">
                  Amazing
                  <svg
                    className="absolute -bottom-2 left-0 w-full h-3 text-brand-green/30"
                    viewBox="0 0 200 12"
                    fill="currentColor"
                  >
                    <path d="M0,8 Q50,0 100,4 T200,6 L200,12 L0,12 Z" />
                  </svg>
                </span>{" "}
                Together
              </h1>
              <p className="mt-6 text-xl text-neutral-600 leading-relaxed">
                Ready to transform your digital vision into reality? We're just
                one conversation away.
              </p>
            </div>
          </div>
        </section>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Alternative Contact Methods */}
            <div className="lg:col-span-1 space-y-6">
              {/* Contact Information */}
              <div className="space-y-6">
                <h3 className="text-xl font-bold text-neutral-900">
                  Get In Touch
                </h3>

                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <MapPin className="w-5 h-5 text-[#A4E635] mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-neutral-900 font-medium">
                        Visit Our Office
                      </p>
                      <p className="transition-colors leading-relaxed">
                        725, 7th Floor, SRS Tower
                        <br />
                        Sector-31, Faridabad
                        <br />
                        Haryana - 121003
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3">
                    <Phone className="w-5 h-5 text-[#A4E635] flex-shrink-0" />
                    <div>
                      <p className="text-neutral-900 font-medium">Call Us</p>
                      <a href="tel:+919560012319" className="transition-colors">
                        +91 9560012319
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3">
                    <Mail className="w-5 h-5 text-[#A4E635] flex-shrink-0" />
                    <div>
                      <p className="text-neutral-900 font-medium">Email Us</p>
                      <a
                        href="mailto:care@nabu.co.in"
                        className="transition-colors"
                      >
                        care@nabu.co.in
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Google Maps Embed */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-neutral-900">
                  Find Us
                </h3>
                <div className="rounded-lg overflow-hidden border border-neutral-200">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3508.2088!2d77.31089!3d28.41891!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cdc4d4d4d4d4d%3A0x4d4d4d4d4d4d4d4d!2sSRS%20Tower%2C%20Sector%2031%2C%20Faridabad%2C%20Haryana%20121003!5e0!3m2!1sen!2sin!4v1234567890123!5m2!1sen!2sin"
                    width="100%"
                    height="230"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Nabu Office"
                  ></iframe>
                </div>
              </div>
            </div>

            {/* Main Contact Form */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-2xl border border-neutral-200 p-8 shadow-sm">
                <div className="mb-8">
                  <h2 className="text-2xl font-bold text-neutral-900">
                    Start the Conversation
                  </h2>
                  <p className="mt-2 text-neutral-600">
                    Tell us about your project and we'll get back to you with
                    insights and next steps.
                  </p>
                </div>

                <form onSubmit={onSubmit} className="space-y-6" noValidate>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="text-sm font-medium text-neutral-800 block mb-2">
                        What should we call you? *
                      </label>
                      <Input
                        name="name"
                        value={name}
                        onChange={(e) => {
                          const val = e.target.value;

                          // Prevent leading space
                          if (val.startsWith(' ')) {
                            return;
                          }

                          // STRICT RULE: Max 1 space allowed in the entire string
                          // This handles "not even two space" requirement
                          if ((val.match(/ /g) || []).length > 1) {
                            return;
                          }

                          // Regex: Allow a-z, A-Z, 0-9, and space
                          if (/^[a-zA-Z0-9\s]*$/.test(val)) {
                            // Max 1 number check (existing rule)
                            if (!/^\d/.test(val) && (val.match(/\d/g) || []).length <= 1) {
                              setName(val);
                            }
                          }
                        }}
                        placeholder="Your first name works perfectly"
                        className={`transition-all duration-200 focus:ring-2 focus:ring-[#A4E635]/20 focus:border-[#A4E635] ${errors.name ? "border-red-500" : ""}`}
                      />
                      {errors.name && (
                        <p className="text-red-500 text-xs mt-1">{errors.name}</p>
                      )}
                    </div>
                    <div>
                      <label className="text-sm font-medium text-neutral-800 block mb-2">
                        Best email to reach you? *
                      </label>
                      <Input
                        type="email"
                        name="email"
                        placeholder="hello@yourcompany.com"
                        className={`transition-all duration-200 focus:ring-2 focus:ring-[#A4E635]/20 focus:border-[#A4E635] ${errors.email ? "border-red-500" : ""}`}
                      />
                      {errors.email && (
                        <p className="text-red-500 text-xs mt-1">{errors.email}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="text-sm font-medium text-neutral-800 block mb-2">
                      Your phone number{" "}
                      <span className="text-neutral-500">(optional)</span>
                    </label>
                    <div className="flex gap-3">
                      <div className="w-[120px] flex-shrink-0">
                        <Select value={selectedIso} onValueChange={setSelectedIso}>
                          <SelectTrigger className="transition-all duration-200 focus:ring-2 focus:ring-[#A4E635]/20 focus:border-[#A4E635]">
                            <SelectValue placeholder="Code">
                              {countryCodes.find((c) => c.iso === selectedIso)?.code}
                            </SelectValue>
                          </SelectTrigger>
                          <SelectContent className="max-h-[200px]">
                            {countryCodes.map((country) => (
                              <SelectItem key={country.iso} value={country.iso}>
                                <span className="flex items-center gap-2">
                                  <span>{country.iso}</span>
                                  <span className="text-neutral-500">{country.code}</span>
                                </span>
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="flex-1">
                        <Input
                          type="tel"
                          name="phone"
                          value={phone}
                          onChange={(e) => {
                            const val = e.target.value.replace(/[^0-9]/g, "");
                            if (val.length <= 10) {
                              setPhone(val);
                            }
                          }}
                          placeholder="9876543210"
                          className={`transition-all duration-200 focus:ring-2 focus:ring-[#A4E635]/20 focus:border-[#A4E635] ${errors.phone ? "border-red-500" : ""}`}
                        />
                      </div>
                    </div>
                    {errors.phone && (
                      <p className="text-red-500 text-xs mt-1">{errors.phone}</p>
                    )}
                  </div>

                  <div>
                    <label className="text-sm font-medium text-neutral-800 block mb-2">
                      Tell us about your project or question *
                    </label>
                    <Textarea
                      name="message"
                      placeholder="Share your vision, challenges, or questions. The more details you provide, the better we can help you. Don't worry about making it perfect—we're here to figure it out together!"
                      className={`min-h-[140px] transition-all duration-200 focus:ring-2 focus:ring-[#A4E635]/20 focus:border-[#A4E635] resize-none ${errors.message ? "border-red-500" : ""}`}
                    />
                    {errors.message && (
                      <p className="text-red-500 text-xs mt-1">{errors.message}</p>
                    )}
                  </div>

                  <Button
                    type="submit"
                    disabled={submitting}
                    className="w-full bg-[#A4E635] hover:bg-green-500 text-neutral-900 font-semibold py-3 rounded-xl transition-all duration-200 transform hover:scale-[1.02] disabled:scale-100"
                  >
                    {submitting ? (
                      <div className="flex items-center space-x-2">
                        <div className="w-4 h-4 border-2 border-neutral-600 border-t-transparent rounded-full animate-spin"></div>
                        <span>Starting the conversation...</span>
                      </div>
                    ) : (
                      "Start the Conversation"
                    )}
                  </Button>
                </form>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Message */}
        <section className="border-t border-neutral-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="text-center">
              <div className="flex items-center justify-center space-x-2 text-[#A4E635] mb-4">
                <Clock className="w-5 h-5" />
                <span className="font-semibold">Quick Response Guarantee</span>
              </div>
              <p className="text-neutral-600 max-w-2xl mx-auto">
                We typically respond within 24 business hours. For urgent
                matters, feel free to call us directly at{" "}
                <a
                  href="tel:+919560012319"
                  className="text-[#A4E635] hover:text-green-600 transition-colors font-medium"
                >
                  +91 9560012319
                </a>
              </p>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default Contact;
