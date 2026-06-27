'use client'

import React from "react";
import Link from "next/link";
import { ArrowLeft, Construction } from "lucide-react";
import { Button } from "./ui/button";

interface PlaceholderPageProps {
  title: string;
  description: string;
}

const PlaceholderPage: React.FC<PlaceholderPageProps> = ({
  title,
  description,
}) => {
  return (
    <div className="min-h-screen bg-white flex items-center justify-center px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full text-center">
        <div className="bg-brand-light-green p-4 rounded-full w-16 h-16 mx-auto mb-6 flex items-center justify-center">
          <Construction className="h-8 w-8 text-brand-green" />
        </div>
        <h1 className="text-3xl font-bold text-neutral-900 mb-4">{title}</h1>
        <p className="text-neutral-600 mb-8">{description}</p>
        <p className="text-sm text-neutral-500 mb-8">
          This page is currently under development. Please continue prompting to
          have this page content created.
        </p>
        <Button asChild className="rounded-lg">
          <Link href="/">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Home
          </Link>
        </Button>
      </div>
    </div>
  );
};

export default PlaceholderPage;
