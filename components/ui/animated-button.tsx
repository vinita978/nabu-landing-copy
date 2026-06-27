import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const animatedButtonVariants = cva(
  "relative bottom-0 flex justify-center items-center gap-2 rounded-xl font-medium px-4 py-2 z-10 overflow-hidden ease-in-out duration-700 group active:scale-95 active:duration-0 isolation-auto before:absolute before:w-full before:transition-all before:duration-700 before:hover:w-full before:-left-full before:hover:left-0 before:rounded-full before:-z-10 before:aspect-square before:hover:scale-150 before:hover:duration-700",
  {
    variants: {
      variant: {
        primary: "border border-green-500 text-white bg-green-500 hover:text-black hover:border-brand-green hover:bg-white before:bg-brand-logo-green",
        secondary: "border border-green-500 text-green-500 bg-white hover:text-black before:bg-brand-logo-green",
        brand: "border border-brand-logo-green text-black bg-brand-logo-green hover:text-black hover:bg-white before:bg-brand-logo-green",
        noBorder: "text-lg font-medium normal-case border-0 text-black bg-white before:bg-brand-logo-green",
      },
    },
    defaultVariants: {
      variant: "primary",
    },
  },
);

export interface AnimatedButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
  VariantProps<typeof animatedButtonVariants> {
  children: React.ReactNode;
}

const AnimatedButton = React.forwardRef<HTMLButtonElement, AnimatedButtonProps>(
  ({ className, variant, children, ...props }, ref) => {
    return (
      <button
        className={cn(animatedButtonVariants({ variant, className }))}
        ref={ref}
        {...props}
      >
        <span className="truncate ease-in-out duration-300">
          {children}
        </span>

        {/* <SendIcon variant={variant} /> */}
      </button>
    );
  },
);

AnimatedButton.displayName = "AnimatedButton";

interface SendIconProps {
  variant?: "primary" | "secondary";
}

export { AnimatedButton, animatedButtonVariants };
