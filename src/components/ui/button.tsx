import type { ComponentProps, ReactNode } from "react";
import { type VariantProps, cva } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "shrink-0 inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl text-sm font-medium transition-colors disabled:pointer-events-none disabled:opacity-50 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: `bg-primary-back text-primary-fore shadow hover:bg-primary-back/90`,
        destructive: `bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive/90`,
        outline: `border border-primary-300 bg-primary-back shadow-sm hover:bg-primary-back-hover`,
      },
      size: {
        sm: "px-3 h-8 gap-1.5 rounded-lg",
        md: "px-4 py-2 h-9",
        lg: "px-6 h-10 rounded-2xl",
        xl: "px-6 h-12 rounded-2xl",
        icon: "size-9",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "md",
    },
  }
);

interface Props
  extends ComponentProps<"button">,
    VariantProps<typeof buttonVariants> {
  className?: string;
  children: ReactNode;
}

export function Button({
  children,
  className,
  variant,
  size,
  ...props
}: Props) {
  return (
    <button
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    >
      {children}
    </button>
  );
}
